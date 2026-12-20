# python3 tools/memory/grew.py a.txt b.txt [n]: what the page's memory grew by between two snapshots (tools/memory/sim.mjs --stacks, 'snap' in the plan), by who asked for it
import re,collections,sys
bad=re.compile(r'^(thread_|_pthread|start|main|_?XPC|xpc_|-\[NS|_?_?CFRun|__CFRUN|bmalloc|pas_|malloc|calloc|realloc|_malloc|operator new|IPC::|_dispatch|dispatch_|GSEvent|\?\?\?|mmap|vm_|mach_vm|posix|aligned|Gigacage|WTF::(Detail|RunLoop|Thread|wtf|fast|tryFast|VectorBuffer|Vector<|MallocPtr|StringImpl|Ref|Function|DebugHeap|RunLoop|HashTable|String)|void WTF|std::|WebKit::WebProcess::|WebKit::XPC|WebCore::ThreadTimers|WebCore::timerFired|WebCore::Timer|JSC::(vmEntry|profiledCall|runJS)|vmEntry|llint|op_|LowLevel)')
def load(p):
    G=collections.defaultdict(lambda:[0,0])
    for l in open(p,errors='replace'):
        m=re.match(r'\s*(\d+) calls? for (\d+) bytes: ?(.*)',l)
        if not m: continue
        fr=[re.sub(r'^0x[0-9a-f]+ \([^)]*\) ','',x.strip()) for x in m[3].split(' | ')]; k=[re.sub(r'<.*>|\(.*\)','',x)[:64] for x in fr if x and not bad.match(x)]
        e=G[' < '.join(k[::-1][:5])]; e[0]+=int(m[2]); e[1]+=int(m[1])
    return G
a,b=load(sys.argv[1]),load(sys.argv[2]); n=int(sys.argv[3]) if len(sys.argv)>3 else 45
print('%.0f MB -> %.0f MB'%(sum(v[0] for v in a.values())/1048576,sum(v[0] for v in b.values())/1048576))
D=sorted(((b[k][0]-a.get(k,[0,0])[0],b[k][1]-a.get(k,[0,0])[1],k) for k in b),reverse=True)
for d,c,k in D[:n]: print('%+7.2f MB %+7d  %s'%(d/1048576,c,k[:300]))
