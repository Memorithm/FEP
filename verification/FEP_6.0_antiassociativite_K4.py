#!/usr/bin/env python3
"""FEP 6.0: constructive separation of all ordered binary trees for K=4."""
from functools import lru_cache
from itertools import combinations
from math import comb


@lru_cache(None)
def trees(i, j):
    if i == j:
        return (i,)
    return tuple((a, b) for k in range(i, j)
                 for a in trees(i, k) for b in trees(k+1, j))


@lru_cache(None)
def end(t):
    return t if isinstance(t, int) else end(t[1])


@lru_cache(None)
def spine(t):
    blocks = []
    while not isinstance(t, int):
        t, b = t
        blocks.append(b)
    return t, tuple(reversed(blocks))


def selector(t, low):
    if isinstance(t, int):
        return t
    a, b = t
    return selector(a if low[end(a)] == low[end(b)] else b, low)


def separator(t, u, n):
    assert t != u
    first, a = spine(t)
    other, b = spine(u)
    assert first == other
    ea, eb = tuple(map(end, a)), tuple(map(end, b))
    low = [0]*n
    if ea != eb:
        low[min(set(ea) ^ set(eb))] = 1
        return low
    for j, (v, w) in enumerate(zip(a, b)):
        if v != w:
            low = separator(v, w, n)
            bit = low[ea[j]]
            low[first if j == 0 else ea[j-1]] = 1-bit
            for e in ea[j+1:]:
                low[e] = bit
            return low
    raise AssertionError('distinct trees have identical decomposition')


def f(a, b):
    d = (b-a) % 4
    return (a + (d == 1) - (d == 3)) % 4


def evaluate(t, phases):
    if isinstance(t, int):
        return phases[t]
    return f(evaluate(t[0], phases), evaluate(t[1], phases))


if __name__ == '__main__':
    for a in range(4):
        for b in range(4):
            assert f(a, b) == 2*((a if a % 2 == b % 2 else b)//2) + b % 2
    print('K=4 binary law: 16 cases')
    total = 0
    for n in range(2, 9):
        ts = trees(0, n-1)
        assert len(ts) == comb(2*n-2, n-1)//n
        count = 0
        for t, u in combinations(ts, 2):
            low = separator(t, u, n)
            i, j = selector(t, low), selector(u, low)
            assert i != j
            phases = [2*(k == i) + v for k, v in enumerate(low)]
            assert evaluate(t, phases) == 2 + low[-1]
            assert evaluate(u, phases) == low[-1]
            count += 1
        total += count
        print(f'n={n}: {len(ts)} trees; {count} pairs separated')
    print(f'Total: {total} pairs; zero assertion failures')
