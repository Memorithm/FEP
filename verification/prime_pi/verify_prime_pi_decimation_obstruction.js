"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const mod=(a,b)=>(a%b+b)%b, a=2n*(A+B);
 let profiles=0,repeatWords=0,otherWords=0,cells=0,orderingChecks=0,optimalDouble=0;
 let seed=341721;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
 for(let m=2;m<=48;m++){
  const D=4n*BigInt(m)*Q;
  const dir=r=>r===0n||r===D/2n?0:r<D/2n?1:-1;
  for(let d=2;d<=m;d++)if(m%d===0){
   profiles++;
   const test=(w,repeat)=>{
    const l=Math.min(0,...w)-w.length,r=Math.max(0,...w)+w.length;
    const cuts=[];
    for(let j=l;j<=r;j++)for(let h=0;h<2;h++){
      const n=BigInt(j),z=BigInt(h)*D/2n;
      const v0=4n*n*A+z,v1=4n*n*B+z;
      const r0=mod(v0,D),r1=mod(v1,D);
      check(v0-r0===v1-r1,"wrap");
      cuts.push({l:r0,r:r1,v:mod(n*a+z,D)})
    }
    cuts.sort((x,y)=>x.v<y.v?-1:x.v>y.v?1:0);
    check(cuts[0].v===0n,"origin");
    let mass=0n,massLo=0n,massHi=0n;
    for(let i=0;i<cuts.length;i++){
     if(i)check(cuts[i-1].l<cuts[i].l&&cuts[i-1].r<cuts[i].r,"ordering");orderingChecks++;
     const c=cuts[i],next=cuts[i+1]??{l:D,r:D,v:D};
     const t=(c.v+next.v)/2n;let s=0;
     for(const b of w)s+=dir(mod(BigInt(b-s)*a-t,D));
     const g=d*dir(mod(-t,D));
     if(s!==g){mass+=next.v-c.v;massLo+=next.l-c.l;massHi+=next.r-c.r}
     cells++;
    }
    check(mass>=2n*a&&massLo>=8n*A&&massHi>=8n*B,"lower bound");
    if(repeat){check(mass===2n*BigInt(d-1)*a&&massLo===8n*BigInt(d-1)*A&&massHi===8n*BigInt(d-1)*B,"exact repeat error");repeatWords++;if(d===2)optimalDouble++}
    else otherWords++;
   };
   test(Array(d).fill(0),true);
   test([],false);
   for(let j=0;j<12;j++){const w=Array.from({length:1+rnd(2*d+5)},()=>rnd(81)-40);test(w,false)}
  }
 }
 return {status:"PASS_EXACT",profiles,repeatWords,otherWords,cells,orderingChecks,optimalDouble}
}
console.log(JSON.stringify(verify()));
