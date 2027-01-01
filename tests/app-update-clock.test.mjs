// The apps' daily update goes out at 4 in the morning, Mountain time, once (.github/app-update-clock.mjs), however late GitHub starts
// its clock. First what it decides, then whole days with a made-up GitHub: nothing here reaches the real one.
// Usage: node tests/app-update-clock.test.mjs
import fs from 'fs';
import { lastFour, nextFour, plan, main, STAY } from '../.github/app-update-clock.mjs';

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info !== '' ? '  — ' + (typeof info === 'string' ? info : JSON.stringify(info)) : ''}`); };
const T = (s) => Date.parse(s), iso = (ms) => new Date(ms).toISOString(), H = 3600e3;

// ---------- 4:00 in the mountains ----------
check('winter: 4:00 is 11:00 UTC', iso(nextFour(T('2027-01-02T05:00:00Z'))) === '2027-01-02T11:00:00.000Z', iso(nextFour(T('2027-01-02T05:00:00Z'))));
check('summer: 4:00 is 10:00 UTC', iso(nextFour(T('2027-07-02T05:00:00Z'))) === '2027-07-02T10:00:00.000Z', iso(nextFour(T('2027-07-02T05:00:00Z'))));
check('the night summer time starts', iso(nextFour(T('2027-03-14T06:00:00Z'))) === '2027-03-14T10:00:00.000Z', iso(nextFour(T('2027-03-14T06:00:00Z'))));
check('the night it ends', iso(nextFour(T('2027-11-07T06:00:00Z'))) === '2027-11-07T11:00:00.000Z', iso(nextFour(T('2027-11-07T06:00:00Z'))));
check('at 4:00 itself, this is the day and the next is tomorrow', lastFour(T('2027-01-02T11:00:00Z')) === T('2027-01-02T11:00:00Z') && nextFour(T('2027-01-02T11:00:00Z')) === T('2027-01-03T11:00:00Z'));
check('over new year', lastFour(T('2027-01-01T05:00:00Z')) === T('2026-12-31T11:00:00Z') && nextFour(T('2026-12-31T20:00:00Z')) === T('2027-01-01T11:00:00Z'));
let odd = 0; for (let t = T('2027-01-01T00:07:00Z'); t < T('2028-01-02T00:00:00Z'); t += 37 * 60e3) { const a = lastFour(t), b = nextFour(t), d = (b - a) / H; if (!(a <= t && t < b && d >= 23 && d <= 25)) odd++; }
check('every half hour of a year lies between one 4:00 and the next', odd === 0, odd);

// ---------- what one of them does ----------
const up = (created_at, conclusion = 'success', status = 'completed') => ({ created_at, conclusion, status });
const at = (s, updates = [], clocks = [], me = 50) => plan({ now: T(s), updates, clocks, me }).do;
const waiting = { id: 40, event: 'schedule', status: 'in_progress' };
check('2 in the morning: waits', at('2027-01-02T09:00:00Z') === 'wait');
check('2 in the morning with one waiting already: nothing', at('2027-01-02T09:00:00Z', [], [waiting]) === 'nothing');
check('two that start together: the earlier one waits', at('2027-01-02T09:00:00Z', [], [{ ...waiting, id: 60 }]) === 'wait');
check('7 in the morning and nothing has gone out: sends', at('2027-01-02T14:00:00Z', [up('2027-01-01T18:00:00Z')]) === 'send');
check('7 in the morning and it went out at 4: nothing', at('2027-01-02T14:00:00Z', [up('2027-01-02T11:00:04Z')]) === 'nothing');
check('sent by hand at 9: nothing more that day', at('2027-01-02T20:00:00Z', [up('2027-01-02T16:00:00Z')]) === 'nothing');
check('still being sent: nothing', at('2027-01-02T11:20:00Z', [up('2027-01-02T11:00:04Z', null, 'in_progress')]) === 'nothing');
check('stopped by hand: stays stopped', at('2027-01-02T14:00:00Z', [up('2027-01-02T11:00:04Z', 'cancelled')]) === 'nothing');
check('it failed: once more', at('2027-01-02T12:00:00Z', [up('2027-01-02T11:00:04Z', 'failure')]) === 'send');
check('it failed three times: leaves it', at('2027-01-02T15:00:00Z', [1, 2, 3].map((h) => up(`2027-01-02T1${h}:00:04Z`, 'failure'))) === 'nothing');
check('half past eleven at night, today\'s missed: waits for 4:00, not twice in one night', at('2027-01-02T06:30:00Z') === 'wait');

// ---------- whole days, GitHub as late as it likes ----------
// each clock starts when it is told, sleeps on a made-up clock, and the update takes 30 seconds
async function days(starts, { down = [], dispatchFails = 0 } = {}) {
  let now = 0, id = 100; const updates = [up('2027-01-01T18:45:54Z')], clocks = [], wake = [], sent = [];
  const fetch = async (url, o) => {
    if (down.some(([a, b]) => now >= a && now < b)) return { ok: false, status: 502, text: async () => 'down' };
    if (o.method === 'POST') { if (dispatchFails-- > 0) return { ok: false, status: 403, text: async () => 'no' }; sent.push(now); const r = { id: id++, created_at: iso(now), status: 'in_progress', conclusion: null }; updates.unshift(r); wake.push([now + 30e3, () => { r.status = 'completed'; r.conclusion = 'success'; }]); return { ok: true, status: 204 }; }
    return { ok: true, status: 200, json: async () => ({ workflow_runs: structuredClone(url.includes('app-web.yml') ? updates : clocks).slice(0, 30) }) };
  };
  const sleep = (ms) => new Promise((r) => wake.push([now + ms, r]));
  for (const s of starts) wake.push([s, () => {
    const r = { id: id++, event: 'schedule', status: 'in_progress' }; clocks.unshift(r);
    main({ env: { GITHUB_RUN_ID: r.id, GITHUB_API_URL: 'https://github.invalid', GITHUB_REPOSITORY: 'o/r', GH_TOKEN: 't' }, fetch, now: () => now, sleep, log: () => {} })
      .catch(() => { r.failed = true; }).finally(() => { r.status = 'completed'; });
  }]);
  while (wake.length) { wake.sort((a, b) => a[0] - b[0]); const [t, go] = wake.shift(); now = Math.max(now, t); go(); for (let i = 0; i < 40; i++) await null; await new Promise((r) => setImmediate(r)); }
  return { sent: sent.map(iso), failed: clocks.filter((c) => c.failed).length };
}
const D0 = T('2027-01-02T00:23:00Z'), asked = (d) => Array.from({ length: d * 48 }, (_, i) => D0 + i * H / 2);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const fourUTC = (l) => l.every((s) => s.slice(11, 16) === '11:00');

let r = await days(asked(3));
check('every clock on time: three days, three updates, all at 4:00', r.sent.length === 3 && fourUTC(r.sent), r.sent);
r = await days(asked(4).map((t) => t + 6 * H + rnd() * 8 * H));
check('each 6 to 14 hours late: still one a day at 4:00', r.sent.length >= 4 && fourUTC(r.sent), r.sent);
let late = [], first = [], twice = 0, days_ = 0;
for (let k = 0; k < 60; k++) {
  const l = (await days(asked(8).filter(() => rnd() > 0.5).map((t) => t + 6 * H + rnd() * 8 * H))).sent;
  const mins = l.map((s) => Math.round((T(s) - lastFour(T(s))) / 60e3));
  days_ += l.length; first.push(mins[0]); late.push(...mins.slice(1).filter((m) => m)); twice += l.length - new Set(l.map((s) => lastFour(T(s)))).size;
}
check('half of them never start, the rest 6 to 14 hours late: 60 weeks, never twice a day', twice === 0, { updates: days_ });
check('  and at 4:00 on nearly every day', late.length / (days_ - first.length) < 0.02, `${late.length} of ${days_ - first.length} late${late.length ? `, by ${late.join(', ')} minutes` : ''}`);
// the night after it is switched on, the clocks asked for that evening are all there is
console.log(`      (the very first night: ${first.filter((m) => m).length} of ${first.length} late, by ${Math.max(...first)} minutes at most)`);
r = await days([T('2027-01-02T14:40:00Z'), T('2027-01-02T15:40:00Z'), T('2027-01-02T19:00:00Z')]);
check('none there at 4:00: the first one after sends it, once', r.sent.length === 1 && r.sent[0].startsWith('2027-01-02T14:40'), r.sent);
r = await days([T('2027-01-02T09:00:00Z'), T('2027-01-02T12:00:00Z')], { down: [[T('2027-01-02T10:59:00Z'), T('2027-01-02T11:30:00Z')]] });
check('GitHub is down at 4:00: the next one sends it', r.sent.length === 1 && r.sent[0].startsWith('2027-01-02T12:00') && r.failed === 1, r);
r = await days([T('2027-01-02T09:00:00Z')], { down: [[T('2027-01-02T11:00:00Z'), T('2027-01-02T11:00:30Z')]] });
check('a hiccup of half a minute at 4:00: tries again by itself', r.sent.length === 1 && r.failed === 0, r);
r = await days([T('2027-01-02T09:00:00Z')], { dispatchFails: 1 });
check('GitHub won\'t start the update: the clock fails out loud', r.sent.length === 0 && r.failed === 1, r);

// ---------- the two Actions ----------
const yml = (f) => fs.readFileSync(new URL(`../.github/workflows/${f}`, import.meta.url), 'utf8'), live = (s) => s.split('\n').filter((l) => !/^\s*#/.test(l)).join('\n');
const web = live(yml('app-web.yml')), clock = live(yml('app-update-clock.yml'));
check('the update can be started, and has no late schedule of its own', /workflow_dispatch:/.test(web) && !/schedule:/.test(web));
check('the clock runs twice an hour and may start Actions', /cron: '\d+,\d+ \* \* \* \*'/.test(clock) && /actions: write/.test(clock));
check('the clock has time to wait, inside GitHub\'s 6 hours', (() => { const m = +/timeout-minutes: (\d+)/.exec(clock)[1]; return m * 60e3 > STAY + 10 * 60e3 && m < 360; })());
check('the clock never touches the signing key', !/LF_UPDATE_KEY/.test(clock));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
