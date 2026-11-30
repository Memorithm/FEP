import itertools, sys, math
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from fep6_verification import trees
def u(d,K):
    d%=K; return 1 if 0<2*d<K else (-1 if 2*d>K else 0)
def allvals(xs,K):
    n=len(xs); A={}
    for i in range(n): A[(i,i)]=[xs[i]]
    for l in range(2,n+1):
        for i in range(n-l+1):
            j=i+l-1; r=[]
            for k in range(i,j):
                for x in A[(i,k)]:
                    for y in A[(k+1,j)]: r.append((x+u(y-x,K))%K)
            A[(i,j)]=r
    return A[(0,n-1)]
def canon(v):
    m={};return tuple(m.setdefault(x,len(m)) for x in v)
def nu(n,K,maxk=4):
    parts=set()
    for rest in itertools.product(range(K),repeat=n-1):
        parts.add(canon(allvals((0,)+rest,K)))
    parts=list(parts); C=len(parts[0])
    # greedy check k=1..maxk exact via search over combos of distinct partitions
    for k in range(1,maxk+1):
        if k==1:
            if any(len(set(p))==C for p in parts): return 1,len(parts)
            continue
        # prune: candidate partitions sorted by #classes desc
        P=sorted(parts,key=lambda p:-len(set(p)))
        for combo in itertools.combinations(range(len(P)),k):
            if len(set(zip(*[P[c] for c in combo])))==C: return k,len(parts)
    return None,len(parts)
for n,Ks in [(4,[7,8,11,12]),(5,[9,10,11,12,13,14])]:
    for K in Ks:
        print(n,K,nu(n,K),flush=True)
