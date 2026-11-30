"""Ordre maximal d'un sous-groupe du monoide M_K = <T_b> (f_K de FEP).
Methode : un groupe agit par permutation preservant l'ordre circulaire sur un
ensemble I (|I|=r). On parcourt le graphe des r-parties ou T_b est injective,
avec pour poids le decalage circulaire induit ; dans chaque composante fortement
connexe, les poids des circuits engendrent g*Z_r ; ordre max = r/gcd(r,g)."""
import sys
from math import gcd
from itertools import combinations
sys.setrecursionlimit(1 << 20)
def uK(d,K):
    d%=K
    if 0<2*d<K: return 1
    if 2*d>K: return -1
    return 0
def orient_ok(T,K):
    # sequence T(0..K-1) cyclically weakly ordered: total winding of steps == K (or all equal)
    tot=sum((T[(i+1)%K]-T[i])%K for i in range(K))
    return tot in (0,K)
def run(K):
    T=[[(x+uK(b-x,K))%K for x in range(K)] for b in range(K)]
    assert all(orient_ok(t,K) for t in T)
    best=(1,None)
    for r in range(2,K-1):
        sets=[frozenset(c) for c in combinations(range(K),r)]
        idx={s:i for i,s in enumerate(sets)}
        adj=[[] for _ in sets]
        for i,s in enumerate(sets):
            ls=sorted(s)
            for t in T:
                im=[t[x] for x in ls]
                if len(set(im))<r: continue
                J=sorted(im); j=idx[frozenset(J)]
                w=J.index(im[0])  # shift: smallest of I goes to position w of J
                adj[i].append((j,w))
        # Tarjan SCC (iterative)
        n=len(sets); index=[-1]*n; low=[0]*n; on=[False]*n; st=[]; comp=[-1]*n; c=0; cnt=0
        for v0 in range(n):
            if index[v0]!=-1: continue
            stack=[(v0,0)]; index[v0]=low[v0]=cnt; cnt+=1; st.append(v0); on[v0]=True
            while stack:
                v,pi=stack[-1]
                if pi<len(adj[v]):
                    stack[-1]=(v,pi+1); u=adj[v][pi][0]
                    if index[u]==-1:
                        index[u]=low[u]=cnt; cnt+=1; st.append(u); on[u]=True; stack.append((u,0))
                    elif on[u]: low[v]=min(low[v],index[u])
                else:
                    stack.pop()
                    if stack: low[stack[-1][0]]=min(low[stack[-1][0]],low[v])
                    if low[v]==index[v]:
                        while True:
                            u=st.pop(); on[u]=False; comp[u]=c
                            if u==v: break
                        c+=1
        # potentials per SCC
        pot=[None]*n; g={}
        for v0 in range(n):
            if pot[v0] is not None: continue
            pot[v0]=0; q=[v0]; cc=comp[v0]; gg=0; has=False
            while q:
                v=q.pop()
                for u,w in adj[v]:
                    if comp[u]!=cc: continue
                    has=True
                    if pot[u] is None: pot[u]=(pot[v]+w)%r; q.append(u)
                    else: gg=gcd(gg,(pot[v]+w-pot[u])%r)
            if has:
                order=r//gcd(r,gg)
                if order>best[0]: best=(order,(r,sorted(sets[v0])))
    return best
for K in range(int(sys.argv[1]),int(sys.argv[2])+1):
    print(K,run(K),flush=True)
