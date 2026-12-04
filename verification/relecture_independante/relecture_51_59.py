"""Relecture indépendante des PR #51 à #59 (algèbre complète) sur le noyau Python fep_noyau.

Chaque test confronte un énoncé de la note correspondante (docs/source/FEP_niveau1_*.md)
au calcul direct exhaustif, sur des profils dont certains n'ont pas servi aux bancs d'origine.
Sortie : un résumé JSON et la ligne RELECTURE_51_59_PASS.
"""
import json, math, subprocess, sys, pathlib
from collections import Counter
from fractions import Fraction
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from fep_noyau import Profil, assemblage, echo, effacement, oubli, etats, cardinal, dist, interf, score, comm, lcs

HERE = pathlib.Path(__file__).parent
PROFILS = [Profil(2, 1, 3, 2), Profil(2, 1, 4, 4), Profil(2, 2, 4, 2), Profil(3, 2, 3, 2), Profil(2, 3, 2, 1), Profil(2, 1, 6, 5)]
R = Counter()


def ok(cond, msg):
    if not cond:
        raise SystemExit("ECHEC : " + msg)


def trajectoire(f, x):
    """Renvoie (prépériode, période) de x sous f."""
    vu = {}
    k = 0
    while x not in vu:
        vu[x] = k
        x = f(x)
        k += 1
    return vu[x], k - vu[x]


def mot_fixe(x, b, P):
    return echo(x, b, P)[0] == x[0] and echo(x, b, P)[4] == x[4]


