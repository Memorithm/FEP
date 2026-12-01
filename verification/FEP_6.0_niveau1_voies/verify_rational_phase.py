#!/usr/bin/env python3
"""Exact checks for the experimental fixed-unit phase extension (not FEP core)."""
from math import gcd


def step(x, p, q):
    if x == 0 or 2*x == p:
        return x
    return (x + (q if 2*x > p else -q)) % p


def verify(p, q):
    r = q % p
    if r == 0:
        assert all(step(x,p,q) == x for x in range(p))
        return p, 0, p, 0
    d = min(r, p-r)
    bound = (p+2*d-1)//(2*d)
    fixed = cycles = maximum = 0
    for x in range(p):
        y = step(x,p,q)
        z = step(y,p,q)
        if y == x:
            fixed += 1
            assert x == 0 or 2*x == p
        if y != x and z == x:
            cycles += 1
            if 2*r < p:
                assert 0 < min(x,p-x) < r
            elif 2*r > p:
                assert 0 < abs(2*x-p) < 2*d
        u = x
        for t in range(bound+1):
            v = step(u,p,q)
            if step(v,p,q) == u:
                break
            u = v
        else:
            raise AssertionError((p,q,x,bound))
        maximum = max(maximum,t)
        # q modulo p determines the complete dynamics.
        assert y == step(x,p,q+3*p)
    assert fixed == 1 + (p%2 == 0)
    assert cycles%2 == 0
    expected = (r-1 if 2*r < p else (p-2)//2 if 2*r == p else d-(p%2 == 0))
    assert cycles//2 == expected, (p,q,cycles,expected)
    return fixed,cycles//2,p,maximum


def main():
    pairs = states = 0
    for p in range(1,101):
        for q in range(1,p+1):
            if gcd(p,q) != 1:
                continue
            _,_,n,_ = verify(p,q)
            pairs += 1
            states += n
    print(f'PASS coprime (p,q) representatives: {pairs}; states: {states}')
    for p,q in [(1,2),(2,3),(3,4),(3,5),(5,7),(7,8),(22,7),(333,106),(355,113)]:
        f,c,n,t = verify(p,q)
        print(f'K={p}/{q}: states={n}, fixed={f}, 2-cycles={c}, max transient={t}')


if __name__ == '__main__':
    main()
