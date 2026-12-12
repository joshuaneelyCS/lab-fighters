// The iPhone app's game updates (made here, checked by ios/App/App/WebUpdateCore.swift):
// - the pack: all of the game's files in one download. Raw DEFLATE of "LFPACK1\n", a JSON list [[path, bytes], ...]
//   on one line, "\n", then every file's bytes one after another.
// - update.json: {"manifest": base64 of the manifest's JSON, "signature": base64 of its Ed25519 signature}. The
//   manifest says which version, its time, the runtime (native code) it's made for, and the pack's name, size and
//   SHA-256. Only the owner's private key makes a signature the app accepts.
// tests/web-update.test.mjs checks that this and the Swift side agree.
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import crypto from 'crypto';

const files = dir => {
  const out = [];
  const walk = rel => {
    for (const f of fs.readdirSync(path.join(dir, rel), {withFileTypes: true}).sort((a, b) => a.name < b.name ? -1 : 1)) {
      const r = rel ? rel + '/' + f.name : f.name;
      if (f.name.startsWith('.')) continue;
      if (f.isDirectory()) walk(r); else if (f.isFile()) out.push(r);
    }
  };
  walk('');
  return out;
};

export function pack(dir) {
  const list = files(dir), bufs = list.map(p => fs.readFileSync(path.join(dir, p)));
  if (!list.includes('index.html')) throw new Error(dir + ': no index.html');
  const bad = list.find(p => !/^[A-Za-z0-9_][A-Za-z0-9._-]*(\/[A-Za-z0-9_][A-Za-z0-9._-]*)*$/.test(p) || p.length > 240);
  if (bad) throw new Error('a file name the app would refuse: ' + bad);
  const head = Buffer.from('LFPACK1\n' + JSON.stringify(list.map((p, i) => [p, bufs[i].length])) + '\n');
  return zlib.deflateRawSync(Buffer.concat([head, ...bufs]), {level: 9});
}

export function unpack(buf) {        // the reverse, for tests: Map path -> Buffer
  const raw = zlib.inflateRawSync(buf), nl = raw.indexOf(10, 8);
  if (raw.subarray(0, 8).toString() !== 'LFPACK1\n') throw new Error('not a pack');
  let at = nl + 1;
  const out = new Map();
  for (const [p, n] of JSON.parse(raw.subarray(8, nl).toString())) { out.set(p, raw.subarray(at, at + n)); at += n; }
  if (at !== raw.length) throw new Error('pack length');
  return out;
}

export const sha256 = buf => crypto.createHash('sha256').update(buf).digest('hex');

export function manifest({version, time, runtime, buf, built = new Date().toISOString()}) {
  if (!/^[0-9a-z][0-9a-z-]{5,47}$/.test(version)) throw new Error('bad version: ' + version);
  return {v: 1, version, time, runtime, file: `web-${version}.lfpack`, size: buf.length, sha256: sha256(buf), built};
}

export function sign(m, privateKeyPem) {
  const bytes = Buffer.from(JSON.stringify(m));
  const sig = crypto.sign(null, bytes, crypto.createPrivateKey(privateKeyPem));
  return JSON.stringify({manifest: bytes.toString('base64'), signature: sig.toString('base64')}) + '\n';
}

export const publicKeyOf = privateKeyPem =>
  Buffer.from(crypto.createPublicKey(crypto.createPrivateKey(privateKeyPem)).export({format: 'jwk'}).x, 'base64url').toString('base64');

export function verify(envelope, publicKeyB64) {      // the app's check, in JavaScript, for tests
  const e = JSON.parse(envelope), bytes = Buffer.from(e.manifest, 'base64');
  const key = crypto.createPublicKey({key: {kty: 'OKP', crv: 'Ed25519', x: Buffer.from(publicKeyB64, 'base64').toString('base64url')}, format: 'jwk'});
  if (!crypto.verify(null, bytes, key, Buffer.from(e.signature, 'base64'))) throw new Error('bad signature');
  return JSON.parse(bytes.toString());
}

export function newKey() {          // a fresh signing key: {privatePem, publicB64}
  const {privateKey} = crypto.generateKeyPairSync('ed25519');
  const privatePem = privateKey.export({format: 'pem', type: 'pkcs8'});
  return {privatePem, publicB64: publicKeyOf(privatePem)};
}
