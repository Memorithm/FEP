'use strict';
function verify(){
 const gcd=(a,b)=>{while(b){let r=a%b;a=b;b=r}return a},assert=(v,m)=>{if(!v)throw Error(m)};
 const N=2048, M=65536, mu=Array(M+1).fill(0),phi=Array.from({length:M+1},(_,i)=>i);
 mu[1]=1;for(let i=1;i<=M;i++)for(let j=i+i;j<=M;j+=i)mu[j]-=mu[i];
 for(let i=2;i<=M;i++)if(phi[i]===i)for(let j=i;j<=M;j+=i)phi[j]-=phi[j]/i;
 const divisors=Array.from({length:M+1},()=>[]);for(let d=1;d<=M;d++)for(let j=d;j<=M;j+=d)divisors[j].push(d);
 const chi=n=>n%3===0?0:n%3===1?1:-1;
 const b=(p,L)=>Math.floor((p-1)/L);
 let profiles=0,recovered=0,totients=0,cumulative=0,counts=0,discrepancies=0,factorChecks=0,zeroCases=0,nonzeroCases=0,maxCutoff=0;
 const schedule=[2,3,5,6,7,9,13,17];
 for(const L of schedule){
  const rec=[0],recC=[0];let C=0,P0=0;
  for(let n=1;n<=N;n++){
   const p=(L+1)*n;let a=0;
   for(let q=1;L*q<p;q++){profiles++;if(gcd(p,q)===1)a++}
   let z=a;for(let d of divisors[p])if(d<n)z-=rec[d]*b(p/d,L);
   rec[n]=z;assert(z===mu[n],"recovery L="+L+" n="+n);recovered++;
   let v=0;for(let d of divisors[n])v+=rec[d]*(n/d);
   assert(v===phi[n],"totient");totients++;
   if(n<=128){
    for(let k=P0+1;k<=p;k++)for(let q=1;L*q<k;q++){profiles++;if(gcd(k,q)===1)C++}
    P0=p;
    let z=C;for(let d=1;d<n;d++){const m=b(Math.floor(p/d),L);z-=recC[d]*(m*Math.floor(p/d)-L*m*(m+1)/2)}
    recC[n]=z;assert(z===mu[n],"cumulative");cumulative++;
   }
   maxCutoff=Math.max(maxCutoff,p);
  }
  for(let p=1;p<=512;p++){
   let a=0;for(let q=1;L*q<p;q++){profiles++;if(gcd(p,q)===1)a++}
   assert(a===divisors[p].reduce((s,d)=>s+mu[d]*b(p/d,L),0),"convolution");counts++;
  }
 }
 for(let p=1;p<=M;p++){
  const a=divisors[p].reduce((s,d)=>s+mu[d]*b(p/d,3),0);
  const c=divisors[p].reduce((s,d)=>s+mu[d]*chi(p/d),0);
  assert(6*a===2*phi[p]+c-3*Number(p===1)-3*Number(p===3),"chi identity");discrepancies++;
  let n=p,prod=1,omega2=0,e2=0,e3=0,has1=false;
  for(let l=2;l*l<=n;l++)if(n%l===0){
   let k=0;while(n%l===0){n/=l;k++}
   prod*=chi(l)**(k-1)*(chi(l)-1);
   if(l===3)e3=k;else if(l%3===1)has1=true;else{omega2++;e2+=k}
  }
  if(n>1){prod*=chi(n)-1;if(n===3)e3=1;else if(n%3===1)has1=true;else{omega2++;e2++}}
  assert(prod===c,"multiplicative");
  const pred=has1||e3>=2?0:(-1)**(e2+e3)*2**omega2;
  assert(c===pred,"prime factor rule");factorChecks++;
  if(c===0)zeroCases++;else nonzeroCases++;
 }
 return {N,M,L:schedule,profiles,recovered,totients,cumulative,counts,discrepancies,factorChecks,zeroCases,nonzeroCases,maxCutoff,fixedL3Cutoff:4*N};
}
console.log(JSON.stringify(verify()));
