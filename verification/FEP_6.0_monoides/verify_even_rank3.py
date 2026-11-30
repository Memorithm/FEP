"""Finite certificate for all even K>=12, rank K-3 (see chapter source).
Standard Python 3; no dependencies. Normalized first generator T_0.
"""
from collections import deque, Counter


def generators(k):
    return [tuple((a + int(0 < 2*((b-a)%k) < k)
                   - int(2*((b-a)%k)>k))%k for a in range(k))
            for b in range(k)]


def compose(g,f):
    return tuple(g[x] for x in f)


def shift(f,s):
    k=len(f)
    return tuple((f[(x-s)%k]+s)%k for x in range(k))


def holes(f):
    return set(range(len(f)))-set(f)


def cuts(f):
    return frozenset(i for i in range(len(f)) if f[i]==f[(i+1)%len(f)])


def bfs(k):
    ts=generators(k)
    words={ts[0]:(0,)}
    q=deque(words)
    while q:
        f=q.popleft()
        for b,t in enumerate(ts):
            g=compose(t,f)
            if len(holes(g))<=3 and g not in words:
                words[g]=words[f]+(b,)
                q.append(g)
    return words


def local(x,m):
    k=2*m
    candidates=[(a,(x-a*m+m)%k-m) for a in (0,1)]
    return min(candidates,key=lambda z:abs(z[1]))


def inspect(k,certificate=False):
    m=k//2
    words=bfs(k)
    high=[f for f in words if len(holes(f))==3]
    assert len(words)==54 and len(high)==52
    top=[f for f in words if len(holes(f))==2]
    assert len(top)==2
    # Distinct first-generator centers can only be adjacent for rank K-3.
    equiv={f for f in high if any(shift(f,s) in words for s in (-1,1))}
    assert len(equiv)==20
    assert all(len([s for s in (-1,1) if shift(f,s) in words])==1 for f in equiv)
    global_maps={shift(f,s) for f in high for s in range(k)}
    assert len(global_maps)==42*k
    pairs=Counter((cuts(f),frozenset(f)) for f in global_maps)
    assert set(pairs.values())=={1}
    images={frozenset(f) for f in global_maps}
    assert len(images)==7*k
    if certificate:
        # Bounds used in the locality lemma for all m>=64:
        # words (including one extra letter and +/-1 translations) B<=4, L<=10.
        assert m==64
        assert max(map(len,words.values()))<=9
        assert all(abs(local(b,m)[1])<=2 for w in words.values() for b in w)
        assert all(abs(local(y,m)[1])<=3 for f in words for y in holes(f))
        ts=generators(k)
        for f,w in words.items():
            # Rank >=K-3 successors must have a hole in the collapsed triple.
            candidates={(y+d)%k for y in holes(f) for d in (-1,0,1)}
            assert all(abs(local(b,m)[1])<=4 for b in candidates)
            for b,t in enumerate(ts):
                g=compose(t,f)
                if len(holes(g))<=3:
                    assert b in candidates and g in words
        # All rotations of any holes tuple that can match another tuple are
        # shifts obtained as differences of two holes (bounded offsets <=6).
        for f in high:
            h=holes(f)
            assert not any({(x+s)%k for x in h}==h for s in range(1,k))
        # A pair (kernel,image) can coincide only after aligning an initial
        # triple with another triple in the same three missing cuts.
        for f in high:
            for g in high:
                for s in (-1,0,1):
                    if cuts(f)==cuts(shift(g,s)) and holes(f)==holes(shift(g,s)):
                        assert f==shift(g,s)
    print(f'K={k}: normalized={len(high)}, overlap={len(equiv)}, '
          f'maps={len(global_maps)}, images={len(images)}, H multiplicity=1')


if __name__=='__main__':
    for k in range(12,128,2):
        inspect(k)
    inspect(128,certificate=True)
    print('All assertions passed; universality uses the locality lemma.')
