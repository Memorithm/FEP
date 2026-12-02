#!/usr/bin/env python3
"""Compléments de consolidation PR51, PR53. Réutilise uniquement l'oracle indépendant."""
from itertools import product
from fractions import Fraction
from math import gcd,lcm
from collections import Counter
from pathlib import Path
import json
from contre_test_independant import states,forget

counts=Counter()
for P in [(2,1,3,5),(2,2,2,2),(3,2,2,1)]:
    S=P[-1]
    for x in states(P):
        for d,e in product(range(S+2),repeat=2):
            assert forget(forget(x,d),e)==forget(x,d+e)
            counts['PR51_composition']+=1

# Direct scalar graph at each entrant resilience: no inverse threshold recursion.
for K in range(2,9):
    for S in (4,8):
        for t,x,s,Q in product(range(K),range(K),(-1,1),(Fraction(0),Fraction(1,2),Fraction(3,4),Fraction(1))):
            d=lcm(K//gcd(K,t),2)
            gains=[]
            for j in range(d):
                delta=(x+j*t)%K
                z=-s*(-1)**j*(K-2*min(delta,K-delta))
                gains.append(Fraction(1,5)+(Fraction(4,5)+Fraction(z,10*K))*Q)
            def survivors(rb):
                table=[]
                for r in range(S+1):
                    for g in gains:r=min(S,int(Fraction(rb*r,S)*g))
                    table.append(r)
                result=set()
                for r in range(1,S+1):
                    seen=set();v=r
                    while v and v not in seen:
                        seen.add(v);v=table[v]
                    if v:result.add(r)
                    counts['PR53_survival_departures']+=1
                return result
            last=set();linear=[]
            for rb in range(S+1):
                surv=survivors(rb)
                assert last<=surv
                assert not surv or surv==set(range(min(surv),S+1))
                last=surv;linear.append(bool(surv));counts['PR53_monotonicite']+=1
            lo,hi=0,S+1
            while lo<hi:
                mid=(lo+hi)//2
                if mid<=S and survivors(mid):hi=mid
                else:lo=mid+1
            assert lo==next((i for i,v in enumerate(linear) if v),S+1)
            counts['PR53_dichotomie']+=1
result={'scope':'Complément de relecture PR51–53, profils entiers et fractions Q prescrites','counts':dict(counts),'passed':True}
Path(__file__).with_name('resultats_complement.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(result,ensure_ascii=False,indent=2))
