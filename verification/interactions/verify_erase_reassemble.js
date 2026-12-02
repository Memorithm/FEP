'use strict';
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)},cl=(v,S)=>Math.min(S,Math.max(0,v)),eq=(a,b)=>a.r===b.r&&a.t===b.t&&a.s===b.s&&String(a.m)===String(b.m)&&String(a.h)===String(b.h),sum=a=>a.reduce((s,v)=>s+v,0);
 const profiles=[[2,1,5,5],[2,2,2,3],[2,2,3,4],[2,2,5,3],[2,3,2,2],[3,2,2,2],[2,2,2,6]],totals={pairs:0,activeErase:0,restored:0,nontrivial:0,deletedRepair:0,noDeletionRepair:0,fullDeletion:0,uniqueRepair:0,partialCapacityRepair:0,scalar:0,alignedRepairCases:0,alignedRepairPossible:0},rows=[],witnesses={};
 function scalar(S,D,G,r){return G<D?r===Math.max(0,G):G===D?r>=D:r===S}
 for(let S=1;S<=32;S++)for(let D=0;D<=S;D++)for(let G=-S;G<=S;G++)for(let r=0;r<=S;r++){assert(scalar(S,D,G,r)===(cl(Math.max(0,r-D)+G,S)===r),"scalar");totals.scalar++}
 for(const [B,L,K,S] of profiles){
 const tau=Math.ceil(S/4),decs=[];function gen(m,h){decs.push({m,h});if(m.length<L)for(let a=0;a<B;a++)for(let v=1;v<=S;v++)gen([...m,a],[...h,v])}gen([],[]);
 const z=(a,b)=>{let d=Math.abs(a.t-b.t);return a.s*b.s*(K-2*Math.min(d,K-d))};
 function E(x,b){let zz=z(x,b),q=b.m.length,m=[],h=[],loss=0;if(!q||zz>=0||q>x.m.length||b.m.some((a,i)=>a!==x.m[i]))return {...x,D:0,loss:0};
 for(let i=0;i<x.m.length;i++){let d=i<q?Math.min(x.h[i],Math.floor(Math.min(b.r,b.h[i])*(-zz)/K)):0;loss+=d;if(x.h[i]>d){m.push(x.m[i]);h.push(x.h[i]-d)}}
 let D=Math.floor(loss/q);return {...x,m,h,r:Math.max(0,x.r-D),D,loss};}
 function A(x,b){const zz=z(x,b),pool=x.m.map((m,i)=>({m,h:x.h[i],i,res:1})),V=[],used=new Set();
 for(let j=0;j<b.m.length;j++){let w=Math.min(b.r,b.h[j]),e=x.m.length?Math.floor(w*(K+zz)/(2*K)):w;if(e<tau)continue;let i=zz>0?x.m.findIndex((m,i)=>m===b.m[j]&&!used.has(i)):-1;if(i>=0){used.add(i);pool[i].h=Math.min(S,pool[i].h+Math.ceil(e/4));V.push(e)}else pool.push({m:b.m[j],h:e,i:j,res:0})}
 let kept=pool.sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L);for(let v of kept)if(!v.res)V.push(v.h);kept.sort((a,b)=>b.res-a.res||a.i-b.i);
 let G=V.length?Math.floor(sum(V)/V.length)-Math.floor(S*V.length/(2*L)):0,d=(b.t-x.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
 return {m:kept.map(v=>v.m),h:kept.map(v=>v.h),r:cl(x.r+G,S),t:V.length?x.m.length?(x.t+(zz>0?step:0)+K)%K:b.t:x.t,s:V.length&&!x.m.length?b.s:x.s,G,kept};}
 function predictor(x,b,y){if(!y.loss)return eq(A(x,b),x);if(!y.m.length)return false;
 const zz=z(x,b),pool=y.m.map((m,i)=>({m,h:y.h[i],i,res:1}));
 for(let i=0;i<b.m.length;i++){let e=Math.floor(Math.min(b.r,b.h[i])*(K+zz)/(2*K));if(e>=tau)pool.push({m:b.m[i],h:e,i,res:0})}
 const keep=pool.filter(v=>pool.filter(w=>w.h>v.h||w.h===v.h&&(w.res>v.res||w.res===v.res&&w.i<v.i)).length<L);
 const c=keep.filter(v=>!v.res),s=keep.filter(v=>v.res);
 if(!c.length||keep.length!==x.m.length||!keep.every((v,i)=>v.m===x.m[i]&&v.h===x.h[i]))return false;
 const G=Math.floor(sum(c.map(v=>v.h))/c.length)-Math.floor(S*c.length/(2*L));
 return scalar(S,y.D,G,x.r)}
 let row={B,L,K,S,pairs:0,activeErase:0,nontrivial:0,deletedRepair:0,noDeletionRepair:0};
 for(let a of decs)for(let r=0;r<=S;r++){let x={...a,r,t:0,s:1};
 for(let w of decs)for(let rb=0;rb<=S;rb++)for(let t=0;t<K;t++)for(let s of [-1,1]){
 const b={...w,r:rb,t,s},y=E(x,b),o=A(y,b),ret=eq(x,o);assert(ret===predictor(x,b,y),"same b "+JSON.stringify({B,L,K,S,x,b,y,o}));
 totals.pairs++;row.pairs++;if(ret)totals.restored++;if(!y.loss)continue;totals.activeErase++;row.activeErase++;
 if(!y.m.length){totals.fullDeletion++;assert(!ret,"all deleted")}
 if(ret){totals.nontrivial++;row.nontrivial++;const deleted=y.m.length<x.m.length;let key=deleted?"deleted":"noDeletion";totals[deleted?"deletedRepair":"noDeletionRepair"]++;row[deleted?"deletedRepair":"noDeletionRepair"]++;
 if(new Set(x.m).size===x.m.length){totals.uniqueRepair++;key="unique_"+key}
 if(x.m.length<L){totals.partialCapacityRepair++;assert(deleted,"no deletion nonfull");key="spare_"+key}
 if(!witnesses[key])witnesses[key]={B,L,K,S,x,b,y,o};assert(o.kept.some(v=>!v.res),"candidate required");
 }
 }}
 // Independently enumerate all aligned confirmation-only inputs; build exact repair sets by interval sums.
 for(const a of decs){if(!a.m.length)continue;
 function damaged(i,h){if(i<a.h.length){for(let v=1;v<=a.h[i];v++)damaged(i+1,[...h,v]);return}if(String(h)===String(a.h))return;
 let loss=a.h.map((v,i)=>v-h[i]),possible=new Set(),oracle=new Set();
 // arbitrary hypothetical prefix loss mean D, includes erasure-compatible cases without assuming reachability.
 const D=Math.floor(sum(loss)/a.h.length);
 let choices=Array.from({length:B},(_,sym)=>{const I=a.m.map((v,i)=>v===sym?i:-1).filter(i=>i>=0),opts=[];
 for(let k=0;k<=I.length;k++){if(I.slice(k).some(i=>loss[i]))continue;let lo=0,hi=0,ok=true;
 for(let i of I.slice(0,k)){let l=Math.max(tau,4*loss[i]-3),u=a.h[i]===S?S:Math.min(S,4*loss[i]);if(l>u){ok=false;break}lo+=l;hi+=u}
 if(ok)opts.push({k,lo,hi});}return opts});
 function combine(j,n,lo,hi){if(j<B){for(let v of choices[j])combine(j+1,n+v.k,lo+v.lo,hi+v.hi);return}if(!n)return;let friction=Math.floor(S*n/(2*L));for(let g=Math.floor(lo/n)-friction;g<=Math.floor(hi/n)-friction;g++)possible.add(g);}
 combine(0,0,0,0);
 const y={m:a.m,h,r:0,t:0,s:1};
 for(let c of decs){if(!c.m.length||c.h.some(v=>v<tau)||Array.from({length:B},(_,j)=>j).some(j=>c.m.filter(v=>v===j).length>a.m.filter(v=>v===j).length))continue;
 const b={...c,r:S,t:0,s:1},out=A(y,b);if(String(out.h)===String(a.h)&&String(out.m)===String(a.m))oracle.add(out.G);}
 assert(String([...possible].sort((a,b)=>a-b))===String([...oracle].sort((a,b)=>a-b)),"repair gains");
 for(let r=0;r<=S;r++){let pred=[...possible].some(G=>scalar(S,D,G,r)),act=[...oracle].some(G=>cl(Math.max(0,r-D)+G,S)===r);assert(pred===act,"aligned repair");totals.alignedRepairCases++;if(pred)totals.alignedRepairPossible++;}
 }
 damaged(0,[]);
 }
 rows.push(row);
 }
 return {profiles,totals,rows,witnesses,status:"PASS_FINITE",normalization:"resident phase zero, polarity +1; all relative phases and signs"};
}
console.log(JSON.stringify(verify(),null,2));
