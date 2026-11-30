import sys, time
from z3 import *
from functools import lru_cache
def build(n, parity, Kmin):
    s = SolverFor('QF_LIA')
    K = Int('K'); m = Int('m')
    s.add(K == 2*m + parity, K >= Kmin)
    a = [IntVal(0)] + [Int(f'a{i}') for i in range(1, n)]
    for x in a[1:]: s.add(x >= 0, x < K)
    cnt = [0]
    def f(x, y):
        d = y - x
        dm = If(d < 0, d + K, d)
        st = If(And(2*dm > 0, 2*dm < K), 1, If(2*dm > K, -1, 0))
        r = x + st
        v = Int(f'v{cnt[0]}'); cnt[0] += 1
        s.add(v == If(r < 0, r + K, If(r >= K, r - K, r)))
        return v
    memo = {}
    def vals(i, j):
        if (i, j) in memo: return memo[(i, j)]
        if i == j: res = [a[i]]
        else:
            res = []
            for k in range(i, j):
                for x in vals(i, k):
                    for y in vals(k + 1, j): res.append(f(x, y))
        memo[(i, j)] = res; return res
    roots = vals(0, n - 1)
    hits = []
    for o in range(-(n - 1), n):
        tgt = o if o >= 0 else K + o
        hits.append(Or([r == tgt for r in roots]))
    return s, hits, K, a, roots
def query(n, parity, Kmin, atleast):
    s, hits, K, a, roots = build(n, parity, Kmin)
    s.add(Sum([If(h, 1, 0) for h in hits]) >= atleast)
    t = time.time(); r = s.check()
    out = (n, 'odd' if parity else 'even', f'K>={Kmin}', f'|Sp|>={atleast}', str(r), round(time.time() - t, 1))
    if r == sat:
        mdl = s.model(); out += (mdl[K], [mdl.eval(x) for x in a])
    return out
if __name__ == '__main__':
    n, parity, Kmin, at = map(int, sys.argv[1:5])
    print(query(n, parity, Kmin, at), flush=True)
