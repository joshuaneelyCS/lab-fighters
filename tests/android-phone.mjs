// An Android phone for the tests: an emulator of our own with no window (started if it isn't running, and left running for the next test
// unless LF_EMU_STOP is set), and the game's page in the app on it, through the web view's own debugging (debug builds only).
import { execFileSync, spawn } from 'child_process';
import path from 'path';
import os from 'os';
import fs from 'fs';
import WebSocket from 'ws';
import { androidEnv } from '../tools/app/ship-android.mjs';

export const APP = 'com.joshuaneely.labfighters';
const env = androidEnv(), SDK = env.ANDROID_HOME, PORT = 5580, SERIAL = 'emulator-' + PORT, AVD = 'lf-test', ADB = path.join(SDK, 'platform-tools/adb');
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export const until = async (f, ms, every = 250) => { const t = Date.now(); for (;;) { let v; try { v = await f(); } catch (e) { v = null; } if (v) return v; if (Date.now() - t > ms) return v; await sleep(every); } };
export const adb = (...a) => execFileSync(ADB, ['-s', SERIAL, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20 }).trim();
export const shell = (...a) => adb('shell', ...a);

export async function boot() {
  const up = () => { try { return shell('getprop', 'sys.boot_completed') === '1'; } catch (e) { return false; } };
  if (!up()) {
    if (!fs.existsSync(path.join(os.homedir(), `.android/avd/${AVD}.avd`))) {
      const img = 'system-images;android-36;google_apis;' + (process.arch === 'arm64' ? 'arm64-v8a' : 'x86_64');
      execFileSync(path.join(SDK, 'cmdline-tools/latest/bin/avdmanager'), ['create', 'avd', '-n', AVD, '-k', img, '-d', 'pixel_8'], { env, input: 'no\n', stdio: ['pipe', 'pipe', 'pipe'] });
    }
    console.log('starting the emulator, with no window…');
    spawn(path.join(SDK, 'emulator/emulator'), ['-avd', AVD, '-no-window', '-no-audio', '-no-boot-anim', '-no-snapshot', '-memory', '6144', '-gpu', 'host', '-port', String(PORT)], { env, detached: true, stdio: 'ignore' }).unref();
    if (!await until(up, 180000, 1000)) throw new Error('the emulator did not start');
  }
  shell('settings', 'put', 'secure', 'immersive_mode_confirmations', 'confirmed');   // (Android's "Viewing full screen", once a phone)
  shell('input', 'keyevent', 'KEYCODE_WAKEUP'); shell('wm', 'dismiss-keyguard');
}
export const stop = () => { if (process.env.LF_EMU_STOP) try { adb('emu', 'kill'); } catch (e) {} };

// the app: opened as a tap on its icon does (extras: what a debug build may be told), closed, its settings files
export const open = (extras = {}, ...more) => shell('am', 'start', '-W', '-n', `${APP}/.MainActivity`, ...Object.entries(extras).flatMap(([k, v]) => ['--es', k, `'${v}'`]), ...more);
export const close = () => shell('am', 'force-stop', APP);
export const pref = (file, k) => { try { const m = adb('exec-out', 'run-as', APP, 'cat', `shared_prefs/${file}.xml`).match(new RegExp(`name="${k.replace(/\./g, '\\.')}">([^<]*)<`)); return m ? m[1] : null; } catch (e) { return null; } };
export const files = dir => { try { return adb('exec-out', 'run-as', APP, 'ls', '-A', dir).split(/\s+/).filter(Boolean); } catch (e) { return []; } };
export const pid = () => { try { return shell('pidof', APP); } catch (e) { return ''; } };
export function shot(to) { fs.writeFileSync(to, execFileSync(ADB, ['-s', SERIAL, 'exec-out', 'screencap', '-p'], { maxBuffer: 64 << 20 })); }

// the game's page: run(code) gives back what the code comes to; said: everything it prints
let port = 9400;
export async function page(ms = 20000) {   // (tried again if the page goes just then: a reload, a crash)
  const t0 = Date.now(); for (;;) try { return await connect(ms); } catch (e) { if (Date.now() - t0 > ms) throw e; await sleep(300); }
}
async function connect(ms) {
  const p = await until(pid, ms); if (!p) throw new Error('the app is not running');
  const at = ++port; adb('forward', `tcp:${at}`, `localabstract:webview_devtools_remote_${p}`);
  const t = await until(async () => (await (await fetch(`http://127.0.0.1:${at}/json`)).json()).find(x => x.type === 'page' && x.url.startsWith('https://localhost')), ms, 100);
  if (!t) throw new Error('no page in the app');
  const ws = new WebSocket(t.webSocketDebuggerUrl, { perMessageDeflate: false }), wait = new Map(), said = []; let n = 0, shut = false;
  await new Promise((ok, no) => { ws.once('open', ok); ws.once('error', no); });
  const end = () => { shut = true; for (const w of wait.values()) w({ error: { message: 'the page went' } }); wait.clear(); };
  ws.on('close', end); ws.on('error', end);
  ws.on('message', d => { const m = JSON.parse(d); if (m.id) { const w = wait.get(m.id); wait.delete(m.id); if (w) w(m); }
    else if (m.method === 'Runtime.consoleAPICalled') said.push(m.params.args.map(a => a.value ?? a.description ?? '').join(' '));
    else if (m.method === 'Runtime.exceptionThrown') said.push('EXCEPTION ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text)); });
  const send = (method, params = {}) => new Promise((ok, no) => { if (shut) return no(new Error('the page went')); const id = ++n; wait.set(id, m => m.error ? no(new Error(m.error.message)) : ok(m.result)); ws.send(JSON.stringify({ id, method, params })); });
  await send('Runtime.enable');
  const run = async (f, ...a) => {
    const r = await send('Runtime.evaluate', { expression: typeof f === 'function' ? `(${f})(${a.map(x => JSON.stringify(x)).join(',')})` : f, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  return { run, said, send, until: (f, ms2 = 15000, ...a) => until(() => run(f, ...a), ms2), done: () => { ws.close(); try { adb('forward', '--remove', `tcp:${at}`); } catch (e) {} } };
}
