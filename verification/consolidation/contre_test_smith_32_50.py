"""Independent integer audit of published PR32--50, finite rechecks only."""
from pathlib import Path
from itertools import permutations, combinations_with_replacement, product
from math import gcd, factorial, lcm, comb
from collections import defaultdict
import subprocess, json, sys, tempfile, argparse
import numpy as np
from sympy import Matrix, ZZ
from sympy.matrices.normalforms import hermite_normal_form, smith_normal_form
from sympy.polys.domains import ZZ
base=Path(__file__).parent
ap=argparse.ArgumentParser(); ap.add_argument('mode',nargs='?',default='all',choices=['all','small','octaire','witnesses']); ap.add_argument('--output',type=Path,required=True); args=ap.parse_args()
assert sys.flags.optimize == 0, 'Do not disable assertions'
assert not args.output.exists(), 'Refusing to overwrite an audit result'
tmp=tempfile.TemporaryDirectory(prefix='fep-audit-'); exe=Path(tmp.name)/'fep_polynomes_mots'
subprocess.run(['g++','-O3','-std=c++17',str(base/'polynomes_mots.cpp'),'-o',str(exe)],check=True)
result={'status':'PARTIAL','method':'Direct labelled permutations for order 3/4; ordinary polynomial coefficient extraction in C++ for perfect trees; exact HNF and Smith on integer lattices; no original verification imports.','scope':'Finite recross-checks of historical assertions, not a replay of universal DA symbolic certificates.','smith':[],'witnesses':[],'counts':defaultdict(int)}
C=result['counts'];dest=args.output
def save():dest.write_text(json.dumps(result,indent=2)+'\n')
def phase(K,a,b):return (a+int((b-a)%K<(a-b)%K)-int((b-a)%K>(a-b)%K))%K
def trees(n):return [0] if n==1 else [(l,r) for i in range(1,n) for l in trees(i) for r in trees(n-i)]
def ev(K,t,it):return next(it) if t==0 else phase(K,ev(K,t[0],it),ev(K,t[1],it))
def direct(K,n,t):
    for w in combinations_with_replacement(range(K),n):
        c=[0]*K
        for x in permutations(w):c[ev(K,t,iter(x))]+=1;C['labelled_permutations']+=1
        assert sum(c)==factorial(n);yield c

def lattice(K,cols,n):
    H=Matrix.eye(K)*factorial(n);batch=[]; total=0
    def absorb(H,b):
        inv=H.inv();d=lcm(*(int(x.q) for x in inv)); A=np.array((inv*d).tolist(),dtype=np.int64);B=np.array(b,dtype=np.int64)
        # d divides n! because n!Z^K is contained in H. For n<=8, all products safe.
        assert d<=factorial(n) and np.max(np.abs(A))*factorial(n)*K<2**62
        bad=B[np.any((B@A.T)%d!=0,axis=1)]
        if len(bad):H=hermite_normal_form(H.row_join(Matrix(bad.tolist()).T))
        return H
    for v in cols:
        batch.append(v);total+=1
        if len(batch)==256:H=absorb(H,batch);batch=[]
    if batch:H=absorb(H,batch)
    D=smith_normal_form(H,domain=ZZ);return [abs(int(D[i,i])) for i in range(K)],total

def oracle(K,n,w=None):
    p=subprocess.run([str(exe),str(K),str(n)]+([] if w is None else list(map(str,w))),capture_output=True,text=True,check=True)
    C['ordinary_splits']+=int(p.stderr.strip().split('=')[-1]);return [list(map(int,l.split(','))) for l in p.stdout.splitlines()]

def check_column(K,n,w,v,modulus=None):
    assert sum(v)==factorial(n);assert (sum(i*x for i,x in enumerate(v))-factorial(n-1)*sum(w))%(modulus or K)==0
    C['augmentation_moment_checks']+=1

mode=args.mode
if mode in ('all','small'):
    for K in range(4,13):
        for n in (3,4):
            for t in trees(n):
                D,N=lattice(K,direct(K,n,t),n)
                if n==3: expected=[2]*3+[6] if K==4 else ([1]*3+[2]*2+[6] if K==6 and t==(0,(0,0)) else [1]*(K-1)+[6])
                else:
                    balanced=t==((0,0),(0,0));left=t in [(((0,0),0),0),((0,(0,0)),0)]
                    if K==4:expected=[6]*3+[24]
                    elif K in (5,7):expected=[1]*(K-1)+[24]
                    elif K==6:expected=[2]*4+[6,24] if balanced else ([1]*2+[2]*3+[24] if left else [1]*4+[2,24])
                    elif K==8:expected=[1]*5+[2]*2+[24] if balanced else [1]*6+[2,24]
                    else:expected=[1]*(K-2)+[gcd(K,6),24] if balanced else [1]*(K-1)+[24]
                assert D==expected,(K,n,t,D,expected);result['smith'].append({'K':K,'n':n,'tree':str(t),'smith':D,'columns':N});C['smith_matrices']+=1;C['smith_columns']+=N
        save();print('PASS n=3,4 K=',K,flush=True)
