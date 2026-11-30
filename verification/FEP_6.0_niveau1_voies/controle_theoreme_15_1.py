from spectre_recurrence import spec
def formula(n,K):
    if K in (2,3): return 1
    if K==4: return 2
    return min(K, 2*n-2 if K%2 else 2*n-3)
def witness(n,K):
    m=K//2
    if K in (2,3): base=[0]*6
    elif K==4: base=[0,1,2]
    elif K in range(5,10): base={5:[0,0,0,1,2,4],6:[0,0,1,2,3,4],7:[0,0,2,3,4,5],8:[0,2,3,4,5,5],9:[0,3,4,5,4,6]}[K]
    elif K==10: base=[0,6,5,4,3,5]
    elif K==11: base=[0,6,5,4,7,4]
    elif K==13: base=[0,7,6,7,5,4] if n==6 else [0,7,6,5,4,8,6]
    elif K%2==0: base=[0,m+1,m,m-1,m-2,m]
    else: base=[0,m+1,m,m,m-1,m-3] if n==6 else [0,m+1,m,m-1,m-2,m-3,m]
    w=list(base)
    while len(w)<n: w.append(w[-1])
    return w
bad=0;tot=0
for K in range(2,61):
    for n in range(6,15):
        w=witness(n,K); s=len(spec(w,K)); tot+=1
        if s!=formula(n,K): bad+=1; print('MISMATCH',n,K,s,formula(n,K),w)
print('checked',tot,'mismatches',bad)
