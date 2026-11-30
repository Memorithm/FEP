import sys
from functools import lru_cache
def mk(K):
    def f(x,y):
        d=(y-x)%K
        st=1 if 0<2*d<K else (-1 if 2*d>K else 0)
        return (x+st)%K
    return f
def spec(a,K):
    f=mk(K); n=len(a); memo={}
    def v(i,j):
        if (i,j) in memo: return memo[(i,j)]
        if i==j: r={a[i]}
        else:
            r=set()
            for k in range(i,j):
                for x in v(i,k):
                    for y in v(k+1,j): r.add(f(x,y))
        memo[(i,j)]=r; return r
    return v(0,n-1)
def offs(S,K,a0=0):
    return sorted(((s-a0+K//2)%K)-K//2 for s in S)
if __name__=="__main__":
    for K in [20,21,40,41,101,1000,1001]:
        m=K//2
        w6=[0,m+1,m,m-1,m-2,m]; w7=[0,m+1,m,m-1,m-2,m-3,m]
        S6=spec(w6,K); S7=spec(w7,K)
        print(K,'w6',len(S6),offs(S6,K),'w7',len(S7),offs(S7,K))
    