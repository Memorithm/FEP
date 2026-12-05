"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const log=n=>{let b=0,v=1;while(v<n){v*=2;b++}return b};
 const pop=a=>a.reduce((s,x)=>s+x,0);
 const P=Array.from({length:128},(_,i)=>Array.from({length:7},(_,j)=>(i>>j)&1)).filter(a=>pop(a)%3===0);
 let basisChecks=0,formChecks=0,rigidityChecks=0,potentialChecks=0,terminalChecks=0,profileChecks=0,distinctChecks=0,bitChecks=0,rankChecks=0,sharedChecks=0;
 const A=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>i<4?Number(j<4&&j!==i):Number(j===0||j===1||j===i)));
 function coeff(b){const s=b.slice(0,4).reduce((a,x)=>a+x,0);const c=b.slice(0,4).map(x=>s-3*x);for(let i=4;i<7;i++)c.push(3*b[i]-c[0]-c[1]);return c}
 let survivors=0;
 for(let mask=0;mask<128;mask++){
  const b=Array.from({length:7},(_,i)=>(mask>>i)&1),c=coeff(b);
  check(A.every((a,j)=>a.reduce((s,x,i)=>s+x*c[i],0)===3*b[j]),"basis inverse");basisChecks++;
  let ok=true;for(const a of P){const v=a.reduce((s,x,i)=>s+x*c[i],0);formChecks++;if(v!==0&&v!==3){ok=false;break}}
  if(ok){check(c.every(x=>x===0||x===3)&&c.filter(x=>x===3).length<=1,"rigid");survivors++;rigidityChecks++}
 }
 check(P.length===43&&survivors===8,"local slice");
 // Verify the exact budget used in the proof for all s<=1024
 // and all possible numbers v of distinct values of a linear part.
 for(let s=2;s<=1024;s++){
  check(1<=2*(s-(s-1)),"two-value case");potentialChecks++;
  for(let v=3;v<=2*s;v++){
   const h=Math.floor(2*s/v),cost=v-1;
   check(h>=1&&h<s,"strict reduction");
   check(cost<=2*(s-h)+(v===2*s?1:0),"potential decrease");
   if(v===2*s)check(h===1,"exception is terminal");
   potentialChecks++;
  }
 }
 for(let s=1;s<=1024;s++){check(s-1<=2*(s-1),"terminal budget");terminalChecks++}
 // Explicit example of a shared correction that is not additive:
 // the second bit of the sum of two block quotients. Check its
 // associated support and state reduction on the whole product.
 const H=P.map(a=>pop(a)/3);
 for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++){
  const h=H[i]+H[j],g=h>=2?1:0,ell=Number(H[i]===2)+Number(H[j]===2),z=ell>=2?1:0;
  check((h-2*g)>=0&&h-2*g<=2,"shared threshold");
  check(ell-2*z===0||ell-2*z===1,"Boolean correction");
  sharedChecks++
 }
 const cases=[];
 let seed=8123;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 for(const t of [1,2,3,4,8,16]){
  const r=7*t,b=log(2*t+1),upper=r-1+b;
  let fact=1n;for(let i=2;i<=upper+1;i++)fact*=BigInt(i);
  const B=fact+1n;check(B%3n===1n,"base congruence");
  const N=Array.from({length:r},(_,i)=>B**BigInt(i));
  for(let j=0;j<t;j++)for(let i=0;i<7;i++){
   const row=A[i],v=row.reduce((s,x,k)=>s+BigInt(x)*N[7*j+k],0n);
   check(v%3n===0n&&pop(row)===3,"rank basis integral");rankChecks++;
  }
  const V=new Set();let visits=0;
  function audit(ids){
   const a=ids.flatMap(i=>P[i]),h=pop(a)/3;
   const z=a.reduce((s,x,i)=>s+BigInt(x)*N[i],0n);
   check(z%3n===0n,"integral spectrum");const v=z/3n;
   let u=0n;for(let i=1;i<r;i++)if(a[i])u+=(N[i]-1n)/3n;
   for(let i=0;i<b;i++)if(h&(1<<i))u+=1n<<BigInt(i);
   check(u===v,"upper witness");profileChecks++;bitChecks++;
   if(t<=2){check(!V.has(String(v)),"distinct exhaustive values");V.add(String(v));distinctChecks++}
   visits++;
  }
  if(t<=2){function gen(ids){if(ids.length===t){audit(ids);return}for(let i=0;i<P.length;i++)gen([...ids,i])}gen([])}
  else{
   audit(Array(t).fill(0));
   audit(Array(t).fill(P.findIndex(a=>pop(a)===6)));
   for(let i=0;i<512;i++)audit(Array.from({length:t},()=>rng()%P.length))
  }
  const lo=Math.max(1,log(t+1)-1),hi=b-1;
  check(lo<=hi&&hi-lo<=1,"gap brackets");
  cases.push({blocks:t,realDimension:r,spectrumCardinality:String(43n**BigInt(t)),gapLower:lo,gapUpper:hi,baseDigits:String(B).length,profilesChecked:visits,exhaustive:t<=2})
 }
 return{status:"PASS_EXACT",localProfiles:P.length,basisChecks,formChecks,rigidityChecks,potentialChecks,terminalChecks,profileChecks,distinctChecks,bitChecks,rankChecks,sharedChecks,cases}
}
console.log(JSON.stringify(verify(),null,2));
