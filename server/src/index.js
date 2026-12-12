// Lab Fighters matchmaking: a Cloudflare Worker in front of one Durable Object, the lobby, which holds every open
// game's WebSocket. Phones that tap Battle at about the same time are paired; from then on the lobby only relays what
// each phone publishes (its "presence": the host's whole duel, or the guest's casts) to the other. The game itself runs
// on the host's phone, as in a link duel (index.html, "live duels"). Nobody else searching: the game plays a bot.
//
// Protocol (JSON text frames; "ping" gets "pong" without waking the lobby):
//   phone -> lobby  {t:'hi', cid, proto, mid?, side?}   who it is (a random id kept on the phone); mid/side: back into a match after a drop
//                   {t:'find', prof}                    look for an opponent: prof {name, icon, rp, lab, levels, deck}
//                   {t:'cancel'}                        stop looking (answered 'cancelled', or 'match' if one was already made)
//                   {t:'p', p}                          during a match: its presence, passed to the other phone as it is
//                   {t:'bye'}                           the match is over for this phone (or it left)
//   lobby -> phone  {t:'stat', online, searching, playing}
//                   {t:'queued'} {t:'cancelled'} {t:'err', e}
//                   {t:'match', mid, me, peer, foe, resumed?}   me/peer: 'a' or 'b' ('a', who waited longer, hosts)
//                   {t:'p', p} {t:'away'} {t:'back'} {t:'gone', why: 'left' | 'lost' | 'ended'}
import {DurableObject} from 'cloudflare:workers';

const PROTO = 2;             // only phones speaking the same version of the game's duel are paired
const MAX_MSG = 8192;        // bytes; the game keeps a presence under 4 KiB
const RATE = 90;             // messages a second a phone may send (the game sends 20 to 30)
const GRACE = 15000;         // ms a dropped phone has to reconnect to its match before the other one wins
const CORS = {'Access-Control-Allow-Origin': '*'};

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const lobby = () => env.LOBBY.get(env.LOBBY.idFromName('lobby'));
    if (url.pathname === '/ws') {
      if ((req.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return new Response('Expected a WebSocket', {status: 426, headers: CORS});
      return lobby().fetch(req);
    }
    if (url.pathname === '/stat') return lobby().fetch(new Request(url.origin + '/stat'));
    return new Response('Lab Fighters matchmaking. Games connect a WebSocket to /ws.\n', {headers: {'content-type': 'text/plain; charset=utf-8', ...CORS}});
  }
};

const clean = s => String(s || '').replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16);
const int = (v, lo, hi, d) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d; };
const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => (b % 36).toString(36)).join('');
function profile(p) {               // what a phone may say about its player, and no more
  p = p && typeof p === 'object' ? p : {};
  const levels = {}, deck = {};
  if (p.levels && typeof p.levels === 'object') for (const [k, v] of Object.entries(p.levels).slice(0, 16)) if (/^[a-z]{1,12}$/.test(k)) levels[k] = int(v, 1, 20, 1);
  if (p.deck && typeof p.deck === 'object') for (const [k, v] of Object.entries(p.deck).slice(0, 16)) if (/^[a-z]{1,12}$/.test(k)) deck[k] = !!v;
  return {name: clean(p.name) || 'Researcher', icon: /^[a-z0-9_-]{1,24}$/i.test(String(p.icon || '')) ? String(p.icon) : '', rp: int(p.rp, 0, 99999, 0), lab: int(p.lab, 1, 99, 1), levels, deck};
}

