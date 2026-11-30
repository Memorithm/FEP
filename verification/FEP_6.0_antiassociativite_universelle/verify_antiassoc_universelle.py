"""Contrôle du théorème d'antiassociativité universelle (K >= 5) par la sous-algèbre {0,1,2}.

Pour chaque paire d'arbres distincts à n feuilles, construit l'entrée séparatrice
décrite dans la preuve (valeurs e=1, A=0, B=2) et vérifie, avec la loi modulaire
originale f_K(a,b) = a + u_K(b-a) mod K, que les deux arbres donnent des sorties
différentes. Python 3.10+, bibliothèque standard.
"""
import itertools, sys

E, A, B = 1, 0, 2


def u(K, d):
    d %= K
    return 1 if 0 < 2*d < K else (-1 if 2*d > K else 0)


def f(K, a, b):
    return (a + u(K, b - a)) % K


def trees(i, j):
    """Arbres binaires ordonnés sur les feuilles i..j (inclus)."""
    if i == j:
        return [i]
    out = []
    for t in range(i, j):
        for L in trees(i, t):
            for R in trees(t + 1, j):
                out.append((L, R))
    return out


def ev(T, x, K):
    if isinstance(T, int):
        return x[T]
    return f(K, ev(T[0], x, K), ev(T[1], x, K))


def leaves(T):
    return [T] if isinstance(T, int) else leaves(T[0]) + leaves(T[1])


def spine(T):
    """Décomposition le long de la branche droite : T = L1.(L2.(...(Lk.x_n)))."""
    Ls = []
    while not isinstance(T, int):
        Ls.append(T[0])
        T = T[1]
    return Ls, T


def separate(T, U, x):
    """Complète x (dict position->valeur) sur les feuilles de T pour séparer T et U.
    Les positions non fixées valent e. Suit la preuve du §2."""
    LT, n = spine(T)
    LU, _ = spine(U)
    bT = {max(leaves(L)) for L in LT}
    bU = {max(leaves(L)) for L in LU}
    if bT != bU:
        b = min(bT ^ bU)
        x[b] = A
        x[n] = B
        return
    for L, M in zip(LT, LU):
        if L != M:
            separate(L, M, x)           # sépare L et M sur leur intervalle
            last = max(leaves(L))
            x[n] = B if x[last] == A else A
            return
    raise AssertionError("arbres égaux")


def main():
    nmax = int(sys.argv[1]) if len(sys.argv) > 1 else 8
    Ks = list(range(5, 26)) + [101, 1000]
    total = 0
    for n in range(2, nmax + 1):
        ts = trees(0, n - 1)
        pairs = 0
        for T, U in itertools.combinations(ts, 2):
            x = {}
            separate(T, U, x)
            inp = [x.get(i, E) for i in range(n)]
            for K in Ks:
                assert ev(T, inp, K) != ev(U, inp, K), (n, K, T, U, inp)
            pairs += 1
        total += pairs
        print(f"n={n}: {len(ts)} arbres, {pairs} paires séparées pour K in 5..25,101,1000")
    # contrôle que {0,1,2} est une sous-algèbre isomorphe à L_2 pour tout K >= 5, et non pour K = 4
    for K in range(4, 200):
        closed = all(f(K, a, b) in (0, 1, 2) and f(K, a, b) == a + (b > a) - (b < a)
                     for a in (0, 1, 2) for b in (0, 1, 2))
        assert closed == (K >= 5), K
    print("sous-algèbre {0,1,2} ~ L_2 : vraie exactement pour K >= 5 (K <= 199)")
    print(f"total {total} paires, aucun échec")


if __name__ == "__main__":
    main()
