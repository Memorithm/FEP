"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const mod=(a,b)=>(a%b+b)%b, a=2n*(A+B);
 let profiles=0,words=0,cells=0,oneSided=0,twoSided=0,noSuccess=0,attained=0,strictLongerNecessary=0;
 let seed=127331;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
 for(let m=2;m<=48;m++)for(let d=2;d<=m;d++)if(m%d===0){
  profiles++;
  const D=4n*BigInt(m)*Q,dir=r=>r===0n||r===D/2n?0:r<D/2n?1:-1;
  const min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y;
  const repL=8n*BigInt(d-1)*A,repH=8n*BigInt(d-1)*B;
  const optL=min(repL,D/2n),optH=min(repH,D/2n);
  const gapL=max(8n*A,D-repL),gapH=max(8n*B,D-repH);
  if(repL>D/2n&&repH>D/2n)strictLongerNecessary++;
  const certify=w=>{
   check(w.length===d,"minimal length");
   const l=Math.min(0,...w)-d,r=Math.max(0,...w)+d,cuts=[];
   for(let j=l;j<=r;j++)for(let h=0;h<2;h++){
    const n=BigInt(j),z=BigInt(h)*D/2n,v0=4n*n*A+z,v1=4n*n*B+z,r0=mod(v0,D),r1=mod(v1,D);
    check(v0-r0===v1-r1,"wrap");cuts.push({l:r0,r:r1,v:mod(n*a+z,D)});
   }
   cuts.sort((x,y)=>x.v<y.v?-1:x.v>y.v?1:0);check(cuts[0].v===0n,"origin");
   const succL=[0n,0n],succH=[0n,0n],runs=[0,0];let prev=-1;
   for(let i=0;i<cuts.length;i++){
    if(i)check(cuts[i-1].l<cuts[i].l&&cuts[i-1].r<cuts[i].r,"ordering");
    const c=cuts[i],next=cuts[i+1]??{l:D,r:D,v:D};check((c.v+next.v)%2n===0n,"midpoint");
    const t=(c.v+next.v)/2n;let s=0;
    for(const b of w)s+=dir(mod(BigInt(b-s)*a-t,D));
    const k=t<D/2n?0:1,correct=s===(k===0?-d:d);
    if(correct){succL[k]+=next.l-c.l;succH[k]+=next.r-c.r;if(prev!==k)runs[k]++;prev=k}else prev=-1;
   }
   check(runs.every(x=>x<=1),"connected directional success");
   const totalL=succL[0]+succL[1],totalH=succH[0]+succH[1];
   check(D-totalL>=optL&&D-totalH>=optH,"minimal-length optimum");
   if(succL.every(x=>x>0n)){twoSided++;check(totalL<=gapL&&totalH<=gapH,"two-sided gap");check(totalL<=D-repL&&totalH<=D-repH,"two-sided repetition bound")}
   else if(totalL>0n)oneSided++;else noSuccess++;
   words++;cells+=cuts.length;
   return D-totalL===optL&&D-totalH===optH;
  };
  if(certify(Array(d).fill(0)))attained++;
  check(certify(Array.from({length:d},(_,i)=>i)),"mobile reaches optimum");attained++;
  for(let i=0;i<16;i++)certify(Array.from({length:d},()=>rnd(81)-40));
 }
 return {status:"PASS_EXACT",profiles,words,cells,oneSided,twoSided,noSuccess,attained,strictLongerNecessary};
}
console.log(JSON.stringify(verify()));
