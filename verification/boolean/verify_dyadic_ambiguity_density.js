"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const T=[0,0,1],limit=2048;
 let lowDensity=0,highDensity=0,budgetChecks=0,ambiguousChecks=0,exactCases=0,improvedCases=0;
 const bound=s=>s===1?0:s===2?1:Math.floor((4*s-2)/3);
 for(let s=3;s<=limit;s++){
  let best=Math.floor((s-1)/2);
  for(let v=2;v<=s;v++){
   const h=v===2?s-1:Math.floor(2*s/v);
   check(h>=1&&h<s,"strict reduction");
   check(v-1+bound(h)<=bound(s),"inductive inequality");lowDensity++;
   best=Math.max(best,v-1+T[h])
  }
  for(let v=s+1;v<=2*s;v++){
   const a=2*s-v;
   const noBinary=Math.floor((v-1)/2),binary=Math.min(v-1,2*a);
   check(noBinary<=bound(s)&&binary<=bound(s),"high density");highDensity++;
   best=Math.max(best,noBinary,binary)
  }
  T[s]=best;check(best<=bound(s),"recurrence");budgetChecks++;
 }
 // Each ambiguous value can meet at most two translates of a pair.
 // Exhaust distinct shifts on a small integer domain, independently
 // of the algebraic proof (which applies to all real shifts).
 for(let d=1;d<=6;d++)for(let mask=0;mask<256;mask++){
  const A=new Set(Array.from({length:8},(_,i)=>i).filter(i=>mask&(1<<i)));
  let count=0;for(let x=-6;x<=7;x++)if(A.has(x)||A.has(x+d))count++;
  check(count<=2*A.size,"ambiguity covering");ambiguousChecks++
 }
 const lg=n=>{let b=0,v=1;while(v<n){v*=2;b++}return b};
 const rows=[];
 for(let t=1;t<=4096;t++){
  const old=lg(t+3)-1,lower=Math.max(old,lg(3*t+2)-2),upper=lg(2*t+1)-1;
  check(lower<=upper&&lower>=old&&upper-lower<=1,"dimension brackets");
  if(lower===upper)exactCases++;
  if(lower>old)improvedCases++;
  if([1,2,3,4,5,6,7,8,10,11,15,16,20,21,31,42,43,63,85,127,170,171,255,1024,4096].includes(t))rows.push({t,real:7*t,lower,upper,previousLower:old,exact:lower===upper});
 }
 const windows=[];
 for(let j=2;j<=20;j++){
  const first=j===2?2:Math.floor((4*2**(j-1)-2)/3)+1,last=2**j-1;
  check(Math.max(lg(first+3)-1,lg(3*first+2)-2)===j&&lg(2*last+1)-1===j,"exact window");
  if(j>=3)check(Math.max(lg(first+2)-1,lg(3*(first-1)+2)-2)===j-1,"preceding case");
  windows.push({j,first,last,count:last-first+1})
 }
 return{status:"PASS_EXACT",limit,lowDensity,highDensity,budgetChecks,ambiguousChecks,exactCases,improvedCases,abstractBudget:T.slice(1,33),rows,windows}
}
console.log(JSON.stringify(verify(),null,2));