for P in PROFILS:
    E = etats(P)
    ok(len(E) == cardinal(P), "cardinal")
    idx = {x: i for i, x in enumerate(E)}
    tab = {}
    for nom, f in (("ass", assemblage), ("ech", echo), ("eff", effacement)):
        tab[nom] = [[idx[f(a, b, P)] for a in E] for b in E]

    # #51 : convergence de ⊕ et ⊖ à entrée fixe
    borne_ass = P.L * P.S + P.K // 2 + P.S
    for j, b in enumerate(E):
        T = tab["ass"][j]
        for i in range(len(E)):
            pre, per = trajectoire(lambda k: T[k], i)
            ok(per == 1 and pre <= borne_ass, f"#51 assemblage {P}")
        T = tab["eff"][j]
        for i in range(len(E)):
            pre, per = trajectoire(lambda k: T[k], i)
            ok(per == 1 and pre <= P.L * P.S, f"#51 effacement {P}")
        R["51_trajectoires"] += 2 * len(E)

    # #52 : écho à entrée fixe, période d, prépériode <= 1+Sd, critère de cycle
    for j, b in enumerate(E):
        tb, sb = b[2], b[3]
        d = math.lcm(P.K // math.gcd(P.K, tb), 1 if sb == 1 else 2)
        T = tab["ech"][j]
        periodiques = set()
        for i in range(len(E)):
            pre, per = trajectoire(lambda k: T[k], i)
            ok(per == d and pre <= 1 + P.S * d, f"#52 période {P} {b}")
            if pre == 0:
                periodiques.add(i)

        def G(x):
            for _ in range(d):
                x = echo(x, b, P)
            return x
        crit = {i for i, x in enumerate(E) if mot_fixe(x, b, P) and G(x)[1] == x[1]}
        ok(crit == periodiques, f"#52 critère {P} {b}")
        ok(len(periodiques) % d == 0, "#52 cycles")
        R["52_entrees"] += 1

    # #53 : sous polarité -1, résilience positive périodique => conditions du §2
    for j, b in enumerate(E):
        if b[3] != -1:
            continue
        T = tab["ech"][j]
        q = P.K // math.gcd(P.K, b[2])
        for i, x in enumerate(E):
            if x[1] == 0:
                continue
            pre, per = trajectoire(lambda k: T[k], i)
            if pre != 0:
                continue
            # cycle de résilience positive (la résilience ne remonte pas d'un 0 strict sur un cycle positif)
            y, positif = x, True
            for _ in range(per):
                y = echo(y, b, P)
                positif &= y[1] > 0
            if not positif:
                continue
            R["53_cycles_positifs"] += 1
            ok(q == 1 or q % 4 == 2, f"#53 q={q} {P}")
            ok(x[0] == b[0] and len(b[0]) > 0, f"#53 identité des mots {P} {x} {b}")
            if q == 1:
                ok(P.K % 2 == 0 and b[2] == 0 and (x[2] - b[2]) % P.K == P.K // 2 and b[1] == P.S, f"#53 cas q=1 {P}")

    # #54 : fibres de F_d (formule fermée) et image
    for d in range(P.S + 2):
        cpt = Counter(oubli(x, d, P) for x in E)
        D = min(d, P.S)
        for y in E:
            l = len(y[0])
            image = all(h <= P.S - D for h in y[4]) and y[1] <= P.S - D
            attendu = 0
            if image:
                cr = D + 1 if y[1] == 0 else 1
                attendu = cr * sum(math.comb(l + jj, jj) * (P.B * D) ** jj for jj in range(P.L - l + 1))
            ok(cpt[y] == attendu, f"#54 fibre oubli {P} d={d}")
        I_d = 2 * P.K * (P.S - D + 1) * sum((P.B * (P.S - D)) ** jj for jj in range(P.L + 1))
        ok(len(cpt) == I_d, "#54 image")
        R["54_fibres_oubli"] += len(E)

    # #55 : quotient des entrées droites de ⊕ et horizon d'oubli
    def signature(b):
        W = tuple((s, min(b[1], h)) for s, h in zip(b[0], b[4]) if min(b[1], h) >= P.tau)
        return (W, b[2], b[3]) if W else ()
    classes = {}
    for j, b in enumerate(E):
        classes.setdefault(tuple(tab["ass"][j]), set()).add(signature(b))
    ok(all(len(s) == 1 for s in classes.values()), "#55 suffisance")
    ok(len({next(iter(s)) for s in classes.values()}) == len(classes), "#55 nécessité")
    C0 = 1 + 2 * P.K * sum((P.B * (P.S - P.tau + 1)) ** l for l in range(1, P.L + 1))
    ok(len(classes) == C0, f"#55 nombre de signatures {P}")
    for d in range(P.S + 2):
        fibres = {}
        for x in E:
            fibres.setdefault(oubli(x, d, P), set()).add(signature(x))
        sur = all(len(s) == 1 for s in fibres.values())
        ok(sur == (d < P.tau), f"#55 horizon {P} d={d}")
        R["55_horizons"] += 1

    # #57 : pire résilience sous plafond d'évidence E
    for E_ in range(P.S + 1):
        for x in E:
            if not x[0]:
                continue
            mins = min(assemblage(x, b, P)[1] for b in E if all(min(b[1], h) <= E_ for h in b[4]))
            att = x[1] if E_ < P.tau else max(0, x[1] + min(0, P.tau - P.S // 2))
            ok(mins == att, f"#57 R_min {P} E={E_}")
            R["57_rmin"] += 1

    # #54, #58, #59 : comptages inverses JS contre comptage direct
    d = json.loads(subprocess.run(["node", str(HERE / "dump_fibres.cjs"), str(P.B), str(P.L), str(P.K), str(P.S)], check=True, capture_output=True, text=True).stdout)
    st = [(tuple(int(c) for c in m), r, t, s, tuple(h)) for m, r, t, s, h in d["states"]]
    ok(set(st) == set(E), "énumération")
    jsidx = [idx[x] for x in st]
    for nom, cle in (("eff", "erase"), ("ech", "echo"), ("ass", "assemble")):
        for jj, b in enumerate(st):
            direct = Counter(tab[nom][idx[b]])
            for ii, y in enumerate(st):
                ok(d[cle][jj][ii] == direct[idx[y]], f"fibre {cle} {P} b={b} y={y}")
            R[f"fibres_{cle}"] += len(st)
    for dd in range(P.S + 2):
        direct = Counter(idx[oubli(x, dd, P)] for x in E)
        for ii, y in enumerate(st):
            ok(d["forget"][dd][ii] == direct[idx[y]], "fibre oubli JS")
    print("profil", P, "ok", flush=True)

# #53 §1 : somme alternée exacte de l'interférence
for K in range(2, 41):
    for t in range(K):
        g = math.gcd(K, t); q = K // g
        for x in range(K):
            for s in (-1, 1):
                F = lambda y: K - 2 * dist(y % K, 0, K)
                tot = sum(-s * (-1) ** j * F(x + j * t) for j in range(math.lcm(q, 2)))
                a, l = x % g, x // g
                att = (-s * (-1) ** l * (2 * g - 4 * a)) * (math.lcm(q, 2) // q) if q % 4 == 2 else 0
                # la note somme sur q pas (q pair) ; pour q impair la somme sur 2q pas est nulle
                if q % 2 == 0:
                    tot_q = sum(-s * (-1) ** j * F(x + j * t) for j in range(q))
                    ok(tot_q == ((-s * (-1) ** l * (2 * g - 4 * a)) if q % 4 == 2 else 0), f"#53 somme K={K} t={t} x={x}")
                else:
                    ok(tot == 0, "#53 q impair")
                R["53_sommes"] += 1

# #56 : table des équilibres à intervalle constant (profil officiel) et témoin d0=10
P = Profil(36, 6, 8, 1000)
table = {}
for n in range(1, 7):
    phi = P.S * n // (2 * P.L)
    table[n] = [(dd, phi + dd) for dd in range(0, P.S - P.tau) if max(P.tau, 4 * dd - 3) <= phi + dd <= min(P.S, 4 * dd)]
ok(table == {1: [], 2: [], 3: [(84, 334)], 4: [(111, 444), (112, 445)], 5: [(139, 555)], 6: [(167, 667)]}, "#56 table")
w = (0, 1, 2)
x = (w, 500, 0, 1, (500, 500, 500))
b = (w, 334, 0, 1, (334, 334, 334))
traj = [x]
for dd in (80, 80, 80, 90, 90):
    y = assemblage(traj[-1], b, P)
    ok(max(y[4]) <= 596 and y[1] <= 596, "#56 non saturé")
    traj.append(oubli(y, dd, P))
ok([t[1] for t in traj] == [500, 504, 508, 512, 506, 500] and traj[-1] == x, "#56 témoin")

# #57 : témoins officiels
a = ((0, 1, 2, 3, 4, 5), 1000, 0, 1, (1000, 990, 900, 800, 700, 600))
ok(assemblage(a, ((6,) * 6, 1000, 0, 1, (1000,) * 6), P) == ((0, 6, 6, 6, 6, 6), 1000, 0, 1, (1000,) * 6), "#57 éviction")
ok(assemblage(a, ((0, 1, 2, 3, 4, 5), 250, 0, 1, (250,) * 6), P) == ((0, 1, 2, 3, 4, 5), 750, 0, 1, (1000, 1000, 963, 863, 763, 663)), "#57 friction")

# #52 : exemples du profil officiel
a0 = ((0,), 1000, 0, 1, (1000,))
b1 = ((0,), 1000, 0, -1, (1000,))
y1 = echo(a0, b1, P); y2 = echo(y1, b1, P)
ok((y1[1], y2[1]) == (900, 990), "#52 exemple 1")
b2 = ((0,), 1000, 4, 1, (1000,))
ok(echo(echo(a0, b2, P), b2, P) == a0 and echo(a0, b2, P)[1] == 1000, "#52 exemple 2")

# #54 et #58 : grands cardinaux du profil officiel (formules fermées recalculées)
ok(11 * sum(360 ** j for j in range(7)) == 24011303762005571, "#54 fibre vide d=10")
ok(5 * sum((30 * 1000) ** l for l in range(7)) == 3645121504050135004500150005, "#58 fibre vide")
ok(1001 * sum((36 * 1000) ** l for l in range(7)) == 2179019646659518319953332037001, "#58 maximum M")
yb = ((0, 1, 2, 3, 4, 5), 1000, 0, 1, (1000,) * 6)
ante = [r for r in range(1001) if echo(((0, 1, 2, 3, 4, 5), r, 0, 1, (1000,) * 6), yb, P)[1] == 1000]
ok(len(ante) == 91 and min(ante) == 910, "#58 fibre 91")
ok([r for r in range(1001) if echo(((0, 1, 2, 3, 4, 5), r, 0, 1, (1000,) * 6), yb, P)[1] == 999] == [909], "#58 fibre 1")

# #55 : horizon officiel et capacité
ok(P.tau == 250, "tau")
C0 = 1 + 2 * 8 * sum((36 * 751) ** l for l in range(1, 7))
ok(abs(math.log2(C0) - 92.335618) < 1e-5, "#55 log2 C0")

print(json.dumps(dict(R), ensure_ascii=False))
print("RELECTURE_51_59_PASS")
