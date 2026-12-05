"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const pop=a=>a.reduce((s,x)=>s+x,0),pair=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
 const mask=a=>a.reduce((s,i)=>s|(1n<<BigInt(i)),0n);
 const choose=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r};
 const log=n=>{let b=0,v=1;while(v<n){b++;v*=2}return b};
 function sparse(q){
  const n=2*q+2,ids=Array.from({length:n},(_,i)=>i),S=new Set([0n]),refs=[ids.slice(0,q),ids.slice(q,2*q)];
  for(const I of refs){
   const J=ids.filter(i=>!I.includes(i)),base=mask(I),ip=I.slice(0,2),jp=J.slice(0,3);
   S.add(base);
   for(const i of I)for(const j of J)S.add(base^mask([i,j]));
   for(const a of pair(I))for(const b of pair(jp))S.add(base^mask([...a,...b]));
   for(const b of pair(J))S.add(base^mask([...ip,...b]));
  }
  const full=(1n<<BigInt(n))-1n;
  for(const a of pair(ids))S.add(full^mask(a));
  return [...S].sort((a,b)=>a<b?-1:a>b?1:0)
 }
 function full(q,n){return Array.from({length:2**n},(_,i)=>BigInt(i)).filter(x=>{let c=0;while(x){c++;x&=x-1n}return c%q===0})}
 const asRow=(x,n)=>Array.from({length:n},(_,i)=>Number(x>>BigInt(i)&1n));
 const abs=x=>x<0n?-x:x;
 const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
 const rat=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
 const sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
 let fullForms=0,sparseForms=0,formChecks=0,rankChecks=0,faceChecks=0,extremeChecks=0,exchangeChecks=0,coefficientChecks=0,witnessChecks=0,distinctChecks=0,profileChecks=0;
 function classify(rows,n,mode){
  let k=0,sel=[],T=rows.map((a,i)=>({a:a.map(x=>rat(BigInt(x))),i}));
  for(let j=0;j<n;j++){
   let p=k;while(p<T.length&&!T[p].a[j][0])p++;if(p===T.length)continue;
   [T[k],T[p]]=[T[p],T[k]];sel.push(T[k].i);
   const v=T[k].a[j];for(let z=j;z<n;z++)T[k].a[z]=div(T[k].a[z],v);
   for(let i=k+1;i<T.length;i++)if(T[i].a[j][0]){const v=T[i].a[j];for(let z=j;z<n;z++)T[i].a[z]=sub(T[i].a[z],mul(v,T[k].a[z]))}
   k++;
  }
  check(k===n,"full rank");rankChecks++;
  let A=sel.map((p,i)=>[...rows[p].map(x=>rat(BigInt(x))),...Array.from({length:n},(_,j)=>rat(i===j?1n:0n))]);
  for(let j=0;j<n;j++){
   let p=j;while(!A[p][j][0])p++;[A[p],A[j]]=[A[j],A[p]];
   let v=A[j][j];A[j]=A[j].map(x=>div(x,v));
   for(let i=0;i<n;i++)if(i!==j&&A[i][j][0]){let v=A[i][j];A[i]=A[i].map((x,z)=>sub(x,mul(v,A[j][z])))}
  }
  let D=1n;for(const a of A)for(const x of a.slice(n))D=D/gcd(D,x[1])*x[1];
  const C=A.map(a=>a.slice(n).map(x=>Number(x[0]*(D/x[1])))),d=Number(D);
  check(Number.isSafeInteger(d)&&C.every(a=>a.every(Number.isSafeInteger)),"safe inverse");coefficientChecks++;
  // Bound all integer sums before Number evaluation.
  check(C.every(a=>a.every(x=>Math.abs(x)<=Number.MAX_SAFE_INTEGER/(n*n))),"safe sums");
  const evals=rows.map(a=>Array.from({length:n},(_,j)=>a.reduce((s,x,i)=>s+x*C[i][j],0)));
  check(sel.every((p,i)=>evals[p].every((x,j)=>x===(i===j?d:0))),"inverse identity");
  let count=0;
  for(let m=0;m<2**n;m++){
   if(mode==="full")fullForms++;else sparseForms++;
   let ok=true;for(const a of evals){let v=0;for(let j=0;j<n;j++)if(m&(1<<j))v+=a[j];formChecks++;if(v!==0&&v!==d){ok=false;break}}
   if(ok){
    count++;
    if(mode==="sparse"){const w=C.map(a=>a.reduce((s,x,j)=>s+((m&(1<<j))?x:0),0));check(w.every(x=>x===0||x===d)&&w.filter(x=>x===d).length<=1,"sparse rigidity")}
   }
  }
  return count
 }
 const classifications=[];
 for(let q=2;q<=5;q++)for(let n=q+1;n<=2*q+2;n++){
  const rows=full(q,n).map(x=>asRow(x,n));
  const c=classify(rows,n,"full"),expected=n===q+1?2**n:n<2*q?2*n+2:n===2*q?2*n+1:n+1;
  check(c===expected,"complete layer classification");classifications.push({q,n,forms:c})
 }
 const compressed=[];
 for(const q of [2,3,4,5,6,8,12,16,24,32,64,128]){
  const n=2*q+2,S=sparse(q),lim=8*q*q+7*q+6;
  check(S.length<=lim,"quadratic bound");
  const count=1n+choose(n,q)+choose(n,2*q);check(BigInt(S.length)<=count,"subset");
  let faceMin=Infinity,faceMax=0;
  for(let j=0;j<n;j++){
   const bit=1n<<BigInt(j),face=S.filter(x=>!(x&bit));faceChecks++;
   faceMin=Math.min(faceMin,face.length);faceMax=Math.max(faceMax,face.length);
   if(q<=4){
    const R=face.map(x=>asRow(x,n).filter((_,i)=>i!==j));
    check(classify(R,n-1,"sparse")===n,"face rigidity");
   }
  }
  if(q<=5)check(classify(S.map(x=>asRow(x,n)),n,"sparse")===n+1,"sparse full rigidity");
  compressed.push({q,n,sparse:S.length,truncatedFull:String(count),quadraticUpper:lim,faceMin,faceMax});
 }
 for(let q=2;q<=5;q++){
  const n=2*q+2,S=sparse(q),ids=Array.from({length:n},(_,i)=>i),rows=S.filter(x=>pop(asRow(x,n))===q);
  for(let f=-1;f<n;f++){
   const free=ids.filter(i=>i!==f),layer=rows.filter(x=>f<0||!(x&(1n<<BigInt(f)))),set=new Set(layer);
   for(const [i,j] of pair(free)){
    const a=1n<<BigInt(i),b=1n<<BigInt(j);
    check(layer.some(x=>Boolean(x&a)!==Boolean(x&b)&&set.has(x^a^b)),"exchange witnesses");exchangeChecks++;
   }
   for(let m=0;m<2**free.length;m++){
    const k=pop(asRow(BigInt(m),free.length));if(k<2||k>free.length-2)continue;
    const h=mask(free.filter((_,i)=>m&(1<<i)));
    let lo=q,hi=0;
    for(const x of layer){let z=x&h,c=0;while(z){c++;z&=z-1n}if(c<lo)lo=c;if(c>hi)hi=c;if(hi-lo>=2)break}
    check(hi-lo>=2,"middle coefficient variation");extremeChecks++;
   }
  }
 }
 const products=[];
 const lcm=(a,b)=>a/gcd(a,b)*b;
 for(const qs of [[2],[2,2],[2,3],[2,4,5],[2,2,3,5]]){
  const ns=qs.map(q=>2*q+2),r=ns.reduce((s,x)=>s+x,0),t=qs.length,R=r+log(t+1);
  let Q=qs.reduce((s,q)=>lcm(s,BigInt(q)),1n),fac=1n;for(let i=2;i<=R+1;i++)fac*=BigInt(i);
  const B=Q*fac+1n,N=Array.from({length:r},(_,i)=>B**BigInt(i)),den=ns.flatMap((n,j)=>Array(n).fill(BigInt(qs[j]))),idx=ns.flatMap((n,j)=>Array(n).fill(j)),P=qs.map(sparse),card=P.reduce((s,x)=>s*BigInt(x.length),1n),seen=new Set();
  const exhaustive=t<=2;let count=0;
  function audit(xs){
   const a=xs.flatMap((x,j)=>asRow(x,ns[j])),hs=xs.map((x,j)=>pop(asRow(x,ns[j]))/qs[j]);
   check(hs.every(h=>[0,1,2].includes(h)),"truncated layer");
   const v=a.reduce((s,x,i)=>s+BigInt(x)*N[i]*(Q/den[i]),0n);check(v%Q===0n,"integral");
   if(exhaustive){check(!seen.has(String(v/Q)),"distinct");seen.add(String(v/Q));distinctChecks++}
   for(let m=0;m<2**t;m++){
    const j=idx.findIndex(b=>m&(1<<b)),M=j<0?0n:N[j],u=hs.filter((_,i)=>m&(1<<i)).length,b=u?log(2*u+1):0,h=hs.reduce((s,x,i)=>s+((m&(1<<i))?x:0),0);
    let z=a.reduce((s,x,i)=>{const a0=(m&(1<<idx[i]))?N[i]-M:N[i];return s+BigInt(x)*a0*(Q/den[i])},0n);
    for(let k=0;k<b;k++)if(h&(1<<k))z+=Q*M*(1n<<BigInt(k));
    check(z===v&&r-(u?1:0)+b===r+log(u+1),"shared witness");witnessChecks++;
   }
   profileChecks++;count++;
  }
  if(exhaustive){function gen(xs,j){if(j===t){audit(xs);return}for(const a of P[j])gen([...xs,a],j+1)}gen([],0)}
  else for(let j=0;j<64;j++)audit(P.map((a,i)=>a[(j*31+i*17)%a.length]));
  products.push({q:qs,r,cardinality:String(card),profilesChecked:count,exhaustive})
 }
 return{status:"PASS_EXACT",fullForms,sparseForms,formChecks,rankChecks,faceChecks,extremeChecks,exchangeChecks,coefficientChecks,witnessChecks,distinctChecks,profileChecks,classifications,compressed,products}
}
console.log(JSON.stringify(verify(),null,2));
