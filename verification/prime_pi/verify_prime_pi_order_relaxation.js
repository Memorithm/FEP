"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const mod=(a,b)=>(a%b+b)%b, a=2n*(A+B);
 let profiles=0,cells=0,monotoneChecks=0,correctChecks=0,strictRelaxation=0,small=0,large=0;
 const examples=[];
 for(let m=2;m<=64;m++)for(let d=2;d<=m;d++)if(m%d===0){
  profiles++; const D=4n*BigInt(m)*Q, H=D/2n;
  const parameters=[4n*A,a,4n*B];
  const partitions=parameters.map(step=>{
   const s=2n*step,k=H/s,r=H-k*s;
   const mode=BigInt(d-1)*s<=H?0:1;
   let cuts=new Set([0n,H,D]);
   if(mode===0){
     cuts.add(BigInt(d-1)*step);cuts.add(D-BigInt(d-1)*step);
     for(let j=-d-2;j<=d+2;j++)for(const h of [0n,H])cuts.add(mod(BigInt(j)*step+h,D));
   }else{
     const base=[0n,H,D];
     for(let j=-Number(k)-2;j<=Number(k)+2;j++)for(const z of [0n,r,s-r]){
       const t=BigInt(j)*s+z;if(t>=-H&&t<=H)base.push(mod(t,D));
     }
     for(const b of base)for(let j=-1;j<d;j++)cuts.add(mod(b+BigInt(j)*s,D));
   }
   const ordered=[...cuts].sort((x,y)=>x<y?-1:x>y?1:0);
   const good=t=>{
    if(t===0n||t===H)return false;
    const neg=t>H,x=neg?t-D:t,rho=mod(x,s);
    if(rho===0n||rho===r||rho===s-r)return false;
    const nN=k+(rho<r?1n:0n),nP=k+(rho>s-r?1n:0n);
    return neg?nP>nN:nN>=nP
   };
   const dir=t=>t===0n||t===H?0:t<H?-1:1;
   const W=t=>{
    if(mode===0){let z=0;for(let i=0;i<d;i++)z+=dir(mod(t+BigInt(z)*step,D));return z}
    let best=-d;
    for(let j=0;j<d;j++){const y=mod(t-BigInt(j)*s,D);if(good(y))best=Math.max(best,-2*j+d*dir(y))}
    return best
   };
   let error=0n,goodMass=0n;
   for(let i=0;i<ordered.length-1;i++){
    const t=(ordered[i]+ordered[i+1])/2n, width=ordered[i+1]-ordered[i];check(width>0n,"width");
    check(t>ordered[i]&&t<ordered[i+1],"interior");
    const v=W(t),v2=W(mod(t+s,D));
    check(Math.abs(v)<=d&&(v-d)%2===0,"parity and displacement");
    check(2+v2-v>=0,"order on parity");monotoneChecks++;
    if(mode===1&&good(t)){check(v===d*dir(t),"good extension");goodMass+=width;correctChecks++}
    if(v!==d*dir(t))error+=width;
    cells++;
   }
   let bound=0n;
   for(let j=1;j<d;j++){const q=BigInt(j)*s,b=q<D-q?q:D-q;if(b>bound)bound=b}
   check(error===bound,"tight relaxation "+m+","+d+","+mode);
   if(mode===1)check(goodMass===D-bound,"good mass");
   return {mode,k:Number(k),cuts:ordered.length,error,bound};
  });
  const [left,mid,right]=partitions;
  check(left.mode===mid.mode&&mid.mode===right.mode&&left.k===right.k,"stable regime");
  check(left.cuts===mid.cuts&&mid.cuts===right.cuts,"stable partitions count");
  check(left.error+right.error===2n*mid.error,"affine mass");
  if(mid.mode===0)small++;else {large++;if(mid.error<H)strictRelaxation++}
  if(m===d&&[2,3,5,7,11,13,17,19,23,31,53,61].includes(m)){
   const lower=BigInt(mid.k)*2n*a,upper=BigInt(mid.k+1)*2n*a;
   const useLower=H-lower<upper-H;
   const coefficient=mid.mode===0?2*(d-1):useLower?2*mid.k:-2*(mid.k+1);
   const halfConstant=mid.mode===0||useLower?0:2;
   check(BigInt(coefficient)*a+BigInt(halfConstant)*H===mid.error,"exact example");
   examples.push({p:m,mode:mid.mode,k:mid.k,coefficient,halfConstant});
  }
 }
 return {status:"PASS_EXACT",profiles,small,large,strictRelaxation,cells,monotoneChecks,correctChecks,examples};
}
console.log(JSON.stringify(verify()));
