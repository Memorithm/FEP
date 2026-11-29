"""FEP 5.0 — noyau de référence et vérification finie, Python 3.10+.
Autonome, sans dépendance tierce. Noyau hérité de FEP 4.0 et étape 1 de FEP 5.0.
Les théorèmes universels sont démontrés dans le manuel ; les tests restent bornés.
"""

from collections import Counter, defaultdict, deque
from itertools import product
from fractions import Fraction
from random import Random

class FEP:
    def __init__(self, alphabet='0123456789abcdefghijklmnopqrstuvwxyz', L=6, K=8, S=1000):
        if len(set(alphabet)) != len(alphabet) or len(alphabet)<2 or L<1 or K<2 or S<1: raise ValueError('profile')
        self.alphabet,self.L,self.K,self.S=alphabet,L,K,S
        self.tau=(S+3)//4; self.decay=(S+99)//100
    def valid(self,a):
        m,r,t,s,h=a
        return (len(m)==len(h)<=self.L and all(c in self.alphabet for c in m)
                and 0<=r<=self.S and 0<=t<self.K and s in (-1,1) and all(1<=x<=self.S for x in h))
    def lift(self,m,r,t,s):
        a=(m,r,t,s,(max(1,r),)*len(m))
        if not self.valid(a): raise ValueError('state')
        return a
    def clamp(self,x): return min(self.S,max(0,x))
    def phase(self,a,b):
        d=(a[2]-b[2])%self.K
        return a[3]*b[3]*(self.K-2*min(d,self.K-d)) # exact signed numerator, denominator K
    def merge(self,a,b):
        u,ra,ta,sa,ha=a; v,rb,tb,sb,hb=b
        S,K,L=self.S,self.K,self.L; z=self.phase(a,b)
        old=list(ha); avail=defaultdict(deque)
        for i,c in enumerate(u): avail[c].append(i)
        new=[]; confirmed=[]
        for j,c in enumerate(v):
            e=min(rb,hb[j]); e=e if not u else e*(K+z)//(2*K)
            if e<self.tau: continue
            if z>0 and avail[c]:
                i=avail[c].popleft(); old[i]=min(S,old[i]+(e+3)//4); confirmed.append(e)
            else: new.append((j,c,e))
        pool=[(0,i,c,h) for i,(c,h) in enumerate(zip(u,old))]+[(1,j,c,e) for j,c,e in new]
        kept=sorted(sorted(pool,key=lambda x:(-x[3],x[0],x[1]))[:L],key=lambda x:(x[0],x[1]))
        ev=confirmed+[h for origin,_,_,h in kept if origin==1]
        if not ev: return a
        q=len(ev); r=self.clamp(ra+sum(ev)//q-S*q//(2*L))
        return (''.join(c for _,_,c,_ in kept),r,(ta+tb+q)%K,sa*sb,tuple(h for _,_,_,h in kept))
    def tick(self,a,d=None):
        d=self.decay if d is None else d
        if d<0: raise ValueError('decay')
        m,r,t,s,h=a; kept=[(c,x-d) for c,x in zip(m,h) if x>d]
        return (''.join(c for c,_ in kept),max(0,r-d),t,s,tuple(x for _,x in kept))
    @staticmethod
    def pairs(u,v):
        avail=defaultdict(deque)
        for j,c in enumerate(v): avail[c].append(j)
        return [(i,avail[c].popleft()) for i,c in enumerate(u) if avail[c]]
    @staticmethod
    def lcs_dp(u,v):
        row=[0]*(len(v)+1)
        for c in u:
            nr=[0]
            for j,d in enumerate(v,1): nr.append(row[j-1]+1 if c==d else max(row[j],nr[-1]))
            row=nr
        return row[-1]
    @staticmethod
    def lcs_bits(u,v):
        if len(v)>len(u): u,v=v,u
        masks=defaultdict(int)
        for j,c in enumerate(v): masks[c]|=1<<j
        D=0
        for c in u:
            X=masks[c]|D; Y=(D<<1)|1; D=X & ~(X-Y)
        return D.bit_count()
    def score(self,a,b):
        u,v=a[0],b[0]; n=len(u)+len(v); K=self.K
        if not n: return Fraction(1,5)
        c=len(self.pairs(u,v)); d=self.lcs_bits(u,v); z=self.phase(a,b)
        return Fraction(2*K*n+(8*K+z)*(c+d),10*K*n)
    def echo(self,a,b):
        A=self.score(a,b); pairs=self.pairs(a[0],b[0]);
        r=self.clamp(a[1]*b[1]*A.numerator//(self.S*A.denominator))
        return (''.join(a[0][i] for i,j in pairs),r,(a[2]+b[2])%self.K,a[3]*b[3],tuple(min(a[4][i],b[4][j]) for i,j in pairs))
    def erase(self,a,b):
        u,ra,ta,sa,ha=a; v,rb,tb,sb,hb=b; z=self.phase(a,b)
        if not v or not u.startswith(v) or z>=0: return a
        loss=[min(ha[i],min(rb,hb[i])*(-z)//self.K) for i in range(len(v))]
        if not any(loss): return a
        h=[x-(loss[i] if i<len(loss) else 0) for i,x in enumerate(ha)]
        kept=[(c,x) for c,x in zip(u,h) if x>0]
        return (''.join(c for c,x in kept),max(0,ra-sum(loss)//len(v)),ta,sa,tuple(x for c,x in kept))
    def conj(self,a): return (a[0][::-1],a[1],(-a[2])%self.K,-a[3],a[4][::-1])
    def couple(self,a,b): return (a,b)
    def observe(self,p,mode):
        if mode==0: return p[0]
        if mode==1: return p[1]
        if mode==2: return self.merge(*p)
        raise ValueError('mode')
    def code(self,a):
        m,r,t,s,h=a; A=len(self.alphabet)*self.S; rank=0
        for i,(c,x) in enumerate(zip(m,h)):
            digit=self.alphabet.index(c)*self.S+x-1
            rank+=1+digit*sum(A**j for j in range(self.L-i))
        return 2*((rank*(self.S+1)+r)*self.K+t)+(s==1)
    def decode(self,code):
        if not 0<=code<self.cardinal(): raise ValueError('code')
        code,bit=divmod(code,2); code,t=divmod(code,self.K); rank,r=divmod(code,self.S+1)
        A=len(self.alphabet)*self.S; m=[]; h=[]
        for i in range(self.L):
            if not rank: break
            sub=sum(A**j for j in range(self.L-i)); digit,rank=divmod(rank-1,sub)
            c,x=divmod(digit,self.S); m.append(self.alphabet[c]); h.append(x+1)
        assert rank==0
        return (''.join(m),r,t,1 if bit else -1,tuple(h))
    def cardinal(self): return 2*self.K*(self.S+1)*sum((len(self.alphabet)*self.S)**j for j in range(self.L+1))
    def states(self):
        letters=list(product(self.alphabet,range(1,self.S+1)))
        for n in range(self.L+1):
            for w in product(letters,repeat=n):
                m=''.join(c for c,x in w); h=tuple(x for c,x in w)
                for r,t,s in product(range(self.S+1),range(self.K),(-1,1)): yield (m,r,t,s,h)

def winding(phases,K):
    if len(phases)<3: raise ValueError('loop')
    total=0
    for a,b in zip(phases,phases[1:]+phases[:1]):
        d=(b-a)%K
        if 2*d==K: return None
        total+=d-K if 2*d>K else d
    assert total%K==0
    return total//K

def check(L,K,S):
    f=FEP('ab',L,K,S); states=list(f.states()); E=set(states)
    assert len(E)==f.cardinal() and sorted(map(f.code,E))==list(range(len(E)))
    for a in states:
        assert f.conj(f.conj(a))==a and f.tick(a,0)==a and f.tick(a,S)[0]==''
        assert f.decode(f.code(a))==a and f.tick(f.tick(a,1),1)==f.tick(a,2)
        for b in states:
            m=f.merge(a,b); e=f.echo(a,b); d=f.erase(a,b)
            assert m in E and e in E and d in E
            assert d[1]<=a[1] and sum(d[4])<=sum(a[4])
            assert f.score(a,b)==f.score(b,a) and Fraction(1,5)<=f.score(a,b)<=Fraction(11,10)
            assert e[1]==f.echo(b,a)[1]
            assert f.observe(f.couple(a,b),0)==a and f.observe(f.couple(a,b),1)==b
            if not b[0] or b[1]<f.tau: assert m==a
            if a[0] and f.phase(a,b)==-K: assert m==a
            if not b[0] or not a[0].startswith(b[0]) or f.phase(a,b)>=0: assert d==a
            if len(a[0])==L and a[0] and max((min(b[1],h) for h in b[4]),default=0)<=min(a[4]):
                assert m[0]==a[0] # incumbents win ties; reinforcement does not alter symbols
    print(f'profil L={L} K={K} S={S}: {len(E)} états, {len(E)**2} couples')
    return len(E),len(E)**2

def experiments():
    f=FEP(); a=f.lift('abcdef',800,0,1)
    weak=a; fifo=a[0]
    for ch in 'ghijkl'*10:
        weak=f.merge(weak,f.lift(ch,100,weak[2],weak[3])); fifo=(fifo+ch)[-6:]
    assert weak==a and fifo=='ghijkl'
    strong=f.merge(a,f.lift('g',1000,0,1)); assert strong[0]=='abcdeg'
    repeated=f.merge(a,f.lift('a',800,0,1)); assert repeated[0]==a[0] and repeated[4][0]==1000
    gone=f.tick(a,800); assert gone[0]==''
    one=FEP(L=1); x=one.lift('a',800,0,1)
    assert one.merge(x,one.lift('b',100,0,1))==x
    assert one.merge(x,one.lift('b',1000,0,1))[0]=='b'
    assert f.erase(a,f.lift('xyz',1000,0,-1))==a
    assert f.erase(a,f.lift('ab',1000,0,-1))[0]=='cdef'
    saturated=f.lift('abcdef',1000,0,1)
    assert f.merge(saturated,f.lift('g',1000,0,1))==saturated
    released=f.tick(saturated)
    assert f.merge(released,f.lift('g',1000,0,1))[0]=='abcdeg'
    print('égalité au plafond : conservation ; après un tick : remplacement')
    print('60 distracteurs faibles : FEP4',weak[0],'; FIFO/FEP3 unitaire',fifo)
    print('entrée forte :',strong,'; consolidation :',repeated,'; oubli :',gone)
    for u in ['wxyz','axyz','dcba','abcd']:
        x=f.lift('abcd',800,0,1); y=f.lift(u,800,0,1)
        print('écho',u,f.score(x,y),f.echo(x,y)[1])
    # Constructive and destructive counterexample, no global algebraic neutral assumed.
    a=f.lift('a',1000,0,1); b=f.lift('b',1000,0,1); c=f.lift('c',1000,0,1)
    print('non-commutativité',f.merge(a,b),f.merge(b,a))
    print('parenthésages',f.merge(f.merge(a,b),c),f.merge(a,f.merge(b,c)))
    assert f.merge(f.merge(a,b),c)!=f.merge(a,f.merge(b,c))
    x=f.lift('a',1000,0,1); y=f.lift('a',500,0,1)
    assert f.echo(f.echo(x,x),y)[1]==550 and f.echo(x,f.echo(x,y))[1]==605
    assert winding([0,2,4,6],8)==1 and winding([0,0,0,0],8)==0 and winding([0,4,0],8) is None


from types import SimpleNamespace
base=SimpleNamespace(FEP=FEP)
def align(K, a, b, z):
    """One phase step, only for constructive interference, no antipodal tie-break."""
    delta = (b-a) % K
    if z <= 0 or delta == 0 or 2*delta == K:
        return a
    return (a + (1 if 2*delta < K else -1)) % K


def rotate(a, g, K):
    m,r,t,s,h = a
    return m,r,(t+g)%K,s,h


def flip(a):
    m,r,t,s,h = a
    return m,r,t,-s,h


def dist(a,b,K):
    d=(b-a)%K
    return min(d,K-d)


class FEP5Candidate(base.FEP):
    def merge(self,a,b):
        u,ra,ta,sa,ha=a; v,rb,tb,sb,hb=b
        S,K,L=self.S,self.K,self.L; z=self.phase(a,b)
        old=list(ha); avail=defaultdict(deque)
        for i,c in enumerate(u): avail[c].append(i)
        new=[]; confirmed=[]
        for j,c in enumerate(v):
            e=min(rb,hb[j]); e=e if not u else e*(K+z)//(2*K)
            if e<self.tau: continue
            if z>0 and avail[c]:
                i=avail[c].popleft(); old[i]=min(S,old[i]+(e+3)//4); confirmed.append(e)
            else: new.append((j,c,e))
        pool=[(0,i,c,h) for i,(c,h) in enumerate(zip(u,old))]+[(1,j,c,e) for j,c,e in new]
        kept=sorted(sorted(pool,key=lambda x:(-x[3],x[0],x[1]))[:L],key=lambda x:(x[0],x[1]))
        ev=confirmed+[h for origin,_,_,h in kept if origin==1]
        if not ev: return a
        q=len(ev); r=self.clamp(ra+sum(ev)//q-S*q//(2*L))
        # Only these two registers differ from FEP 4.0 for accepted updates.
        t,s=(tb,sb) if not u else (align(K,ta,tb,z),sa)
        return (''.join(c for _,_,c,_ in kept),r,t,s,tuple(h for _,_,_,h in kept))


def phase_checks():
    cases=rotations=0
    for K in range(2,17):
        f=base.FEP(K=K)
        for a,b,sa,sb in product(range(K),range(K),(-1,1),(-1,1)):
            x=f.lift('a',1000,a,sa); y=f.lift('a',1000,b,sb)
            z=f.phase(x,y); t=align(K,a,b,z); d=dist(a,b,K)
            assert dist(t,b,K)==(d-1 if z>0 and d>0 else d)
            assert align(K,(-a)%K,(-b)%K,z)==(-t)%K
            if a==b: assert t==a
            cases+=1
            for g in range(K):
                assert align(K,(a+g)%K,(b+g)%K,z)==(t+g)%K
                rotations+=1
    print('Phase primitive:',cases,'cases;',rotations,'rotation checks; distance and reflection verified')


def assembly_checks():
    states=pairs=rotations=0
    for L,K,S in [(1,2,2),(2,2,1),(2,3,2)]:
        f=FEP5Candidate('ab',L,K,S); old=base.FEP('ab',L,K,S); E=set(f.states())
        states+=len(E)
        for a,b in product(E,repeat=2):
            x=f.merge(a,b); y=old.merge(a,b); pairs+=1
            assert x in E and (x[0],x[1],x[4])==(y[0],y[1],y[4])
            assert f.merge(flip(a),flip(b))==flip(x)
            if not b[0] or b[1]<f.tau: assert x==a
            if a[0] and f.phase(a,b)==-K: assert x==a
            if a[0]: assert x[3]==a[3]
            for g in range(K):
                assert f.merge(rotate(a,g,K),rotate(b,g,K))==rotate(x,g,K)
                rotations+=1
        print('Assembly:',(L,K,S),len(E),'states;',len(E)**2,'pairs')
    print('Assembly total:',states,'states;',pairs,'pairs;',rotations,'rotation checks')


def examples():
    old=base.FEP(); f=FEP5Candidate(); a=('a',800,0,1,(100,)); b=f.lift('a',800,0,1)
    x=y=a
    print('step | FEP4 motif/phase/forces | FEP5 candidate motif/phase/forces')
    for i in range(9):
        print(i, (x[0],x[2],x[4]), (y[0],y[2],y[4]))
        if i==5: assert x[0]=='aa' and y[0]=='a' and y[4]==(1000,)
        x=old.merge(x,b); y=f.merge(y,b)
    a=old.lift('a',800,0,1)
    assert old.merge(rotate(a,1,8),rotate(a,1,8))!=rotate(old.merge(a,a),1,8)
    assert f.merge(rotate(a,1,8),rotate(a,1,8))==rotate(f.merge(a,a),1,8)
    # The strong-distractor limitation intentionally remains in stage 1.
    a=f.lift('abcdef',800,0,1); b=f.lift('g',1000,0,1)
    assert f.merge(a,b)[0]=='abcdeg'
    print('Strong distractor still admitted:', f.merge(a,b)[0])



def phase_op(K,a,b):
    return align(K,a,b,K-2*dist(a,b,K))


def defect(f,a,b,c):
    x=f.merge(f.merge(a,b),c); y=f.merge(a,f.merge(b,c))
    # Use a unique sentinel, rather than a character possibly in the alphabet.
    u=list(x[0])+[None]*(f.L-len(x[0])); v=list(y[0])+[None]*(f.L-len(y[0]))
    hx=x[4]+(0,)*(f.L-len(x[4])); hy=y[4]+(0,)*(f.L-len(y[4]))
    return (sum(i!=j for i,j in zip(u,v)), abs(x[1]-y[1]), dist(x[2],y[2],f.K), int(x[3]!=y[3]), sum(abs(i-j) for i,j in zip(hx,hy)))


def research_checks():
    cases=0; sector=0; trajectories=0
    for K in range(2,65):
        def op(a,b): return phase_op(K,a,b)
        histogram=Counter()
        for b,c in product(range(K),repeat=2):
            x=op(op(0,b),c); y=op(0,op(b,c)); d=dist(x,y,K)
            histogram[d]+=1; cases+=1
        expected=0 if K in (2,3) else 2 if K%2==0 or K==5 else 3
        assert max(histogram)==expected
        if K>=4: assert histogram[expected]==2
        if K>=7 and K%2: assert 2 not in histogram
        if K in (2,3,4,5,6,7,8,9,16,64): print('K=',K,'histogram a=0:',dict(sorted(histogram.items())))
        for a in range(K):
            x=a; d=dist(a,0,K); steps=0
            while op(x,0)!=x:
                x=op(x,0);steps+=1;assert steps<=K
            assert steps==(0 if 2*d==K else d)
            assert x==(a if 2*d==K else 0)
            trajectories+=1
    for K,L,S,sign in product(range(2,13),(1,3),(2,3,1000),(-1,1)):
        f=FEP5Candidate('ab',L,K,S); m=('ab'*L)[:L]
        for a,b in product(range(K),repeat=2):
            x=f.lift(m,S,a,sign); y=f.lift(m,S,b,sign)
            assert f.merge(x,y)==f.lift(m,S,phase_op(K,a,b),sign); sector+=1
    f=FEP5Candidate(); a,b,c=[f.lift('a',r,0,1) for r in (100,800,800)]
    assert defect(f,a,b,c)==(0,0,0,0,150)
    f=FEP5Candidate(K=7); a,b,c=[f.lift('abcdef',1000,t,1) for t in (0,3,4)]
    assert defect(f,a,b,c)==(0,0,3,0,0)
    print('Research phase triples, normalized a=0, K=2..64:',cases)
    print('Sector full kernel pairs:',sector,'; fixed-input phase trajectories:',trajectories)
    print('Pure-force defect 150; pure-phase defect 3: verified')


# Chapitre 14 — vérification complémentaire.
from functools import lru_cache

def decorated(x): return x[0],x[4]
def proj(x): return x[0],x[2],x[3],x[4]
def strengths(x, alphabet, L):
    a={c:[] for c in alphabet}
    for c,h in zip(x[0],x[4]): a[c].append(h)
    return tuple(h for c in alphabet for h in a[c]+[0]*(L-len(a[c])))
def minimum(a,b): return tuple(map(min,a,b))
def zero(m,h): return (m,0,0,1,h)
def support(x): return frozenset(x[0])

def check_boolean():
    pairs=band_triples=full_triples=rank_pairs=0
    for L,K,S in [(1,2,1),(2,2,2),(2,3,1)]:
        f=FEP5Candidate('ab',L,K,S); states=list(f.states())
        words=[zero(m,h) for m,h in sorted(set(map(decorated,states)))]
        for a,b in product(states,repeat=2):
            e=f.echo(a,b)
            assert support(e)==support(a)&support(b)
            assert strengths(e,f.alphabet,L)==minimum(strengths(a,f.alphabet,L),strengths(b,f.alphabet,L))
            assert ((e[3]<0)==((a[3]<0)^(b[3]<0)))
            pairs+=1
        for a,b,c in product(words,repeat=3):
            ab=f.echo(a,b)
            assert f.echo(a,a)==a and f.echo(ab,a)==ab
            assert f.echo(ab,c)==f.echo(a,f.echo(b,c))
            band_triples+=1
        if (L,K,S)==(1,2,1):
            for a,b,c in product(states,repeat=3):
                assert proj(f.echo(f.echo(a,b),c))==proj(f.echo(a,f.echo(b,c)))
                full_triples+=1
    f=FEP5Candidate(); a=f.lift('a',1000,0,1); b=f.lift('a',500,0,1)
    x=f.echo(f.echo(a,a),b); y=f.echo(a,f.echo(a,b))
    assert proj(x)==proj(y) and (x[1],y[1])==(550,605)
    print('Echo: couples',pairs,'; triplets bande',band_triples,'; triplets etats complets',full_triples)
    print('Echo: defaut pur de resilience',x,y)
    a=f.lift('a',800,0,1); b=f.lift('b',100,0,1); c=f.lift('b',1000,0,1)
    assert support(b)==support(c) and support(f.merge(a,b))!=support(f.merge(a,c))
    print('Assemblage: meme support entrant, sorties',f.merge(a,b),f.merge(a,c))
    for L,S in product(range(1,7),(1,2,3)):
        f=FEP5Candidate('ab',L,4,S); d=L if S>=2 else min(2,L)
        def emb(mask):
            if S>=2: return zero('a'*L,tuple(1+((mask>>i)&1) for i in range(L)))
            m=''.join(c for i,c in enumerate('ab'[:d]) if mask>>i&1); return zero(m,(1,)*len(m))
        assert len({emb(i) for i in range(1<<d)})==1<<d
        for i,j in product(range(1<<d),repeat=2):
            assert f.echo(emb(i),emb(j))==emb(i&j); rank_pairs+=1
    print('Cubes booleens: 18 profils, couples',rank_pairs)
    n4=low=0
    for a,b,c in product(range(4),repeat=3):
        def op(a,b): return phase_op(4,a,b)
        a0,b0,c0=a&1,b&1,c&1; a1,b1,c1=a>>1,b>>1,c>>1
        assert op(a,b)==(b0|((a1^((a0^b0)&(a1^b1)))<<1))
        defect=((a0^b0)&(b0^c0)&(a1^c1))
        assert dist(op(op(a,b),c),op(a,op(b,c)),4)==2*defect; n4+=1
    for k in range(1,7):
        K=1<<k
        for a,b in product(range(K),repeat=2):
            same=((a^b)&((1<<(k-1))-1))==0
            assert phase_op(K,a,b)&1 == ((a&1)^int(not same)); low+=1
    print('ANF: K=4 triplets',n4,'; bit bas couples K=2..64 puissances de deux',low)
    hist_cases=0
    for K in range(2,10):
        maxsize=0; witness=None
        for tail in product(range(K),repeat=3):
            a=(0,)+tail
            @lru_cache(None)
            def H(w):
                if len(w)==1: return frozenset(w)
                return frozenset(phase_op(K,x,y) for i in range(1,len(w)) for x in H(w[:i]) for y in H(w[i:]))
            p,q,r,s=a
            op=lambda x,y: phase_op(K,x,y)
            v=[op(op(op(p,q),r),s),op(op(p,op(q,r)),s),op(op(p,q),op(r,s)),op(p,op(op(q,r),s)),op(p,op(q,op(r,s)))]
            assert H(a)==frozenset(v); hist_cases+=1
            if len(H(a))>maxsize: maxsize=len(H(a)); witness=(a,v)
        print('H4 K=',K,'max=',maxsize,'temoin=',witness)
    print('H4: quadruplets normalises (DP et 5 formes)',hist_cases)
    extended=0
    for K in range(2,33):
        def op(a,b):
            d=(b-a)%K
            return (a+(1 if 0<2*d<K else -1 if K<2*d<2*K else 0))%K
        mx=0
        for b,c,d in product(range(K),repeat=3):
            ab,bc,cd=op(0,b),op(b,c),op(c,d)
            outputs={op(op(ab,c),d),op(op(0,bc),d),op(ab,cd),op(0,op(bc,d)),op(0,op(b,cd))}
            mx=max(mx,len(outputs)); extended+=1
        expected=1 if K<=3 else 2 if K==4 else 5 if K%2 else 4
        assert mx==expected
    print('H4: quadruplets normalises (5 formes, K=2..32)',extended)
    for K in range(5,257,2):
        h=K//2; a,b,c,d=0,h-1,h,h+2
        op=lambda x,y: phase_op(K,x,y)
        assert [op(op(op(a,b),c),d),op(op(a,op(b,c)),d),op(op(a,b),op(c,d)),op(a,op(op(b,c),d)),op(a,op(b,op(c,d)))]==[3,0,2,K-1,1]
    print('H4: famille impaire constructive, K=5..255: 126 modules')
    print('Toutes les assertions du chapitre 14 sont satisfaites.')

if __name__=='__main__': check_boolean()
