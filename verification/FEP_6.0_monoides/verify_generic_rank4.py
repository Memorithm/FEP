"""Independent checks of the generic four-hole group theorem (FEP 6.0)."""
from math import gcd


def T(k, b, x):
    d = (b-x) % k
    return (x + (0 < 2*d < k) - (2*d > k)) % k


def pair(k, a, c):
    return frozenset((a-1)%k for a in (a,c)) | frozenset((a+1)%k for a in (a,c))


def check(k, d):
    m = k//2
    r = k-4
    h = pair(k,0,d)
    I = sorted(set(range(k))-h)
    # The explicit even two-letter idempotents P_a contract midpoint triples.
    e = tuple(range(k))
    for a in (0,d):
        e = tuple(T(k,(a+m)%k,T(k,a,x)) for x in e)
    assert set(e)==set(I) and all(e[x]==x for x in I)
    # Traverse the image graph without immediate backtracking.
    x = I[:]
    b = 0
    steps = 0
    while True:
        h1 = set(range(k))-set(x)
        cand = [a for a in range(k) if sum((a+j)%k in h1 for j in (-1,0,1))>=2]
        assert len(cand)==2 and b in cand
        y = [T(k,b,z) for z in x]
        assert len(set(y))==r
        assert [T(k,(b+m)%k,z) for z in y]==x
        x = y
        steps += 1
        h1 = set(range(k))-set(x)
        if h1==h:
            break
        rev=(b+m)%k
        nxt=[a for a in range(k) if a!=rev and sum((a+j)%k in h1 for j in (-1,0,1))>=2]
        assert len(nxt)==1
        b=nxt[0]
        assert steps<=2*k
    shift=I.index(x[0])
    assert x==[I[(j+shift)%r] for j in range(r)]
    actual=r//gcd(r,shift)
    if 2*d==m+1:
        q=(m-1)//2
        assert steps==k//gcd(k,q)
        expected=r if m%4==1 else r//2
    else:
        assert steps==2*k//gcd(k,m-1)
        expected=r//4 if m%2==0 else r//2
    assert actual==expected,(k,d,steps,shift,actual,expected)
    return actual


if __name__=='__main__':
    count=0
    # Every generic shape for the enumerated moduli; larger cases sampled.
    for k in range(18,66,2):
        for d in range(5,k//2-3):
            check(k,d)
            count+=1
    print(f'Every generic shape K=18..64: {count} certificates')
    count=0
    for k in range(66,202,2):
        m=k//2
        for d in sorted({5,m-4,(m+1)//2}):
            check(k,d)
            count+=1
    print(f'Generic boundary and central shapes K=66..200: {count} certificates')
    print('All assertions passed.')
