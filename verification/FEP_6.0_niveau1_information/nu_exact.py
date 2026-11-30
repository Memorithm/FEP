"""Nombre de séparation exact nu_n par MaxSAT (PySAT, RC2).

nu_n = nombre minimal d'entrées (fixées à l'avance) dont les sorties distinguent tous les
parenthésages. Une variable par partition distincte des arbres induite par une entrée, une
clause par paire d'arbres. Usage : python3 nu_exact.py {f4|L|implication|NAND} nmax [nmin]
"""
import itertools, sys, math
from pysat.formula import WCNF
from pysat.examples.rc2 import RC2


def u(K, d):
    d %= K
    return 1 if 0 < 2*d < K else (-1 if 2*d > K else 0)


OPS = {
    'f4': [[(a + u(4, b - a)) % 4 for b in range(4)] for a in range(4)],
    'L': [[a + (b > a) - (b < a) for b in range(3)] for a in range(3)],   # f_K sur {0,1,2}, K>=5
    'implication': [[1, 1], [0, 1]],
    'NAND': [[1, 1], [1, 0]],
}


def trees(i, j):
    if i == j:
        return [i]
    return [(L, R) for t in range(i, j) for L in trees(i, t) for R in trees(t + 1, j)]


def ev(T, x, op):
    if isinstance(T, int):
        return x[T]
    return op[ev(T[0], x, op)][ev(T[1], x, op)]


def nu(n, op):
    V = len(op)
    ts = trees(0, n - 1)
    parts = set()
    for x in itertools.product(range(V), repeat=n):
        p = tuple(ev(T, x, op) for T in ts)
        m = {}
        parts.add(tuple(m.setdefault(v, len(m)) for v in p))
    P = list(parts)
    w = WCNF()
    for a, b in itertools.combinations(range(len(ts)), 2):
        w.append([i + 1 for i, p in enumerate(P) if p[a] != p[b]])
    for i in range(len(P)):
        w.append([-(i + 1)], weight=1)
    model = RC2(w).compute()
    return sum(1 for l in model if l > 0), len(P)


if __name__ == '__main__':
    name = sys.argv[1]
    nmax = int(sys.argv[2])
    nmin = int(sys.argv[3]) if len(sys.argv) > 3 else 3
    for n in range(nmin, nmax + 1):
        v, np_ = nu(n, OPS[name])
        lb = math.ceil(math.log2(math.comb(2*n - 2, n - 1) // n))
        print(f"{name} n={n}: nu={v} (partitions {np_}, borne log2 C = {lb})", flush=True)
