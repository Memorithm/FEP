'use strict';
function countercheckFeedback(){
 const assert=(v,m)=>{if(!v)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a;
 let totals={profiles:0,negativeMaps:0,negativeInitialStates:0,negativeCycles:0,negativeOrbitSteps:0,positiveMaps:0,positiveInitialStates:0,mutualMaps:0,mutualInitialStates:0},official=null;
 for(let L of [1,2,6])for(let S of [1,2,3,4,5,8,16,17,31,32,63,128,1000]){
  let g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),tau=Math.ceil(S/4);
  const F=(h,b,d)=>Math.max(0,(b?(h===0?g:Math.min(S,h+c)):h)-d);
  let ds=S<=32?Array.from({length:c},(_,i)=>i):[0,1,7,Math.floor(c/2),c-1];
  for(let d of new Set(ds)){
   if(d<=0||d>=c)continue;
   let ts=S<=32?Array.from({length:S-c+1},(_,i)=>i+1):[d+1,Math.floor(S/2),S-c+1];
   for(let theta of new Set(ts)){
    if(theta<=d||theta+c-1>S)continue;
    const lo=theta-d,hi=lo+c-1,q=c/gcd(c,d),m=Array.from({length:S+1},(_,h)=>F(h,h<theta,d)),seen=new Set(),cycles=[];
    for(let h0=0;h0<=S;h0++){
     let h=h0,steps=0;while(h<lo||h>hi){h=m[h];assert(++steps<=S+1,"basin convergence");totals.negativeOrbitSteps++}
     let x=h,n=0;do{x=m[x];n++;assert(n<=c,"cycle bound");totals.negativeOrbitSteps++}while(x!==h);
     assert(n===q,"period");totals.negativeInitialStates++;
    }
    for(let h=lo;h<=hi;h++)if(!seen.has(h)){let x=h,n=0;do{assert(!seen.has(x),"disjoint cycles");seen.add(x);x=m[x];n++;}while(x!==h);cycles.push(n)}
    assert(cycles.length===gcd(c,d)&&cycles.every(n=>n===q),"rotation decomposition");
    totals.negativeMaps++;totals.negativeCycles+=cycles.length;
    if(L===6&&S===1000&&theta===500&&d===7)official={g,c,d,theta,lo,hi,q,cycleCount:cycles.length,basinSize:S+1};
   }
  }
  for(let d of new Set([1,c-1,c]))for(let theta of new Set([1,tau,S-d])){
   if(d<1||d>c||d>=S||theta<1||theta>S-d)continue;
   for(let h0=0;h0<=S;h0++){
    let h=h0,steps=0;while(F(h,h>=theta,d)!==h){h=F(h,h>=theta,d);assert(++steps<=S+1,"positive convergence")}
    assert(h0<theta?h===0:c>d?h===S-d:h===Math.min(h0,S-d),"positive basin");totals.positiveInitialStates++;
   }
   totals.positiveMaps++;
  }
  if(L>=2&&S<=32&&c>1){
   let d=1,theta=tau;
   for(let a=0;a<=S;a++)for(let b=0;b<=S;b++)if((a>=theta)!==(b>=theta)){
    let x=a,y=b,n=0;while(!((x===S-d&&y===0)||(y===S-d&&x===0))){
     [x,y]=[F(x,y<theta,d),F(y,x<theta,d)];assert(++n<=2*S+1,"mutual convergence");assert((x>=theta)===(a>=theta)&&(y>=theta)===(b>=theta),"mutual basin");
    }
    assert(a>=theta?x===S-d&&y===0:x===0&&y===S-d,"mutual attractor");totals.mutualInitialStates++;
   }
   totals.mutualMaps++;
  }
  totals.profiles++;
 }
 return {status:"PASS_EXACT",totals,official,scope:"independent scalar maps; exhaustive initial strengths for selected thresholds/delays; all negative-feedback cycles and positive basins; mutual exclusive basins for small scales"};
}
console.log(JSON.stringify(countercheckFeedback(),null,2));
