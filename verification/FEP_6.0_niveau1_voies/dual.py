import sys, random
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from fep6_verification import *
def echo_last(a,b,p):
    u,ra,ta,sa,ha=a; v,rb,tb,sb,hb=b
    used=[False]*len(v); pairs=[]
    for i in range(len(u)-1,-1,-1):
        for j in range(len(v)-1,-1,-1):
            if not used[j] and v[j]==u[i]: used[j]=True; pairs.append((i,j)); break
    pairs.sort()
    c,l,N=len(pairs),lcs(u,v),len(u)+len(v); z=z_of(a,b,p)
    PA,DA=(2*p.K*N+(8*p.K+z)*(c+l),10*p.K*N) if N>0 else (1,5)
    return (''.join(u[i] for i,_ in pairs),clamp((ra*rb*PA)//(p.S*DA),p),(ta+tb)%p.K,sa*sb,tuple(min(ha[i],hb[j]) for i,j in pairs))
def assemble_mirror(a,b,p):
    # miroir explicite : appariement par la dernière résidente libre, parcours de v de droite à gauche,
    # départage par indice décroissant, restitution entrantes puis résidentes
    u,ra,ta,sa,ha=a; v,rb,tb,sb,hb=b
    z=z_of(a,b,p); pl=len(u)
    ev=[min(rb,hb[j]) if pl==0 else (min(rb,hb[j])*(p.K+z))//(2*p.K) for j in range(len(v))]
    h=list(ha); used=[False]*pl; conf=[]; cands=[]
    for j in range(len(v)-1,-1,-1):
        e=ev[j]
        if e<p.tau: continue
        hit=None
        if z>0:
            for i in range(pl-1,-1,-1):
                if not used[i] and u[i]==v[j]: hit=i; break
        if hit is not None: used[hit]=True; h[hit]=min(p.S,h[hit]+-(-e//4)); conf.append(e)
        else: cands.append((v[j],e,j))
    pool=[(h[i],0,-i,u[i]) for i in range(pl)]+[(e,1,-j,s) for (s,e,j) in cands]
    pool.sort(key=lambda t:(-t[0],t[1],t[2])); keep=pool[:p.L]
    res=sorted([t for t in keep if t[1]==0],key=lambda t:-t[2]); inc=sorted([t for t in keep if t[1]==1],key=lambda t:-t[2])
    V=conf+[t[0] for t in inc]; n=len(V)
    if n==0: return a
    g=sum(V)//n; phi=(p.S*n)//(2*p.L)
    seq=inc+res
    t_,s_=(tb,sb) if pl==0 else (((ta+uK(tb-ta,p.K))%p.K if z>0 else ta),sa)
    return (''.join(t[3] for t in seq),clamp(ra+g-phi,p),t_,s_,tuple(t[0] for t in seq))
random.seed(9); bad=[0,0]; N=0
for (L,K,S,alpha) in [(3,4,6,'ab'),(4,8,10,'abc'),(6,8,1000,'abcdef'),(2,5,3,'ab')]:
    p=P(L=L,K=K,S=S)
    def rnd():
        l=random.randint(0,L); m=''.join(random.choice(alpha) for _ in range(l))
        return (m,random.randint(0,S),random.randrange(K),random.choice([-1,1]),tuple(random.randint(1,S) for _ in m))
    for _ in range(50000):
        a,b=rnd(),rnd(); N+=1
        if kappa(echo(a,b,p),p)!=echo_last(kappa(a,p),kappa(b,p),p): bad[0]+=1
        if kappa(assemble(a,b,p),p)!=assemble_mirror(kappa(a,p),kappa(b,p),p): bad[1]+=1
print(N,'couples (avec répétitions); échecs écho:',bad[0],'assemblage:',bad[1])
