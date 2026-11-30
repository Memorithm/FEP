import sys, random
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from fep6_verification import P, assemble
def spec(xs,p):
    n=len(xs); A={}
    for i in range(n): A[(i,i)]={xs[i]}
    for l in range(2,n+1):
        for i in range(n-l+1):
            j=i+l-1; r=set()
            for k in range(i,j):
                for x in A[(i,k)]:
                    for y in A[(k+1,j)]: r.add(assemble(x,y,p))
            A[(i,j)]=r
    return A[(0,n-1)]
def rnd(p,alpha):
    l=random.randint(0,p.L); m=''.join(random.choice(alpha) for _ in range(l))
    return (m,random.randint(0,p.S),random.randrange(p.K),random.choice([-1,1]),tuple(random.randint(1,p.S) for _ in m))
def search(n,p,alpha,iters,restarts):
    best=0;bw=None
    for _ in range(restarts):
        xs=[rnd(p,alpha) for _ in range(n)]; cur=len(spec(xs,p))
        for _ in range(iters):
            ys=list(xs); ys[random.randrange(n)]=rnd(p,alpha)
            v=len(spec(ys,p))
            if v>=cur: xs,cur=ys,v
        if cur>best: best,bw=cur,xs
    return best,bw
random.seed(5)
from math import comb
for (L,K,S,alpha) in [(2,4,8,'ab'),(3,8,20,'abc'),(6,8,1000,'abcdef')]:
    p=P(L=L,K=K,S=S)
    for n in (4,5,6):
        C=comb(2*n-2,n-1)//n
        b,w=search(n,p,alpha,1500 if n<6 else 600,6 if n<6 else 3)
        print(f"L={L} K={K} S={S} n={n}: max |Sp| trouvé = {b} (Catalan {C}, phase seule <= {2*n-2})",flush=True)
        if n==5: print("   témoin:",w,flush=True)
