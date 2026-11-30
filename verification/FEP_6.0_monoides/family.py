def uK(d,K):
    d%=K
    if 0<2*d<K: return 1
    if 2*d>K: return -1
    return 0
def apply(word,K):
    m=list(range(K))
    for b in word: m=[(x+uK(b-x,K))%K for x in m]
    return m
def maxcycle(m):
    K=len(m); p=list(range(K))
    for _ in range(2*K): p=[m[x] for x in p]
    I=set(p); seen=set(); best=0
    for i in I:
        if i in seen: continue
        c=0;j=i
        while j not in seen: seen.add(j); j=m[j]; c+=1
        best=max(best,c)
    return best
ok=True
for K in range(5,202,2):
    s=(K-1)//2; m=apply([j*s%K for j in range(K)],K)
    exp=[2,2]+list(range(3,K))+[2]
    if m!=exp: ok=False; print('odd fail',K)
print('odd K 5..201: word b_j=j(K-1)/2 gives x->x+1 on {2..K-1}, cycle K-2:',ok)
for K in range(6,31,2):
    found=[(s,n) for s in range(1,K) for n in range(1,2*K+1) if maxcycle(apply([j*s%K for j in range(n)],K))==K-3]
    print(K, found[:4])
