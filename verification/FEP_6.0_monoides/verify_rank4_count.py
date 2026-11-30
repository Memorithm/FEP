#!/usr/bin/env python3
"""Symbolic counting certificate for all even K>=16, rank K-4.
Uses verify_rank4_complete.py for the affine image graph.
"""
from verify_rank4_complete import *
from fractions import Fraction

def value(x,m):return x.a*m+x.b if isinstance(x,A) else x

def kernel_generic(c,k,m):
    for a in c:
        if (a+1)%k not in c:continue
        rest=set(c)-{a,(a+1)%k}
        for b in rest:
            if (b+1)%k in rest:
                d=min((b-a)%k,(a-b)%k)
                if not d<5 and not m-4<d:return True
    return False

def evalword(k,w,x):
    for b in w:x=T(k,b,x)
    return x

def wordholes(k,m,w):
    h=set()
    for b in w:h=succ(h,k,m,b)
    return h

def local_coords(k,m,B):return sorted({(a*m+t)%k for a in (0,1) for t in range(-B,B+1)})

def high_words(k,m,symbolic):
    z=A() if symbolic else 0
    # For all represented words, |center offset|<=4 and len<=10.
    # On the two complementary arcs the displacement is constant.
    sample=local_coords(k,m,16)+[z+17,m+17] if symbolic else list(range(k))
    def sig(w):return tuple(evalword(k,w,x) for x in sample)
    w=(z,);q=[w];seen={sig(w)}
    for w in q:
        h=wordholes(k,m,w)
        cand={(x+d)%k for x in h for d in (-1,0,1)}
        for b in sorted(cand):
            if len(succ(h,k,m,b))>3:continue
            v=w+(b,)
            if symbolic:
                assert len(v)<=10 and b in local_coords(k,m,4)
            s=sig(v)
            if s not in seen:seen.add(s);q.append(v)
    assert len(q)==54
    if symbolic:
        assert all(len(w)<=9 and all(b in local_coords(k,m,2) for b in w) for w in q)
        assert all(set(wordholes(k,m,w))<=set(local_coords(k,m,3)) for w in q)
    return q

def exceptional_seeds(k,m,exc,symbolic):
    idx={h:i for i,h in enumerate(exc)};seeds={};z=A() if symbolic else 0
    sample=local_coords(k,m,20) if symbolic else range(k)
    for w in high_words(k,m,symbolic):
        h=wordholes(k,m,w)
        cand=(local_coords(k,m,10) if symbolic else range(k)) if len(h)==2 else {(x+d)%k for x in h for d in (-1,0,1)}
        for b in sorted(cand):
            g=succ(h,k,m,b)
            if len(g)!=4:continue
            v=w+(b,)
            if symbolic:assert len(v)<=10 and all(a in local_coords(k,m,10) for a in v)
            cuts={x for x in sample if evalword(k,v,x)==evalword(k,v,(x+1)%k)}
            assert len(cuts)==4
            if generic(g,k,m):
                assert kernel_generic(cuts,k,m)
                continue
            assert not kernel_generic(cuts,k,m)
            D=canon(cuts,k);dseeds=seeds.setdefault(D,set())
            I=canon(g,k);j=idx[I]
            for a in sorted(cuts):
                if {(x-a)%k for x in cuts}!=set(D):continue
                # Conjugate by rotation -a; choose the first block representative.
                first=next(z+t for t in range(5) if (z+t-1)%k not in D)
                y=(evalword(k,v,(first+a)%k)-a)%k
                gg={(x-a)%k for x in g}
                for s in sorted(gg):
                    if {(x+s)%k for x in I}!=gg:continue
                    x=(y-s)%k;assert x not in I
                    t=x-sum(i<x for i in I)
                    dseeds.add((j,s,t))
    assert len(seeds)==54,(k,len(seeds))
    return seeds

