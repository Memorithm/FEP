'use strict';
function countercheckClock(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 let totals={scales:0,recurrenceCases:0,recurrenceTicks:0,periodicCases:0,extinctionCases:0},rows=[];
 for(let S of [1,2,3,4,5,8,16,17,31,32,63,64,127,128,1000]){
  let tau=Math.ceil(S/4),c=Math.ceil(S/16);assert(c===Math.ceil(tau/4),"nested ceilings");
  let qs=[1,2,3,4,5,8,13,16,26],start=S<=17?Array.from({length:S},(_,i)=>i+1):[1,tau,S-1,S];
  for(let q of qs){let delays=S<=17?Array.from({length:S+1},(_,i)=>i):[0,1,Math.floor(c/q),Math.floor(c/q)+1,Math.ceil(S/q)-1,Math.ceil(S/q),S];
   for(let h0 of new Set(start))for(let d of new Set(delays)){
    let a=c-q*d,C=S-q*d,h1=Math.max(0,Math.min(S,h0+c)-q*d),N=h1===0?1:a<0?1+Math.ceil(h1/(-a)):null;
    let last=N??(a===0?3:Math.ceil(S/a)+2),h=h0,ticks=0,dead=false;
    for(let n=1;n<=last;n++){
     let before=h;for(let j=0;j<q;j++){h=Math.max(0,(j===0?Math.min(S,h+c):h)-d);ticks++;if(h===0){dead=true;break}}
     let expected=n===1?h1:a>=0?Math.max(0,Math.min(C,h0+n*a)):Math.max(0,h1+(n-1)*a);
     assert(h===expected&&dead===(n===N),"orbit recurrence");
     if(dead){assert(d>0&&ticks===(n-1)*q+Math.ceil(Math.min(S,before+c)/d),"extinction microstep");break}
    }
    assert(dead===(N!==null),"termination classification");if(N===null){totals.periodicCases++;assert(C>0&&a>=0,"persistent threshold")}else totals.extinctionCases++;
    totals.recurrenceCases++;totals.recurrenceTicks+=ticks;
   }
  }
  totals.scales++;rows.push({S,tau,c});
 }
 return {status:"PASS_EXACT",totals,rows,scope:"independent integer recurrence oracle; exact first-extinction microstep; finite S and q domains, no full motif evaluator"};
}
console.log(JSON.stringify(countercheckClock(),null,2));
