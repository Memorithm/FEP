"""FEP 6.0: images of M_K by rank, via breadth-first search on subsets.
The image of a word is obtained from the full cycle by applying the
generators T_b to sets, so the reachable sets are exactly the images.
Python 3.10+, standard library. Usage: python3 even_images.py [Kmax]
"""
import sys
from math import comb
from collections import Counter


def generators(k):
    def u(d):
        d %= k
        if d == 0 or 2*d == k:
            return 0
        return 1 if 2*d < k else -1
    return [[(a+u(b-a)) % k for a in range(k)] for b in range(k)]


def images(k):
    gens = generators(k)
    full = (1 << k)-1
    seen = {full}
    todo = [full]
    for m in todo:
        for t in gens:
            n = 0
            for x in range(k):
                if m >> x & 1:
                    n |= 1 << t[x]
            if n not in seen:
                seen.add(n)
                todo.append(n)
    return Counter(bin(m).count('1') for m in seen)


if __name__ == '__main__':
    kmax = int(sys.argv[1]) if len(sys.argv) > 1 else 22
    for k in range(4, kmax+1, 2):
        c = images(k)
        print(k, ' '.join(f'{r}:{c[r]}/{comb(k, r)}' for r in range(2, k-1)))
