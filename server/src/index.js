// Bad Chemistry matchmaking: a Cloudflare Worker in front of one Durable Object, the lobby, which holds every open
// game's WebSocket. Phones that tap Battle at about the same time are paired; from then on the lobby only relays what
// each phone publishes (its "presence": the host's whole duel, or the guest's casts) to the other. The game itself runs
// on the host's phone, as in a link duel (index.html, "live duels"). Nobody else searching: the game plays a bot.
// The Social tab rides on the same socket: each phone has a friend code (made here from its id, so nobody can take
// someone else's), sees the players near it (the same network, or the same area by Cloudflare's coarse IP location, or failing that the
// same Cloudflare data centre)
// and its friends who are online, and can challenge them to a friendly duel, played like a matched one.
//
// Protocol (JSON text frames; "ping" gets "pong" without waking the lobby):
//   phone -> lobby  {t:'hi', cid, proto, mid?, side?}   who it is (a random id kept on the phone); mid/side: back into a match after a drop
//                   {t:'find', prof}                    look for an opponent: prof {name, icon, rp, lab, levels, deck, cele, skin, card, entrance, vic}
//                   {t:'cancel'}                        stop looking (answered 'cancelled', or 'match' if one was already made)
//                   {t:'p', p}                          during a match: its presence, passed to the other phone as it is
//                                                       (the duel, and while a round gets ready the host's arena: index.html, "home and away")
//                   {t:'bye'}                           the match is over for this phone (or it left)
//                   {t:'me', card, friends, busy}       the Social tab: card {name, icon, lab, cele, skin}; friends: their codes; busy: in a battle
//                                                       (cele: what their robot does if they win; phones without it get one the game picks;
//                                                        skin: its colour; phones without it show the robot's own white)
//                   {t:'ask', to} {t:'unask'}           challenge a player near you or a friend (by code; friends only while both have each other); take it back
//                   {t:'reply', to, yes}                answer a challenge: yes starts a friendly duel
//                   {t:'gift', to, g}                   the owner's phone only: send g to the player with friend code `to` (gifts below)
//                   {t:'took', id}                      a gift for you is in your save now: it isn't sent again
//   lobby -> phone  {t:'stat', online, searching, playing}
//                   {t:'queued'} {t:'cancelled'} {t:'err', e}
//                   {t:'match', mid, me, peer, foe, resumed?, duel?}   me/peer: 'a' or 'b' ('a', who waited longer or asked, hosts); duel: a friendly one
//                   {t:'p', p} {t:'away'} {t:'back'} {t:'gone', why: 'left' | 'lost' | 'ended', end}
//                   {t:'you', code, gift?}              your friend code, after 'hi'; gift: this phone may send gifts
//                   {t:'soc', near, friends, fans}      people: {code, name, icon, lab, skin, busy}; near you, friends online (who have you too), and those who have you but you don't
//                   {t:'asked', from} {t:'unasked', from}   a challenge for you (from: their card), or taken back (from: their code)
//                   {t:'reply', from, yes:false}        your challenge was turned down (or they started a battle)
//                   {t:'gift', id, from, g}             a gift for you (from: {name, skin} of who sent it), until you answer 'took'
//                   {t:'gave', to, id} {t:'err', e: 'gift', to}   your gift is on its way (they get it when they next open the game); or it isn't
// Gifts: the owner gives a player something from nothing (their brother, a tester): Credits, Platinum Credits, robot colours, the Bad
// Pass, constructs, specimen cases. Only phones whose friend code is in the GIFTERS secret may (`wrangler secret put GIFTERS`, codes
// with commas; the first phone seen with such a code keeps it). A gift waits here, in the lobby's storage, until that player's phone
// has it in its save: nothing is lost to a phone that is put away, or to an older app that doesn't know gifts yet (it simply never
// answers, and gets it once it has updated). g is checked for its shape here and again by the phone (js/core/gifts.js), which knows the game.
import {DurableObject} from 'cloudflare:workers';
import {accounts} from './accounts.js';
import {balance} from './balance.js';
import {count} from './count.js';
import {notes} from './notes.js';

