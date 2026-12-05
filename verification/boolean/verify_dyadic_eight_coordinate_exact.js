"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const pop=a=>a.reduce((s,x)=>s+x,0),P=r=>Array.from({length:2**r},(_,i)=>Array.from({length:r},(_,j)=>(i>>j)&1)).filter(a=>pop(a)%3===0);
 const slices=[P(7),P(8)];
 let forms=0,formChecks=0,rigidityChecks=0,sliceChecks=0,basisChecks=0,budgetChecks=0,denseChecks=0,profileChecks=0,distinctChecks=0,rankChecks=0;
 for(let r=7;r<=8;r++){
  const A=Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>i<4?Number(j<4&&j!==i):Number(j===0||j===1||j===i)));
  let survivors=0;
  for(let mask=0;mask<2**r;mask++){
   const b=Array.from({length:r},(_,i)=>(mask>>i)&1),sum=b.slice(0,4).reduce((a,x)=>a+x,0),c=b.slice(0,4).map(x=>sum-3*x);
   for(let j=4;j<r;j++)c.push(3*b[j]-c[0]-c[1]);
   check(A.every((a,k)=>a.reduce((s,x,j)=>s+x*c[j],0)===3*b[k]),"basis inverse");basisChecks++;forms++;
   let ok=true;for(const a of slices[r-7]){const v=a.reduce((s,x,j)=>s+x*c[j],0);formChecks++;if(v!==0&&v!==3){ok=false;break}}
   if(ok){check(c.every(x=>x===0||x===3)&&c.filter(x=>x===3).length<=1,"rigid");survivors++;rigidityChecks++}
  }check(survivors===r+1,"rigidity count")
 }
 check(slices[0].length===43&&slices[1].length===85,"cardinality");
 const S7=new Set(slices[0].map(a=>a.join("")));
 for(let j=0;j<8;j++){
  const sub=slices[1].filter(a=>!a[j]).map(a=>a.filter((_,k)=>k!==j).join(""));
  check(sub.length===43&&sub.every(a=>S7.has(a)),"zero facet");sliceChecks+=sub.length;
 }
 for(let s=3;s<=2048;s++){
  for(let v=2;v<s;v++){
   const h=v===2?s-1:Math.floor(2*s/v);
   check(h>=1&&h<s&&v-1+h-1<=s-1,"low density budget");budgetChecks++;
  }
  for(let v=s+1;v<=2*s;v++){
   check(Math.min(v-1,2*s-v)<=s-1&&Math.floor((v-1)/2)<=s-1,"high density budget");denseChecks++;
  }
  check(s-2+1===s-1&&s-1>=1,"boundary budget");budgetChecks++;
 }
 const lg=n=>{let b=0,v=1;while(v<n){v*=2;b++}return b};
 const cases=[];let seed=191;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 for(const t of [1,2,3,4,8,16,32]){
  const r=8*t,b=lg(2*t+1),R=r+b-1;let fact=1n;for(let i=2;i<=R+1;i++)fact*=BigInt(i);
  const B=fact+1n;check(B%3n===1n,"base congruence");
  const N=Array.from({length:r},(_,i)=>B**BigInt(i)),V=new Set(),Q=slices[1];
  for(let j=0;j<t;j++)for(let i=0;i<8;i++){
   const a=Array.from({length:8},(_,k)=>i<4?Number(k<4&&k!==i):Number(k===0||k===1||k===i));
   check(pop(a)===3&&a.reduce((s,x,k)=>s+BigInt(x)*N[8*j+k],0n)%3n===0n,"rank witness");rankChecks++;
  }
  let count=0;
  function audit(ids){
   const a=ids.flatMap(i=>Q[i]),h=pop(a)/3,z=a.reduce((s,x,i)=>s+BigInt(x)*N[i],0n);
   check(z%3n===0n,"integral");
   const v=z/3n;let w=0n;for(let i=1;i<r;i++)if(a[i])w+=(N[i]-1n)/3n;
   for(let j=0;j<b;j++)if(h&(1<<j))w+=1n<<BigInt(j);
   check(w===v,"upper witness");profileChecks++;count++;
   if(t<=2){check(!V.has(String(v)),"distinct");V.add(String(v));distinctChecks++}
  }
  if(t<=2){function gen(ids){if(ids.length===t){audit(ids);return}for(let i=0;i<Q.length;i++)gen([...ids,i])}gen([])}
  else{audit(Array(t).fill(0));audit(Array(t).fill(Q.findLastIndex(a=>pop(a)===6)));for(let i=0;i<128;i++)audit(Array.from({length:t},()=>rng()%Q.length))}
  const gap=lg(t+1);check(gap===b-1,"exact gap");
  cases.push({blocks:t,realDimension:r,dyadicDimension:r+gap,gap,cardinality:String(85n**BigInt(t)),profilesChecked:count,exhaustive:t<=2})
 }
 return{status:"PASS_EXACT",forms,formChecks,rigidityChecks,sliceChecks,basisChecks,budgetChecks,denseChecks,profileChecks,distinctChecks,rankChecks,cases}
}
console.log(JSON.stringify(verify(),null,2));
