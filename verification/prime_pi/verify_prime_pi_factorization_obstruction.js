"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const mod=(a,b)=>(a%b+b)%b, a=2n*(A+B), min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y;
 let profiles=0,cells=0,windows=0,representatives=0,collisionRuns=0;
 const examples=[];
 for(let m=2;m<=64;m++)for(let d=2;d<=m;d++)if(m%d===0){
  const D=4n*BigInt(m)*Q,H=D/2n;
  if(BigInt(d-1)*2n*a<=H)continue;
  profiles++;
  let middle=null;
  for(const step of [4n*A,a,4n*B]){
   representatives++;
   const s=2n*step,k=H/s,r=H-k*s,w=min(r,s-r),gap=s-2n*w;
   check(BigInt(d-1)*s>H&&gap>0n&&H+BigInt(d)*s<2n*D,"regime");
   const seeds=[];
   for(let j=-Number(k)-2;j<=0;j++){
    const l=max(-H,BigInt(j)*s+s-w),u=min(0n,BigInt(j+1)*s);
    if(l<u)seeds.push([l,u]);
   }
   const cuts=new Set([0n,D]);
   for(const [l,u] of seeds)for(let j=-1;j<d;j++){cuts.add(mod(l+BigInt(j)*s,D));cuts.add(mod(u+BigInt(j)*s,D))}
   const ordered=[...cuts].sort((x,y)=>x<y?-1:x>y?1:0);
   const isSeed=t=>{const x=t>H?t-D:t;return x<0n&&x>-H&&mod(x,s)>s-w};
   const f=t=>{let z=-d;for(let j=0;j<d;j++)if(isSeed(mod(t-BigInt(j)*s,D)))z=Math.max(z,d-2*j);return z};
   const base=[],coll=[];
   for(let i=0;i<ordered.length-1;i++){
    const l=ordered[i],u=ordered[i+1],t=(l+u)/2n;check(t>l&&t<u,"interior");
    const v=f(t),v2=f(mod(t+s,D));
    check(2+v2-v>=0,"order");if(v===-d)base.push([l,u]);if(2+v2-v===0)coll.push([l,u]);cells++;
   }
   // The window mass is piecewise affine in its start; its extrema
   // are at a boundary of the set or at a boundary shifted by -s.
   const starts=new Set([0n]);
   for(const [l,u] of base)for(const x of [l,u]){starts.add(mod(x,D));starts.add(mod(x-s,D))}
   let minimum=D;
   for(const x of starts){
    let mass=0n;
    for(const [l,u] of base)for(const shift of [0n,D])mass+=max(0n,min(x+s,u+shift)-max(x,l+shift));
    check(mass>=gap,"uniform witness separation");minimum=min(minimum,mass);windows++;
   }
   let run=0n,longest=0n,last=null;
   for(const [l,u] of [...coll,...coll.map(([l,u])=>[l+D,u+D])]){
    if(last===l)run+=u-l;else{run=u-l;collisionRuns++}
    longest=max(longest,run);last=u;
   }
   check(longest<s,"no initial collision arc");
   if(step===a)middle={k:Number(k),nearerLower:r<s-r,strictWindowBound:minimum>gap};
  }
  if(m===d&&[5,7,11,13,17,19,23,31,53,61].includes(m))examples.push({p:m,...middle});
 }
 return {status:"PASS_EXACT",profiles,representatives,cells,windows,collisionRuns,examples};
}
console.log(JSON.stringify(verify()));