export class Lobby extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.rate = new WeakMap();      // ws -> {t, n}: messages in the current second
    this.peer = new WeakMap();      // ws -> the other phone's ws in its match (rebuilt from the attachments when missing)
    this.drops = new Map();         // mid + side -> timer: a dropped phone's time to come back
    this.statT = 0;
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  // each socket's state lives in its attachment, so it survives the lobby sleeping between messages
  att(ws) { try { return ws.deserializeAttachment() || {}; } catch (err) { return {}; } }
  put(ws, a) { ws.serializeAttachment(a); }
  open() { return this.ctx.getWebSockets().filter(ws => ws.readyState === 1); }
  send(ws, m) { try { ws.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch (err) {} }

  async fetch(req) {
    if (new URL(req.url).pathname === '/stat') return Response.json(this.counts(), {headers: CORS});
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    this.put(server, {st: 'new', t: Date.now()});
    return new Response(null, {status: 101, webSocket: client});
  }

  counts() {
    const seen = new Set(); let online = 0, searching = 0, playing = 0;
    for (const ws of this.open()) {
      const a = this.att(ws); if (!a.cid || seen.has(a.cid)) continue;
      seen.add(a.cid); online++;
      if (a.st === 'search') searching++; else if (a.st === 'match') playing++;
    }
    return {online, searching, playing};
  }
  bump() {                          // tell the phones on a menu how many are online (at most about once a second)
    if (this.statT) return;
    this.statT = setTimeout(() => {
      this.statT = 0;
      const m = JSON.stringify(Object.assign({t: 'stat'}, this.counts()));
      for (const ws of this.open()) { const a = this.att(ws); if (a.cid && a.st !== 'match') this.send(ws, m); }
    }, 700);
  }

  partner(ws, a = this.att(ws)) {
    if (a.st !== 'match') return null;
    const c = this.peer.get(ws);
    if (c && c.readyState === 1 && this.att(c).mid === a.mid) return c;
    const p = this.open().find(o => o !== ws && (o => o.st === 'match' && o.mid === a.mid && o.side !== a.side)(this.att(o))) || null;
    if (p) { this.peer.set(ws, p); this.peer.set(p, ws); }
    return p;
  }

  webSocketMessage(ws, data) {
    if (data === 'ping') return this.send(ws, 'pong');   // (normally answered before it gets here)
    if (typeof data !== 'string' || data.length > MAX_MSG) return;
    const now = Date.now(), r = this.rate.get(ws) || {t: now, n: 0};
    if (now - r.t >= 1000) { r.t = now; r.n = 0; }
    r.n++; this.rate.set(ws, r);
    if (r.n > RATE * 5) { try { ws.close(1008, 'too many messages'); } catch (err) {} return; }
    if (r.n > RATE) return;
    let m; try { m = JSON.parse(data); } catch (err) { return; }
    if (!m || typeof m !== 'object') return;
    const a = this.att(ws);

    if (m.t === 'p') {              // the hot path: straight on to the other phone
      const p = this.partner(ws, a);
      if (p) this.send(p, data);
      return;
    }
    if (m.t === 'hi') return this.hello(ws, a, m);
    if (!a.cid) return this.send(ws, {t: 'err', e: 'hello first'});
    if (m.t === 'find') return this.find(ws, a, m);
    if (m.t === 'cancel') {
      if (a.st === 'search') { this.put(ws, Object.assign(a, {st: 'idle'})); this.send(ws, {t: 'cancelled'}); this.bump(); }
      return;
    }
    if (m.t === 'bye') return this.leave(ws, a, 'left');
  }

  hello(ws, a, m) {
    const cid = String(m.cid || ''), proto = int(m.proto, 0, 999, 0);
    if (!/^[a-z0-9]{8,40}$/i.test(cid)) return this.send(ws, {t: 'err', e: 'bad id'});
    Object.assign(a, {cid, proto, st: a.st === 'new' ? 'idle' : a.st});
    // back into a match after a dropped connection
    if (typeof m.mid === 'string' && (m.side === 'a' || m.side === 'b')) {
      const key = m.mid + m.side, old = this.ctx.getWebSockets().find(o => o !== ws && (o => o.mid === m.mid && o.side === m.side && o.cid === cid)(this.att(o)));
      const other = this.open().find(o => o !== ws && (o => o.st === 'match' && o.mid === m.mid && o.side !== m.side)(this.att(o)));
      if (other && (old || this.drops.has(key))) {
        const prof = old ? this.att(old).prof : profile(m.prof);
        if (old) { this.put(old, {st: 'replaced'}); try { old.close(1000, 'replaced'); } catch (err) {} }
        clearTimeout(this.drops.get(key)); this.drops.delete(key);
        this.put(ws, Object.assign(a, {st: 'match', mid: m.mid, side: m.side, prof}));
        this.peer.set(ws, other); this.peer.set(other, ws);
        const o = this.att(other);
        this.send(ws, {t: 'match', mid: m.mid, me: m.side, peer: o.side, foe: o.prof, resumed: true});
        this.send(other, {t: 'back'});
        return;
      }
      this.send(ws, {t: 'gone', why: 'ended', mid: m.mid});
    }
    this.put(ws, a);
    this.send(ws, Object.assign({t: 'stat'}, this.counts()));
    this.bump();
  }

  find(ws, a, m) {
    if (a.proto !== PROTO) return this.send(ws, {t: 'err', e: 'proto', proto: PROTO});
    if (a.st === 'match') return;
    Object.assign(a, {st: 'search', since: Date.now(), prof: profile(m.prof)});
    // the phone that has waited longest (never yourself on another screen)
    let best = null, ba = null;
    for (const o of this.open()) {
      if (o === ws) continue;
      const oa = this.att(o);
      if (oa.st === 'search' && oa.proto === PROTO && oa.cid !== a.cid && (!ba || oa.since < ba.since)) { best = o; ba = oa; }
    }
    if (!best) { this.put(ws, a); this.send(ws, {t: 'queued'}); return this.bump(); }
    const mid = rid();
    this.put(best, Object.assign(ba, {st: 'match', mid, side: 'a'}));
    this.put(ws, Object.assign(a, {st: 'match', mid, side: 'b'}));
    this.peer.set(ws, best); this.peer.set(best, ws);
    this.send(best, {t: 'match', mid, me: 'a', peer: 'b', foe: a.prof});
    this.send(ws, {t: 'match', mid, me: 'b', peer: 'a', foe: ba.prof});
    this.bump();
  }

  leave(ws, a, why) {               // this phone's match is over: the other one is told (and wins, if it's still going)
    if (a.st !== 'match') return;
    const p = this.partner(ws, a);
    this.put(ws, {cid: a.cid, proto: a.proto, st: 'idle'});
    if (p) { const pa = this.att(p); if (pa.mid === a.mid) { this.put(p, {cid: pa.cid, proto: pa.proto, st: 'idle'}); this.send(p, {t: 'gone', why, mid: a.mid}); } }
    this.bump();
  }

  webSocketClose(ws, code) {
    const a = this.att(ws);
    try { ws.close(code === 1005 || code === 1006 ? 1000 : code, 'closed'); } catch (err) {}
    if (a.st === 'match') {         // a dropped phone: the other waits a moment for it to come back
      const p = this.partner(ws, a), key = a.mid + a.side;
      if (p) {
        this.send(p, {t: 'away'});
        clearTimeout(this.drops.get(key));
        this.drops.set(key, setTimeout(() => {
          this.drops.delete(key);
          const back = this.open().some(o => (o => o.st === 'match' && o.mid === a.mid && o.side === a.side)(this.att(o)));
          if (!back && p.readyState === 1) { const pa = this.att(p); if (pa.mid === a.mid) { this.put(p, {cid: pa.cid, proto: pa.proto, st: 'idle'}); this.send(p, {t: 'gone', why: 'lost', mid: a.mid}); this.bump(); } }
        }, GRACE));
      }
    }
    this.bump();
  }
  webSocketError(ws) { this.webSocketClose(ws, 1011); }
}
