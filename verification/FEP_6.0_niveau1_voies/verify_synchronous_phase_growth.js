'use strict';
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const assert=(c,m)=>{if(!c)throw Error(m)};
 const equal=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
 const union=(a,b,d)=>{let S=new Set();for(let x=a;x<=b;x++)S.add(x);for(let x=d-b;x<=d-a;x++)S.add(x);return S};
 let profiles=0,rounds=0,products=0,stall=0,fast=0,slow=0,projection=0,maxTau=0;
 for(let p=5;p<=100;p++)for(let q=2;2*q<p;q++)if(gcd(p,q)===1){
  const h=Math.floor(p/(2*q))+1,r=Math.floor(p/q)+1,k=r-h;
  const e=r===2*h-1&&2*(3*h-2)*q<=3*p?1:0;
  const tau=k+Math.floor(h/2);
  assert(r===2*h||r===2*h-1,"r");
  profiles++;stall+=e;fast+=r===2*h-1;slow+=r===2*h;maxTau=Math.max(tau,maxTau);
  const mod=x=>(x%p+p)%p;
  const u=d=>{let v=mod(d*q);return v===0||2*v===p?0:2*v<p?1:-1};
  let S=new Set([0,h]),C=new Set([0,h].map(mod));
  for(let t=0;t<=tau+3;t++){
   const a=-t+(t>k?e:0),b=Math.max(0,t-k);
   const expected=t<tau?union(a,b,h):new Set(Array.from({length:h-2*a+1},(_,i)=>a+i));
   assert(equal(S,expected),"formula "+p+"/"+q+" t="+t);
   assert(equal(new Set([...S].map(mod)),C),"projection");
   projection++;
   assert((S.size===Math.max(...S)-Math.min(...S)+1)===(t>=tau),"first interval");
   rounds++;
   if(t===tau+3)break;
   let T=new Set(S),D=new Set(C);
   for(let x of S)for(let y of S){T.add(x+u(y-x));products++}
   for(let x of C)for(let y of C)D.add(mod(x+u(y-x)));
   S=T;C=D;
  }
 }
 let generalProfiles=0,generalSeeds=0,generalRounds=0,generalProducts=0;
 for(let p=3;p<=32;p++)for(let q=1;q<p;q++)if(gcd(p,q)===1){
  generalProfiles++;
  const u=d=>{let v=((d*q%p)+p)%p;return v===0||2*v===p?0:2*v<p?1:-1};
  const any=(l,r,s)=>{for(let i=l;i<=r;i++)if(u(i)===s)return true;return false};
  for(let d=1;d<=20;d++){
   generalSeeds++;
   let a=0,b=0,S=new Set([0,d]);
   for(let t=0;t<=12;t++){
    assert(equal(S,union(a,b,d)),"general recurrence "+p+"/"+q+" d="+d+" t="+t);
    generalRounds++;
    if(t===12)break;
    let T=new Set(S);for(let x of S)for(let y of S){T.add(x+u(y-x));generalProducts++}
    const merged=2*b>=d-1;
    const neg=any(1,merged?d-2*a:b-a,-1);
    const outward=neg||(!merged&&any(d-a-b,d-2*a,-1));
    const inward=neg||(!merged&&any(d-2*b,d-a-b,1));
    if(outward)a--;
    if(merged)b=Math.floor(d/2);else if(inward)b++;
    S=T;
   }
  }
 }
 return {profiles,rounds,products,stall,fast,slow,projection,maxTau,generalProfiles,generalSeeds,generalRounds,generalProducts};
}
console.log(JSON.stringify(verify()));
