"use strict";

function verify(){
 const P=1009,D=64,L=2*D+4;
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 let profiles=0,distances=0,edges=0,oddThresholds=0,extraDelay=0;
 const mod=(a,p)=>(a%p+p)%p;
 const sign=(r,m)=>r===0||2*r===m?0:2*r<m?1:-1;
 for(let q=1;q<P;q++){
   const rev=Array.from({length:L+1},()=>[]);
   for(let d=1;d<=L;d++){
     // Exact target cells for an irrational with same local ordering as q/P.
     const m=4*P,delta=4*mod(d*q,P);
     const cuts=[0,m/2,delta,mod(delta+m/2,m),m].sort((a,b)=>a-b);
     const targets=[0,delta];
     for(let k=1;k<cuts.length;k++)
       if(cuts[k]>cuts[k-1])targets.push((cuts[k]+cuts[k-1])/2);
     for(const b of targets){
       const nd=Math.abs(d+sign(mod(b-delta,m),m)-sign(b,m));
       if(nd<=L){rev[nd].push(d);edges++}
     }
   }
   const dist=Array(L+1).fill(-1),queue=[0];dist[0]=0;
   for(let i=0;i<queue.length;i++)for(const d of rev[queue[i]])
     if(dist[d]<0){dist[d]=dist[queue[i]]+1;queue.push(d)}
   let N=1;
   if(2*q>P){const z=Math.min(2*(P-q),2*q-P);N=2*Math.floor((P+z)/(2*z))+1;}
   let first=Infinity;
   for(let d=1;d<=D;d+=2)if(sign(mod(d*q,P),P)===1){first=d;break}
   assert((N<=D?N:Infinity)===first,`threshold ${q},${N},${first}`);oddThresholds++;
   for(let d=1;d<=D;d++){
     const expected=Math.ceil(d/2)+(d%2===1&&d<N?1:0);
     assert(dist[d]===expected,`distance ${q},${d}: ${dist[d]} != ${expected}`);
     distances++;if(expected>Math.ceil(d/2))extraDelay++;
   }
   profiles++;
 }
 return {profiles,distances,edges,oddThresholds,extraDelay}
}
console.log(JSON.stringify(verify()));
