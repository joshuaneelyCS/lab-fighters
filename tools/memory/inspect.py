# Asks Safari in a hidden simulator (tools/memory/sim.mjs --hold) what the page is made of, through its Web Inspector's socket. No window.
#   python3 tools/memory/inspect.py <simulator id> layers          every layer with a picture of its own, biggest first, and why it is one
#   python3 tools/memory/inspect.py <simulator id> eval "<js>"     a value out of the page
#   python3 tools/memory/inspect.py <simulator id> gc              tidy up now (the garbage a page is slow to give back)
#   python3 tools/memory/inspect.py <simulator id> heap            live objects by class, count and MB
import sys, socket, struct, plistlib, uuid, json, subprocess, time, collections
U, WHAT = sys.argv[1], sys.argv[2]
env = subprocess.run(['xcrun', 'simctl', 'getenv', U, 'RWI_LISTEN_SOCKET'], capture_output=True, text=True).stdout.strip()
S = socket.socket(socket.AF_UNIX); S.connect(env); S.settimeout(60); CON, SND = str(uuid.uuid4()).upper(), str(uuid.uuid4()).upper(); buf = b''
def send(sel, **a):
    d = plistlib.dumps({'__selector': sel, '__argument': {'WIRConnectionIdentifierKey': CON, **a}}, fmt=plistlib.FMT_BINARY); S.sendall(struct.pack('>I', len(d)) + d)
def recv():
    global buf
    while len(buf) < 4 or len(buf) < 4 + struct.unpack('>I', buf[:4])[0]:
        b = S.recv(1 << 20)
        if not b: raise SystemExit('the inspector closed')
        buf += b
    n = struct.unpack('>I', buf[:4])[0]; d = plistlib.loads(buf[4:4 + n]); buf = buf[4 + n:]; return d['__selector'], d.get('__argument', {})
def find():
    send('_rpc_reportIdentifier:'); send('_rpc_getConnectedApplications:'); end = time.time() + 25; asked = set()
    while time.time() < end:
        sel, a = recv(); apps = {}
        if 'ConnectedApplicationList' in sel: apps = a.get('WIRApplicationDictionaryKey', {})
        elif 'applicationConnected' in sel or 'applicationUpdated' in sel: apps = {a['WIRApplicationIdentifierKey']: a}
        elif 'SentListing' in sel:
            for p in a['WIRListingKey'].values():
                if 'localhost' in p.get('WIRURLKey', '') or 'capacitor' in p.get('WIRURLKey', ''): return a['WIRApplicationIdentifierKey'], p['WIRPageIdentifierKey']
        for i in apps:
            if i not in asked: asked.add(i); send('_rpc_forwardGetListing:', WIRApplicationIdentifierKey=i)
    raise SystemExit('no page of the game found')
APP, PAGE = find(); send('_rpc_forwardSocketSetup:', WIRApplicationIdentifierKey=APP, WIRPageIdentifierKey=PAGE, WIRSenderKey=SND, WIRAutomaticallyPause=False); target, N, back = None, 0, {}
def pump():
    global target
    sel, a = recv()
    if 'SentData' not in sel: return
    m = json.loads(a['WIRMessageDataKey'])
    if m.get('method') == 'Target.targetCreated' and m['params']['targetInfo']['type'] == 'page': target = m['params']['targetInfo']['targetId']
    elif m.get('method') == 'Target.dispatchMessageFromTarget':
        r = json.loads(m['params']['message'])
        if 'id' in r: back[r['id']] = r
def raw(o): send('_rpc_forwardSocketData:', WIRApplicationIdentifierKey=APP, WIRPageIdentifierKey=PAGE, WIRSenderKey=SND, WIRSocketDataKey=json.dumps(o).encode())
while not target: pump()
def ask(method, **p):
    global N
    N += 1; me = N; raw({'id': 10000 + me, 'method': 'Target.sendMessageToTarget', 'params': {'targetId': target, 'message': json.dumps({'id': me, 'method': method, 'params': p})}})
    while me not in back: pump()
    r = back.pop(me)
    if 'error' in r: raise SystemExit(method + ': ' + json.dumps(r['error']))
    return r['result']
def ev(js): return ask('Runtime.evaluate', expression=js, returnByValue=True)['result'].get('value')
if WHAT == 'eval': print(json.dumps(ev(sys.argv[3]), indent=1) if len(sys.argv) > 4 else ev(sys.argv[3]))
elif WHAT == 'gc': ask('Heap.enable'); ask('Heap.gc'); print('done')
elif WHAT == 'layers':
    ask('LayerTree.enable'); root = ask('DOM.getDocument')['root']['nodeId']; L = ask('LayerTree.layersForNode', nodeId=root)['layers']; L.sort(key=lambda l: -l.get('memory', 0)); print(len(L), 'layers', round(sum(l.get('memory', 0) for l in L) / 1048576), 'MB')
    for l in L[:int(sys.argv[3]) if len(sys.argv) > 3 else 45]:
        if l.get('memory', 0) < 200000: continue
        at = {}
        try: at = ask('DOM.resolveNode', nodeId=l['nodeId'], objectGroup='x')['object']
        except SystemExit: pass
        name = at.get('description', '?')
        try: why = [k for k, v in ask('LayerTree.reasonsForCompositingLayer', layerId=l['layerId'])['compositingReasons'].items() if v]
        except SystemExit: why = []
        b = l['bounds']; print('%6.1f MB %5dx%-5d at %5d,%-5d paints %4d %s %s' % (l['memory'] / 1048576, b['width'], b['height'], b['x'], b['y'], l.get('paintCount', 0), ('::' + l['pseudoElement'] if l.get('pseudoElement') else '') + (' (reflection)' if l.get('isReflection') else '') + name[:70], ','.join(why)))
elif WHAT == 'heap':
    ask('Heap.enable'); r = ask('Heap.snapshot'); s = json.loads(r['snapshotData']); C, n = s['nodeClassNames'], s['nodes']; step = 4 if s.get('type') != 'GCDebugging' else 5; T = collections.defaultdict(lambda: [0, 0])
    for i in range(0, len(n), step): T[C[n[i + 2]]][0] += 1; T[C[n[i + 2]]][1] += n[i + 1]
    print('objects', sum(v[0] for v in T.values()), 'MB', round(sum(v[1] for v in T.values()) / 1048576, 1))
    for k, v in sorted(T.items(), key=lambda q: -q[1][1])[:30]: print('%8.2f MB %7d  %s' % (v[1] / 1048576, v[0], k))
