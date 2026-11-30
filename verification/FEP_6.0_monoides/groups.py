def uK(d,K):
    d%=K
    if 0<2*d<K: return 1
    if 2*d>K: return -1
    return 0
def comp(f,g): return tuple(g[f[x]] for x in range(len(f)))
def closure(gs,n):
    idt=tuple(range(n)); G={idt}; fr=[idt]
    while fr:
        nf=[]
        for m in fr:
            for g in gs:
                c=comp(m,g)
                if c not in G: G.add(c); nf.append(c)
        fr=nf
    return G
def derived(G,n):
    inv=lambda p: tuple(sorted(range(n),key=lambda i:p[i]))
    cs={comp(comp(comp(a,b),inv(a)),inv(b)) for a in G for b in G}
    return closure(list(cs),n)
for K in range(3,10):
    gs=[tuple((x+uK(b-x,K))%K for x in range(K)) for b in range(K)]
    M=closure(gs,K)
    byimg={}
    for m in M:
        I=tuple(sorted(set(m)))
        if len(I)<2: continue
        if all(m[i] in I for i in I) and len({m[i] for i in I})==len(I):
            byimg.setdefault(I,set()).add(tuple(I.index(m[i]) for i in I))
    best=None
    for I,perms in byimg.items():
        n=len(I); G=closure(list(perms),n)
        # solvable?
        H=G; sol=True
        for _ in range(10):
            if len(H)==1: break
            H2=derived(H,n)
            if len(H2)==len(H): sol=False; break
            H=H2
        key=(len(G),n,sol)
        if best is None or key[0]>best[0]: best=key
        if not sol: print(K,'NON-SOLVABLE group order',len(G),'on',n); break
    print(K,'|M|=',len(M),'largest group order',best[0],'acting on',best[1],'points, solvable=',best[2])
