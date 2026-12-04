"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const mod=(a,b)=>(a%b+b)%b, a=2n*(A+B), min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y;
 let profiles=0,representatives=0,phaseCells=0,residueCells=0,chainPairs=0,forcedBands=0,exactPrefixOne=0,strictPrefixTwo=0;
 const examples=[];
 for(let m=5;m<=64;m++){
  const d=m,D=4n*BigInt(m)*Q,H=D/2n;
  profiles++;
  let middle=null;
  for(const alpha of [4n*A,a,4n*B]){
   representatives++;
   const s=2n*alpha,k=H/s,r=H-k*s,w=min(r,s-r);
   check(BigInt(d-1)*s>H&&0n<w&&w<alpha&&3n*alpha<H,"large regime");
   const dir=t=>{t=mod(t,D);return t===0n||t===H?0:t<H?-1:1};
   const good=t=>{
    t=mod(t,D);if(t===0n||t===H)return false;
    const neg=t>H,x=neg?t-D:t,rho=mod(x,s);
    if(rho===0n||rho===r||rho===s-r)return false;
    const nN=k+(rho<r?1n:0n),nP=k+(rho>s-r?1n:0n);
    return neg?nP>nN:nN>=nP
   };
   const h=q=>{
    let v=-(d-1);
    for(let j=0;j<d-1;j++){
     const z=mod(q-BigInt(j)*s-alpha,D);
     if(dir(z)===1&&good(z))v=Math.max(v,d-1-2*j)
    }return v;
   };
   const first=t=>dir(t);
   const comp=t=>{const z=first(t);return z+h(mod(t+BigInt(z)*alpha,D))};
   const seeds=[];
   for(let j=-Number(k)-2;j<=0;j++){
    const l=max(-H,BigInt(j)*s+s-w),u=min(0n,BigInt(j+1)*s);
    if(l<u)seeds.push([l,u]);
   }
   const cuts=new Set([0n,H,D]);
   for(const [l,u] of seeds)for(let j=-1;j<d;j++)for(const shift of [0n,alpha,s]){
    cuts.add(mod(l+BigInt(j)*s+shift,D));cuts.add(mod(u+BigInt(j)*s+shift,D))
   }
   for(let j=-Number(k)-2;j<=Number(k)+2;j++)for(const rho of [0n,r,s-r]){
    const t=BigInt(j)*s+rho;if(t>=-H&&t<=H)cuts.add(mod(t,D))
   }
   const sorted=[...cuts].sort((x,y)=>x<y?-1:x>y?1:0);
   let error=0n;
   for(let i=0;i<sorted.length-1;i++){
    const l=sorted[i],u=sorted[i+1],t=(l+u)/2n;check(t>l&&t<u,"interior");
    const v=h(t),v2=h(mod(t+s,D));
    check(Math.abs(v)<=d-1&&(v-(d-1))%2===0&&2+v2-v>=0,"suffix relaxation");
    const c=comp(t);if(good(t))check(c===d*dir(t),"prescribed success");
    if(c!==d*dir(t))error+=u-l;
    phaseCells++;
   }
   check(error===H-w,"prefix one achieves bound");exactPrefixOne++;
   // Finite chains of each lifted residue. Include every first-two-step
   // boundary reduced modulo s, including half-turn boundaries.
   const rc=new Set([0n,s,r,s-r,alpha]);
   for(let j=-2;j<=2;j++)for(const z of [-H,0n,H])rc.add(mod(z+BigInt(j)*alpha,s));
   const rs=[...rc].sort((x,y)=>x<y?-1:x>y?1:0);
   let unavoidable=0n,raw=0n;
   for(let i=0;i<rs.length-1;i++){
    const l=rs[i],u=rs[i+1],rho=(l+u)/2n;check(rho>l&&rho<u,"residue interior");
    const states=[];
    for(let j=-Number(k)-2;j<=Number(k)+2;j++){
     const t=BigInt(j)*s+rho;if(t<=-H||t>=H)continue;
     const sg=dir(t),z1=sg,z2=z1+dir(t+BigInt(z1)*alpha);
     states.push({y:2*j+d*sg,z:2*j+z2,sg})
    }
    const n=states.filter(x=>x.sg===-1).length,p=states.length-n;
    const dp=states.map(()=>1);let best=1;
    for(let j=0;j<states.length;j++)for(let i=0;i<j;i++){
     const x=states[i],y=states[j];check(x.z<=y.z,"prefix monotone");chainPairs++;
     if((x.z<y.z&&x.y<=y.y)||(x.z===y.z&&x.y===y.y))dp[j]=Math.max(dp[j],dp[i]+1);
     best=Math.max(best,dp[j]);
    }
    const bound=Math.max(p,n);
    check(best<=bound,"residue cardinality bound");
    if(p!==n){check(best<=bound-1,"forced majority loss");forcedBands++}
    unavoidable+=BigInt(bound-best)*(u-l);
    raw+=BigInt(states.length-best)*(u-l);residueCells++;
   }
   check(unavoidable>=2n*w&&raw>=H+w,"two-prefix barrier");strictPrefixTwo++;
   if(alpha===a)middle={p:m,k:Number(k),nearerLower:r<s-r,chainLower:raw===H+w?"H+w":raw>H+w?"strictly above H+w":"invalid"};
  }
  if([5,7,11,13,17,19,23,31,53,61].includes(m))examples.push(middle);
 }
 return {status:"PASS_EXACT",profiles,representatives,phaseCells,residueCells,chainPairs,forcedBands,exactPrefixOne,strictPrefixTwo,examples};
}
console.log(JSON.stringify(verify()));
