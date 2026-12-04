"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n,D=4n*Q,a=2n*(A+B);
 const check=(v,m)=>{if(!v)throw Error(m)};
 const mod=(x,m)=>(x%m+m)%m;
 const atanBounds=x=>{let lo=0n,hi=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){lo+=f;hi+=f+1n}else{lo-=f+1n;hi-=f}}hi+=S/(41n*x**41n)+1n;return [lo,hi]};
 const [l5,h5]=atanBounds(5n),[l239,h239]=atanBounds(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const cases=[
 {w:[28,42,-28,4,-48,74,-71,-79,24,95,-16,80,-101,21,68,17,72,65,100,-52,91,-102,-107,82,-39,-14,96,-29,-52,-43,25,-106,-72,-19,-78,94,-114,0,-24,-90,-25,-64,-105,-47,-62,-101,111,-16,-108,-15,77,28,-79,102,-71,47,103,1,-114,-111,75,35,10,68,64,-78,-85,-78,28,120,-43,-36,113,81,-118,51,-12,29,18,-69,-100,3,89,10,-65,-48,-101,-69,39,-78,22,-4,-92,27,-35,45,25,-47,-46,-110,73,34,-90,46,86,-29,-112,-3,1,-109,31,-39,113,70,-7,-106,-56,76,-3,-69,-60,1,-53,-114,-109,-15,-80,85,4,96,-30,-6,82,38,-67,69,-75,102,54,8,17],t:8,p:6,cycles:[[-1834,-1837],[92,82,73]]},
 {w:[-103,101,34,89,108,11,-71,102,-54,91,-108,-95,118,-71,-34,-119,-109,-103,-33,116,-62,-117,29,-114,-85,73,46,-47,-55,90,78,49,-58,-59,-43,18,6,-79,71,101,-37,106,-88,-34,3,-61,108,-107,-36,-69,-19,-61,-12,-14,-109,-14,107,34,-4,-88,-95,-22,119,-73,-40,48,108,-115,102,81,117,-23,100,117,-56,-99,-101,103,108,-55,15,-50,-78,43,-56,-36,-119,32,-11,71,-38,-92,-113,-54,-33,-69,-117,-65,53,112,40,79,-17,1,-96,108,-50,117,-16,-76,-24,72,25,81,-30,2,99,100,-30,89,-3,101,-51,52,-56,-41,3,73],t:27,p:8,cycles:[[26,48,61,45,39,23,17,14]]},
 {w:[16,32,101,-16,31,-22,30,-42,32,44,86,-8,-31,-82,34,107,50,31,41,54,70,-119,57,78,28,-69,-16,102,54,23,-66,-116,77,97,45,-16,34,-20,-115,21,23,30,-78,52,-52,-89,-8,117,108,-8,104,-75,-91,34,77,-27,-19,-2,11,35,102,27,-68,96,56,49,-107,41,73,-43,65,-39,-116,93,-44,-21,120,-57,-47,88,110,67,6,10,-60,93,16,75,9,-73,-72,10,54,41,-116,12,97,93,-59,-80,36,-8,-94,-31,64,-29,99,68,76,-113,48,51,19,-59,-44,33,91,-17,-9,120,-20,-3,18,-114,-108,0,-19,-70,-87,-9,112,-93,49,54,56,46,-39,-67,-65,85,-29,105],t:36,p:18,cycles:[[-15,-21],[-100,-78,-56,-65,-71,-87,-93,-109,-115]]}
 ];
 const gcd=(x,y)=>y?gcd(y,x%y):x;
 const out=[];
 for(const {w,t,p,cycles} of cases){
  const cutsFor=L=>{
   const lower=Math.min(...w)-L+1,upper=Math.max(...w)+L-1,cuts=[];
   for(let j=lower;j<=upper;j++)for(let h=0;h<=1;h++){
    const x=BigInt(j),z=BigInt(h),v0=x*A+z*Q/2n,v1=x*B+z*Q/2n,r0=mod(v0,Q),r1=mod(v1,Q);
    check(v0-r0===v1-r1,"wrap");cuts.push({j,h,l:r0,r:r1,v:mod(x*a+z*D/2n,D)})
   }
   cuts.sort((x,y)=>x.v<y.v?-1:x.v>y.v?1:0);
   check(cuts[0].j===0&&cuts[0].h===0,"origin");
   for(let i=1;i<cuts.length;i++)check(cuts[i-1].l<cuts[i].l&&cuts[i-1].r<cuts[i].r,"ordering");
   return {lower,upper,cuts};
  };
  const small=cutsFor(w.length),large=cutsFor((t+p)*w.length);
  const direct=v=>{let s=0;for(const b of w){const r=mod(BigInt(b-s)*a-v,D);s+=r===0n||r===D/2n?0:r<D/2n?1:-1}return s};
  const table=small.cuts.map((c,i)=>({v:c.v,point:direct(c.v),open:direct((c.v+(small.cuts[i+1]?.v??D))/2n)}));
  const displacement=v=>{let l=0,r=table.length;while(r-l>1){let m=(l+r)>>1;if(table[m].v<=v)l=m;else r=m}return v===table[l].v?table[l].point:table[l].open};
  let intervals=0,points=0;
  const test=v=>{let s=0,st=0;for(let n=1;n<=t+p;n++){s+=displacement(mod(v+BigInt(s)*a,D));if(n===t)st=s}check(s===st,"global identity "+p)};
  for(let i=0;i<large.cuts.length;i++){const c=large.cuts[i],next=large.cuts[i+1]?.v??D;test((c.v+next)/2n);intervals++;if(c.h===0){test(c.v);points++}}
  const T=x=>x+direct(mod(BigInt(x)*a,D));
  let order=1;
  for(const cyc of cycles){check(new Set(cyc).size===cyc.length,"distinct cycle");for(let i=0;i<cyc.length;i++)check(T(cyc[i])===cyc[(i+1)%cyc.length],"cycle");order=order*cyc.length/gcd(order,cyc.length)}
  check(order===p,"exact order");
  // Include j=0 and every explicit cycle witness in the parameter bound.
  const span=Math.max(large.upper,0,...cycles.flat())-Math.min(large.lower,0,...cycles.flat());
  let ln=0n,ld=1n,un=1n,ud=1n;
  for(let d=1n;d<=BigInt(2*span);d++){const n=a*d/D;check(a*d%D!==0n,"representative boundary");if(n*ld>ln*d){ln=n;ld=d}if((n+1n)*ud<un*d){un=n+1n;ud=d}}
  check(ln*Q<A*ld&&un*Q>B*ud,"parameter chamber contains pi");
  out.push({letters:w.length,t,p,lower:large.lower,upper:large.upper,intervals,points,cycles,parameterChamber:[`${ln}/${ld}`,`${un}/${ud}`]})
 }
 return {status:"PASS_EXACT",cases:out}
}
console.log(JSON.stringify(verify()));