if mode in ('all','octaire'):
    ex={4:[5040]*3+[40320],5:[4]*3+[20,40320],6:[8]*4+[48,40320],7:[2]*5+[14,40320],8:[2]*3+[4]*2+[8,16,40320],9:[1]*7+[9,40320],10:[1]*4+[2]*4+[20,40320],11:[1]*10+[40320],12:[1]*9+[2,12,40320],13:[1]*12+[40320],14:[1]*12+[14,40320]}
    for K in range(4,15):
        vs=oracle(K,8);assert len(vs)==comb(K+7,8)
        def words(K,n):
            def rec(i,left,w):
                if i==K:
                    if not left:yield w
                    return
                for c in range(left+1):yield from rec(i+1,left-c,w+(i,)*c)
            return rec(0,n,())
        for v,w in zip(vs,words(K,8)):check_column(K,8,w,v)
        D,N=lattice(K,vs,8);assert D==ex[K],(K,D,ex[K]);result['smith'].append({'K':K,'n':8,'tree':'perfect','smith':D,'columns':N});C['smith_matrices']+=1;C['smith_columns']+=N;save();print('PASS n=8 K=',K,flush=True)
if mode in ('all','witnesses'):
    for w,supp in [(tuple(range(8)),{2:5234,3:14926,4:14926,5:5234}),((0,0,1,1,2,2,3,3),{0:32,1:20128,2:20128,3:32}),((0,0,1,2,3,4,5,6),{1:1848,2:16658,3:16580,4:5234})]:
        for K in (15,16,21):
            v=oracle(K,8,w)[0];check_column(K,8,w,v);assert {i:x for i,x in enumerate(v) if x}==supp;C['PR37_witnesses']+=1
    for K in (15,16,31):
        for w in [tuple(i for i in range(8) for _ in range(2)),tuple(i for i in range(4) for _ in range(4)),tuple(range(4))+tuple(i for i in range(4,8) for _ in range(3))]:
            v=oracle(K,16,w)[0];check_column(K,16,w,v,4*K if K%2==0 else K);assert all(x%2==0 for x in v)
            if K%2==0:assert all(x%4==0 for x in v)
            C['PR40_witnesses']+=1;result['witnesses'].append({'PR':40,'K':K,'input':w,'column':v})
    for K in (16,20,24,26,32,48):
        m=K//2
        if K==16:w=(0,1,2,4,5,6,6,7,8,8,8,9,11,12,14,15);supp={1,2,9,10}
        elif K==20:w=(0,1,2,3,5,6,6,9,10,13,13,13,14,16,18,19);supp={0,1,10,11}
        else:w=(0,1,1,1,8,m-2,m-2,m-2,m,m+1,m+2,m+3,m+4,2*m-3,2*m-2,2*m-1);supp={0,1,m,m+1}
        v=oracle(K,16,w)[0];check_column(K,16,w,v,4*K);assert all(x%4==0 for x in v) and {i for i,x in enumerate(v) if x%8==4}==supp
        C['PR45_adjacent_witnesses']+=1;result['witnesses'].append({'PR':45,'K':K,'input':w,'column':v})
        if K>=24:
            w=(0,2,4,5,6,7,m,m+2,m+3,m+4,m+5,m+6,m+7,m+8,2*m-2,2*m-1);v=oracle(K,16,w)[0];check_column(K,16,w,v,4*K);assert all(x%8==0 for x in v) and {i for i,x in enumerate(v) if x%16==8}=={2,6,m+2,m+4}
            C['PR46_second_layer_witnesses']+=1;result['witnesses'].append({'PR':46,'K':K,'input':w,'column':v})
        save();print('PASS n=16 K=',K,flush=True)
    for m in range(2,17):
        K=2*m;W=[{0,i,m,i+m} for i in range(1,m)]
        for a,b in product(W,repeat=2):
            z=[0]*K
            for i,j in product(a,b):z[phase(K,i,j)]^=1;z[phase(K,j,i)]^=1
            assert not any(z);C['PR50_block_pairs']+=1
expected={'small':{'smith_matrices':63,'labelled_permutations':537840},'octaire':{'smith_matrices':11},'witnesses':{'PR37_witnesses':9,'PR40_witnesses':9,'PR45_adjacent_witnesses':6,'PR46_second_layer_witnesses':4,'PR50_block_pairs':1240}}
for k in (expected if mode=='all' else [mode]):
    for key,value in expected[k].items():
        if mode=='all' and key=='smith_matrices':continue
        assert C[key]==value,(key,C[key],value)
if mode=='all':assert C['smith_matrices']==74 and C['smith_columns']==521800
result['status']='PASS_FINITE' if mode=='all' else 'PASS_FINITE_SUBSET';result['mode']=mode;save();print(dict(C),flush=True)
