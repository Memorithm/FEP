#!/usr/bin/env python3
"""FEP release 1.0, niveau 1: independent checks of the pointwise-spectrum theorem.
Python 3.10+, no dependencies. Finite tests complement the analytic proof.
"""
from functools import lru_cache
from itertools import product


def f(k, a, b):
    d = (b-a) % k
    return (a + (0 < 2*d < k) - (k < 2*d < 2*k)) % k


def spectrum(k, a):
    @lru_cache(None)
    def interval(i, j):
        if j-i == 1:
            return {a[i] % k}
        return {f(k, x, y) for t in range(i+1, j)
                for x in interval(i, t) for y in interval(t, j)}
    return interval(0, len(a))


@lru_cache(None)
def trees(n):
    if n == 1:
        return (None,)
    return tuple((j, l, r) for j in range(1, n)
                 for l in trees(j) for r in trees(n-j))


def evaluate(k, a, t):
    if t is None:
        return a[0] % k
    j, l, r = t
    return f(k, evaluate(k, a[:j], l), evaluate(k, a[j:], r))


def explicit(k, a):
    return {evaluate(k, a, t) for t in trees(len(a))}


def expected(k, n):
    assert n >= 6
    if k <= 3:
        return 1
    if k == 4:
        return 2
    return min(k, 2*n-2 if k % 2 else 2*n-3)


SMALL = {2: (0,)*6, 3: (0,)*6, 4: (0,1,2,2,2,2),
         5: (0,0,0,1,2,4), 6: (0,0,1,2,3,4),
         7: (0,0,2,3,4,5), 8: (0,2,3,4,5,5),
         9: (0,3,4,5,4,6)}


def witness(k, n):
    assert k >= 2 and n >= 6
    m = k//2
    if k in SMALL:
        a = SMALL[k]
    elif k % 2 == 0:
        a = (0,m+1,m,m-1,m-2,m)
    elif k == 11:
        a = (0,6,5,4,7,4)
    elif k == 13:
        a = (0,7,6,7,5,4) if n == 6 else (0,7,6,5,4,8,6)
    elif n == 6:
        a = (0,m+1,m,m,m-1,m-3)
    else:
        a = (0,m+1,m,m-1,m-2,m-3,m)
    return a + (a[-1],)*(n-len(a))


def symbolic_seed(offsets, odd):
    # First leaf is 0; all other leaves are mu+t. For large mu,
    # tail operations are ordinary integer steps; prefix-to-tail
    # operations use the antipodal rule, without modulo arithmetic.
    a = (0,) + tuple(offsets)
    @lru_cache(None)
    def interval(i, j):
        if j-i == 1:
            return {a[i]}
        out = set()
        for t in range(i+1, j):
            for x in interval(i,t):
                for y in interval(t,j):
                    if i:
                        step = (y>x)-(y<x)
                    elif odd:
                        step = 1 if y<=x else -1
                    else:
                        step = (x>y)-(x<y)
                    out.add(x+step)
        return out
    return [sorted(interval(0,j)) for j in range(2,len(a)+1)]


if __name__ == '__main__':
    seeds = [((1,0,-1,-2,0), False, range(-5,4)),
             ((1,0,0,-1,-3), True, range(-5,5)),
             ((1,0,-1,-2,-3,0), True, range(-6,6))]
    for offsets, odd, target in seeds:
        values = symbolic_seed(offsets, odd)
        assert values[-1] == list(target)
        print('symbolic seed', 'odd' if odd else 'even', offsets, values)
    seed_checks = 0
    for k in range(2,81):
        for n in (6,7,8):
            a = witness(k,n)
            s = spectrum(k,a)
            assert s == explicit(k,a), (k,n,a,s)
            assert len(s) == expected(k,n), (k,n,a,s)
            seed_checks += 1
    print('independent tree enumeration on witnesses:', seed_checks)
    count = 0
    # Exhaustive finite upper-bound checks, normalized by rotation.
    for k in range(2,10):
        for n in range(3,7):
            cap = min(k, 2*n-2 if k%2 else 2*n-3)
            for a0 in product(range(k), repeat=n-1):
                s = spectrum(k, (0,)+a0)
                assert len(s) <= cap
                if k <= 3:
                    assert len(s)==1
                elif k == 4:
                    assert len(s)<=2
                count += 1
    print('exhaustive normalized upper-bound cases:', count)
    count = 0
    for k in range(2,81):
        for n in range(6,19):
            assert len(spectrum(k,witness(k,n))) == expected(k,n), (k,n)
            count += 1
    print('constructive witnesses checked:', count)
    print('All checks passed; universal result relies on the analytic proof.')