const PROTO = 4;             // only phones speaking the same version of the game's duel are paired (4: the eight classes' constructs, their levels and rules)
const MAX_MSG = 8192;        // bytes; the game keeps a presence under 4 KiB
const RATE = 90;             // messages a second a phone may send (the game sends 20 to 30)
const GRACE = 180000;        // ms a dropped phone has to reconnect to its match: longer than a whole match lasts, as the other one plays on meanwhile (the owner, 2026-12-23; the game's LF_CONFIG.resume.grace)
const GRACE0 = 45000;        // ...when either phone has an older game (no tk in its hello): there the other one can only wait
const ENDS = ['win', 'loss', 'draw', 'left'];   // how a match ended for the phone that says bye ('left': it gave up)
const QUIET = 65000;         // ms without a word (phones ping every 25 s) after which a phone is taken to be gone, though its connection never closed
const NEAR_KM = 25;          // two phones this close by Cloudflare's IP location count as near each other (the same network always does)
const AREA_KM = 150;         // ...and, after them, phones this close: a phone on mobile data is often placed tens of km from where it is
const NEAR_MAX = 12;         // players near you shown at once, nearest first
const FRIENDS_MAX = 100;     // codes a phone may list as friends
const ASKS = 12;             // challenges a phone may send a minute
const SOC_MS = 600;          // the Social lists go out at most this often
const GIFTS_MAX = 40;        // gifts that may wait for one player
const GIFT_DAYS = 120;       // days a gift waits for a player who never comes back
const CORS = {'Access-Control-Allow-Origin': '*'};

