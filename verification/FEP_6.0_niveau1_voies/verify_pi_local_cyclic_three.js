"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atanBounds=x=>{
   let lo=0n,hi=0n;
   for(let j=0;j<20;j++){
     const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;
     if(j%2===0){lo+=f;hi+=f+1n}else{lo-=f+1n;hi-=f}
   }
   hi+=S/(41n*x**41n)+1n;
   return [lo,hi]
 };
 const [l5,h5]=atanBounds(5n),[l239,h239]=atanBounds(239n);
 const lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const w=[0,-33,7,-12,13,37,-23,-36,38,-40,22,33,-30,17,-6,20,12,22,-2,6,36,-32,-29,-17];
 const D=4n*Q,a=2n*(A+B),mod=(x,m)=>(x%m+m)%m;
 const total=7*w.length,lower=Math.min(...w)-total+1,upper=Math.max(...w)+total-1;
 const cuts=[];
 for(let j=lower;j<=upper;j++)for(let h=0;h<=1;h++){
   const x=BigInt(j),z=BigInt(h);
   const v0=x*A+z*Q/2n,v1=x*B+z*Q/2n;
   const r0=mod(v0,Q),r1=mod(v1,Q);
   check((v0-r0)===(v1-r1),"wrap "+j+","+h);
   cuts.push({j,h,l:r0,r:r1,v:mod(x*a+z*D/2n,D)})
 }
 cuts.sort((x,y)=>x.v<y.v?-1:x.v>y.v?1:0);
 check(cuts[0].j===0&&cuts[0].h===0,"origin");
 for(let i=1;i<cuts.length;i++)
   check(cuts[i-1].l<cuts[i].l&&cuts[i-1].r<cuts[i].r,"ordering");
 const evalW=(v,s=0)=>{
   for(const b of w){
     const r=mod(BigInt(b-s)*a-v,D);
     s+=r===0n||2n*r===D?0:2n*r<D?1:-1;
   }
   return s;
 };
 let intervals=0,points=0,periodicNonfixed=0;
 const test=v=>{
   let s=0,s4=0,s5=0;
   for(let n=1;n<=7;n++){
     s=evalW(v,s);if(n===4)s4=s;if(n===5)s5=s;
   }
   check(s===s4,"W^7 != W^4");
   if(s5!==s4)periodicNonfixed++;
 };
 for(let i=0;i<cuts.length;i++){
   const c=cuts[i],next=i+1<cuts.length?cuts[i+1].v:D;
   check((c.v+next)%2n===0n,"midpoint exact");
   test((c.v+next)/2n);intervals++;
   if(c.h===0){test(c.v);points++}
 }
 const cycle=[-21,-20,-17];
 for(let i=0;i<3;i++){
   const x=cycle[i],v=mod(BigInt(x)*a,D);
   check(x+evalW(v)===cycle[(i+1)%3],"cycle");
 }
 return {letters:w.length,cuts:cuts.length,intervals,points,periodicNonfixed,cycle,identity:"W^7=W^4"};
}
console.log(JSON.stringify(verify()));
