"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const mod=(x,K)=>(x%K+K)%K,range=n=>Array.from({length:n},(_,i)=>i);
 let words=0,scales=0,gridChecks=0,residueChecks=0,rankChecks=0,periodChecks=0,blockChecks=0;
 function T(K,b,x){const d=mod(b-x,K);return mod(x+(d===0||2*d===K?0:2*d<K?1:-1),K)}
 function replay(K,w,n){
  let F=range(K*n);
  for(const b of w)for(let i=0;i<n;i++)F=F.map(x=>T(K*n,n*b,x));
  return F;
 }
 function periodic(F){
  const n=F.length,deg=Array(n).fill(0);for(const x of F)deg[x]++;
  const q=range(n).filter(x=>deg[x]===0);
  for(let i=0;i<q.length;i++){const y=F[q[i]];if(--deg[y]===0)q.push(y)}
  return deg.map(x=>x>0)
 }
 function stats(F,K,n){
  const I=new Set(F),P=periodic(F),rows=[];
  for(let r=0;r<n;r++){
   const image=[],per=[];
   for(let a=0;a<K;a++){const x=n*a+r;if(I.has(x))image.push(a);if(P[x])per.push(a)}
   rows.push({image,periodic:per})
  }
  return {rows,rank:I.size,periodic:P.filter(Boolean).length}
 }
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 // Compare the entire block action, not merely final rank.
 for(let K=5;K<=15;K++)for(let n=1;n<=12;n++)for(let x=0;x<K*n;x++){
  let y=x;for(let j=0;j<n;j++)y=T(K*n,0,y);
  const d=mod(-x,K*n);
  const z=mod(x+(d===0||2*d===K*n?0:2*d<K*n?Math.min(n,d):-Math.min(n,K*n-d)),K*n);
  check(y===z,"saturated block");blockChecks++
 }
 function audit(K,w,ns){
  words++;
  const f1=replay(K,w,1),f2=replay(K,w,2),f3=replay(K,w,3);
  const s1=stats(f1,K,1),s2=stats(f2,K,2),s3=stats(f3,K,3);
  // An off-grid residue either stays in its own class or is absorbed
  // into the grid. Compare with the appropriate representative scale.
  const row=[];
  for(const n of ns){
   const F=replay(K,w,n),s=stats(F,K,n);
   scales++;
   for(let a=0;a<K;a++){check(F[n*a]===n*f1[a],"grid conjugacy");gridChecks++}
   const gridImage=new Set(s1.rows[0].image);
   let rank=0,per=s1.periodic;
   for(let r=1;r<n;r++){
    const scale=K%2===0||2*r===n?2:3;
    const t=scale===2?1:2*r<n?1:2;
    const G=scale===2?f2:f3,S=scale===2?s2:s3;
    for(let a=0;a<K;a++){
     const y=G[scale*a+t],k=y%scale,j=Math.floor(y/scale);
     check(k===0||k===t,"reference residue");
     if(!k)gridImage.add(j);
     check(F[n*a+r]===n*j+(k?r:0),"residue conjugacy");residueChecks++
    }
    check(eq(s.rows[r],S.rows[t]),"residue image and periodic set");
    rank+=S.rows[t].image.length;per+=S.rows[t].periodic.length
   }
   rank+=gridImage.size;
   check(eq(s.rows[0].image,[...gridImage].sort((a,b)=>a-b)),"grid image union");rankChecks++;
   check(rank===s.rank,"rank formula");
   check(per===s.periodic&&eq(s.rows[0].periodic,s1.rows[0].periodic),"periodic count");periodChecks++;
   row.push({n,rank,periodic:per,transient:rank-per})
  }
  return {K,word:w,base:{rank:s1.rank,periodic:s1.periodic},types:{scale2:s2.rows,scale3:s3.rows},scales:row}
 }
 for(let K=5;K<=8;K++){
  const w=[];
  function gen(L){if(w.length===L){audit(K,w,[1,2,3,4,5,6]);return}
   for(let b=0;b<K;b++){w.push(b);gen(L);w.pop()}}
  for(let L=1;L<=3;L++)gen(L)
 }
 const cases=[
  [26,[20,21,22,3,3,3,10,11,12,13,18,19]],
  [27,[17,18,19,24,25,0,4,5,10,11,12]],
  [27,[17,18,19,20,21,4,25,9,9,10,11,12,16]],
  [28,[16,17,18,19,20,0,22,26,7,8,9,10,11,12]],
  [29,[15,20,21,22,24,1,2,3,4,10,11,12,13]],
  [30,[24,25,26,1,4,4,12,5,13,14,14,21,22,23]]
 ].map(([K,w])=>audit(K,w,[1,2,3,4,5,6,7,8,9,10,16,32]));
 const row=cases[2];
 for(const a of row.scales){check(a.rank===5*a.n&&a.periodic===5*Math.ceil(a.n/2),"odd local dilation counterexample")}
 for(const j of [0,3])for(const a of cases[j].scales)check(a.transient===0,"stable even dilation");
 return {status:"PASS_EXACT",words,scales,gridChecks,residueChecks,rankChecks,periodChecks,blockChecks,cases}
}
console.log(JSON.stringify(verify(),null,2));