// where a phone connects from, as the lobby sees it: a hash of its network (an IPv4 address, or the /64 of an IPv6 one:
// the phones on one Wi-Fi share it), Cloudflare's rough location, and the Cloudflare data centre it reached (two phones side by side on
// different mobile networks can be placed hundreds of km apart, or both at a country's middle, yet reach the same one). The raw address
// never leaves this function.
async function whereFrom(req, env, url) {
  const test = env.LF_TEST === '1';    // npm run server:dev: the tests pretend to be on different networks and places
  let ip = (test && url.searchParams.get('net')) || req.headers.get('CF-Connecting-IP') || '';
  if (ip.includes(':')) {             // IPv6: its first four groups
    const [hd] = ip.split('::'), g = hd.split(':').filter(Boolean);
    ip = g.concat(Array(4).fill('0')).slice(0, 4).join(':');
  }
  const net = ip ? await hash('lf-net:' + ip, 12) : '';
  let lat = NaN, lon = NaN;
  const tg = test && url.searchParams.get('geo');
  if (tg) [lat, lon] = tg.split(',').map(Number);
  else if (!test && req.cf) { lat = Number(req.cf.latitude); lon = Number(req.cf.longitude); }
  const geo = Number.isFinite(lat) && Number.isFinite(lon) && (lat || lon) ? [Math.round(lat * 100) / 100, Math.round(lon * 100) / 100] : null;
  const colo = String((test ? url.searchParams.get('colo') : req.cf && req.cf.colo) || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 8);
  return {net, geo, colo};
}
const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';   // no 0/O or 1/I to mix up
async function hash(s, n) { const d = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))); return Array.from(d.slice(0, n), b => ABC[b % 32]).join(''); }
export const friendCode = cid => hash('lf-friend:' + cid, 8);   // the game makes the same code from the same id (js/net/online.js)
function km(a, b) {
  const r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r;
  const h = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const lobby = () => env.LOBBY.get(env.LOBBY.idFromName('lobby'));
    if (url.pathname === '/ws') {
      if ((req.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return new Response('Expected a WebSocket', {status: 426, headers: CORS});
      const w = await whereFrom(req, env, url), h = new Headers(req.headers);
      h.set('x-lf-net', w.net); h.set('x-lf-geo', w.geo ? w.geo.join(',') : ''); h.set('x-lf-colo', w.colo);
      h.set('x-lf-quiet', env.LF_TEST === '1' ? url.searchParams.get('quiet') || '' : '');   // (the tests don't wait a minute)
      h.set('x-lf-gift', env.LF_TEST === '1' && url.searchParams.get('gift') === '1' ? '1' : '');   // (nor are they the owner)
      return lobby().fetch(new Request(req, {headers: h}));
    }
    if (url.pathname.startsWith('/account/')) {   // players' accounts and their saved games (accounts.js)
      try { return await accounts(req, env, url, (await whereFrom(req, env, url)).net); }
      catch (err) { console.error('account', url.pathname, err && err.stack || err); return Response.json({ok: false, e: 'server'}, {status: 500, headers: CORS}); }
    }
    if (url.pathname.startsWith('/balance/')) {   // the game's numbers: what is out, and the Balance Lab (balance.js)
      try { return await balance(req, env, url, (await whereFrom(req, env, url)).net); }
      catch (err) { console.error('balance', url.pathname, err && err.stack || err); return Response.json({ok: false, e: 'server'}, {status: 500, headers: CORS}); }
    }
    if (url.pathname.startsWith('/count/')) {     // who comes back (count.js)
      try { return await count(req, env, url, (await whereFrom(req, env, url)).net); }
      catch (err) { console.error('count', err && err.stack || err); return Response.json({ok: false, e: 'server'}, {status: 500, headers: CORS}); }
    }
    if (url.pathname.startsWith('/notes/')) {     // what Founding Testers say (notes.js)
      try { return await notes(req, env, url); }
      catch (err) { console.error('notes', err && err.stack || err); return Response.json({ok: false, e: 'server'}, {status: 500, headers: CORS}); }
    }
    if (url.pathname === '/stat') return lobby().fetch(new Request(url.origin + '/stat'));
    if (url.pathname === '/.well-known/apple-app-site-association') return Response.json(LINKS, {headers: {'Cache-Control': 'max-age=3600'}});
    if (url.pathname === '/.well-known/assetlinks.json') return Response.json(DROID, {headers: {'Cache-Control': 'max-age=3600'}});
    const add = /^\/add\/([2-9A-HJ-NP-Z]{4}-?[2-9A-HJ-NP-Z]{4})\/?$/i.exec(url.pathname);
    if (add) return addPage(add[1].toUpperCase().replace('-', ''));
    return new Response('Bad Chemistry matchmaking. Games connect a WebSocket to /ws.\n', {headers: {'content-type': 'text/plain; charset=utf-8', ...CORS}});
  }
};

const clean = s => String(s || '').replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16);
const int = (v, lo, hi, d) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d; };
const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => (b % 36).toString(36)).join('');
const NEAR = 2;                     // how far apart two players' levels, and their cards', may be for a match between them
// Only somebody of your own kind (the owner, 2026-12-28: "someone at your level and in the same clearance as you"): the same Lab Clearance, about the same level, and cards of about the same
// level. A phone too old to say its levels (0) is judged by its clearance alone. Nobody like that searching: the phones find bots, which are always at your level (js/core/matchmaking.js)
const alike = (a, b) => a.lab === b.lab && ['level', 'lv'].every(k => !a[k] || !b[k] || Math.abs(a[k] - b[k]) <= NEAR);
function profile(p) {               // what a phone may say about its player, and no more
  p = p && typeof p === 'object' ? p : {};
  const levels = {}, deck = {}, isCard = k => typeof k === 'string' && /^[a-z]{1,12}(_[a-z]{1,12})?$/.test(k);   // (a construct's id: 'bear', 'fluid_wall')
  if (p.levels && typeof p.levels === 'object') for (const [k, v] of Object.entries(p.levels).slice(0, 24)) if (isCard(k)) levels[k] = int(v, 1, 999, 1);
  if (p.deck && typeof p.deck === 'object') for (const [k, v] of Object.entries(p.deck).slice(0, 24)) if (isCard(k)) deck[k] = !!v;
  return {name: clean(p.name) || 'Researcher', icon: /^[a-z0-9_-]{1,24}$/i.test(String(p.icon || '')) ? String(p.icon) : '', rp: int(p.rp, 0, 99999, 0), lab: int(p.lab, 1, 99, 1), level: int(p.level, 0, 999, 0), lv: int(p.lv, 0, 999, 0), levels, deck,   // level: their own; lv: their cards', on average (0: an older phone, which doesn't say)
    hand: Array.isArray(p.hand) ? p.hand.filter(isCard).slice(0, 8) : [],                 // the constructs in its slots, and the class it specializes in (Alpha 2.0)
    spec: /^[a-z]{1,16}$/.test(String(p.spec || '')) ? String(p.spec) : '',
    cele: /^[a-z]{1,16}$/.test(String(p.cele || '')) ? String(p.cele) : '',
    skin: /^[a-z]{1,16}$/.test(String(p.skin || '')) ? String(p.skin) : '',
    card: /^[a-z0-9-]{1,24}$/.test(String(p.card || '')) ? String(p.card) : '',          // their Title Card and entrance on the
    entrance: /^[a-z0-9-]{1,24}$/.test(String(p.entrance || '')) ? String(p.entrance) : '',   // versus screen (js/present.js)
    vic: /^[a-z][a-z0-9-]{1,23}$/.test(String(p.vic || '')) ? String(p.vic) : ''};   // the victory cinematic their win plays (js/cine.js)
}
const isCode = c => typeof c === 'string' && /^[2-9A-HJ-NP-Z]{8}$/.test(c);
// Add-me links (the Social tab's Share): https://<this server>/add/CODE. On a phone with the app, the phone opens the app with it (a universal
// link on an iPhone: the app's entitlements name this server, and LINKS here says which of its addresses are the app's; an app link on
// Android: its AndroidManifest.xml names this server, and DROID says whose signature the app has), and the game adds the friend.
// Without the app, the page: on a phone, Open the app (badchemistry://, for one that opened the page in the browser) or Play in browser; on
// anything else, straight to the website, which adds the friend itself (?friend=CODE).
const SITE = 'https://joshuaneelycs.github.io/lab-fighters/';
const LINKS = {applinks: {details: [{appIDs: ['CAM8XG27L4.com.joshuaneely.labfighters'], components: [{'/': '/add/*'}]}]}};
const DROID = [{relation: ['delegate_permission/common.handle_all_urls'], target: {namespace: 'android_app', package_name: 'com.joshuaneely.labfighters',
  sha256_cert_fingerprints: ['7D:73:A9:8B:36:7A:B9:9B:43:25:14:BB:22:89:EE:18:66:9E:0B:3C:D3:5C:85:94:B6:5D:6E:8A:1E:49:FF:6A']}}];   // (tools/app/app.json "androidCert")
