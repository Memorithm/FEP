"""FEP 6.0: independent finite checks of the odd-rank classification.
Python 3.10+, standard library. The analytic proof is separate.
"""
from collections import Counter, defaultdict
from itertools import combinations
from math import comb


def count_eligible(k, r):
    h = k-r
    independent = k*comb(r,h)//r if h <= r else 0
    return comb(k,r)-independent


def predicted(k):
    return {1:k, **{r:r*count_eligible(k,r)**2 for r in range(2,k-1)}, k:1}


def eligible(k, s):
    return any(i not in s and (i+1)%k not in s for i in range(k))


def generators(k):
    def step(a,b):
        d=(b-a)%k
        return (a+int(0<2*d<k)-int(2*d>k))%k
    return [tuple(step(a,b) for a in range(k)) for b in range(k)]


def monoid(k):
    ts=generators(k)
    identity=tuple(range(k))
    seen={identity}
    todo=[identity]
    for f in todo:
        for t in ts:
            g=tuple(t[x] for x in f)
            if g not in seen:
                seen.add(g)
                todo.append(g)
    return seen


def main():
    for k in (3,5,7,9):
        ms=monoid(k)
        counts=Counter(len(set(f)) for f in ms)
        assert counts==predicted(k), (k,counts,predicted(k))
        pairs=defaultdict(Counter)
        for f in ms:
            image=frozenset(f)
            r=len(image)
            if 1<r<k:
                cuts=frozenset(i for i in range(k) if f[i]!=f[(i+1)%k])
                assert len(cuts)==r and eligible(k,cuts) and eligible(k,image)
                pairs[r][cuts,image]+=1
        for r, p in pairs.items():
            c=count_eligible(k,r)
            assert len(p)==c*c and set(p.values())=={r}
        print(f'K={k}: {len(ms)} maps; ranks {sorted(counts.items())}; all kernel-image pairs checked')
    n=0
    for k in range(5,16,2):
        for r in range(2,k-1):
            actual=sum(eligible(k,frozenset(s)) for s in combinations(range(k),r))
            assert actual==count_eligible(k,r)
            n+=1
    print(f'Eligible-set counts: {n} (K,r) cases')
    for k in range(11,24,2):
        print(f'Formula K={k}: {sum(predicted(k).values())}')
    print('All assertions passed.')


if __name__=='__main__':
    main()
