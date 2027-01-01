// The clock for the apps' daily update: starts "App web bundle" (app-web.yml) at 4 in the morning, Mountain time, on the minute.
//
// GitHub starts a scheduled Action whenever it has room. From 2026-12-24 to 2027-01-01 the one set for 4 am started between 9:47 am
// and 2:24 pm, every day. So app-update-clock.yml asks for this twice an hour, and it doesn't matter how late each one comes:
//   - the first to start in the 5 hours before 4 am stays until 4:00 and then starts the update; the others see it and stop
//   - if none was there at 4:00, the next one to start sends the update at once
//   - once the update has gone out (or was sent by hand) after 4 am, the rest of the day's do nothing
// One update a day stays the rule: app-web.yml itself still sends nothing if the game hasn't changed.
// Test: node tests/app-update-clock.test.mjs
import { pathToFileURL } from 'url';

const ZONE = 'America/Denver', HOUR = 4;
export const STAY = 5 * 3600e3;      // how long before 4:00 one may wait; GitHub ends any job after 6 hours
const TRIES = 3;                     // a failed update is tried this often in a day, not all day long

// 4:00 in the zone, `days` from the day it is there at `now`, in ms (right through summer time too: that changes at 2:00)
const THERE = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
function four(now, days) {
  const at = (ms) => Object.fromEntries(THERE.formatToParts(ms).map((p) => [p.type, +p.value]));
  const ahead = (ms) => { const p = at(ms); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000; };
  const d = at(now), wall = Date.UTC(d.year, d.month - 1, d.day + days, HOUR);
  return wall - ahead(wall - ahead(wall));
}
export const lastFour = (now) => { const t = four(now, 0); return t <= now ? t : four(now, -1); };
export const nextFour = (now) => { const t = four(now, 0); return t > now ? t : four(now, 1); };

// What to do now. `updates`: app-web.yml's runs on the branch; `clocks`: this clock's own runs; `me`: this run's id.
export function plan({ now, updates, clocks, me }) {
  const next = nextFour(now);
  if (next - now <= STAY) {
    const other = clocks.find((r) => r.id < me && r.event === 'schedule' && r.status === 'in_progress');
    return other ? { do: 'nothing', why: `run ${other.id} is waiting for 4:00 already` } : { do: 'wait', until: next, why: 'the first one here before 4:00' };
  }
  const today = updates.filter((r) => Date.parse(r.created_at) >= lastFour(now));
  // still going, passed, or stopped by somebody on purpose: today's is done
  const done = today.find((r) => r.status !== 'completed' || r.conclusion === 'success' || r.conclusion === 'cancelled');
  if (done) return { do: 'nothing', why: `today's update ran at ${done.created_at}` };
  if (today.length >= TRIES) return { do: 'nothing', why: `today's update failed ${today.length} times; it needs a look` };
  return { do: 'send', why: today.length ? "today's update failed, so once more" : "today's update hasn't gone out yet" };
}

export async function main({ env = process.env, fetch = globalThis.fetch, now = Date.now, sleep = (ms) => new Promise((r) => setTimeout(r, ms)), log = console.log } = {}) {
  const ref = env.CLOCK_REF || 'main', me = +env.GITHUB_RUN_ID;
  const api = async (path, body, tries = 3) => {
    const again = async (why) => { if (tries < 2) throw new Error(why); log(`${why}; trying again`); await sleep(20e3); return api(path, body, tries - 1); };
    let r; try { r = await fetch(`${env.GITHUB_API_URL}/repos/${env.GITHUB_REPOSITORY}/actions/workflows/${path}`, {
      method: body ? 'POST' : 'GET', body: body && JSON.stringify(body),
      headers: { authorization: `Bearer ${env.GH_TOKEN}`, accept: 'application/vnd.github+json' },
    }); } catch (e) { return again(`no answer to ${path} (${e.message})`); }
    if (r.status >= 500) return again(`GitHub said ${r.status} to ${path}`);
    if (!r.ok) throw new Error(`GitHub said ${r.status} to ${path}: ${await r.text()}`);
    return r.status === 204 ? null : r.json().catch(() => null);
  };
  const runs = async (file, more = '') => (await api(`${file}/runs?per_page=30${more}`)).workflow_runs;
  const look = async () => plan({ now: now(), me, updates: await runs('app-web.yml', `&branch=${encodeURIComponent(ref)}`), clocks: await runs('app-update-clock.yml') });

  let p = await look();
  log(`${new Date(now()).toISOString()}  ${p.do}: ${p.why}`);
  if (p.do === 'wait') {
    log(`waiting until ${new Date(p.until).toISOString()}`);
    while (now() < p.until) await sleep(Math.min(p.until - now(), 10 * 60e3));
    p = await look();       // somebody may have sent it by hand as the clock struck
    log(`${new Date(now()).toISOString()}  ${p.do}: ${p.why}`);
  }
  if (p.do !== 'send') return p.do;
  await api('app-web.yml/dispatches', { ref });
  log(`${new Date(now()).toISOString()}  the update is started`);
  return 'sent';
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
