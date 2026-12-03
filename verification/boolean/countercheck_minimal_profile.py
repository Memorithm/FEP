from itertools import product

# Independent literal FEP oracle on B=2,L=1,K=2,S=1.
# Full states use tuples (word, resilience, phase, polarity, strengths).
E = [(w,r,t,s,(1,)*len(w)) for w in [(),(0,),(1,)]
     for r,t,s in product(range(2), range(2), (-1,1))]
I = {x:i for i,x in enumerate(E)}

def z(a,b):
    return a[3]*b[3]*(2-2*min((a[2]-b[2])%2,(b[2]-a[2])%2))

def assembly(a,b):
    u,r,t,s,h=a; v,rb,tb,sb,hb=b
    ev=[min(rb,j) if not u else min(rb,j)*(2+z(a,b))//4 for j in hb]
    pool=[(j,1,i,w) for i,(w,j) in enumerate(zip(u,h))]; accepted=[]
    for i,(w,e) in enumerate(zip(v,ev)):
        if e<1: continue
        if u and z(a,b)>0 and u==v:
            accepted.append(e)
        else: pool.append((e,0,i,w))
    kept=sorted(pool,key=lambda p:(-p[0],-p[1],p[2]))[:1]
    accepted += [j for j,res,_,_ in kept if not res]
    if not accepted: return a
    return tuple(p[3] for p in kept), min(1,r+sum(accepted)//len(accepted)), t if u else tb, s if u else sb, tuple(p[0] for p in kept)

def erase(a,b):
    u,r,t,s,h=a; v,rb,_,_,hb=b
    if not v or v!=u or z(a,b)>=0: return a
    loss=min(h[0],min(rb,hb[0])*(-z(a,b))//2)
    return (() if loss else u),max(0,r-loss),t,s,(() if loss else h)

def echo(a,b):
    u,r,t,s,h=a; v,rb,tb,sb,hb=b
    match=bool(u and u==v); n=len(u)+len(v)
    p=4*n+(16+z(a,b))*2*int(match) if n else 1
    q=20*n if n else 5
    return (u if match else ()),min(1,r*rb*p//q),(t+tb)%2,s*sb,(h if match else ())

def forget(a): return (),0,a[2],a[3],()

ops=[[[I[f(a,b)] for b in E] for a in E] for f in (assembly,erase,echo)]
f1=[I[forget(a)] for a in E]
c=(I[((0,),0,0,1,(1,))],I[((0,),0,0,-1,(1,))])
targets={tuple(c[(m>>j)&1] for j in range(4)):m for m in range(16)}
layers=[{(i,)*4 for i in range(len(E))}|{(c[0],c[0],c[1],c[1]),(c[0],c[1],c[0],c[1])}]
seen=set(layers[0]); cost={targets[t]:0 for t in seen if t in targets}; checks=0
for n in range(1,5):
    new=set()
    for a in layers[n-1]: new.add(tuple(f1[v] for v in a)); checks+=1
    for l in range(n):
        for a,b in product(layers[l],layers[n-1-l]):
            for table in ops:
                new.add(tuple(table[x][y] for x,y in zip(a,b))); checks+=1
    new-=seen; seen|=new; layers.append(new)
    cost.update({targets[t]:n for t in new if t in targets})
assert [len(x) for x in layers]==[26,23,115,759,2643]
assert [cost[i] for i in range(16)]==[0,4,4,1,4,1,1,4,4,2,0,4,0,4,4,0]
assert checks==160340
print('PASS independent Python:', [len(x) for x in layers], checks, [cost[i] for i in range(16)])
