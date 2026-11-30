"""Independent checks of the odd maximum and even maximal-rank obstruction.
Finite checks are complementary to the proofs. Python 3.10+, standard library.
"""


def step(k, a, b):
    d = (b-a) % k
    return (a + int(0 < 2*d < k) - int(2*d > k)) % k


def generators(k):
    return [tuple(step(k, a, b) for a in range(k)) for b in range(k)]


def compose(g, f):
    return tuple(g[x] for x in f)


def monoid(k):
    ts = generators(k)
    identity = tuple(range(k))
    seen = {identity}
    todo = [identity]
    for f in todo:
        for g in ts:
            h = compose(g, f)
            if h not in seen:
                seen.add(h)
                todo.append(h)
    return seen


def cyclic_points(f):
    image = set(range(len(f)))
    for _ in f:
        image = {f[x] for x in image}
    return image


def main():
    for k, expected in ((2, 1), (3, 4), (4, 9)):
        ms = monoid(k)
        assert len(ms) == expected
        for f in ms:
            assert all(f[x] == x for x in cyclic_points(f))
        print(f'K={k}: monoid size {len(ms)}, aperiodic')
    odd = 0
    for k in range(5, 302, 2):
        m = k//2
        f = tuple(range(k))
        for j in range(k):
            b = j*m % k
            f = tuple(step(k, x, b) for x in f)
        expected = (2, 2) + tuple(range(3, k)) + (2,)
        assert f == expected
        assert set(f) == set(range(2, k))
        odd += 1
    print(f'odd K=5..301: exact word transformation checked for {odd} modules')
    pairs = 0
    for k in range(6, 82, 2):
        m = k//2
        ts = generators(k)
        images = [set(t) for t in ts]
        maximal = set(ts)
        for b, t in enumerate(ts):
            assert images[b] == set(range(k)) - {(b+m-1)%k, (b+m+1)%k}
            assert len(images[b]) == k-2
            for c, g in enumerate(ts):
                preserves = len({g[x] for x in images[b]}) == k-2
                assert preserves == (c == (b+m)%k)
                if preserves:
                    assert all(t[g[x]] == x for x in images[b])
                    maximal.add(compose(g, t))
                pairs += 1
        assert len(maximal) == 2*k
    print(f'even K=6..80: {pairs} ordered generator-image pairs checked; 2K maximal-rank maps')
    print('All assertions passed.')


if __name__ == '__main__':
    main()
