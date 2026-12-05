"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 let profiles=0,basisChecks=0,candidateForms=0,formEvaluations=0,rigidityChecks=0,distinctChecks=0,integerChecks=0,upperChecks=0,baseChecks=0;
 const cases=[];
 for(let r=7;r<=11;r++){
  const P=Array.from({length:2**r},(_,i)=>Array.from({length:r},(_,j)=>(i>>j)&1)).filter(a=>a.reduce((s,x)=>s+x,0)%3===0);
  profiles+=P.length;
  // First four rows: all triples among first four coordinates.
  // Further rows: triples {0,1,i}. Given a value vector b on
  // these rows, the unique coefficient vector is c/3 below.
  const A=Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>i<4?Number(j<4&&j!==i):Number(j===0||j===1||j===i)));
  check(A.every(a=>a.reduce((s,x)=>s+x,0)===3&&P.some(z=>z.every((x,j)=>x===a[j]))),"basis in slice");
  function coeff(b){
   const sum=b.slice(0,4).reduce((s,x)=>s+x,0);
   const c=b.slice(0,4).map(x=>sum-3*x);
   for(let j=4;j<r;j++)c.push(3*b[j]-c[0]-c[1]);
   return c;
  }
  for(let i=0;i<r;i++){
   const b=Array.from({length:r},(_,j)=>Number(j===i)),c=coeff(b);
   check(A.every((a,k)=>a.reduce((s,x,j)=>s+x*c[j],0)===3*b[k]),"inverse on unit rhs");basisChecks++;
  }
  const survivors=[];
  for(let mask=0;mask<2**r;mask++){
   const b=Array.from({length:r},(_,j)=>(mask>>j)&1),c=coeff(b);candidateForms++;
   check(A.every((a,k)=>a.reduce((s,x,j)=>s+x*c[j],0)===3*b[k]),"exact basis inverse");basisChecks++;
   let ok=true;for(const a of P){
    const y=a.reduce((s,x,j)=>s+x*c[j],0);formEvaluations++;
    if(y!==0&&y!==3){ok=false;break}
   }
   if(ok){check(c.every(x=>x===0||x===3)&&c.filter(x=>x===3).length<=1,"linear Boolean rigidity");rigidityChecks++;survivors.push(c)}
  }
  check(survivors.length===r+1,"only zero and coordinate forms");
  let factorial=1n;for(let i=2;i<=r+1;i++)factorial*=BigInt(i);
  const base=factorial+1n,N=Array.from({length:r},(_,i)=>base**BigInt(i));
  check(base%3n===1n&&base>factorial,"base separation bound");baseChecks++;
  for(let i=0;i<r;i++){check(N[i]%3n===1n,"non-dyadic weight");baseChecks++}
  const V=new Set();let max=0n;
  for(const a of P){
   const S=a.reduce((s,x)=>s+x,0),z=a.reduce((s,x,j)=>s+BigInt(x)*N[j],0n);
   check(z%3n===0n,"integer spectrum");integerChecks++;
   const v=z/3n;check(!V.has(v.toString()),"distinct values");V.add(v.toString());distinctChecks++;
   const H=S/3;check(Number.isInteger(H)&&H>=0&&H<=3,"two Boolean digits for H");
   const u=BigInt(H&1)+2n*BigInt((H>>1)&1)+a.slice(1).reduce((s,x,j)=>s+BigInt(x)*(N[j+1]-1n)/3n,0n);
   check(u===v,"dyadic r+1 weight witness");upperChecks++;
   if(v>max)max=v
  }
  const weights=N.slice(1).map(x=>String((x-1n)/3n)).concat(["1","2"]);
  cases.push({r,base:String(base),profiles:P.length,booleanLinearForms:survivors.length,realWeightNumerators:N.map(String),realWeightDenominator:3,integerWeights:weights,maxValue:String(max),realDimension:r,dyadicDimension:r+1})
 }
 return {status:"PASS_EXACT",profiles,basisChecks,candidateForms,formEvaluations,rigidityChecks,distinctChecks,integerChecks,upperChecks,baseChecks,cases}
}
console.log(JSON.stringify(verify(),null,2));
