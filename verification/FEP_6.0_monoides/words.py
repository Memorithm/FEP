def uK(d,K):
    d%=K
    if 0<2*d<K: return 1
    if 2*d>K: return -1
    return 0
def comp(f,g): return tuple(g[f[x]] for x in range(len(f)))
def cycinfo(m):
    K=len(m); x=m
    # eventual image: apply many times
    p=m
    for _ in range(K): p=comp(p,m)
    I=sorted(set(p))
    # permutation of m on I: cycle lengths
    seen=set(); cl=[]
    for i in I:
        if i in seen: continue
        c=0;j=i
        while j not in seen: seen.add(j); j=m[j]; c+=1
        cl.append(c)
    return cl
for K in range(5,11):
    G=[tuple((x+uK(b-x,K))%K for x in range(K)) for b in range(K)]
    idt=tuple(range(K)); par={idt:None}; fr=[idt]; best=(0,None)
    while fr and best[0]<K-2-(K%2==0):
        nf=[]
        for m in fr:
            for b,g in enumerate(G):
                c=comp(m,g)
                if c not in par:
                    par[c]=(m,b); nf.append(c)
                    mx=max(cycinfo(c))
                    if mx>best[0]: best=(mx,c)
        fr=nf
    w=[];c=best[1]
    while par[c]: c,b=par[c][0],par[c][1]; w.append(b)
    print(K,'cycle',best[0],'word',w[::-1],'map',best[1])
