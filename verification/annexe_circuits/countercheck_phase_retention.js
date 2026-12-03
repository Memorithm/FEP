'use strict';
function independent(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 let totals={profiles:0,recurrenceCases:0,recurrenceSteps:0,extinctionCases:0,persistentCases:0,addressChecks:0,selectiveSurvival:0},rows=[];
 for(let S of [1,2,3,4,5,6,7,8,9,16,17,31,32,63,64,127,128,1000]){
  let tau=Math.ceil(S/4),c=Math.ceil(tau/4),H=Math.floor(S/2),maxPulse=Math.ceil((S-tau)/c);
  // Scalar recurrence is independent of the motif-selection oracle.
  const starts=S<=32?Array.from({length:S},(_,i)=>i+1):[1,2,tau,Math.floor(S/2),S-1,S];
  const delays=S<=32?Array.from({length:S+1},(_,i)=>i):[0,1,c-1,c,c+1,tau,Math.floor(S/2),S-1,S];
  for(let h0 of new Set(starts))for(let d of new Set(delays)){
   let h=h0,r=0,h1=Math.max(0,Math.min(S,h+c)-d),T=h1===0?1:d>c?1+Math.ceil(h1/(d-c)):null;
   let nmax=T??(d===c?3:Math.ceil(S/(c-d))+2);
   for(let n=1;n<=nmax;n++){
    h=Math.max(0,Math.min(S,h+c)-d);r=Math.max(0,Math.min(S,Math.max(0,r+tau-H))-d);
    let pred=d<=c?Math.max(0,Math.min(S-d,h0+n*(c-d))):Math.max(0,h1-(n-1)*(d-c));
    assert(h===pred&&((h===0)===(n===T)),"recurrence");totals.recurrenceSteps++;
    if(!h)break;
   }
   totals.recurrenceCases++;if(T===null)totals.persistentCases++;else totals.extinctionCases++;
  }
  for(let K=2;K<=33;K++)for(let t=0;t<K;t++)for(let u=0;u<K;u++)for(let s of [-1,1])for(let q of [-1,1]){
   // Equivalent interference, obtained by unsigned cyclic distance then sign.
   let k=Math.min((t-u+K)%K,(u-t+K)%K),v=K-2*k,e=Math.floor(tau*(K+s*q*v)/(2*K)),loss=s===q?0:Math.floor(S*v/K),match=t===u&&s===q;
   assert((e>=tau)===match,"admission");assert((loss===S)===(t===u&&s!==q),"erasure");
   totals.addressChecks++;
   if(S>=2){let hp=e>=tau?Math.min(S,tau+c):tau;assert((hp>tau)===match,"one-pulse survival");totals.selectiveSurvival++;}
  }
  rows.push({S,tau,c,maxPulse});totals.profiles++;
 }
 return {status:"PASS_EXACT",totals,rows,scope:"independent scalar recurrence and cyclic-distance arithmetic; bounded S and K; tests formulas not full motif kernel"};
}
console.log(JSON.stringify(independent(),null,2));
