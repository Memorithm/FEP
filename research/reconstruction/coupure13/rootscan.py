from collections import Counter
from functools import cache
from pathlib import Path
from verify_root_split import evaluate,trees
from verify_ternary_hybrid import decode_word

def first_leaf(t):
    while isinstance(t,tuple):
        t=t[0]
    return t

def analyse():
    codes=iter(map(int,Path("results/reconstruction/ternary_policy_12.txt").read_text().split()))
    certainty=Counter()
    durations=Counter()
    def visit(family,d,known):
        if not known and len({first_leaf(t[1]) for t in family})==1:
            certainty[d]+=len(family)
            durations[len(family)]+=len(family)
            known=True
        if len(family)==1:
            assert d in (15,16)
            return
        word=decode_word(next(codes),12)
        groups={1:[],2:[]}
        for t in family:
            groups[evaluate(t,word)].append(t)
        assert all(groups.values())
        for group in groups.values():
            visit(group,d+1,known)
    visit(trees(0,12),0,False)
    assert next(codes,None) is None and sum(certainty.values())==58786
    print(sorted(certainty.items()),durations[1],sum(k*v for k,v in certainty.items()))
    return decode_word(int(Path("results/reconstruction/ternary_policy_12.txt").read_text().split()[0]),12)

def counts(word):
    @cache
    def sub(i,j):
        if j==i+1:
            return Counter({word[i]:1})
        r=Counter()
        for k in range(i+1,j):
            for a,x in sub(i,k).items():
                for b,y in sub(k,j).items():
                    r[a+(b>a)-(b<a)]+=x*y
        return r
    return sub(0,len(word))
w=analyse()
words={w[:i]+(v,)+w[i:] for i in range(12) for v in range(3)}
rows=sorted((abs(c[1]-c[2]),s,c[1],c[2]) for s in words for c in [counts(s)])
print(w,len(rows),sum(max(a,b)<=131072 for _,s,a,b in rows),rows[0])
def reserved(word):
    capacity=[0,0,0]
    for k in range(1,len(word)):
        classes=Counter()
        for a,x in counts(word[:k]).items():
            for b,y in counts(word[k:]).items():
                classes[a+(b>a)-(b<a)]+=x*y
        for value,count in classes.items():
            capacity[value]+=1<<((count-1).bit_length())
    return capacity[1:]
bounds=[(max(reserved(s)),s,reserved(s)) for _,s,a,b in rows]
print(min(bounds),sum(v<=131072 for v,s,c in bounds))
