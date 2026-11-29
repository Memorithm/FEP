#!/usr/bin/env python3
"""FEP 6.0 - vérifications reproductibles (Python >= 3.10, sans dépendance).

Le noyau est celui de FEP 5.0 (lois inchangées). Ce script vérifie :
  1. les exemples numériques du noyau (chap. 3-7 du manuel 6.0) ;
  2. la conjugaison kappa (6.0) : morphisme de l'écho sans répétition,
     non compatible avec l'assemblage ; contre-exemple pour kappa_5 ;
  3. le théorème de parité du défaut de phase (K = 2..100) ;
  4. les formes normales algébriques (K = 4 et K = 2^k) ;
  5. la carte types -> décalages (lemme de localité) pour n = 4 ;
  6. sigma_4(K) pour K = 2..64 (preuve assistée de la conjecture paire) ;
  7. les spectres associatifs s_n(f_K) pour n <= 5 et petits K.
Les calculs exhaustifs n = 5 (K <= 92) et n = 6 sont faits par spectre.c.
"""
import itertools
from fractions import Fraction
from math import ceil, floor

# ---------------------------------------------------------------- noyau
class P:
    def __init__(s, L=6, K=8, S=1000):
        s.L, s.K, s.S = L, K, S
        s.tau = -(-S // 4)

def uK(d, K):
    d %= K
    if 0 < 2 * d < K: return 1
    if 2 * d > K: return -1
    return 0

def z_of(a, b, p):
    D = (a[2] - b[2]) % p.K
    D = min(D, p.K - D)
    return a[3] * b[3] * (p.K - 2 * D)

def clamp(t, p): return min(p.S, max(0, t))

def assemble(a, b, p):
    u, ra, ta, sa, ha = a
    v, rb, tb, sb, hb = b
    z = z_of(a, b, p)
    pl = len(u)
    ev = []
    for j in range(len(v)):
        m = min(rb, hb[j])
        ev.append(m if pl == 0 else (m * (p.K + z)) // (2 * p.K))
    h = list(ha); used = [False] * pl
    confirmed, cands = [], []
    for j, s in enumerate(v):
        e = ev[j]
        if e < p.tau: continue
        hit = None
        if z > 0:
            for i in range(pl):
                if not used[i] and u[i] == s: hit = i; break
        if hit is not None:
            used[hit] = True
            h[hit] = min(p.S, h[hit] + -(-e // 4))
            confirmed.append(e)
        else:
            cands.append((s, e, j))
    pool = [(h[i], 0, i, u[i]) for i in range(pl)] + [(e, 1, j, s) for (s, e, j) in cands]
    pool.sort(key=lambda t: (-t[0], t[1], t[2]))
    keep = pool[:p.L]
    res = sorted([t for t in keep if t[1] == 0], key=lambda t: t[2])
    inc = sorted([t for t in keep if t[1] == 1], key=lambda t: t[2])
    V = confirmed + [t[0] for t in inc]
    n = len(V)
    if n == 0: return a
    g = sum(V) // n
    phi = (p.S * n) // (2 * p.L)
    w = ''.join(t[3] for t in res + inc)
    hw = tuple(t[0] for t in res + inc)
    if pl == 0:
        t_, s_ = tb, sb
    else:
        s_ = sa
        t_ = (ta + uK(tb - ta, p.K)) % p.K if z > 0 else ta
    return (w, clamp(ra + g - phi, p), t_, s_, hw)

def lcs(u, v):
    dp = [[0] * (len(v) + 1) for _ in range(len(u) + 1)]
    for i in range(len(u)):
        for j in range(len(v)):
            dp[i+1][j+1] = dp[i][j] + 1 if u[i] == v[j] else max(dp[i][j+1], dp[i+1][j])
    return dp[-1][-1]

def echo(a, b, p):
    u, ra, ta, sa, ha = a
    v, rb, tb, sb, hb = b
    used = [False] * len(v); pairs = []
    for i, s in enumerate(u):
        for j, t in enumerate(v):
            if not used[j] and t == s:
                used[j] = True; pairs.append((i, j)); break
    c, l, N = len(pairs), lcs(u, v), len(u) + len(v)
    z = z_of(a, b, p)
    PA, DA = (2*p.K*N + (8*p.K + z)*(c + l), 10*p.K*N) if N > 0 else (1, 5)
    r = clamp((ra * rb * PA) // (p.S * DA), p)
    w = ''.join(u[i] for i, _ in pairs)
    hw = tuple(min(ha[i], hb[j]) for i, j in pairs)
    return (w, r, (ta + tb) % p.K, sa * sb, hw)

def kappa(x, p):
    """Conjugaison FEP 6.0 : la polarité est conservée."""
    m, r, t, s, h = x
    return (m[::-1], r, (-t) % p.K, s, tuple(reversed(h)))

def kappa5(x, p):
    """Ancienne conjugaison FEP 5.0 (inverse la polarité), pour comparaison."""
    m, r, t, s, h = x
    return (m[::-1], r, (-t) % p.K, -s, tuple(reversed(h)))

def st(m, r, t=0, s=1, h=None):
    return (m, r, t, s, tuple(h) if h is not None else tuple([max(1, r)] * len(m)))

def check_kernel():
    p = P()
    a, b, c = st('a', 100), st('a', 800), st('a', 800)
    x = assemble(assemble(a, b, p), c, p); y = assemble(a, assemble(b, c, p), p)
    assert x == ('a', 1000, 0, 1, (500,)) and y == ('a', 1000, 0, 1, (350,)), (x, y)
    A, Bb = st('a', 1000), st('a', 500)
    assert echo(echo(A, A, p), Bb, p)[1] == 550 and echo(A, echo(A, Bb, p), p)[1] == 605
    a = st('a', 800)
    assert assemble(a, st('b', 100), p) == a
    assert assemble(a, st('b', 1000), p) == ('ab', 1000, 0, 1, (800, 1000))
    big = st('abcdef', 800)
    assert assemble(big, st('g', 1000), p)[0] == 'abcdeg'
    # conjugaison : contre-exemples (section 5.4)
    a, b = st('a', 1000), st('b', 1000)
    assert kappa(assemble(a, b, p), p)[0] == 'ba'
    assert assemble(kappa(a, p), kappa(b, p), p)[0] == 'ab'
    assert assemble(kappa(b, p), kappa(a, p), p)[0] == 'ba'  # ordre inverse : motif ok
    e0, e0b = st('', 900, t=1), st('', 700, t=3)
    assert kappa(assemble(e0, e0b, p), p) != assemble(kappa(e0b, p), kappa(e0, p), p)
    e1, e2 = st('a', 1000), st('a', 1000, t=1)
    lhs = kappa5(echo(e1, e2, p), p); rhs = echo(kappa5(e1, p), kappa5(e2, p), p)
    assert lhs[3] == -1 and rhs[3] == 1          # kappa_5 incompatible avec l'écho
    print('noyau : exemples numériques vérifiés')

def check_conjugation():
    import random
    rng = random.Random(7)
    total = 0
    for (L, K, S, alpha) in [(3, 4, 6, 'ab'), (4, 8, 10, 'abc'), (6, 8, 1000, 'abcdef'), (2, 5, 3, 'ab')]:
        p = P(L=L, K=K, S=S)
        def rnd():
            m = ''.join(rng.sample(alpha, rng.randint(0, min(L, len(alpha)))))
            return (m, rng.randint(0, S), rng.randrange(K), rng.choice([-1, 1]),
                    tuple(rng.randint(1, S) for _ in m))
        for _ in range(50000):
            a, b = rnd(), rnd()
            assert kappa(echo(a, b, p), p) == echo(kappa(a, p), kappa(b, p), p), (a, b)
            total += 1
    p = P()
    a, b = ('aa', 1000, 0, 1, (1, 2)), ('a', 1000, 0, 1, (5,))
    assert kappa(echo(a, b, p), p)[4] == (1,) and echo(kappa(a, p), kappa(b, p), p)[4] == (2,)
    print(f"conjugaison : morphisme de l'écho sans répétition ({total} couples), contre-exemples vérifiés")

# ------------------------------------------------------ secteur saturé
def f(a, b, K): return (a + uK(b - a, K)) % K
def dK(x, y, K): return min((x - y) % K, (y - x) % K)

def check_parity():
    for K in range(2, 101):
        hist = {}
        for a, b, c in itertools.product(range(K), repeat=3):
            d = dK(f(f(a, b, K), c, K), f(a, f(b, c, K), K), K)
            hist[d] = hist.get(d, 0) + 1
        m = max(hist)
        exp = 0 if K in (2, 3) else (2 if (K % 2 == 0 or K == 5) else 3)
        assert m == exp and (K < 4 or hist[m] == 2 * K)
        if K % 2 and K >= 7: assert 2 not in hist
    print('théorème de parité : K = 2..100 vérifié')

def check_anf():
    for a, b, c in itertools.product(range(4), repeat=3):
        D = int(f(f(a, b, 4), c, 4) != f(a, f(b, c, 4), 4))
        bit = lambda x, i: (x >> i) & 1
        assert D == (bit(a,0) ^ bit(b,0)) & (bit(b,0) ^ bit(c,0)) & (bit(a,1) ^ bit(c,1))
    for k in range(1, 8):
        K = 2 ** k
        for a, b in itertools.product(range(K), repeat=2):
            pr = 1
            for i in range(k - 1): pr &= 1 ^ ((a >> i) & 1) ^ ((b >> i) & 1)
            assert f(a, b, K) & 1 == (a & 1) ^ 1 ^ pr
    print('ANF : K = 4 et K = 2..128 (puissances de 2) vérifiées')

def trees(n):
    if n == 1: return ['x']
    return [(l, r) for k in range(1, n) for l in trees(k) for r in trees(n - k)]

def evaluate(t, xs, K):
    it = iter(xs)
    def go(t):
        if t == 'x': return next(it)
        x = go(t[0]); y = go(t[1]); return f(x, y, K)
    return go(t)

def types(xs, K, E):
    h = K // 2; out = []
    for i in range(len(xs)):
        for k in range(i + 1, len(xs)):
            D = (xs[k] - xs[i]) % K
            if D <= E: out.append(('Z', D))
            elif D >= K - E: out.append(('Z', D - K))
            elif abs(D - h) <= E + 1: out.append(('A', D - h))
            elif D < h: out.append(('P',))
            else: out.append(('M',))
    return tuple(out)

def check_locality():
    n, E = 4, 2; T = trees(4)
    def tmap(K):
        m = {}
        for rest in itertools.product(range(K), repeat=3):
            xs = (0,) + rest
            o = tuple(((evaluate(t, xs, K) + K // 2) % K) - K // 2 for t in T)
            ty = types(xs, K, E)
            assert m.setdefault(ty, o) == o
        return m
    assert tmap(58) == tmap(60) and tmap(57) == tmap(59)
    print('lemme de localité : cartes types -> décalages identiques (57,59) et (58,60)')

def sigma(n, K):
    T = trees(n); best = 0
    for rest in itertools.product(range(K), repeat=n - 1):
        xs = (0,) + rest
        best = max(best, len({evaluate(t, xs, K) for t in T}))
    return best

def check_sigma4():
    for K in range(2, 65):
        exp = {2: 1, 3: 1, 4: 2}.get(K, 5 if K % 2 else 4)
        assert sigma(4, K) == exp, K
    print('sigma_4 : K = 2..64 vérifié (seuil de stabilisation 56)')

def check_assoc_spectrum():
    for n, Kmax in ((3, 14), (4, 14), (5, 10)):
        T = trees(n)
        for K in range(2, Kmax + 1):
            vecs = {tuple(evaluate(t, (0,) + xs, K) for xs in itertools.product(range(K), repeat=n - 1)) for t in T}
            exp = 1 if K < 4 else len(T)
            assert len(vecs) == exp, (n, K, len(vecs))
    print('spectre associatif catalan : n = 3, 4 (K <= 14), n = 5 (K <= 10)')

if __name__ == '__main__':
    check_kernel(); check_conjugation(); check_parity(); check_anf(); check_locality()
    check_sigma4(); check_assoc_spectrum()
    print('Toutes les assertions FEP 6.0 sont satisfaites.')
