import itertools
def u(d,K):
    d%=K; return 1 if 0<2*d<K else (-1 if 2*d>K else 0)
def shapes(n):
    if n==1: return ['_']
    return [(l,r) for k in range(1,n) for l in shapes(k) for r in shapes(n-k)]
def fill(sh,vs):
    it=iter(vs)
    def g(s): return next(it) if s=='_' else (g(s[0]),g(s[1]))
    return g(sh)
def show(t): return t if isinstance(t,str) else '('+show(t[0])+show(t[1])+')'
def ev(t,env,K):
    if isinstance(t,str): return env[t]
    a=ev(t[0],env,K); b=ev(t[1],env,K); return (a+u(b-a,K))%K
terms=[]
for n in range(1,5):
    for sh in shapes(n):
        for vs in itertools.product('xyz',repeat=n):
            # canonical variable naming: first occurrences in order x,y,z
            seen=[]; 
            for v in vs:
                if v not in seen: seen.append(v)
            if seen!=list('xyz'[:len(seen)]): continue
            terms.append(fill(sh,vs))
def sig(t,Ks):
    return tuple(ev(t,{'x':a,'y':b,'z':c},K) for K in Ks for a in [0] for b in range(K) for c in range(K))
Ks=list(range(4,13))
cls={}
for t in terms: cls.setdefault(sig(t,Ks),[]).append(t)
big=[v for v in cls.values() if len(v)>1]
# verify each class to K=58 (threshold for 4 leaves: 56)
Kv=list(range(4,59))
out=[]
for v in big:
    s0=sig(v[0],Kv)
    ok=[t for t in v if sig(t,Kv)==s0]
    if len(ok)>1: out.append(sorted(ok,key=lambda t:len(show(t))))
out.sort(key=lambda v:len(show(v[0])))
print(len(terms),'terms;',len(out),'nontrivial classes')
for v in out: print(' = '.join(show(t) for t in v))
