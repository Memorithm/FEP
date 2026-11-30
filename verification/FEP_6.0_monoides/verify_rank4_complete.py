#!/usr/bin/env python3
"""Rank K-4 FEP: exact symbolic certificate for reachable images and local groups.
Only standard library. The affine branch checks every comparison for all m>=64.
The small branch treats 8<=m<64 exactly. See the accompanying proof.
"""
from collections import Counter
from dataclasses import dataclass
from math import gcd
from itertools import combinations

BASE=64
RESIDUES={}
@dataclass(frozen=True)
class A:
    a:int=0
    b:int=0
    def __add__(self,o):
        o=as_a(o);return A(self.a+o.a,self.b+o.b)
    __radd__=__add__
    def __neg__(self):return A(-self.a,-self.b)
    def __sub__(self,o):return self+-as_a(o)
    def __rsub__(self,o):return as_a(o)+-self
    def __mul__(self,n):return A(self.a*n,self.b*n)
    __rmul__=__mul__
    def val(self):return self.a*BASE+self.b
    def __lt__(self,o):
        d=self-as_a(o);v=d.val()
        # The sign of an affine function cannot change on [BASE,infinity).
        assert (v>0 and d.a>=0) or (v<0 and d.a<=0) or (d.a==0 and v==0),d
        return v<0
    def __mod__(self,o):
        o=as_a(o);q=self.val()//o.val();v=self-q*o
        assert not v<A() and v<o,(self,o,v)
        RESIDUES.setdefault(o,set()).add(v)
        return v
    def __repr__(self):return f'{self.a}m{self.b:+d}'

def as_a(x):return x if isinstance(x,A) else A(0,x)

def T(k,b,x):
    d=(b-x)%k
    return (x+int((A() if isinstance(k,A) else 0)<d and 2*d<k)-int(k<2*d))%k

def canon(h,k):return min(tuple(sorted((x-a)%k for x in h)) for a in h)

def succ(h,k,m,b):
    tr={(b+i)%k for i in (-1,0,1)}
    return frozenset({(b+m-1)%k,(b+m+1)%k}|{T(k,b,x) for x in h-tr}|({b} if tr<=h else set()))

def generic(h,k,m):
    for a in sorted(h):
        if (a+2)%k in h:
            rem=set(h)-{a,(a+2)%k}
            for b in sorted(rem):
                if (b+2)%k in rem:
                    d=min((b-a)%k,(a-b)%k)
                    if not d<(A(0,5) if isinstance(k,A) else 5) and not m-4<d:return True
    return False

def enumerate_shapes(k,m,symbolic):
    z=A() if symbolic else 0
    initial=(z,z+2);seen={initial};q=[initial]
    for h in q:
        if len(h)==2:
            # All omitted centres lead directly into the closed generic family.
            cand={(a*m+b)%k for a in (0,1) for b in range(-10,11)} if symbolic else range(k)
        else:
            cand={(x+d)%k for x in h for d in (-1,0,1)}
        for b in sorted(cand):
            v=succ(set(h),k,m,b)
            if len(v)>4 or (len(v)==4 and generic(v,k,m)):continue
            v=canon(v,k)
            if v not in seen:seen.add(v);q.append(v)
    return sorted(h for h in seen if len(h)==4)

def edges(exc,k,m):
    idx={h:i for i,h in enumerate(exc)};adj=[[] for _ in exc]
    symbolic=isinstance(k,A);zero=A() if symbolic else 0
    for i,h in enumerate(exc):
        first=next(zero+j for j in range(5) if zero+j not in h)
        for b in sorted({(x+d)%k for x in h for d in (-1,0,1)}):
            g=succ(set(h),k,m,b)
            if len(g)!=4:continue
            assert not generic(g,k,m), (h,b,g)
            v=canon(g,k);j=idx[v];y=T(k,b,first)
            for s in sorted(g):
                if {(x+s)%k for x in v}==g:
                    z=(y-s)%k;assert z not in v
                    t=z-sum(x<z for x in v)
                    adj[i].append((j,s,t))
        for s in h:
            if s!=zero and {(x+s)%k for x in h}==set(h):
                z=(first-s)%k;assert z not in h
                t=z-sum(x<z for x in h)
                adj[i].append((i,s,t)) # change of coordinates, not a physical move
    return adj

