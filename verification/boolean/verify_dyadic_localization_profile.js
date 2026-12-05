"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const pop=a=>a.reduce((s,x)=>s+x,0);
 const lg=n=>{let b=0,v=1;while(v<n){v*=2;b++}return b};
 const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a};
 const lcm=(a,b)=>a/gcd(a,b)*b;
 const choose=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r};
 const P=(q,n)=>Array.from({length:2**n},(_,i)=>Array.from({length:n},(_,j)=>(i>>j)&1)).filter(a=>pop(a)%q===0);
 let localProfiles=0,forms=0,formChecks=0,rigidityChecks=0,basisChecks=0,faceChecks=0,amplitudeChecks=0,profiles=0,distinctChecks=0,radixChecks=0,weightChecks=0,witnessChecks=0,upperCountChecks=0,lockingChecks=0;
 const local=[];
 for(let q=3;q<=6;q++){
  const small=P(q,2*q+1),large=P(q,2*q+2),S=new Set(small.map(a=>a.join("")));
  for(let n=2*q+1;n<=2*q+2;n++){
   const ps=n===2*q+1?small:large;
   const basis=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<=q?Number(j<=q&&j!==i):Number(j<q-1||j===i)));
   const coeff=b=>{
    const z=b.slice(0,q+1).reduce((s,x)=>s+x,0);
    const c=b.slice(0,q+1).map(x=>z-q*x);
    for(let i=q+1;i<n;i++)c.push(q*b[i]-c.slice(0,q-1).reduce((s,x)=>s+x,0));
    return c
   };
   check(BigInt(ps.length)===1n+choose(n,q)+choose(n,2*q),"local cardinal");
   for(const a of basis)check(pop(a)===q,"basis layer");
   for(let j=0;j<n;j++){
    const b=Array.from({length:n},(_,i)=>Number(i===j)),c=coeff(b);
    check(basis.every((a,i)=>a.reduce((s,x,k)=>s+x*c[k],0)===q*b[i]),"basis inverse");basisChecks++;
   }
   let survivors=0;
   for(let mask=0;mask<2**n;mask++){
    const b=Array.from({length:n},(_,i)=>(mask>>i)&1),c=coeff(b);forms++;
    let ok=true;for(const a of ps){const z=a.reduce((s,x,i)=>s+x*c[i],0);formChecks++;if(z!==0&&z!==q){ok=false;break}}
    if(ok){check(c.every(x=>x===0||x===q)&&c.filter(x=>x===q).length<=1,"rigid");survivors++;rigidityChecks++}
   }
   check(survivors===n+1,"rigidity count");localProfiles+=ps.length;
   local.push({q,n,profiles:ps.length,rigidForms:survivors});
  }
  for(let i=0;i<2*q+2;i++){
   const face=large.filter(a=>a[i]===0);check(face.length===small.length,"face size");
   for(const a of face){check(S.has(a.filter((_,j)=>j!==i).join("")),"face membership");faceChecks++}
  }
 }
 // Finite check of the coefficient-high-count argument, for more
 // moduli than the exhaustive local cube test.
 for(let q=3;q<=128;q++)for(let n of [2*q+1,2*q+2])for(let k=2;k<=n-2;k++){
  check(Math.min(q,k)-Math.max(0,q-(n-k))>=2,"interior high-count span");amplitudeChecks++;
 }
 const allowed=(q,radix)=>{
  let d=BigInt(q),g;
  while(d>1n&&(g=gcd(d,BigInt(radix)))>1n)d/=g;
  return d===1n
 };
 const radixList=[1,2,3,4,5,6,7,8,9,10,12,15,21,30,35,42,60,105,210];
 // Independent membership oracle: trial prime factors of q.
 function oracle(q,b){for(let p=2;p<=q;p++)if(q%p===0){if(b%p!==0)return false;while(q%p===0)q/=p}return true}
 const cases=[];
 let seed=814;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 for(const qs of [[3],[4],[3,3],[3,4],[3,5,7],[3,4,5,9,15],[3,3,5,5,7],[4,6,9,10,15]]){
  const t=qs.length,n=qs.map(q=>2*q+2),r=n.reduce((s,x)=>s+x,0),R=r+lg(t+1);
  const Q=qs.reduce((s,x)=>lcm(s,BigInt(x)),1n);
  let fact=1n;for(let i=2;i<=R+1;i++)fact*=BigInt(i);
  const B=Q*fact+1n;check(B>Q*fact&&B%Q===1n,"lock base");lockingChecks++;
  const blockOf=n.flatMap((m,j)=>Array(m).fill(j)),den=blockOf.map(j=>BigInt(qs[j]));
  const N=Array.from({length:r},(_,i)=>B**BigInt(i));
  for(let i=0;i<r;i++){check(N[i]%den[i]===1n&&gcd(N[i],den[i])===1n,"reduced original denominator");weightChecks++}
  const masks=new Map();
  for(const radix of radixList){
   let active=qs.map(q=>!allowed(q,radix));
   check(active.every((x,j)=>x===!oracle(qs[j],radix)),"membership oracle");radixChecks+=t;
   const key=active.map(Number).join("");
   if(!masks.has(key))masks.set(key,{active,radices:[]});masks.get(key).radices.push(radix)
  }
  // Also exercise every subset of active blocks as an arithmetic witness,
  // even when no radix can realize that particular subset of modules.
  const tests=[];
  for(let mask=0;mask<2**t;mask++){
   const active=qs.map((_,j)=>Boolean(mask&(1<<j))),u=active.filter(Boolean).length;
   const j=blockOf.findIndex(b=>active[b]),M=j<0?0n:N[j],b=u?lg(2*u+1):0;
   const coeff=N.map((w,i)=>active[blockOf[i]]?(w-M)/den[i]*(Q):w*(Q/den[i]));
   for(let i=0;i<r;i++)if(active[blockOf[i]]){
    check((N[i]-M)%den[i]===0n&&coeff[i]%Q===0n,"integer active coefficient");weightChecks++;
   }
   const terms=r-(u?1:0)+b;
   check(terms===r+lg(u+1)&&terms<=R,"term budget");upperCountChecks++;
   tests.push({active,u,j,M,b,coeff})
  }
  const exhaustive=qs.length<=2&&qs.every(q=>q===3)||t===1;
  let count=0;const seen=new Set();
  function audit(a){
   const H=Array(t).fill(0);
   for(let i=0;i<r;i++)H[blockOf[i]]+=a[i];
   check(H.every((v,j)=>v%qs[j]===0&&v<=2*qs[j]),"modular layers");
   const value=a.reduce((s,x,i)=>s+BigInt(x)*N[i]*(Q/den[i]),0n);
   check(value%Q===0n,"integer output");
   if(exhaustive){check(!seen.has(String(value/Q)),"distinct");seen.add(String(value/Q));distinctChecks++}
   for(const test of tests){
    const h=H.reduce((s,v,j)=>s+(test.active[j]?v/qs[j]:0),0);
    let z=a.reduce((s,x,i)=>s+BigInt(x)*test.coeff[i],0n);
    for(let k=0;k<test.b;k++)if(h&(1<<k))z+=Q*test.M*(1n<<BigInt(k));
    check(z===value,"shared correction reconstruction");witnessChecks++;
   }
   profiles++;count++;
  }
  if(exhaustive){
   const cubes=qs.map((q,j)=>P(q,n[j]));
   function gen(a,j){if(j===t){audit(a);return}for(const p of cubes[j])gen(a.concat(p),j+1)}gen([],0)
  }else{
   audit(Array(r).fill(0));
   audit(n.flatMap((m,j)=>Array.from({length:m},(_,i)=>Number(i<2*qs[j]))));
   for(let k=0;k<32;k++){
    const a=n.flatMap((m,j)=>{
     let row=Array(m).fill(0),idx=Array.from({length:m},(_,i)=>i);
     for(let i=m-1;i>0;i--){const z=rng()%(i+1);[idx[i],idx[z]]=[idx[z],idx[i]]}
     const v=qs[j]*(rng()%3);for(let i=0;i<v;i++)row[idx[i]]=1;
     return row
    });audit(a)
   }
  }
  const card=qs.reduce((z,q)=>z*(1n+choose(2*q+2,q)+choose(2*q+2,2*q)),1n);
  if(exhaustive)check(BigInt(count)===card,"exhaustive product size");
  cases.push({moduli:qs,realDimension:r,cardinality:String(card),lockingBaseDigits:String(B).length,profilesChecked:count,exhaustive,radixClasses:[...masks.values()].map(({active,radices})=>({radices,activeBlocks:active.filter(Boolean).length,dimension:r+lg(active.filter(Boolean).length+1)}))})
 }
 return{status:"PASS_EXACT",localProfiles,forms,formChecks,rigidityChecks,basisChecks,faceChecks,amplitudeChecks,profiles,distinctChecks,radixChecks,weightChecks,witnessChecks,upperCountChecks,lockingChecks,local,cases}
}
console.log(JSON.stringify(verify(),null,2));
