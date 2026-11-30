import random, math, sys
exec(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'nu.py')).read().split("for n,Ks")[0])
random.seed(11)
print("n  K        E|Sp|   P(|Sp|=1)  I(arbre;sortie) bits  log2 C")
for n in range(3,9):
    C=len(trees(n)) if n<8 else 429
    for K in (12,13,10**6+1,10**6):
        N=4000 if n<8 else 1500
        tot=0; one=0; info=0
        for _ in range(N):
            xs=(0,)+tuple(random.randrange(K) for _ in range(n-1))
            v=allvals(xs,K); cnt={}
            for x in v: cnt[x]=cnt.get(x,0)+1
            tot+=len(cnt); one+=(len(cnt)==1)
            # mutual information between uniform tree and output = H(output)
            info+=-sum(c/C*math.log2(c/C) for c in cnt.values())
        print(n,K,round(tot/N,3),round(one/N,3),round(info/N,3),round(math.log2(C),2),flush=True)
