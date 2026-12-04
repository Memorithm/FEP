"""Relecture indépendante des PR #81 (monoïde de l'état complet) et #82 (calcul booléen).

Utilise uniquement le noyau Python fep_noyau (écrit depuis le manuel 6.0, §§1-4).
Sortie : résumé JSON et RELECTURE_81_82_PASS.
"""
import json, math, sys, pathlib
from collections import Counter
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from fep_noyau import Profil, assemblage, echo, effacement, oubli, etats

R = Counter()


def ok(c, m):
    if not c:
        raise SystemExit("ECHEC : " + m)


def codes(P):
    g = max(0, P.tau - P.S // 2)
    return [((a,) * P.L, g, t, s, (P.tau,) * P.L) for a in range(P.B) for t in range(P.K) for s in (-1, 1)]


def U(c, P):   # entrée d'effacement unitaire de polarité opposée (§9.1)
    return (c[0], 1, c[2], -c[3], (1,) * P.L)


def J(c, P):   # entrée d'assemblage au seuil (§9.1)
    return (c[0], P.tau, c[2], c[3], (P.tau,) * P.L)


def Dw(c, P):
    return [("eff", U(c, P))] * P.tau


def Iw(c, P):
    return [("ass", J(c, P))]


def run(word, x, P):
    for op, b in word:
        x = assemblage(x, b, P) if op == "ass" else effacement(x, b, P) if op == "eff" else echo(x, b, P)
    return x


# ---------- #81 §9 : sélectivité, transferts, fusions, transpositions ----------
for P in [Profil(B, L, K, S) for B, L in ((2, 1), (2, 2), (3, 1), (2, 3)) for K in (2, 3, 4, 5) for S in (1, 2, 3, 5, 8)]:
    C = codes(P)
    ok(len(C) == 2 * P.B * P.K, "m=2BK")
    for i, ci in enumerate(C):
        for k, ck in enumerate(C):
            y = run(Dw(ci, P), ck, P)
            ok(y == ((((), 0, ci[2], ci[3], ())) if k == i else ck), f"D_i {P}")
            y = run(Iw(ci, P), ck, P)
            ok(k == i or y == ck, f"I_i {P}")
            R["81_selectivite"] += 2
        vide = ((), 0, ci[2], ci[3], ())
        for t in range(P.K):
            for s in (-1, 1):
                ok(run(Iw(ci, P), ((), 0, t, s, ()), P) == ci, f"I_i sur vide {P}")
    for i, ci in enumerate(C):
        for j, cj in enumerate(C):
            if i == j:
                continue
            Rij = Dw(ci, P) + Dw(cj, P) + Iw(cj, P)
            for k, ck in enumerate(C):
                ok(run(Rij, ck, P) == (cj if k in (i, j) else ck), f"fusion {P}")
                R["81_fusions"] += 1
    w = C[-1]
    for i in range(min(4, len(C) - 1)):
        for j in range(i + 1, min(5, len(C) - 1)):
            ci, cj = C[i], C[j]
            V = lambda a, b: Dw(a, P) + Iw(b, P)
            Pij = V(ci, w) + V(cj, ci) + V(w, cj)
            for k, ck in enumerate(C[:-1]):
                ok(run(Pij, ck, P) == (cj if k == i else ci if k == j else ck), f"transposition {P}")
                R["81_transpositions"] += 1

# ---------- #81 §11 : rétraction gloutonne et plongement exact de T_n / S_n ----------
def capture(x, P, C):
    """Mot A_x du §11.1 qui fixe C et envoie x dans C."""
    mot = []
    if x[0] and len(set(x[0])) > 1:                       # motif mixte : effacement total
        mot.append(("eff", (x[0], P.S, x[2], -x[3], (P.S,) * len(x[0]))))
        a, t, s = 0, x[2], x[3]
    elif x[0]:
        a, t, s = x[0][0], x[2], x[3]
    else:
        a, t, s = 0, x[2], x[3]
    I = ("ass", ((a,) * P.L, P.tau, t, s, (P.tau,) * P.L))
    W = ("eff", ((a,), 1, t, -s, (1,)))
    q = -(-(P.S - 1) // (P.L * P.tau))
    return mot + [I] + [W] * (P.L * P.S) + [I] + ([W] * (P.L * P.tau) + [I]) * q


def compose(T1, T2):        # d'abord T1, puis T2 (ordre d'exécution)
    return tuple(T2[k] for k in T1)


for P in (Profil(2, 2, 2, 2), Profil(2, 2, 3, 2), Profil(2, 3, 2, 1)):
    E = etats(P); idx = {x: i for i, x in enumerate(E)}
    C = codes(P); Cs = set(C)
    pi = tuple(range(len(E)))
    blocs = 0
    for x in E:
        y = E[pi[idx[x]]]
        if y in Cs:
            continue
        A = capture(y, P, C)
        for c in C:
            ok(run(A, c, P) == c, f"capture fixe C {P}")
        ok(run(A, y, P) in Cs, f"capture {P} {y}")
        TA = tuple(idx[run(A, z, P)] for z in E)
        pi = compose(pi, TA)
        blocs += 1
    ok({E[k] for k in pi} == Cs and all(pi[idx[c]] == idx[c] for c in C), f"rétraction {P}")
    w, a = C[-1], C[0]
    def T(word):
        return tuple(idx[run(word, z, P)] for z in E)
    e = compose(pi, T(Dw(w, P) + Dw(a, P) + Iw(a, P)))
    Dset = [idx[c] for c in C[:-1]]
    ok(sorted(set(e)) == sorted(Dset) and compose(e, e) == e, f"idempotent e {P}")
    V = lambda u, v: Dw(u, P) + Iw(v, P)
    tr = V(C[0], w) + V(C[1], C[0]) + V(w, C[1])                     # (0 1)
    cyc = []
    n = len(C) - 1
    for k in range(n - 1):                                            # (0 1 ... n-1) par transpositions
        ck, ck1 = C[0], C[k + 1]
        cyc += V(ck, w) + V(ck1, ck) + V(w, ck1)
    g1 = compose(compose(e, T(tr)), e)
    g2 = compose(compose(e, T(cyc)), e)
    ok(all(g1[idx[c]] == idx[C[1] if c == C[0] else C[0] if c == C[1] else c] for c in C[:-1]), "transposition locale")
    ok(all(g2[idx[C[k]]] == idx[C[(k + 1) % n]] for k in range(n)), "cycle local")
    # fusion locale : e R e restreinte = fusion C0 -> C1
    f = compose(compose(e, T(Dw(C[0], P) + Dw(C[1], P) + Iw(C[1], P))), e)
    ok(all(f[idx[c]] == (idx[C[1]] if c == C[0] else idx[c]) for c in C[:-1]), "fusion locale")
    R["81_blocs_capture"] += blocs
    if n > 7:                      # S_n trop grand pour être énuméré : générateurs seulement
        print("plongement", P, "n =", n, "générateurs vérifiés", flush=True)
        continue
    G = {e}; front = [e]
    while front:
        nxt = []
        for x in front:
            for g in (g1, g2):
                y = compose(x, g)
                if y not in G:
                    G.add(y); nxt.append(y)
        front = nxt
    restr = {tuple(t[k] for k in Dset) for t in G}
    ok(len(G) == math.factorial(n) and len(restr) == len(G), f"S_n {P}: {len(G)}")
    R[f"81_groupe_S{n}_sur_{len(E)}_etats"] = len(G)
    print("plongement", P, "n =", n, "groupe", len(G), flush=True)

# ---------- #82 : XOR, NOT et gabarit G_(b,c,d) ----------
for B, L, K, S in [(2, L, K, S) for L in (1, 2, 3, 6) for K in (2, 3, 5, 8) for S in (1, 2, 3, 4, 5, 16, 1000)] + [(36, 6, 8, 1000)]:
    P = Profil(B, L, K, S)
    M = (0,) * L
    Cb = lambda x: (M, 0, 0, (-1) ** x, (P.tau,) * L)
    Jb = lambda x: (M, P.tau, 0, (-1) ** x, (P.tau,) * L)
    for x in (0, 1):
        ok(echo(Cb(x), Cb(1), P) == Cb(1 - x), "NOT")
        for y in (0, 1):
            ok(echo(Cb(x), Cb(y), P) == Cb(x ^ y), "XOR")
            for b in (0, 1):
                for c in (0, 1):
                    for d in (0, 1):
                        Y = effacement(Cb(y), Jb(1 - b), P)
                        out = echo(assemblage(echo(Cb(x), Y, P), Jb(c ^ d), P), Cb(d), P)
                        ok(out == Cb(c if y == b else x ^ y ^ d), f"gabarit {P}")
                        R["82_gabarit"] += 1

print(json.dumps(dict(R), ensure_ascii=False))
print("RELECTURE_81_82_PASS")
