"""Noyau FEP 6.0 (release 1.0, chapitres 1 à 4) réécrit en Python depuis le texte normatif.

Relecture indépendante du 04/12/2026. Ce module n'importe et ne traduit aucun code
du dépôt : il suit uniquement docs/source/FEP_6.0_manuel.src.html (§§1.1-4.2), avec
les constantes du profil de référence (tau=ceil(S/4), rho=4, phi0=1/2, omega=(1/5,4/5,1/10)).

État : (m, r, t, s, h) avec m tuple de symboles (entiers 0..B-1), h tuple de forces.
"""
from dataclasses import dataclass
from fractions import Fraction
from itertools import product


@dataclass(frozen=True)
class Profil:
    B: int
    L: int
    K: int
    S: int

    @property
    def tau(self):
        return -(-self.S // 4)


def dist(x, y, K):
    return min((x - y) % K, (y - x) % K)


def pas(d, K):
    """u_K(d) du §1.3."""
    d %= K
    if 0 < 2 * d < K:
        return 1
    if K < 2 * d < 2 * K:
        return -1
    return 0


def interf(a, b, P):
    return a[3] * b[3] * (P.K - 2 * dist(a[2], b[2], P.K))


def clamp(x, P):
    return min(P.S, max(0, x))


def assemblage(a, b, P):
    """a ⊕ b, §2."""
    u, ra, ta, sa, ha = a
    v, rb, tb, sb, hb = b
    p = len(u)
    z = interf(a, b, P)
    forces = list(ha)
    libre = [True] * p
    confirmees = []          # évidences confirmées
    candidates = []          # (force, indice entrant, symbole)
    for j, sym in enumerate(v):
        brute = min(rb, hb[j])
        e = brute if p == 0 else (brute * (P.K + z)) // (2 * P.K)
        if e < P.tau:
            continue                      # rejetée
        i = None
        if z > 0:
            for k in range(p):
                if libre[k] and u[k] == sym:
                    i = k
                    break
        if i is not None:
            libre[i] = False
            forces[i] = min(P.S, forces[i] + -(-e // 4))
            confirmees.append(e)
        else:
            candidates.append((e, j, sym))
    # sélection : force décroissante, résidente avant candidate, indice croissant
    pool = [(-forces[i], 0, i) for i in range(p)] + [(-e, 1, j) for (e, j, _) in candidates]
    pool.sort()
    gardes = pool[:P.L]
    res_g = sorted(i for (_, c, i) in gardes if c == 0)
    cand_g = sorted(j for (_, c, j) in gardes if c == 1)
    par_j = {j: (e, sym) for (e, j, sym) in candidates}
    V = confirmees + [par_j[j][0] for j in cand_g]
    n = len(V)
    if n == 0:
        return a
    w = tuple(u[i] for i in res_g) + tuple(par_j[j][1] for j in cand_g)
    hw = tuple(forces[i] for i in res_g) + tuple(par_j[j][0] for j in cand_g)
    g = sum(V) // n
    phi = (P.S * n) // (2 * P.L)
    r = clamp(ra + g - phi, P)
    if p == 0:
        t, s = tb, sb
    else:
        t, s = (ta + (pas(tb - ta, P.K) if z > 0 else 0)) % P.K, sa
    return (w, r, t, s, hw)


def lcs(x, y):
    T = [[0] * (len(y) + 1) for _ in range(len(x) + 1)]
    for i in range(len(x)):
        for j in range(len(y)):
            T[i + 1][j + 1] = T[i][j] + 1 if x[i] == y[j] else max(T[i][j + 1], T[i + 1][j])
    return T[-1][-1]


def score(a, b, P, l=None):
    """A = omega0 + (omega1 + omega2 z/K) Q, exact (Fraction)."""
    u, v = a[0], b[0]
    N = len(u) + len(v)
    if N == 0:
        return Fraction(1, 5)
    c = len(comm(u, v)[0])
    ell = lcs(u, v)
    z = interf(a, b, P)
    Q = Fraction(c + ell, N)
    return Fraction(1, 5) + (Fraction(4, 5) + Fraction(z, 10 * P.K)) * Q


def comm(u, v):
    pris = [False] * len(v)
    paires = []
    for i, sym in enumerate(u):
        for j, w in enumerate(v):
            if not pris[j] and w == sym:
                pris[j] = True
                paires.append((i, j))
                break
    return paires, None


def echo(a, b, P):
    """a ⊗ b, §3."""
    paires, _ = comm(a[0], b[0])
    A = score(a, b, P)
    r = clamp((a[1] * b[1] * A.numerator) // (P.S * A.denominator), P)
    m = tuple(a[0][i] for i, _ in paires)
    h = tuple(min(a[4][i], b[4][j]) for i, j in paires)
    return (m, r, (a[2] + b[2]) % P.K, a[3] * b[3], h)


def effacement(a, b, P):
    """a ⊖ b, §4.1."""
    u, v = a[0], b[0]
    q = len(v)
    z = interf(a, b, P)
    if q == 0 or tuple(u[:q]) != tuple(v) or z >= 0:
        return a
    h = list(a[4])
    tot = 0
    for j in range(q):
        dlt = min(h[j], (min(b[1], b[4][j]) * (-z)) // P.K)
        h[j] -= dlt
        tot += dlt
    if tot == 0:
        return a
    garde = [k for k in range(len(u)) if h[k] > 0]
    return (tuple(u[k] for k in garde), max(0, a[1] - tot // q), a[2], a[3], tuple(h[k] for k in garde))


def oubli(a, d, P):
    """F_d, §4.2."""
    garde = [k for k in range(len(a[0])) if a[4][k] - d > 0]
    return (tuple(a[0][k] for k in garde), max(0, a[1] - d), a[2], a[3], tuple(a[4][k] - d for k in garde))


def etats(P):
    out = []
    for l in range(P.L + 1):
        for m in product(range(P.B), repeat=l):
            for h in product(range(1, P.S + 1), repeat=l):
                for r in range(P.S + 1):
                    for t in range(P.K):
                        for s in (-1, 1):
                            out.append((m, r, t, s, h))
    return out


def cardinal(P):
    return 2 * P.K * (P.S + 1) * sum((P.B * P.S) ** j for j in range(P.L + 1))
