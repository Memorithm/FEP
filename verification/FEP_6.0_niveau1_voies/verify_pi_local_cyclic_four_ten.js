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
 const [l5,h5]=atanBounds(5n),[l239,h239]=atanBounds(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const cases=[
 {w:[12,68,94,50,39,-60,-90,-14,48,85,41,5,24,72,-96,2,-54,40,41,-34,17,74,-58,10,28,78,19,58,75,88,41,-51,-42,81,-60,8,92,22,87,60,-87,-19,-39,-26,11,-64,-28,69,75,-41,-78,-86],t:4,p:4,cycles:[[14,24,21,15]]},
 {w:[37,-59,20,-18,87,5,-62,94,-25,93,94,64,-42,-47,-17,-6,-39,-68,72,35,65,50,-34,57,23,50,-76,-21,-79,47,-72,-32,-90,-63,75,-53,24,-65,-49,-61,75,-95,32,2,-40,-28,73,100,77,6,63,14,82,0,-32,-92,-42,6,-58,52,-30,95,92,49,34,44,-64,28,-97,46,-11,84,-48,3,-95,-37],t:11,p:10,cycles:[[-12,-28,-31,-15,-6]]}
 ];
 const D=4n*Q,a=2n*(A+B),mod=(x,m)=>(x%m+m)%m;
 const out=[];
 for(const {w,t,p,cycles} of cases){
   const total=(t+p)*w.length,lower=Math.min(...w)-total+1,upper=Math.max(...w)+total-1,cuts=[];
   for(let j=lower;j<=upper;j++)for(let h=0;h<=1;h++){
     const x=BigInt(j),z=BigInt(h),v0=x*A+z*Q/2n,v1=x*B+z*Q/2n,r0=mod(v0,Q),r1=mod(v1,Q);
     check(v0-r0===v1-r1,`wrap ${j},${h}`);
     cuts.push({j,h,l:r0,r:r1,v:mod(x*a+z*D/2n,D)})
   }
   cuts.sort((x,y)=>x.v<y.v?-1:x.v>y.v?1:0);
   check(cuts[0].j===0&&cuts[0].h===0,"origin");
   for(let i=1;i<cuts.length;i++)check(cuts[i-1].l<cuts[i].l&&cuts[i-1].r<cuts[i].r,"ordering");
   const pre=Array.from({length:upper-lower+1},(_,i)=>mod(BigInt(lower+i)*a,D));
   const evalW=(v,s=0)=>{
     for(const b of w){const z=pre[b-s-lower]-v,r=z<0n?z+D:z;s+=r===0n||2n*r===D?0:2n*r<D?1:-1}
     return s
   };
   let intervals=0,points=0,periodicNonfixed=0;
   const test=v=>{
     let s=0,st=0,s1=0;
     for(let n=1;n<=t+p;n++){s=evalW(v,s);if(n===t)st=s;if(n===t+1)s1=s}
     check(s===st,`identity ${p}`);
     if(s1!==st)periodicNonfixed++
   };
   for(let i=0;i<cuts.length;i++){
     const c=cuts[i],next=i+1<cuts.length?cuts[i+1].v:D;
     check((c.v+next)%2n===0n,"midpoint");
     test((c.v+next)/2n);intervals++;
     if(c.h===0){test(c.v);points++}
   }
   const T=x=>x+evalW(mod(BigInt(x)*a,D));
   for(const cyc of cycles)for(let i=0;i<cyc.length;i++)check(T(cyc[i])===cyc[(i+1)%cyc.length],"cycle");
   let two=null;
   if(p===10){
     for(let x=-1000;x<=1000;x++){let y=T(x);if(y!==x&&T(y)===x){two=[x,y];break}}
     check(two!==null,"two-cycle")
   }
   out.push({letters:w.length,t,p,lower,upper,intervals,points,periodicNonfixed,cycles,two})
 }
 return out
}
console.log(JSON.stringify(verify()));