function addPage(code) {
  const show = code.slice(0, 4) + '-' + code.slice(4), web = SITE + '?friend=' + code, app = 'badchemistry://add/' + code;
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Bad Chemistry: ${show}</title><meta property="og:title" content="Add me in Bad Chemistry"><meta property="og:description" content="${show}"><meta property="og:image" content="${SITE}media/social/duel.webp">
<style>html,body{margin:0;height:100%;background:#0f091b;color:#fff;font:800 20px/1.2 system-ui,-apple-system,sans-serif;text-align:center}
main{display:grid;align-content:center;justify-items:center;gap:16px;min-height:100%;padding:24px;box-sizing:border-box}
img{width:min(70vw,300px)}b{font-size:38px;letter-spacing:.08em}
a{display:block;width:min(80vw,320px);padding:16px 0;border-radius:30px;color:#fff;text-decoration:none}
.go{background:linear-gradient(#b5ff4a,#58c80f);color:#10240a;font-size:24px}.web{background:#2a1c45;box-shadow:inset 0 0 0 1.5px #d9b8ff59}</style></head>
<body><main><img src="${SITE}media/social/duel.webp" alt=""><b>${show}</b><a class="go" href="${app}">Open the app</a><a class="web" href="${web}">Play in browser</a></main>
<script>if (!/iPhone|iPad|iPod|Android/.test(navigator.userAgent) && !(navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent))) location.replace(${JSON.stringify(web)});</script></body></html>`;
  return new Response(html, {headers: {'content-type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', ...CORS}});
}
// what a gift may hold: amounts within reason and ids of the right shape (which ids are real is the phone's to know). Null: nothing in it
function giftOf(g) {
  if (!g || typeof g !== 'object') return null;
  const ids = (v, n) => Array.isArray(v) ? [...new Set(v.filter(x => typeof x === 'string' && /^[a-z][a-z0-9-]{0,23}$/.test(x)))].slice(0, n) : [];
  const counts = (v, hi) => { const o = {}; if (v && typeof v === 'object') for (const [k, n] of Object.entries(v).slice(0, 24)) { const q = int(n, 0, hi, 0); if (/^[a-z][a-z0-9-]{0,23}$/.test(k) && q) o[k] = q; } return o; };
  const o = {coins: int(g.coins, 0, 1000000, 0), bucks: int(g.bucks, 0, 100000, 0), skins: ids(g.skins, 32), songs: ids(g.songs, 32), cards: counts(g.cards, 999), cases: counts(g.cases, 20), pass: g.pass === true};
  for (const k of Object.keys(o)) if (!o[k] || typeof o[k] === 'object' && !Object.keys(o[k]).length) delete o[k];
  return Object.keys(o).length ? o : null;
}
const idle = a => { a.st = 'idle'; delete a.mid; delete a.side; delete a.prof; return a; };   // out of a match, keeping who it is

export class Lobby extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.rate = new WeakMap();      // ws -> {t, n}: messages in the current second
    this.peer = new WeakMap();      // ws -> the other phone's ws in its match (rebuilt from the attachments when missing)
    this.drops = new Map();         // mid + side -> timer: a dropped phone's time to come back
    this.ends = new Map();          // mid -> {end, t}: how a match ended while one of its phones was away, for when it asks
    this.sent = new WeakMap();      // ws -> the Social lists it was last sent (only changes go out)
    this.statT = 0; this.socT = 0; this.alarmT = 0;
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  // each socket's state lives in its attachment, so it survives the lobby sleeping between messages
  att(ws) { try { return ws.deserializeAttachment() || {}; } catch (err) { return {}; } }
  put(ws, a) { ws.serializeAttachment(a); }
  open() { return this.ctx.getWebSockets().filter(ws => ws.readyState === 1); }
  // is this phone still there? One that lost its signal, or was put away, can look connected for minutes: the last we heard is
  // its last ping (answered without waking the lobby), its search, or its hello
  there(ws, a) { return Date.now() < this.until(ws, a); }
  until(ws, a) {                    // when it will have been quiet for too long, unless it is heard from before then
    let p = 0; try { p = +this.ctx.getWebSocketAutoResponseTimestamp(ws) || 0; } catch (err) {}
    return Math.max(p, a.since || 0, a.t || 0) + (a.quiet || QUIET);
  }
  send(ws, m) { try { ws.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch (err) {} }

  async fetch(req) {
    if (new URL(req.url).pathname === '/stat') return Response.json(this.counts(), {headers: CORS});
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    const net = String(req.headers.get('x-lf-net') || '').slice(0, 24), g = String(req.headers.get('x-lf-geo') || '').split(',').map(Number);
    const quiet = int(req.headers.get('x-lf-quiet') || QUIET, 100, QUIET, QUIET);
    const colo = String(req.headers.get('x-lf-colo') || '').slice(0, 8) || null;
    this.put(server, Object.assign({st: 'new', t: Date.now(), net, geo: g.length === 2 && g.every(Number.isFinite) ? g : null, colo}, quiet === QUIET ? {} : {quiet}, req.headers.get('x-lf-gift') === '1' ? {tg: 1} : {}));
    return new Response(null, {status: 101, webSocket: client});
  }

  counts() {
    const seen = new Set(); let online = 0, searching = 0, playing = 0;
    for (const ws of this.open()) {
      const a = this.att(ws); if (!a.cid || seen.has(a.cid) || a.st !== 'match' && !this.there(ws, a)) continue;
      seen.add(a.cid); online++;
      if (a.st === 'search') searching++; else if (a.st === 'match') playing++;
    }
    return {online, searching, playing};
  }
  bump() {                          // tell the phones on a menu how many are online (at most about once a second)
    this.social();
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
    if (m.t === 'bye') return this.leave(ws, a, 'left', m.end);
    if (m.t === 'me') return this.me(ws, a, m);
    if (m.t === 'ask') return this.ask(ws, a, m);
    if (m.t === 'unask') return this.unask(ws, a);
    if (m.t === 'reply') return this.reply(ws, a, m);
    if (m.t === 'gift') return this.give(ws, a, m);
    if (m.t === 'took') return this.took(a, m);
  }

  hello(ws, a, m) {
    const cid = String(m.cid || ''), proto = int(m.proto, 0, 999, 0);
    if (!/^[a-z0-9]{8,40}$/i.test(cid)) return this.send(ws, {t: 'err', e: 'bad id'});
    Object.assign(a, {cid, proto, st: a.st === 'new' ? 'idle' : a.st, tk: m.tk ? 1 : 0});
    friendCode(cid).then(async code => {   // its friend code, for the Social tab (an older game simply never asks for it); then any gifts waiting for it
      const may = await this.gifter(Object.assign({}, this.att(ws), {code}));
      const b = this.att(ws); if (b.cid !== cid || ws.readyState !== 1) return;
      b.code = code; if (may) b.gift = 1; this.put(ws, b);
      this.send(ws, Object.assign({t: 'you', code}, may ? {gift: true} : {}));
      return this.deliver(ws, code);
    }).catch(err => console.error('hello', err && err.stack || err));
    // back into a match after a dropped connection
    if (typeof m.mid === 'string' && (m.side === 'a' || m.side === 'b')) {
      const key = m.mid + m.side, old = this.ctx.getWebSockets().find(o => o !== ws && (o => o.mid === m.mid && o.side === m.side && o.cid === cid)(this.att(o)));
      const other = this.open().find(o => o !== ws && (o => o.st === 'match' && o.mid === m.mid && o.side !== m.side)(this.att(o)));
      if (other && (old || this.drops.has(key))) {
        const oa = old ? this.att(old) : null, prof = oa ? oa.prof : profile(m.prof);
        if (old) { this.put(old, {st: 'replaced'}); try { old.close(1000, 'replaced'); } catch (err) {} }
        clearTimeout(this.drops.get(key)); this.drops.delete(key);
        this.put(ws, Object.assign(a, {st: 'match', mid: m.mid, side: m.side, prof}, oa && oa.card ? {card: oa.card, friends: oa.friends} : {}));
        this.peer.set(ws, other); this.peer.set(other, ws);
        const o = this.att(other);
        this.send(ws, {t: 'match', mid: m.mid, me: m.side, peer: o.side, foe: o.prof, resumed: true});
        this.send(other, {t: 'back'});
        return;
      }
      const e = this.ends.get(m.mid); this.send(ws, Object.assign({t: 'gone', why: 'ended', mid: m.mid}, e ? {end: e.end} : {}));
    }
    this.put(ws, a);
    this.send(ws, Object.assign({t: 'stat'}, this.counts()));
    this.bump();
  }

  find(ws, a, m) {
    if (a.proto !== PROTO) return this.send(ws, {t: 'err', e: 'proto', proto: PROTO});
    if (a.st === 'match') return;
    this.dropAsks(ws, a);
    Object.assign(a, {st: 'search', since: Date.now(), prof: profile(m.prof)});
    // the phone that has waited longest, of those like you (never yourself on another screen, nor one that has gone quiet)
    let best = null, ba = null;
    for (const o of this.open()) {
      if (o === ws) continue;
      const oa = this.att(o);
      if (oa.st === 'search' && !this.there(o, oa)) { this.put(o, idle(oa)); try { o.close(1001, 'quiet'); } catch (err) {} continue; }   // (if it is there after all, it reconnects and searches again)
      if (oa.st === 'search' && oa.proto === PROTO && oa.cid !== a.cid && alike(oa.prof, a.prof) && (!ba || oa.since < ba.since)) { best = o; ba = oa; }
    }
    if (!best) { this.put(ws, a); this.send(ws, {t: 'queued'}); return this.bump(); }
    this.pair(best, ba, ws, a, false);
  }
  pair(x, xa, y, ya, duel) {        // a match: x hosts ('a'), y is the guest ('b')
    const mid = rid(), d = duel ? {duel: true} : {};
    this.put(x, Object.assign(xa, {st: 'match', mid, side: 'a'}));
    this.put(y, Object.assign(ya, {st: 'match', mid, side: 'b'}));
    this.peer.set(x, y); this.peer.set(y, x);
    this.send(x, Object.assign({t: 'match', mid, me: 'a', peer: 'b', foe: ya.prof}, d));
    this.send(y, Object.assign({t: 'match', mid, me: 'b', peer: 'a', foe: xa.prof}, d));
    this.bump();
  }

  leave(ws, a, why, end) {               // this phone's match is over: the other one is told (and wins, if it's still going)
    if (a.st !== 'match') return;
    const p = this.partner(ws, a), mid = a.mid;
    this.put(ws, idle(a));
    if (!p) {                       // the other one is away: kept for it as long as it may come back
      const now = Date.now(); for (const [k, v] of this.ends) if (now - v.t > GRACE) this.ends.delete(k);
      this.ends.set(mid, {end: ENDS.includes(end) ? end : 'over', t: now});
    }
    if (p) { const pa = this.att(p); if (pa.mid === mid) { this.put(p, idle(pa)); this.send(p, {t: 'gone', why, mid}); } }
    this.bump();
  }

  webSocketClose(ws, code) {
    const a = this.att(ws);
    try { ws.close(code === 1005 || code === 1006 ? 1000 : code, 'closed'); } catch (err) {}
    this.dropAsks(ws, a, true);
    if (a.st === 'match') {         // a dropped phone: the other waits a moment for it to come back
      const p = this.partner(ws, a), key = a.mid + a.side;
      if (p) {
        this.send(p, {t: 'away'});
        clearTimeout(this.drops.get(key));
        this.drops.set(key, setTimeout(() => {
          this.drops.delete(key);
          const back = this.open().some(o => (o => o.st === 'match' && o.mid === a.mid && o.side === a.side)(this.att(o)));
          if (!back && p.readyState === 1) { const pa = this.att(p); if (pa.mid === a.mid) { this.put(p, idle(pa)); this.send(p, {t: 'gone', why: 'lost', mid: a.mid}); this.bump(); } }
        }, a.tk && this.att(p).tk ? GRACE : GRACE0));
      }
    }
    this.bump();
  }
  webSocketError(ws) { this.webSocketClose(ws, 1011); }

  // ---------- the Social tab ----------
  // the phones that have said who they are ('me'): one per player (its newest screen), with its attachment
  people() {
    const by = new Map();
    for (const ws of this.open()) { const a = this.att(ws); if (a.code && a.card && a.cid && (!by.has(a.cid) || by.get(a.cid).a.t <= a.t)) by.set(a.cid, {ws, a}); }
    return [...by.values()];
  }
  find1(code) { return code ? this.people().find(p => p.a.code === code) || null : null; }
  near(a, b) {                      // how near (nearest first), or -1: the same network, close by, the same area, the same data centre
    if (a.net && a.net === b.net) return 0;
    const d = a.geo && b.geo ? km(a.geo, b.geo) : Infinity;
    if (d <= NEAR_KM) return 1 + d;
    if (d <= AREA_KM) return 1000 + d;
    if (a.colo && a.colo === b.colo) return 2000 + Math.min(d, 20000);   // (the owner, 2026-12-17: a friend in the same room never showed)
    return -1;
  }
  busy(a) { return a.st === 'match' || a.st === 'search' || !!a.busy; }
  card(a) { return {code: a.code, name: a.card.name, icon: a.card.icon, lab: a.card.lab, skin: a.card.skin, busy: this.busy(a)}; }
  mutual(a, b) { return (a.friends || []).includes(b.code) && (b.friends || []).includes(a.code); }   // friends both ways (someone you removed isn't)
  here({ws, a}) { return a.st === 'match' || this.there(ws, a); }   // somebody to show, and to challenge: not a phone that was put away (in a match, a lost phone has GRACE)
  social() {                        // each phone's lists, sent when they change (at most every SOC_MS)
    if (this.socT) return;
    this.socT = setTimeout(() => {
      this.socT = 0;
      const all = this.people(), here = all.filter(p => this.here(p));
      this.watch(all, here);
      for (const {ws, a} of all) {
        if (a.st === 'match') continue;   // nothing during a battle: the lists go out once it's over
        const mine = new Set(a.friends || []), near = [], friends = [], fans = [];
        for (const {a: b} of here) {
          if (b.cid === a.cid) continue;
          const theirs = (b.friends || []).includes(a.code);
          if (mine.has(b.code) && theirs) friends.push(this.card(b));
          else if (theirs && !mine.has(b.code)) fans.push(this.card(b));
          const d = this.near(a, b); if (d >= 0) near.push([d, b.code, this.card(b)]);
        }
        near.sort((x, y) => x[0] - y[0] || (x[1] < y[1] ? -1 : 1));
        const m = JSON.stringify({t: 'soc', near: near.slice(0, NEAR_MAX).map(x => x[2]), friends, fans});
        if (this.sent.get(ws) !== m) { this.sent.set(ws, m); this.send(ws, m); }
      }
    }, SOC_MS);
  }
  // a phone goes quiet without a word, and pings don't wake the lobby: it looks again when the first of those on the lists could have
  // (never with fewer than two phones: there is nobody to tell)
  watch(all, here) {
    const t = Math.min(...here.filter(p => p.a.st !== 'match').map(p => this.until(p.ws, p.a))) + 250, now = Date.now();
    if (all.length < 2 || !Number.isFinite(t) || this.alarmT > now && this.alarmT <= t) return;
    this.alarmT = t; this.ctx.storage.setAlarm(t);
  }
  alarm() { this.alarmT = 0; this.social(); }
  me(ws, a, m) {
    if (!a.code) return;
    const c = profile(m.card);
    a.card = {name: c.name, icon: c.icon, lab: c.lab, cele: c.cele, skin: c.skin};
    a.friends = Array.isArray(m.friends) ? [...new Set(m.friends.filter(isCode))].filter(c => c !== a.code).slice(0, FRIENDS_MAX) : [];
    a.busy = !!m.busy; a.t = Date.now();   // (heard from: back on the lists at once, if it had been put away)
    this.put(ws, a);
    if (this.busy(a)) this.dropAsks(ws, a);
    this.bump();
  }
  ask(ws, a, m) {                   // a challenge, to a player near you or a friend
    if (!a.card || a.st === 'match') return;
    const now = Date.now(); a.asks = (a.asks || []).filter(t => now - t < 60000);
    if (a.asks.length >= ASKS) return this.send(ws, {t: 'err', e: 'slow', to: m.to});
    a.asks.push(now); this.put(ws, a);
    const t = this.find1(m.to);
    if (!t || t.a.cid === a.cid || !this.here(t)) return this.send(ws, {t: 'err', e: 'gone', to: m.to});
    if (!(this.near(a, t.a) >= 0 || this.mutual(a, t.a))) return this.send(ws, {t: 'err', e: 'gone', to: m.to});
    if (this.busy(t.a) || this.busy(a) || t.a.proto !== a.proto) return this.send(ws, {t: 'err', e: 'busy', to: m.to});   // (nor one whose game can't duel this one's: PROTO)
    if (a.ask && a.ask !== t.a.code) this.unask(ws, a);
    if (t.a.ask === a.code) return this.duel(t.ws, t.a, ws, a);   // they had asked you too: straight into the duel
    a.ask = t.a.code; this.put(ws, a);
    this.send(t.ws, {t: 'asked', from: this.card(a)});
  }
  unask(ws, a) {
    if (!a.ask) return;
    const t = this.find1(a.ask);
    if (t) this.send(t.ws, {t: 'unasked', from: a.code});
    delete a.ask; this.put(ws, a);
  }
  reply(ws, a, m) {
    const s = this.find1(m.to);
    if (!s || s.a.ask !== a.code) return this.send(ws, {t: 'err', e: 'gone', to: m.to});
    if (!m.yes) { delete s.a.ask; this.put(s.ws, s.a); return this.send(s.ws, {t: 'reply', from: a.code, yes: false}); }
    if (this.busy(s.a) || a.st === 'match' || a.st === 'search') return this.send(ws, {t: 'err', e: 'busy', to: m.to});
    this.duel(s.ws, s.a, ws, a);
  }
  duel(x, xa, y, ya) {              // a friendly duel: the one who asked hosts
    for (const wa of [xa, ya]) {    // any other challenge either of them made, or had waiting, is off
      const other = wa === xa ? ya.code : xa.code;
      if (wa.ask && wa.ask !== other) { const t = this.find1(wa.ask); if (t) this.send(t.ws, {t: 'unasked', from: wa.code}); }
      delete wa.ask;
      for (const {ws: o, a: oa} of this.people()) if (o !== x && o !== y && oa.ask === wa.code) { delete oa.ask; this.put(o, oa); this.send(o, {t: 'reply', from: wa.code, yes: false}); }
    }
    xa.prof = profile(xa.card); ya.prof = profile(ya.card); xa.busy = ya.busy = false;
    this.pair(x, xa, y, ya, true);
  }
  // ---------- gifts ----------
  async gifter(a) {                 // may this phone send gifts? Its code is one of GIFTERS, and it is the phone that code was first seen on
    if (a.tg && this.env.LF_TEST === '1') return true;
    const list = String(this.env.GIFTERS || '').toUpperCase().split(/[^0-9A-Z]+/).filter(isCode);
    if (!a.code || !list.includes(a.code)) return false;
    const k = 'gifter:' + a.code, me = await hash('lf-gifter:' + a.cid, 16), was = await this.ctx.storage.get(k);
    if (!was) { await this.ctx.storage.put(k, me); return true; }
    return was === me;
  }
  async waiting(code) {             // the gifts waiting for this player, but not ones too old
    const all = (await this.ctx.storage.get('gifts:' + code)) || [], now = Date.now();
    return all.filter(x => now - x.t < GIFT_DAYS * 86400000);
  }
  async deliver(ws, code) {
    const list = await this.waiting(code);
    for (const x of list) this.send(ws, {t: 'gift', id: x.id, from: x.from, g: x.g});
  }
  async give(ws, a, m) {
    const to = String(m.to || ''), g = giftOf(m.g);
    if (!a.code || !a.gift || !isCode(to) || to === a.code || !g) return this.send(ws, {t: 'err', e: 'gift', to});
    const now = Date.now(); a.gifts = (a.gifts || []).filter(t => now - t < 60000);
    if (a.gifts.length >= 20) return this.send(ws, {t: 'err', e: 'gift', to});
    a.gifts.push(now); this.put(ws, a);
    const list = await this.waiting(to);
    if (list.length >= GIFTS_MAX) return this.send(ws, {t: 'err', e: 'gift', to});
    const card = a.card || {}, x = {id: 'g' + now.toString(36) + rid(), t: now, from: {name: card.name || 'Researcher', skin: card.skin || ''}, g};
    list.push(x); await this.ctx.storage.put('gifts:' + to, list);
    for (const o of this.open()) if (this.att(o).code === to) this.send(o, {t: 'gift', id: x.id, from: x.from, g});   // there now: it comes at once
    this.send(ws, {t: 'gave', to, id: x.id});
  }
  async took(a, m) {
    if (!a.code || typeof m.id !== 'string') return;
    const k = 'gifts:' + a.code, list = (await this.ctx.storage.get(k)) || [], left = list.filter(x => x.id !== m.id);
    if (left.length === list.length) return;
    if (left.length) await this.ctx.storage.put(k, left); else await this.ctx.storage.delete(k);
  }

  dropAsks(ws, a, gone) {           // this phone can't duel now (a battle, a search, or it's gone): its challenges, both ways, are off
    if (a.ask) {
      const t = this.find1(a.ask);
      if (t) this.send(t.ws, {t: 'unasked', from: a.code});
      delete a.ask;
      if (!gone) this.put(ws, a);
    }
    if (!a.code) return;
    for (const {ws: o, a: oa} of this.people()) if (o !== ws && oa.ask === a.code) { delete oa.ask; this.put(o, oa); this.send(o, {t: 'reply', from: a.code, yes: false}); }
  }
}
