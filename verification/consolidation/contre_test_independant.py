#!/usr/bin/env python3
"""Audit FEP PR51–59. Oracle autonome des §§1–4 (blob ea0f39f7...).
Aucun import du dépôt; entiers Python et Fraction. Tests finis, non preuves universelles.
"""
from collections import Counter, defaultdict
from itertools import product, combinations
from fractions import Fraction
from math import gcd, lcm, comb
from functools import lru_cache
import json
from pathlib import Path

C = Counter()
errors=[]
def check(ok,label,context=None):
    C[label]+=1
    if not ok:
        errors.append({'test':label,'context':repr(context)})
        if len(errors)>=30: raise AssertionError(errors[-1])

def clamp(x,S): return max(0,min(S,x))
def phase(a,b,K):
    t=(b[2]-a[2])%K
    return a[3]*b[3]*(K-2*min(t,K-t))
def word(a): return tuple(s for s,h in a[0])
def H(a): return sum(h for s,h in a[0])
def unpack(x): return x[0],x[1],x[2],x[3]
def assemble(a,b,P,detail=False):
    B,L,K,S=P; u,r,t,s=a; v,rb,tb,sb=b; z=phase(a,b,K); tau=(S+3)//4
    # Record the index of the ordinal occurrence rather than greedily scan pool.
    loc=defaultdict(list)
    for i,(sym,h) in enumerate(u): loc[sym].append(i)
    used=Counter(); boosted=list(u); confirmations=[]; candidates=[]
    for j,(sym,h) in enumerate(v):
        e=min(rb,h) if not u else min(rb,h)*(K+z)//(2*K)
        if e<tau: continue
        ordinal=used[sym]; used[sym]+=1
        if z>0 and ordinal<len(loc[sym]):
            i=loc[sym][ordinal]; boosted[i]=(sym,min(S,u[i][1]+(e+3)//4));confirmations.append(e)
        else: candidates.append((j,sym,e))
    pool=[(h,0,i,sym) for i,(sym,h) in enumerate(boosted)]+[(h,1,j,sym) for j,sym,h in candidates]
    # Explicit selection by comparisons; no reliance on original JS sort.
    priority=lambda x:(-x[0],x[1],x[2])
    kept=[x for x in pool if sum(priority(y)<priority(x) for y in pool)<L]
    selected=sorted(kept,key=lambda x:(x[1],x[2])); V=confirmations+[x[0] for x in selected if x[1]==1]
    gain=0 if not V else sum(V)//len(V)-S*len(V)//(2*L)
    if not V: out=a
    else:
        t1,s1=(tb,sb) if not u else ((t+(int(0<2*((tb-t)%K)<K)-int(K<2*((tb-t)%K)<2*K) if z>0 else 0))%K,s)
        out=(tuple((x[3],x[0]) for x in selected),clamp(r+gain,S),t1,s1)
    return (out,kept,boosted,candidates,gain) if detail else out

@lru_cache(None)
def lcs(a,b):
    # Intersection of explicitly enumerated subsequence sets, independent of DP/bit masks.
    def subs(w):return {tuple(w[i] for i in I) for k in range(len(w)+1) for I in combinations(range(len(w)),k)}
    return max(map(len,subs(a)&subs(b)))

def echo(a,b,P):
    _,_,K,S=P; u,r,t,s=a;v,rb,tb,sb=b
    right=defaultdict(list)
    for c,h in v:right[c].append(h)
    seen=Counter();out=[]
    for c,h in u:
        k=seen[c];seen[c]+=1
        if k<len(right[c]):out.append((c,min(h,right[c][k])))
    n=len(u)+len(v); Q=Fraction(len(out)+lcs(word(a),word(b)),n) if n else Fraction(0)
    A=Fraction(1,5)+(Fraction(4,5)+Fraction(phase(a,b,K),10*K))*Q
    return tuple(out),clamp(int(Fraction(r*rb,S)*A),S),(t+tb)%K,s*sb

def erase(a,b,P):
    _,_,K,S=P;u,r,t,s=a;v,rb,_,_=b;z=phase(a,b,K)
    if not v or word(a)[:len(v)]!=word(b) or z>=0:return a
    losses=[min(u[i][1],min(rb,h)*(-z)//K) for i,(sym,h) in enumerate(v)]
    return tuple((c,h-(losses[i] if i<len(losses) else 0)) for i,(c,h) in enumerate(u) if h>(losses[i] if i<len(losses) else 0)),max(0,r-sum(losses)//len(v)),t,s

def forget(a,d):return tuple((c,h-d) for c,h in a[0] if h>d),max(0,a[1]-d),a[2],a[3]
def states(P):
    B,L,K,S=P
    return [(u,r,t,s) for n in range(L+1) for u in product(product(range(B),range(1,S+1)),repeat=n) for r,t,s in product(range(S+1),range(K),(-1,1))]
def sig(a,S):
    u,r,t,s=a;w=tuple((c,min(r,h)) for c,h in u if min(r,h)>=(S+3)//4)
    return (w,t,s) if w else ()
def trajectory(x,T):
    seen={};path=[]
    while x not in seen:seen[x]=len(path);path.append(x);x=T[x]
    return seen[x],len(path)-seen[x]
def fcount(y,d,P):
    B,L,K,S=P;D=min(d,S);u,r,t,s=y
    if r>S-D or any(h>S-D for c,h in u):return 0
    return (D+1 if r==0 else 1)*sum(comb(len(u)+j,j)*(B*D)**j for j in range(L-len(u)+1))
def rpre(r,e,S):return min(S,e)+1 if r==0 else int(r+e<=S)
def erase_count(y,b,P):
    # Direct enumeration of prefixes, NOT the original dynamic program.
    B,L,K,S=P;v,rb,_,_=b;u,r,t,s=y;z=phase(y,b,K);q=len(v)
    if q==0 or z>=0:return 1
    caps=[min(rb,h)*(-z)//K for c,h in v]
    if not any(caps):return 1
    total=int(word(y)[:q]!=word(b))
    for forces in product(range(1,S+1),repeat=q):
        kept=tuple((v[i][0],h-caps[i]) for i,h in enumerate(forces) if h>caps[i]);k=len(kept)
        if q+len(u)-k>L or u[:k]!=kept:continue
        total+=rpre(r,sum(min(h,c) for h,c in zip(forces,caps))//q,S)
    return total

def scalar_pre(y,num,den,S):
    if num==0:return S+1 if y==0 else 0
    lo=(y*den+num-1)//num; hi=S if y==S else min(S,((y+1)*den+num-1)//num-1)
    return max(0,hi-lo+1)
@lru_cache(None)
def echo_structures(v,m,B,L,S):
    # Explicit words and occurrence ranks, not compressed LCS row DP.
    cc=Counter(v); out=Counter()
    for n in range(L+1):
        for w in product(range(B),repeat=n):
            seen=Counter();common=[]
            for x in w:
                seen[x]+=1
                if seen[x]<=cc[x]:common.append(x)
            if tuple(common)==m:out[(n,lcs(w,v))]+=S**(n-len(m))
    return out

def echo_count(y,b,P):
    B,L,K,S=P;u,r,t,s=y;v,rb,tb,sb=b
    orig=((),0,(t-tb)%K,s*sb); z=phase(orig,b,K); right=defaultdict(list)
    for c,h in v:right[c].append(h)
    used=Counter();W=1
    for c,h in u:
        j=used[c];used[c]+=1
        if j>=len(right[c]) or h>right[c][j]:return 0
        W*=S-h+1 if h==right[c][j] else 1
    total=0
    for (n,ell),weight in echo_structures(word(b),word(y),B,L,S).items():
        N=n+len(v);a=rb*(2*K*N+(8*K+z)*(len(u)+ell)) if N else rb;d=10*K*N*S if N else 5*S
        total+=weight*scalar_pre(r,a,d,S)
    return W*total

def assembly_inverse_hist(b,P):
    # Independently enumerate undecorated words, phase and polarity; mask each possible retained subset.
    # For each mask and vector of final retained forces, count discarded initial forces by
    # direct per-position enumeration. Candidate subsets chosen by combinations, not a ranked prefix assumption.
    B,L,K,S=P;v,rb,tb,sb=b;tau=(S+3)//4;out=Counter()
    for n in range(L+1):
      for w in product(range(B),repeat=n):
       for t,s in product(range(K),(-1,1)):
        a=(tuple((c,1) for c in w),0,t,s);z=phase(a,b,K)
        loc=defaultdict(list)
        for i,c in enumerate(w):loc[c].append(i)
        seen=Counter();boost=[0]*n;confirmed=[];cand=[]
        for j,(c,h) in enumerate(v):
            e=min(rb,h) if not n else min(rb,h)*(K+z)//(2*K)
            if e<tau:continue
            k=seen[c];seen[c]+=1
            if z>0 and k<len(loc[c]):boost[loc[c][k]]=(e+3)//4;confirmed.append(e)
            else:cand.append((j,c,e))
        ids=[(0,i) for i in range(n)]+[(1,i) for i in range(len(cand))];take=min(L,len(ids))
        for sel0 in combinations(ids,take):
          sel=set(sel0);res=[i for k,i in sel0 if k==0];can=[i for k,i in sel0 if k==1];vsum=confirmed+[cand[i][2] for i in can]
          gain=sum(vsum)//len(vsum)-S*len(vsum)//(2*L) if vsum else 0
          t1,s1=t,s
          if vsum:
              if not n:t1,s1=tb,sb
              elif z>0:
                  d=(tb-t)%K;t1=(t+int(0<2*d<K)-int(K<2*d<2*K))%K
          for final in product(range(1,S+1),repeat=len(res)):
            vals=dict(zip(res,final));chosen=[(-h,0,i) for i,h in vals.items()]+[(-cand[i][2],1,cand[i][0]) for i in can];last=max(chosen) if chosen else None
            if any((-e,1,j)<=last for i,(j,c,e) in enumerate(cand) if (1,i) not in sel):continue
            weight=1
            for i,c in enumerate(w):
                allowed=0
                for h0 in range(1,S+1):
                    hh=min(S,h0+boost[i]);allowed+=int(hh==vals[i] if i in vals else (-hh,0,i)>last)
                weight*=allowed
            if not weight:continue
            yy=tuple((w[i],vals[i]) for i in res)+tuple((cand[i][1],cand[i][2]) for i in can)
            for ry in range(S+1):
                # Independent integer interval counting for the clamp.
                if ry==0: nr=max(0,min(S,-gain)+1)
                elif ry==S:nr=max(0,S-max(0,S-gain)+1)
                else:nr=int(0<=ry-gain<=S)
                if nr:out[(yy,ry,t1,s1)]+=weight*nr
    return out

def run_profiles():
    profiles=[(2,1,3,5),(2,2,2,2),(3,2,2,1)]
    rows=[]
    for P in profiles:
        B,L,K,S=P;tau=(S+3)//4;A=states(P);aset=set(A);rows.append({'B_L_K_S':P,'states':len(A),'pairs':len(A)**2})
        # PR54 and PR55: exact fibre partitions, signatures, cardinalities.
        for d in range(S+2):
            groups=defaultdict(list)
            for a in A:groups[forget(a,d)].append(a)
            for y in A:check(len(groups.get(y,[]))==fcount(y,d,P),'54_oubli_fibres',(P,d,y))
            D=min(d,S);check(len(groups)==2*K*(S-D+1)*sum((B*(S-D))**j for j in range(L+1)),'54_image',(P,d))
            check(len({sig(y,S) for y in groups})==1+2*K*sum((B*max(0,S-tau+1-d))**j for j in range(1,L+1)),'55_classes_apres_oubli',(P,d))
            for y,xs in groups.items():
                unique=len({sig(x,S) for x in xs})==1
                check(unique==(d<tau or (len(y[0])==L and y[1]>0)),'55_horizon_local',(P,d,y))
                if d<tau:
                    restored=() if y[1]==0 else sig((tuple((c,h+d) for c,h in y[0]),y[1]+d,y[2],y[3]),S)
                    check(all(sig(x,S)==restored for x in xs),'55_reconstruction',(P,d,y))
            if d<S:check(len(groups)>len({forget(a,d+1) for a in A}),'54_image_stricte',(P,d))
        vectors={};rev={};by_res=defaultdict(list)
        for b in A:
            maps=[{}, {}, {}];hist=[Counter(),Counter(),Counter()]
            for a in A:
                y,kept,boosted,cand,gain=assemble(a,b,P,True); e=echo(a,b,P);f=erase(a,b,P)
                for i,o in enumerate((y,e,f)):maps[i][a]=o;hist[i][o]+=1;check(o in aset,'51_fermeture',(P,a,b,i))
                dist=lambda x:min((x[2]-b[2])%K,(b[2]-x[2])%K)
                check(H(y)>=H(a) and dist(y)<=dist(a),'51_potentiel',(P,a,b))
                check(f==a or H(f)<H(a),'51_effacement_descente',(P,a,b))
                if a[0]:
                    retained={i for _,k,i,_ in kept if k==0}
                    for i,(c,h) in enumerate(boosted):
                        rank=sum(hh>h or (hh==h and j<i) for j,(_,hh) in enumerate(boosted))+sum(ee>h for _,_,ee in cand)
                        check((i in retained)==(rank<L),'57_rang',(P,a,b,i))
                    E=max((min(b[1],h) for c,h in b[0]),default=0)
                    by_res[a].append((E,y[1],{i:boosted[i][1] for i in retained}))
            period=lcm(K//gcd(K,b[2]),1 if b[3]==1 else 2)
            for a in A:
                da,pa=trajectory(a,maps[0]);de,pe=trajectory(a,maps[1]);df,pf=trajectory(a,maps[2])
                check(pa==1 and da<=L*S+K//2+S,'51_convergence_assemblage',(P,a,b))
                check(pf==1 and df<=L*S,'51_convergence_effacement',(P,a,b))
                check(pe==period and de<=1+S*period,'52_periode_transitoire',(P,a,b))
                if maps[1][a][0]==a[0]:check(de<=S*period,'52_plateau',(P,a,b))
                end=a
                for _ in range(period):end=maps[1][end]
                check((de==0)==(maps[1][a][0]==a[0] and end[1]==a[1]),'52_critere_cycle',(P,a,b))
                if b[1]*11<10*S:
                    x=a
                    for _ in range(S):x=maps[1][x]
                    check(x[1]==0,'52_sous_critique',(P,a,b))
            vector=tuple(maps[0][a] for a in A); sg=sig(b,S)
            if sg in vectors:check(vectors[sg]==vector,'55_suffisance',(P,b))
            else:vectors[sg]=vector
            if vector in rev:check(rev[vector]==sg,'55_necessite',(P,b))
            else:rev[vector]=sg
            for y in A:
                check(hist[2][y]==erase_count(y,b,P),'54_effacement_fibres',(P,b,y))
                check(hist[1][y]==echo_count(y,b,P),'58_echo_fibres',(P,b,y))
            # PR59 independent structural mask count, all target states.
            ih=assembly_inverse_hist(b,P)
            for y in A:check(ih[y]==hist[0][y],'59_assemblage_fibres',(P,b,y))
        check(len(vectors)==1+2*K*sum((B*(S-tau+1))**j for j in range(1,L+1)),'55_cardinal',(P,))
        for a,items in by_res.items():
          for E in range(S+1):
            feasible=[(r,k) for e,r,k in items if e<=E];minimum=min(r for r,k in feasible)
            check(minimum==(a[1] if E<tau else max(0,a[1]+min(0,tau-S//2))),'57_minimum_resilience',(P,a,E))
            if len(set(word(a)))<B:
                for i,(c,h) in enumerate(a[0]):
                    ret=E<tau or h>=E
                    check(all(i in k for r,k in feasible)==ret,'57_retention_universelle',(P,a,E,i))
                    for d in range(S+2):
                        check(all(k.get(i,0)>d for r,k in feasible)==(ret and h>d),'57_presence_apres_oubli',(P,a,E,i,d))
                        check(all(k.get(i,0)>=tau+d and r>=tau+d for r,k in feasible)==(ret and h>=tau+d and minimum>=tau+d),'57_admission_apres_oubli',(P,a,E,i,d))
        print('profil terminé',P,len(A),flush=True)
    return rows

def run_scalar():
    # PR53: alternating sums, independently compute phase orbit using state updates.
    for K in range(2,33):
      for t,x,s in product(range(K),range(K),(-1,1)):
        g=gcd(K,t);q=K//g;d=lcm(q,2);z=[];phi=(x+t)%K;pol=s
        for _ in range(d):
            z.append(phase(((),0,phi,pol),((),0,t,-1),K));phi=(phi+t)%K;pol=-pol
        a=x%g;l=x//g;expected=-s*(-1)**l*(2*g-4*a) if q%4==2 else 0
        check(sum(z)==expected,'53_somme_alternee',(K,t,x,s))
    for K in range(2,9):
      S=8
      for t,x,s,rb,Q in product(range(K),range(K),(-1,1),range(S+1),(Fraction(0),Fraction(1,2),Fraction(3,4),Fraction(11,12),Fraction(1))):
        d=lcm(K//gcd(K,t),2);phi=(x+t)%K;pol=s;f=[]
        for _ in range(d):
            z=phase(((),0,phi,pol),((),0,t,-1),K);f.append(Fraction(rb,S)*(Fraction(1,5)+(Fraction(4,5)+Fraction(z,10*K))*Q));phi=(phi+t)%K;pol=-pol
        def G(r):
            for a in f:r=clamp(int(a*r),S)
            return r
        T={r:G(r) for r in range(S+1)}
        actual=[]
        for r in range(1,S+1):
            seen=set();a=r
            while a and a not in seen:seen.add(a);a=T[a]
            if a:actual.append(r)
        y=1
        for _ in range(S+2):
            u=y
            for a in reversed(f):
                if u>S or a==0:u=S+1
                else:u=min(S+1,(u*a.denominator+a.numerator-1)//a.numerator)
            if u==y:break
            y=u
        check(actual==list(range(y,S+1)),'53_bassin_inverse',(K,t,x,s,rb,Q))
        if actual:
            q=K//gcd(K,t)
            check((q==1 and K%2==0 and x==K//2 and Q==1 and rb==S) or (q%4==2 and Q>=Fraction(4*q*q,4*q*q+1) and Fraction(rb,S)>=Fraction(5*q*q,5*q*q+1)),'53_necessite_survie',(K,t,x,s,rb,Q))
    # PR56: schedules of length 3, different from original two-event grid.
    for S in range(1,5):
      tau=(S+3)//4
      events=list(product(range(-S,S+1),range(S+1)))
      for sch in product(events,repeat=3):
        Psum=0;cap=None;R=tau;U=S-1;caps=[]
        for a,d in sch:
            Psum+=a-d;cap=S-d if cap is None else min(S-d,cap+a-d);caps.append(cap);R=max(R,tau-Psum);U=min(U,S-1-d-Psum)
        good=all(c>=tau for c in caps) and Psum>=0 and R<=S and cap>=R
        for x in range(tau,S+1):
            y=x;seen=set();safe=True;fixed=False;unsat=True
            while y not in seen and safe:
                seen.add(y);start=y
                for a,d in sch:
                    unsat&=y+a<S;y=max(0,clamp(y+a,S)-d)
                    if y<tau:safe=False;break
                if len(seen)==1:fixed=safe and y==x;nosat=unsat
            check(safe==(good and x>=R),'56_viabilite',(S,sch,x))
            predicted=good and ((Psum==0 and R<=x<=cap) or (Psum>0 and x==cap))
            check(fixed==predicted,'56_points_fixes',(S,sch,x))
            check((fixed and nosat)==(Psum==0 and R<=x<=U),'56_non_saturation',(S,sch,x))
    # Reference witness of PR56, full law; explicitly compare intermediate peaks.
    P=(36,6,8,1000);a=(((0,500),(1,500),(2,500)),500,0,1);b=(((0,334),(1,334),(2,334)),334,0,1);trace=[a[1]];peak=500
    for d in (80,80,80,90,90):
        a=assemble(a,b,P);peak=max(peak,a[1],*(h for _,h in a[0]));a=forget(a,d);trace.append(a[1]);check(all(h==a[1] for _,h in a[0]),'56_reference_forces',a)
    check(trace==[500,504,508,512,506,500] and peak==596,'56_reference',(trace,peak))
    return {'trace_PR56':trace,'pic_PR56':peak}

