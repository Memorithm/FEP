import random, sys
exec(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'nu.py')).read().split("for n,Ks")[0])
random.seed(3)
for n in (6,7):
    for K in (13,14,21,22):
        cand=[]
        for _ in range(6000 if n==6 else 2500):
            xs=(0,)+tuple(random.randrange(K) for _ in range(n-1))
            # bias: half of samples near antipode cluster
            if random.random()<0.7:
                m=K//2; xs=(0,)+tuple((m+random.randint(-n,n))%K if random.random()<0.8 else random.randint(-n,n)%K for _ in range(n-1))
            cand.append(canon(allvals(xs,K)))
        C=len(cand[0]); cur=[()]*C; k=0
        while len(set(cur))<C and k<10:
            best=max(cand,key=lambda p:len(set(zip(cur,p))))
            cur=list(zip(cur,best)); k+=1
        print(n,K,'greedy upper bound nu <=',k,'(classes',len(set(cur)),'of',C,')',flush=True)
