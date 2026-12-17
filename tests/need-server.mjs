// The online tests need the matchmaking server running on this machine. Without one they used to fail check by check, as if the
// game were broken; this says what is missing before anything is tested, and stops (exit code 2: not tested, rather than failed).
export async function needServer(ws) {
  const at = ws.replace(/^ws/, 'http').replace(/\/ws(\?.*)?$/, '') + '/stat';
  try { const r = await fetch(at, { signal: AbortSignal.timeout(20000) }); if (r.ok && 'online' in await r.json()) return; } catch {}
  console.log(`NOT TESTED: no matchmaking server at ${ws}. Start one with: npm run server:dev (or give another's address as the first argument)`);
  process.exit(2);
}
