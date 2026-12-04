#!/usr/bin/env python3
"""FEP 6.0 niveau 1 — fusions : contrôles finis des résultats R1-R4.

Lois FEP 6.0 inchangées. Seule la loi de phase f_K(a,b) = a + u_K(b-a) mod K
est utilisée (chap. 17 : T_b(x) = f_K(x,b)). Python >= 3.8, sans dépendance.
R1 synchronisation ; R2 spectre du noyau de l'écho ; R3 enroulement de
l'automate cellulaire ; R4 périodes (groupes locaux) pour l'échelle booléenne.
"""
import math, random
from collections import deque

def u(d, K):
    d %= K
    if 0 < 2 * d < K: return 1
    if 2 * d > K: return -1
    return 0

def T(b, K): return tuple((x + u(b - x, K)) % K for x in range(K))

def check(ok, msg):
    if not ok: raise SystemExit("FAIL " + msg)

# ---------------------------------------------------------------- R1
def reset_length(K):
    Ts = [T(b, K) for b in range(K)]
    full = (1 << K) - 1
    dist = {full: 0}; q = deque([full])
    while q:
        m = q.popleft()
        if m & (m - 1) == 0: return dist[m]
        for t in Ts:
            n = 0; mm = m
            while mm:
                x = (mm & -mm).bit_length() - 1; mm &= mm - 1; n |= 1 << t[x]
            if n not in dist: dist[n] = dist[m] + 1; q.append(n)

def witness(K):
    m = K // 2
    if K % 2: return [0] * m
    return [0, 1] if K == 4 else [0, 1] + [0] * (m - 3) + [1]

for K in range(3, 17):
    check(reset_length(K) == K // 2, f"R1 BFS K={K}")
for K in range(3, 201):
    S = set(range(K))
    for b in witness(K):
        t = T(b, K); S = {t[x] for x in S}
    check(len(S) == 1 and len(witness(K)) == K // 2, f"R1 témoin K={K}")
print("R1 synchronisation : BFS exacte K=3..16, témoins K=3..200 : longueur floor(K/2)")

# ---------------------------------------------------------------- R2
for K in range(3, 81):
    mu = K // 2
    c = [K - 2 * min(D, K - D) for D in range(K)]
    for j in range(K):
        lam = sum(c[D] * math.cos(2 * math.pi * j * D / K) for D in range(K))
        if j == 0: ex = K * K / 2 if K % 2 == 0 else (K * K + 1) / 2
        elif K % 2 == 0: ex = (1 - (-1) ** j) / math.sin(math.pi * j / K) ** 2
        else: ex = 2 * math.sin(math.pi * j * mu / K) ** 2 / math.sin(math.pi * j / K) ** 2
        check(abs(lam - ex) < 1e-6 * max(1, K * K), f"R2 K={K} j={j}")
        check(ex > 1e-9 if K % 2 else (ex > 1e-9) == (j % 2 == 1 or j == 0), f"R2 signe K={K} j={j}")
print("R2 spectre de l'écho : formule exacte K=3..80 ; défini positif (K impair), rang K/2+1 (K pair)")

# ---------------------------------------------------------------- R3
def wind(x, K):
    s = 0
    for i in range(len(x)):
        d = (x[(i + 1) % len(x)] - x[i]) % K
        s += d if 2 * d < K else (d - K if 2 * d > K else 0)
    return s

def step(x, K, side):
    n = len(x)
    return tuple((x[i] + u(x[(i + side) % n] - x[i], K)) % K for i in range(n))

import itertools
cases = 0
for K in (3, 5, 7):
    for n in range(2, 7 if K < 7 else 6):
        for x in itertools.product(range(K), repeat=n):
            w = wind(x, K)
            for side in (1, -1):
                check(wind(step(x, K, side), K) == w, f"R3 K={K} x={x}")
                cases += 1
rng = random.Random(2026)
for K in (9, 11, 13, 21):
    for _ in range(200):
        x = tuple(rng.randrange(K) for _ in range(30)); w = wind(x, K)
        for t in range(100):
            x = step(x, K, 1 if t % 2 == 0 else -1); check(wind(x, K) == w, f"R3 aléatoire K={K}")
            cases += 1
broken = {}
for K in (6, 8, 12):
    for _ in range(200):
        x = tuple(rng.randrange(K) for _ in range(30)); w = wind(x, K)
        for t in range(100):
            x = step(x, K, 1 if t % 2 == 0 else -1)
            if wind(x, K) != w: broken[K] = broken.get(K, 0) + 1; break
check(all(broken.get(K, 0) > 0 for K in (6, 8, 12)), "R3 pair : aucune rupture")
print(f"R3 enroulement : conservé sur {cases} pas (K impair) ; ruptures K pair (sur 200) : {broken}")

# ---------------------------------------------------------------- R4
def period(g, K):
    pw = [g]; idx = {g: 0}
    while True:
        n = tuple(g[pw[-1][x]] for x in range(K))
        if n in idx: return len(pw) - idx[n]
        idx[n] = len(pw); pw.append(n)

def compose(word, K):
    g = tuple(range(K))
    for b in word:
        t = T(b, K); g = tuple(t[g[x]] for x in range(K))
    return g

def periods(K):
    gens = [T(b, K) for b in range(K)]
    seen = set(gens); fr = list(gens)
    while fr:
        nf = []
        for g in fr:
            for h in gens:
                c = tuple(h[g[x]] for x in range(K))
                if c not in seen: seen.add(c); nf.append(c)
        fr = nf
    return sorted({period(g, K) for g in seen})

expect = {3: [1], 4: [1], 5: [1, 2, 3], 6: [1, 2, 3], 7: [1, 2, 3, 4, 5], 8: [1, 2, 3, 4, 5]}
for K, p in expect.items():
    check(periods(K) == p, f"R4 périodes K={K}")
W = {6: {2: (0, 0, 1, 3, 4), 3: (0, 1, 3, 4)}, 8: {2: (0, 0, 2, 4, 5), 3: (0, 0, 1, 3, 4, 5)},
     10: {2: (0, 2, 4, 6, 8), 3: (0, 2, 4, 6, 8)}, 12: {2: (0, 0, 3, 5, 6, 8), 3: (0, 0, 3, 5, 6, 8)},
     14: {2: (0, 0, 4, 6, 8, 10), 3: (0, 1, 4, 6, 9, 10)}, 16: {2: (0, 1, 5, 7, 10, 12), 3: (0, 2, 5, 7, 10, 12)}}
for K, d in W.items():
    for q, w in d.items():
        check(period(compose(w, K), K) % q == 0, f"R4 témoin Z/{q} K={K}")
print("R4 échelle booléenne : M_K apériodique pour K<=4 ; Z/2 et Z/3 présents K=5..8 (énumération) et K pair 6..16 (témoins)")
print("PASS_FEP_FUSIONS_R1_R4")
