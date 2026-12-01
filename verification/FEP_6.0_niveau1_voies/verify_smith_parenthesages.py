from itertools import combinations_with_replacement, permutations
from functools import lru_cache
from math import factorial,prod
from collections import Counter
from sympy import Matrix, ZZ
from sympy.matrices.normalforms import smith_normal_form
@lru_cache(None)
def trees(n):
 return (None,) if n==1 else tuple((a,b) for i in range(1,n) for a in trees(i) for b in trees(n-i))
def phase(a,b,k):
 d=(b-a)%k
 return (a+(0<2*d<k)-(2*d>k))%k
def evaluate(t,it,k):
 if t is None:return next(it)
 return phase(evaluate(t[0],it,k),evaluate(t[1],it,k),k)
def columns(k,n,t):
 for a in combinations_with_replacement(range(k),n):
  c=prod(factorial(v) for v in Counter(a).values()); z=[0]*k
  for w in set(permutations(a)):z[evaluate(t,iter(w),k)]+=c
  assert sum(z)==factorial(n)
  yield z
if __name__=='__main__':
 for k in range(4,10):
  for n in range(2,5):
   hist=Counter()
   for t in trees(n):
    s=smith_normal_form(Matrix(list(columns(k,n,t))).T,domain=ZZ)
    hist[tuple(abs(s[i,i]) for i in range(k))]+=1
   print(k,n,dict(hist),flush=True)
