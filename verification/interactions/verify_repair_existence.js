'use strict';
function verifyRepairExistence(){
 const assert=(v,m)=>{if(!v)throw Error(m)},cl=(v,S)=>Math.min(S,Math.max(0,v)),key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]),sum=a=>a.reduce((s,v)=>s+v,0);
 const profiles=[[2,2,2,3],[2,2,3,6],[2,3,2,2],[2,3,3,3]];
 let totals={oracleCalls:0,damagedCases:0,damagedRepairable:0,fullDeletionCases:0,fullDeletionRepairable:0,smallLossObstruction:0,familyChecks:0},rows=[],examples={};
 for(const [B,L,K,S] of profiles){
  const tau=Math.ceil(S/4),decs=[];function gen(m,h){decs.push({m,h});if(m.length<L)for(let a=0;a<B;a++)for(let v=1;v<=S;v++)gen([...m,a],[...h,v])}gen([],[]);
  const inputs=[];for(const a of decs)for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(let s of [-1,1])inputs.push({...a,r,t,s});
  // Direct oracle: ranks by symbol, then stable top-L selection through repeated extraction.
  function A(x,b){
   let dd=(b.t-x.t+K)%K,z=x.s*b.s*(K-2*Math.min(dd,K-dd)),p=x.m.length,P=x.m.map((m,i)=>({m,h:x.h[i],i,res:1})),V=[],seen=Array(B).fill(0);
   for(let j=0;j<b.m.length;j++){let w=Math.min(b.r,b.h[j]),e=p?Math.floor(w*(K+z)/(2*K)):w;if(e<tau)continue;
    let a=b.m[j],I=x.m.map((m,i)=>m===a?i:-1).filter(i=>i>=0),k=seen[a]++;
    if(z>0&&k<I.length){let i=I[k];P[i].h=Math.min(S,P[i].h+Math.ceil(e/4));V.push(e)}else P.push({m:a,h:e,i:j,res:0});
   }
   const rank=(a,b)=>a.h>b.h||a.h===b.h&&(a.res>b.res||a.res===b.res&&a.i<b.i);
   let Q=[];while(Q.length<L&&P.length){let j=0;for(let i=1;i<P.length;i++)if(rank(P[i],P[j]))j=i;Q.push(P.splice(j,1)[0])}
   Q.sort((a,b)=>b.res-a.res||a.i-b.i);for(const q of Q)if(!q.res)V.push(q.h);
   let G=V.length?Math.floor(sum(V)/V.length)-Math.floor(S*V.length/(2*L)):0,step=dd===0||2*dd===K?0:2*dd<K?1:-1;
   return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:cl(x.r+G,S),t:V.length?p?(x.t+(z>0?step:0)+K)%K:b.t:x.t,s:V.length&&!p?b.s:x.s};
  }
  const cache=new Map();
  function reachable(y){let k=key(y);if(!cache.has(k)){let z=new Set();for(const b of inputs){z.add(key(A(y,b)));totals.oracleCalls++}cache.set(k,z)}return cache.get(k)}
  function repairGains(a,h){
   let delta=a.h.map((v,i)=>v-h[i]),choices=[];
   for(let s=0;s<B;s++){let I=a.m.map((m,i)=>m===s?i:-1).filter(i=>i>=0),opts=[];
    for(let n=0;n<=I.length;n++){if(I.slice(n).some(i=>delta[i]>0))continue;let lo=0,hi=0,ok=true;
     for(let i of I.slice(0,n)){let l=Math.max(tau,4*delta[i]-3),u=a.h[i]===S?S:Math.min(S,4*delta[i]);if(l>u){ok=false;break}lo+=l;hi+=u}
     if(ok)opts.push([n,lo,hi]);}choices.push(opts);
   }
   let G=new Set();function visit(s,n,l,h){if(s<B){for(let [k,u,v] of choices[s])visit(s+1,n+k,l+u,h+v);return}if(!n){G.add(0);return}let f=Math.floor(S*n/(2*L));for(let g=Math.floor(l/n)-f;g<=Math.floor(h/n)-f;g++)G.add(g)}visit(0,0,0,0);return G;
  }
  let row={B,L,K,S,damagedCases:0,damagedRepairable:0,fullDeletionCases:0,fullDeletionRepairable:0};
  for(let a of decs){if(!a.m.length)continue;
   for(let r=0;r<=S;r++)for(let rp=0;rp<=r;rp++){
    let x={...a,r,t:0,s:1},y={m:[],h:[],r:rp,t:0,s:1};
    let actual=reachable(y).has(key(x)),G=Math.floor(sum(x.h)/x.h.length)-Math.floor(S*x.h.length/(2*L));
    let pred=x.h.every(h=>h>=tau)&&cl(rp+G,S)===r;
    assert(actual===pred,"full deletion repair");
    totals.fullDeletionCases++;row.fullDeletionCases++;if(actual){totals.fullDeletionRepairable++;row.fullDeletionRepairable++}
   }
   if(a.m.length>=L)continue;
   function damaged(i,h){if(i<a.h.length){for(let v=1;v<=a.h[i];v++)damaged(i+1,[...h,v]);return}if(String(a.h)===String(h))return;
    const G=repairGains(a,h),small=a.h.some((v,i)=>v<S&&v>h[i]&&v-h[i]<Math.ceil(tau/4));
    for(let r=0;r<=S;r++)for(let rp=0;rp<=r;rp++){let x={...a,r,t:0,s:1},y={m:a.m,h,r:rp,t:0,s:1};
     let actual=reachable(y).has(key(x)),pred=[...G].some(g=>cl(rp+g,S)===r);
     assert(actual===pred,"arbitrary repair "+JSON.stringify({B,L,K,S,x,y,G:[...G],actual,pred}));
     totals.damagedCases++;row.damagedCases++;if(actual){totals.damagedRepairable++;row.damagedRepairable++}
     if(small){totals.smallLossObstruction++;assert(!actual,"small loss obstruction");}
    }
   }damaged(0,[]);
  }
  rows.push(row);
 }
 // Same-b repair with spare capacity: S=4,K=3,z=-1, loss only second occurrence.
 for(let L=2;L<=64;L++)for(let r=0;r<=4;r++){let G=1-Math.floor(4/(2*L)),out=cl(r+G,4);assert((out===r)===(L===2||r===4),"spare family");totals.familyChecks++}
 // Targeted reference-scale obstruction, not covered by the small exhaustive profiles.
 const S=1000,L=2,K=8,tau=Math.ceil(S/4),minIncrement=Math.ceil(tau/4);
 // The actual erasure a=(a,500,0,+1,500), b=(a,1,0,-1,1) removes one force and one resilience.
 const target={h:500,r:500},damaged={h:499,r:499};
 let repairUnsaturated=0,repairSaturated=0;
 for(let e=tau;e<=S;e++){
  const g=e-Math.floor(S/(2*L));
  if(Math.min(S,damaged.h+Math.ceil(e/4))===target.h&&cl(damaged.r+g,S)===target.r)repairUnsaturated++;
  if(Math.min(S,999+Math.ceil(e/4))===1000&&cl(499+g,S)===500){repairSaturated++;assert(e===251,"saturated witness");}
 }
 assert(minIncrement===63&&repairUnsaturated===0&&repairSaturated===1,"reference-scale loss");
 totals.targetedEvidenceChecks=S-tau+1;
 examples.referenceScale={B:2,L,K,S,tau,minIncrement,unsaturated:{target,damaged,repairable:false},saturated:{target:{h:1000,r:500},damaged:{h:999,r:499},repairable:true,evidence:251}};
 return {profiles,totals,rows,examples,status:"PASS_FINITE",scope:"arbitrary repair entries, normalized target phase and polarity; hypothetical damaged states with nonincreasing resilience, not all claimed reachable by erasure"};
}
console.log(JSON.stringify(verifyRepairExistence(),null,2));
