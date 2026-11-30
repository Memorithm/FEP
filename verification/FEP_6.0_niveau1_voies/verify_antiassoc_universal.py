"""Independent finite checks; analytic proof in docs/source.
Reconstruct a hidden ordered binary tree using only ternary phase queries.
Python 3.10+, standard library. Run without -O.
"""
from functools import lru_cache
from math import comb
from random import Random


@lru_cache(None)
def trees(lo, hi):
    if lo == hi:
        return (lo,)
    return tuple((a, b) for j in range(lo, hi)
                 for a in trees(lo, j) for b in trees(j+1, hi))


def evaluate(tree, a, k):
    if isinstance(tree, int):
        return a[tree]
    x, y = (evaluate(t, a, k) for t in tree)
    d = (y-x) % k
    return (x + (0 < 2*d < k) - (2*d > k)) % k


def reconstruct(n, k, oracle):
    calls = 0

    def recover(lo, j, ancestors):
        nonlocal calls
        if lo == j:
            return j
        # j-1 is necessarily the last left-block endpoint.
        children = [j-1]

        def test(candidates):
            nonlocal calls
            a = [1]*n
            a[j] = 2
            for i in candidates:
                a[i] = 0
            # The possible non-neutral value alternates on the path upward.
            sign = 2
            for p in reversed(ancestors):
                sign = 2-sign
                a[p] = sign
            calls += 1
            result = oracle(a)
            if k == 4:
                assert result in (0, 2)
                return result == 0
            assert result in (1, sign)
            return (result == 1) != (len(ancestors) % 2 == 1)

        def search(candidates):
            if not candidates or not test(candidates):
                return
            if len(candidates) == 1:
                children.append(candidates[0])
                return
            mid = len(candidates)//2
            search(candidates[:mid])
            search(candidates[mid:])

        search(list(range(lo, j-1)))
        blocks = []
        for end in sorted(children):
            blocks.append(recover(lo, end, ancestors+(j,)))
            lo = end+1
        result = j
        for block in reversed(blocks):
            result = (block, result)
        return result

    return recover(0, n-1, ()), calls


def random_tree(lo, hi, rng):
    if lo == hi:
        return lo
    j = rng.randrange(lo, hi)
    return random_tree(lo, j, rng), random_tree(j+1, hi, rng)


def fixed_probes(n):
    # The two smallest active indices are nonconsecutive; final phase is 2.
    for mask in range(1, 1 << (n-1)):
        active = [i for i in range(n-1) if mask & (1 << i)] + [n-1]
        if active[1] == active[0]+1:
            continue
        a = [1]*n
        sign = 2
        a[-1] = sign
        for i in range(n-2, -1, -1):
            if mask & (1 << i):
                sign = 2-sign
                a[i] = sign
        yield a


def main():
    for k in (4, 5, 6, 7, 8, 101):
        table = [[evaluate((0, 1), [a, b], k) for b in range(3)] for a in range(3)]
        expected = [[0, 1, 0], [0, 1, 2], [2, 1, 2]] if k == 4 else [[0, 1, 1], [0, 1, 2], [1, 1, 2]]
        assert table == expected
    print('Ternary tables checked for K=4,5,6,7,8,101')
    for k in (4, 5):
        total = 0
        for n in range(2, 11):
            ts = trees(0, n-1)
            assert len(ts) == comb(2*n-2, n-1)//n
            maximum = 0
            for t in ts:
                got, calls = reconstruct(n, k, lambda a: evaluate(t, a, k))
                assert got == t, (k, n, t, got)
                assert calls <= (n-1)*(1+2*(n-1).bit_length())
                maximum = max(maximum, calls)
            total += len(ts)
            print(f'K={k} n={n}: all {len(ts)} trees recovered; max queries={maximum}')
        print(f'K={k}: {total} exhaustive tree reconstructions')
    for k in (4, 5):
        for n in range(2, 9):
            probes = list(fixed_probes(n))
            assert len(probes) == (1 << (n-2))-1
            ts = trees(0, n-1)
            signatures = {tuple(evaluate(t, a, k) for a in probes) for t in ts}
            assert len(signatures) == len(ts)
        print(f'K={k}: fixed alternating probe family separates all trees n=2..8')
    rng = Random(20261130)
    total = 0
    for k in (4, 5, 6, 7, 8, 9, 32, 101):
        for n in (16, 32, 64):
            for _ in range(20):
                t = random_tree(0, n-1, rng)
                got, calls = reconstruct(n, k, lambda a: evaluate(t, a, k))
                assert got == t and calls <= (n-1)*(1+2*(n-1).bit_length())
                total += 1
    print(f'{total} seeded larger reconstructions, n=16,32,64, K=4..101')
    print('All assertions passed.')


if __name__ == '__main__':
    main()
