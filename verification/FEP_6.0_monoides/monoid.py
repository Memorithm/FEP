import sys
def uK(d,K):
    d%=K
    if 0<2*d<K: return 1
    if 2*d>K: return -1
    return 0
def gens(K):
    return [tuple((x+uK(b-x,K))%K for x in range(K)) for b in range(K)]
def comp(f,g): return tuple(g[f[x]] for x in range(len(f)))  # apply f then g
for K in range(2,12):
    G=gens(K); M={tuple(range(K))}; fr=list(M)
    while fr:
        nf=[]
        for m in fr:
            for g in G:
                c=comp(m,g)
                if c not in M: M.add(c); nf.append(c)
        fr=nf
    # aperiodic? and max group: check m^k cycles
    aper=True; maxper=1
    for m in M:
        seen=[m]; p=m
        while True:
            p=comp(p,m)
            if p in seen:
                per=len(seen)-seen.index(p); maxper=max(maxper,per)
                if per>1: aper=False
                break
            seen.append(p)
    perms=[m for m in M if len(set(m))==K]
    print(K,len(M),'aperiodic' if aper else f'NOT aperiodic (cycle {maxper})', 'perms',len(perms))