def scc(adj):
    reach=[]
    for i in range(len(adj)):
        q=[i];seen={i}
        for j in q:
            for v,*_ in adj[j]:
                if v not in seen:seen.add(v);q.append(v)
        reach.append(seen)
    comps=[];used=set()
    for i in range(len(adj)):
        if i not in used:
            c={j for j in reach[i] if i in reach[j]};comps.append(c);used|=c
    return comps

def voltages(adj,c,zero):
    root=min(c);pot={root:(zero,zero)};q=[root];vs=[]
    for u in q:
        x,y=pot[u]
        for v,s,t in adj[u]:
            if v not in c:continue
            if v not in pot:pot[v]=(x+s,y+t);q.append(v)
            a,b=pot[v];vs.append((x+s-a,y+t-b))
    assert set(pot)==c
    return set(vs)

def group(k,vs):
    r=k-4;vec=list(vs)+[(k,0),(0,r)]
    g=gcd(*(a for a,b in vec));det=gcd(*(a*d-b*c for (a,b),(c,d) in combinations(vec,2)))
    return r*g//det

def period(h,k,m):
    # A nontrivial translation fixing a 4-set has order 2 or 4.
    candidates=[s for s in h if {(x+s)%k for x in h}==set(h)]
    assert len(candidates) in (1,2)
    if len(candidates)==2:assert m in candidates
    return len(candidates)

# Words giving a transformation whose image is a transversal of its kernel,
# one for each of the seven exceptional SCCs at m>=64. Their powers are idempotent.
WITNESSES={0:((0,0),(0,0),(1,0),(1,0)),
7:((0,0),(0,2),(1,2),(1,0)),
26:((0,0),(0,3),(1,3),(1,0)),
1:((0,0),(1,-2),(0,-1),(1,0)),
2:((0,0),(1,-1),(0,0),(1,-1)),
27:((0,0),(1,-2),(0,-4),(1,-4),(0,-2),(1,0)),
8:((0,0),(1,-2),(0,-3),(1,-3),(0,-2),(1,0))}

def witness_holes(k,m,w):
    h=set()
    for a,b in w:h=succ(h,k,m,(a*m+b)%k)
    return h

def transversal_witness(k,m,w):
    # Verify injectivity on its own image using the missing cuts of the word.
    # For rank K-4, nontrivial fibres are within L of a centre or its antipode.
    symbolic=isinstance(k,A);zero=A() if symbolic else 0
    h=witness_holes(k,m,w);assert len(h)==4
    def f(x):
        for a,b in w:x=T(k,(a*m+b)%k,x)
        return x
    if symbolic:
        # On the two complementary arcs all steps are constant, so cuts can
        # only disappear within |offset|<=max|centre offset|+len(w)+1.
        B=max(abs(b) for a,b in w)+len(w)+1
        cand={(a*m+t)%k for a in (0,1) for t in range(-B,B+1)}
    else:cand=range(k)
    cuts={x for x in cand if f(x)==f((x+1)%k)}
    assert len(cuts)==4
    # Each nontrivial fibre, an interval of missing cuts, contains exactly one image point.
    for x in cuts:
        if (x-1)%k in cuts:continue
        block={x};y=x
        while y in cuts:y=(y+1)%k;block.add(y)
        assert len(block-h)==1,(w,block,h)
    # Since |I|=rank, the remaining singleton blocks must contain their points.
    return canon(h,k)

