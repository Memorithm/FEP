/* FEP autonomous exact modular research core, order 16/32. */
function core(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(x,q)=>(x%q+q)%q;
 const primes=[2,3,5,7,11,13,17,19,23,29,31];
 function vp(x,p){let v=0;while(x&&x%p===0){x/=p;v++;}return v;}
 function vf(n,p){let v=0;while(n){n=Math.floor(n/p);v+=n;}return v;}
 function tasks(maxK){let t=[];for(let n of [16,32])for(let k=n===16?5:5;k<=(n===16?14:maxK);k++)for(let p of primes)if(p<n)t.push({n,k,p,e:vf(n-1,p)});return t;}
 // Lower index bound: all contrast coordinates divisible by p^b,
 // and the (possibly enhanced) integer moment by p^r.
 function target(t){let {n,k,p,e}=t,b=0,r=Math.min(e,vp(k,p));
  if(p===2){let b4=k%2?(k<15?2:1):(k<16?3:2);
   if(n===16){b=b4;if(k%2===0)r=Math.min(e,vp(k,2)+2);}
   else {b=2*b4+(k%2===0&&k>=16?1:0);r=Math.min(e,vp(k,2)+2*b4);}
  }
  return (k-1)*b+Math.max(0,r-b);
 }
 function inverse(a,q){let t=0,u=1,r=q,s=a;while(s){let k=Math.floor(r/s);[r,s]=[s,r-k*s];[t,u]=[u,t-k*u];}assert(r===1,"nonunit");return mod(t,q);}
 function valuation(x,p,e){return x===0?e:vp(x,p);}
 function smith(rows,t){let {k,p,e}=t,q=p**e,n=k-1,M=rows.map(r=>r.slice()),out=[];
  for(let h=0;h<n;h++){let best=e,i0=-1,j0=-1;for(let i=h;i<M.length;i++)for(let j=h;j<n;j++){let v=valuation(M[i][j],p,e);if(v<best){best=v;i0=i;j0=j;if(!best)break;}if(!best)break;}
   if(best===e){while(out.length<n)out.push(e);break;}
   [M[h],M[i0]]=[M[i0],M[h]];for(let r of M)[r[h],r[j0]]=[r[j0],r[h]];
   let d=p**best,inv=inverse(M[h][h]/d,q);
   for(let j=h;j<n;j++)M[h][j]=M[h][j]*inv%q;
   assert(M[h][h]===d,"pivot");
   for(let i=h+1;i<M.length;i++){assert(M[i][h]%d===0,"row");let c=M[i][h]/d;for(let j=h;j<n;j++)M[i][j]=mod(M[i][j]-c*M[h][j]%q,q);}
   // Once the pivot column is zero below h, column elimination changes only row h.
   for(let j=h+1;j<n;j++){assert(M[h][j]%d===0,"column");M[h][j]=0;}
   out.push(best);
  }return out;
 }
 function rotations(v,t){return Array.from({length:t.k},(_,r)=>Array.from({length:t.k-1},(_,i)=>v[mod(i+1-r,t.k)]));}
 function invariants(w,t){return smith(w.flatMap(x=>rotations(x.v,t)),t);}
 function evaluator(t,paired=false,cacheLimit=30000){let {n,k,p,e}=t,q=p**e;assert(q*q<2**53,"precision");
  const bin=Array.from({length:n+1},()=>Array(n+1).fill(0)),fac=[1];
  for(let i=0;i<=n;i++){bin[i][0]=bin[i][i]=1;for(let j=1;j<i;j++)bin[i][j]=(bin[i-1][j-1]+bin[i-1][j])%q;if(i)fac[i]=fac[i-1]*i%q;}
  const T=Array.from({length:k},(_,x)=>Array.from({length:k},(_,y)=>{let d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k)}));
  const memo=new Map();let work=0,budget=0;
  function tick(cost=1){work+=cost;if(work>budget)throw Error("WORK_LIMIT");}
  function evalKey(key,len){let hit=memo.get(key);if(hit)return hit;tick();
   let positions=[],counts=[],factors=[],suffix=[],z=key;
   for(let i=0;i<k&&z;i++,z>>=6n){let c=Number(z&63n);if(c){positions.push(i);counts.push(c);factors.push(1n<<BigInt(6*i));}}
   let out=[];
   if(len===1)out=[positions[0],1];
   else{
    let v=new Float64Array(k);suffix[counts.length]=0;for(let i=counts.length-1;i>=0;i--)suffix[i]=suffix[i+1]+counts[i];
    function split(i,left,lkey,weight){
     tick();
     if(i===counts.length){if(left)return;let rkey=key-lkey;if(paired&&lkey>rkey)return;
      let A=evalKey(lkey,len/2),B=evalKey(rkey,len/2);
      for(let x=0;x<A.length;x+=2)for(let y=0;y<B.length;y+=2){
       tick();let c=(weight*A[x+1]%q)*B[y+1]%q,ix=T[A[x]][B[y]];
       v[ix]=(v[ix]+c)%q;
       if(paired&&lkey!==rkey){let iy=T[B[y]][A[x]];v[iy]=(v[iy]+c)%q;}
      }return;
     }
     for(let j=Math.max(0,left-suffix[i+1]);j<=Math.min(left,counts[i]);j++){let w=weight*bin[counts[i]][j]%q;if(w)split(i+1,left-j,lkey+BigInt(j)*factors[i],w);}
    }
    split(0,len/2,0n,1);
    for(let i=0;i<k;i++)if(v[i])out.push(i,v[i]);
   }
   assert(out.filter((_,i)=>i%2).reduce((a,b)=>(a+b)%q,0)===fac[len],"augmentation mismatch");
   if(memo.size<cacheLimit)memo.set(key,out);return out;
  }
  return (a,limit)=>{assert(a.length===n&&a.every(x=>Number.isInteger(x)&&x>=0&&x<k),"bad input");work=0;budget=limit;
   if(memo.size>=cacheLimit)memo.clear();
   let key=0n;for(let i of a)key+=1n<<BigInt(6*i);
   let s=evalKey(key,n),v=Array(k).fill(0);for(let i=0;i<s.length;i+=2)v[s[i]]=s[i+1];
   assert(v.reduce((a,b)=>a+b,0)%q===0,"terminal mass");return {v,work};};
 }
 function next(a,k){let b=a.slice();for(let i=b.length-1;i>=1;i--)if(b[i]<k-1){b[i]++;b.fill(b[i],i+1);return b;}return null;}
 function sample(t,i){let {n,k}=t;let seed=(Math.imul(i+1,2654435761)^Math.imul(k,48271)^Math.imul(n,7919))>>>0;
  function rng(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%m;}
  // Vary support, local/near-antipodal geometry and multiplicities.
  const count=Math.min(k,4+(i%6)),ph=[0];while(ph.length<count){let x=i%3===0?mod((rng(2)?Math.floor(k/2):0)+rng(Math.min(k,13))-6,k):rng(k);if(!ph.includes(x))ph.push(x);}
  let a=ph.slice();while(a.length<n)a.push(ph[rng(ph.length)]);return a.sort((a,b)=>a-b);
 }
 function fresh(t){return {version:1,t,w:[],vals:Array(t.k-1).fill(t.e),cursor:Array(t.n).fill(0),systematic:0,samples:0,skips:0,work:0,status:"OPEN",blocked:0};}
 const score=a=>a.reduce((s,x)=>s+x,0);
 function observe(s,a,ev,limit){let r=ev(a,limit),t=s.t;let vals=invariants(s.w.concat([{a,v:r.v}]),t);
  assert(score(vals)>=target(t),"CERTIFIED_BOUND_VIOLATED");
  s.work+=r.work;if(score(vals)<score(s.vals)){s.w.push({a,v:r.v});s.vals=vals;return true;}return false;
 }
 function advance(s,ev,limit){if(s.status!=="OPEN")return;
  // Each tick attempts one systematic column and one deterministic sample.
  if(s.cursor!==null){try{observe(s,s.cursor,ev,limit);s.systematic++;s.cursor=next(s.cursor,s.t.k);s.blocked=0;}catch(e){if(e.message!=="WORK_LIMIT")throw e;s.blocked++;}}
  if(score(s.vals)===target(s.t)){s.status="BOUND_REACHED";return;}
  if(s.cursor===null){s.status="EXHAUSTED";return;}
  let a=sample(s.t,s.samples);try{observe(s,a,ev,limit);}catch(e){if(e.message!=="WORK_LIMIT")throw e;s.skips++;}s.samples++;
  if(score(s.vals)===target(s.t))s.status="BOUND_REACHED";
 }
 function replay(s,limit){let ev=evaluator(s.t,true),w=[];for(let x of s.w){let r=ev(x.a,limit);assert(r.v.join()===x.v.join(),"independent witness mismatch");w.push(x);}
  assert(invariants(w,s.t).join()===s.vals.join(),"checkpoint Smith mismatch");assert(score(s.vals)>=target(s.t),"bound");
  if(s.status==="BOUND_REACHED")assert(score(s.vals)===target(s.t),"bound status");
  if(s.status==="EXHAUSTED")assert(s.cursor===null,"exhaustion status");
  return true;
 }
 function selftest(){
  const t={n:16,k:5,p:3,e:6},a=Array.from({length:16},(_,i)=>i%5),v=evaluator(t)(a,3e7).v,w=evaluator(t,true)(a,3e7).v;assert(v.join()===w.join(),"two recursions 16");
  const t32={n:32,k:5,p:2,e:26},a32=Array.from({length:32},(_,i)=>i%4);assert(evaluator(t32)(a32,3e7).v.join()===evaluator(t32,true)(a32,3e7).v.join(),"two recursions 32");
  let s=fresh(t),ev=evaluator(t);for(let j=0;j<4;j++)advance(s,ev,3e7);replay(s,3e7);
  let u={k:3,p:2,e:4};assert(smith([[2,4],[0,8]],u).join()==="1,3","Smith");
  let b=[0,0,0],count=0;while(b!==null){count++;b=next(b,3);}assert(count===6,"enumeration");
  // Check independent original-law direct permutations, labelled order 4.
  let t4={n:4,k:5,p:7,e:1},a4=[0,1,2,4],out=Array(5).fill(0);
  const f=(x,y)=>{let d=mod(y-x,5);return mod(x+ +(d>0&&2*d<5)- +(2*d>5),5)};
  function perm(a,b){if(!b.length){let z=f(f(a[0],a[1]),f(a[2],a[3]));out[z]=(out[z]+1)%7;return;}for(let i=0;i<b.length;i++)perm(a.concat(b[i]),b.slice(0,i).concat(b.slice(i+1)));}
  perm([],a4); // evaluator's terminal mass condition expects n! divisible q; use 3.
  t4={n:4,k:5,p:3,e:1};out.fill(0);
  function perm3(a,b){if(!b.length){let z=f(f(a[0],a[1]),f(a[2],a[3]));out[z]=(out[z]+1)%3;return;}for(let i=0;i<b.length;i++)perm3(a.concat(b[i]),b.slice(0,i).concat(b.slice(i+1)));}
  perm3([],a4);assert(evaluator(t4)(a4,1e6).v.join()===out.join(),"direct permutations");
  return {selftest:"PASS",order32:vf(31,2),tasks32:tasks(32).length,example:s.vals};
 }
 return {tasks,target,fresh,advance,replay,evaluator,selftest,score,assert};
}
module.exports=core();