def count(k,m,exc,adj,seeds,residue):
    r=k-4;z=A() if isinstance(k,A) else 0
    cs=scc(adj);big=set().union(*(c for c in cs if min(c) in (0,7,26)))
    assert all((u in big)==(v in big) for u,ed in enumerate(adj) for v,*_ in ed)
    # Quotient by A=< (m-1,m-1)> on the big chain, index 4 in Z_K x Z_r.
    def cls(s,t):
        s,t=value(s,residue),value(t,residue)
        return ((s-t)%4,0) if residue%2==0 else (s%2,t%2)
    def add(c,d):return ((c[0]+d[0])%4,0) if residue%2==0 else ((c[0]+d[0])%2,(c[1]+d[1])%2)
    cb=Fraction(0);ct=Fraction(0);Hbig=Counter();Hsmall=Counter();G=Counter()
    for D,ss in seeds.items():
        bseen={(j,cls(s,t)) for j,s,t in ss if j in big};bq=list(bseen)
        for j,c in bq:
            for i,s,t in adj[j]:
                v=(i,add(c,cls(s,t)))
                if v not in bseen:bseen.add(v);bq.append(v)
        tseen={(j,s%k,t%r) for j,s,t in ss if j not in big};tq=list(tseen)
        for j,s,t in tq:
            for i,a,b in adj[j]:
                v=(i,(s+a)%k,(t+b)%r)
                if v not in tseen:tseen.add(v);tq.append(v)
        dp=period(D,k,m)
        for j,c in bseen:cb+=Fraction(1,dp*period(exc[j],k,m))
        for j,s,t in tseen:ct+=Fraction(1,dp*period(exc[j],k,m))
        # Multiplicities for each physical image: count shifts t at fixed s.
        bby={};tby={}
        for j,c in bseen:bby.setdefault(j,set()).add(c)
        for j,s,t in tseen:tby.setdefault((j,s),set()).add(t)
        def mult_big(j,s):
            cc=bby.get(j,set())
            return len(cc) if residue%2==0 else sum(c[0]==value(s,residue)%2 for c in cc)*2
        for j,cc in bby.items():
            hp=period(exc[j],k,m)
            if residue%2==0:Hbig[len(cc)]+=Fraction(1,dp*hp)
            else:
                for parity in (0,1):
                    mult=sum(c[0]==parity for c in cc)*2
                    if mult:Hbig[mult]+=Fraction(1,2*dp*hp)
        for (j,s),ts in tby.items():
            Hsmall[len(ts)]+=Fraction(1,dp*period(exc[j],k,m))
        # A transversal must omit only points of the nonsingleton blocks.
        U=set(D)|{(x+1)%k for x in D}
        blocks=[]
        for x in D:
            if (x-1)%k in D:continue
            block={x};y=x
            while y in D:y=(y+1)%k;block.add(y)
            blocks.append(block)
        for j in set(bby)|{i for i,s in tby}:
            for s in U:
                h={(x+s)%k for x in exc[j]}
                if not h<=U or not all(len(block-h)==1 for block in blocks):continue
                if j in big:
                    mult=mult_big(j,s)
                    if mult:G[('r/4',mult)]+=Fraction(1,dp*period(exc[j],k,m))
                else:
                    mult=len(tby.get((j,s),set()))
                    if mult:G[('small',mult)]+=Fraction(1,dp*period(exc[j],k,m))
    return cb,ct,Hbig,Hsmall,G

def check_residues():
    # Hash/set equality in the symbolic algorithm is exact for every m>=BASE:
    # distinct normalized residues must remain distinct, not just at BASE.
    # Include the few raw constant/affine coordinates used without a modulo.
    for modulus,vals in RESIDUES.items():
        vals.update(A(0,i) for i in range(5))
        vals.add(A(1,0))
        ordered=sorted(vals,key=lambda x:x.val())
        assert all(a<b for a,b in zip(ordered,ordered[1:])),modulus
    print('All distinct affine residue keys remain distinct on m>=64.')

def assert_coefficients(got,residue):
    assert got[:2]==(Fraction(483,2),Fraction(860)),got
    assert got[3]=={1:Fraction(860)},got
    if residue%2==0:
        assert got[2]=={1:Fraction(106),2:Fraction(271,4)},got
        assert got[4]=={('small',1):Fraction(52),('r/4',1):Fraction(24),('r/4',2):Fraction(13,2)},got
    else:
        assert got[2]=={2:Fraction(483,4)},got
        assert got[4]=={('small',1):Fraction(52),('r/4',2):Fraction(61,2)},got

def main():
    sym()
    m=A(1,0);k=2*m;exc=enumerate_shapes(k,m,True);adj=edges(exc,k,m)
    seeds=exceptional_seeds(k,m,exc,True)
    print('Symbolic exceptional kernel shapes:',len(seeds))
    for residue in range(4):
        got=count(k,m,exc,adj,seeds,residue)
        assert_coefficients(got,residue)
        print('m mod 4 =',residue,'weighted N coefficients:',*got[:2])
        print('Exceptional H coefficients (K^2 for big; K for small):',sorted(got[2].items()),sorted(got[3].items()),'G coefficients (K):',sorted(got[4].items()))
    check_residues()
    for m in range(8,64):
        k=2*m;exc=enumerate_shapes(k,m,False);adj=edges(exc,k,m)
        seeds=exceptional_seeds(k,m,exc,False)
        got=count(k,m,exc,adj,seeds,m%4)
        assert_coefficients(got,m%4)
        n=4*m*m*(m-8)*(m-2)+483*m*m*(m-2)+1720*m
        assert n==k*(2*k**3+443*k*k-1804*k+6880)//8
        print(f'K={k}: {len(seeds)} exceptional kernels; N={n}; H and G coefficients checked')
    small()
    print('All assertions passed.')
if __name__=='__main__':main()
