"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const mod=(a,b)=>(a%b+b)%b, a=2n*(A+B);
 let profiles=0,words=0,cells=0,proper=0,optimalRepeat=0,parityMismatch=0,moving=0,movingHalf=0;
 let seed=341721;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
 const bestBound=(m,d)=>{
   const D=4n*BigInt(m)*Q;let jBest=0,bl=0n,bh=0n;
   for(let j=1;j<d;j++){const z0=8n*BigInt(j)*A,z1=8n*BigInt(j)*B;
    check((2n*z0<D)===(2n*z1<D),"stable triangular branch");
    const x0=z0<D-z0?z0:D-z0,x1=z1<D-z1?z1:D-z1;
    if(x0>bl){check(x1>bh,"stable maximum");jBest=j;bl=x0;bh=x1}else{check(x1<=bh,"stable maximum")}
   }return{jBest,bl,bh}
 };
 const certify=(m,d,w)=>{
   const D=4n*BigInt(m)*Q,dir=r=>r===0n||r===D/2n?0:r<D/2n?1:-1;
   const l=Math.min(0,...w)-w.length,r=Math.max(0,...w)+w.length,cuts=[];
   for(let j=l;j<=r;j++)for(let h=0;h<2;h++){
     const n=BigInt(j),z=BigInt(h)*D/2n,v0=4n*n*A+z,v1=4n*n*B+z,r0=mod(v0,D),r1=mod(v1,D);
     check(v0-r0===v1-r1,"wrap");cuts.push({l:r0,r:r1,v:mod(n*a+z,D),j:BigInt(j),h:BigInt(h),q:(v0-r0)/D});
   }
   cuts.sort((x,y)=>x.v<y.v?-1:x.v>y.v?1:0);check(cuts[0].v===0n,"origin");
   let coef=0n,constant=0n,massLo=0n,massHi=0n;
   for(let i=0;i<cuts.length;i++){
     if(i)check(cuts[i-1].l<cuts[i].l&&cuts[i-1].r<cuts[i].r,"ordering");
     const c=cuts[i],next=cuts[i+1]??{l:D,r:D,v:D,j:0n,h:0n,q:-1n};
     const t=(c.v+next.v)/2n;let s=0;
     for(const b of w)s+=dir(mod(BigInt(b-s)*a-t,D));
     if(s!==d*dir(mod(-t,D))){coef+=next.j-c.j;constant+=next.h-c.h-2n*(next.q-c.q);massLo+=next.l-c.l;massHi+=next.r-c.r}
   }
   check(massLo===4n*coef*A+constant*D/2n&&massHi===4n*coef*B+constant*D/2n,"affine mass");
   const {jBest,bl,bh}=bestBound(m,d);
   check(massLo>=bl&&massHi>=bh,"strong lower bound");
   if(w.length%2!==d%2){check(massLo===D&&massHi===D,"parity mismatch");parityMismatch++}
   words++;cells+=cuts.length;
   return {jBest,coef,constant,massLo,massHi,bl,bh,cells:cuts.length};
 };
 for(let m=2;m<=48;m++)for(let d=2;d<=m;d++)if(m%d===0){
   profiles++;
   const r=certify(m,d,Array(d).fill(0));
   check(r.coef===2n*BigInt(d-1)&&r.constant===0n,"repeat");
   if(r.massLo===r.bl&&r.massHi===r.bh)optimalRepeat++;
   if(d<m){proper++;check(r.massLo===r.bl&&r.massHi===r.bh,"proper divisor optimal")}
   const move=certify(m,d,Array.from({length:d},(_,i)=>i));
   const D=4n*BigInt(m)*Q,repLo=8n*BigInt(d-1)*A,repHi=8n*BigInt(d-1)*B;
   check(move.massLo===(repLo<D/2n?repLo:D/2n)&&move.massHi===(repHi<D/2n?repHi:D/2n),"moving-target exact defect");
   moving++;if(move.massLo===D/2n&&move.massHi===D/2n)movingHalf++;
   certify(m,d,[]);
   for(let i=0;i<12;i++)certify(m,d,Array.from({length:1+rnd(2*d+5)},()=>rnd(81)-40));
 }
 const examples=[];
 for(const {m,w} of [{m:3,w:[0,0,0]},{m:5,w:[0,0,-38,-1,1,-1,-41,-33,56,84,33,-34,-17]},{m:7,w:[-88,45,46,3,26,-39,50]}]){
   const r=certify(m,m,w),repLo=8n*BigInt(m-1)*A,repHi=8n*BigInt(m-1)*B;
   check(r.massLo<=repLo&&r.massHi<=repHi,"witness upper bound");
   if(m===7)check(r.massLo<repLo&&r.massHi<repHi,"strict improvement");
   examples.push({m,word:w,lowerJ:r.jBest,coefficient:Number(r.coef),halfConstant:Number(r.constant),cells:r.cells,strictImprovement:r.massLo<repLo&&r.massHi<repHi});
 }
 return {status:"PASS_EXACT",profiles,words,cells,proper,optimalRepeat,parityMismatch,moving,movingHalf,examples};
}
console.log(JSON.stringify(verify()));