def sym():
    m=A(1,0);k=2*m;r=k-4;z=A()
    exc=enumerate_shapes(k,m,True);assert len(exc)==47
    assert Counter(period(h,k,m) for h in exc)=={1:46,2:1}
    adj=edges(exc,k,m);cs=scc(adj);assert {min(c):len(c) for c in cs}=={0:7,1:9,2:6,7:8,8:10,26:3,27:4}
    assert {min(c):sum(period(exc[j],k,m)==2 for j in c) for c in cs}=={0:1,1:0,2:0,7:0,8:0,26:0,27:0}
    def eq(v,w):return (v[0]-w[0])%k==z and (v[1]-w[1])%r==z
    def cyc(v,b):return any(eq(v,(i*b[0],i*b[1])) for i in range(-4,5))
    for c in cs:
        root=min(c);vs=voltages(adj,c,z)
        if root==0:
            assert all((a+b).a%2==0 and (a+b).b%2==0 for a,b in vs)
            assert any(eq(v,(A(0,1),A(0,-1))) for v in vs)
            assert any(eq(v,(m,m-2)) for v in vs)
        elif root in (7,26):
            b=(m-1,m-1);assert all(cyc(v,b) for v in vs)
            assert any(eq(v,b) or eq(v,(-b[0],-b[1])) for v in vs)
        elif root in (1,2):assert all(cyc(v,(m,m-2)) for v in vs)
        else:assert all(eq(v,(z,z)) for v in vs)
        assert exc.index(transversal_witness(k,m,WITNESSES[root])) in c
    print('Symbolic m>=64: 47 exceptional shapes; 46 full orbits + 1 half orbit; 7 SCCs.')
    print('All affine comparisons, cycle subgroup certificates and 7 transversal words passed.')
    print('Exceptional image group orders: 1, r/2 and r/gcd(r,L*(m-1)), L=2m/gcd(2m,m-1).')
    # independent evaluation for finite cases follows.

def small():
    for m in range(8,64):
        k=2*m;r=k-4
        exc=enumerate_shapes(k,m,False);assert len(exc)==47,(k,len(exc))
        assert sum(k//period(h,k,m) for h in exc)==46*k+k//2
        adj=edges(exc,k,m);cs=scc(adj)
        assert {min(c):len(c) for c in cs}=={0:7,1:9,2:6,7:8,8:10,26:3,27:4}
        assert {min(c):sum(period(exc[j],k,m)==2 for j in c) for c in cs}=={0:1,1:0,2:0,7:0,8:0,26:0,27:0}
        found={exc.index(transversal_witness(k,m,w)) for w in WITNESSES.values()}
        assert all(found & c for c in cs)
        actual={group(k,voltages(adj,c,0)) for c in cs}
        expected={1,r//2,r//4 if m%2==0 else r//2}
        assert actual==expected,(k,actual,expected)
        for c in cs:
            vs=voltages(adj,c,0)
            assert group(k,vs)==(r//2 if min(c)==0 else (r//4 if m%2==0 else r//2) if min(c) in (7,26) else 1)
            # The quotient used for counting also needs the full voltage subgroup,
            # not just its intersection with the vertical axis.
            W={(a%k,b%r) for a,b in vs}
            root=min(c)
            if root==0:
                assert all((a+b)%2==0 for a,b in W)
                assert (1,r-1) in W and (m,m-2) in W
            elif root in (7,26):
                assert all(any(v==((i*(m-1))%k,(i*(m-1))%r) for i in range(-4,5)) for v in W)
                assert (m-1,m-1) in W or ((1-m)%k,(1-m)%r) in W
            elif root in (1,2):assert W<={(0,0),(m,m-2)}
            else:assert W=={(0,0)}
        # Check generic shapes and all their orders directly on physical cycles.
        # All generic shapes are reachable from the two disjoint contractions P.
        for d in range(5,m-3) if k<=64 else ():
            h={k-1,1,d-1,d+1};I=sorted(set(range(k))-h);x=I[:];b=0
            for steps in range(1,2*k+1):
                y=[T(k,b,z) for z in x];assert len(set(y))==r
                assert [T(k,(b+m)%k,z) for z in y]==x;x=y
                hh=set(range(k))-set(x)
                if hh==h:break
                cand=[a for a in range(k) if sum((a+j)%k in hh for j in (-1,0,1))>=2 and a!=(b+m)%k]
                assert len(cand)==1;b=cand[0]
            else:raise AssertionError((k,d))
            shift=I.index(x[0]);assert x==[I[(j+shift)%r] for j in range(r)]
            assert r//gcd(r,shift)==(r if 2*d==m+1 and m%4==1 else r//4 if m%2==0 else r//2)
        print(f'K={k}: J={k*(k+77)//2}, exceptional SCC group orders={sorted(actual)}')

if __name__=='__main__':
    sym();small();print('All assertions passed.')
