"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const mod=(a,b)=>(a%b+b)%b, min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y;
 const sort=x=>[...x].sort((a,b)=>a<b?-1:a>b?1:0);
 let modules=0,representatives=0,targetCells=0,targetEvaluations=0,residueCells=0,statesChecked=0,fenwickQueries=0;
 const examples=[];
 for(let m=5;m<=64;m++){
  modules++;
  const D=16n*BigInt(m)*Q,H=D/2n;
  for(const a of [16n*A,8n*(A+B),16n*B]){
   representatives++;
   const s=2n*a,k=H/s,r=H-k*s,w=min(r,s-r),C=H-r-a;
   check(0n<w&&w<a&&k+1n<=BigInt(m-1)&&C>a,"regime");
   const fixed=[0n,s,r,s-r];
   const constants=[];
   for(let n=-2;n<=2;n++)for(const g of [-1n,1n])constants.push(BigInt(n)*H+g*a);
   const betaCuts=new Set([0n,H]);
   for(const c of constants)for(const f of fixed){
    const first=mod(f-c,s);
    for(let b=first;b<=H;b+=s)betaCuts.add(b);
   }
   for(const b of [a-w,a,C,C+w])check(betaCuts.has(b),"formula breakpoint");
   const betas=sort(betaCuts);
   const clamp=x=>max(0n,min(w,x));
   function evaluate(beta){
    const rc=new Set(fixed);
    for(const c of constants)rc.add(mod(beta+c,s));
    const residues=sort(rc);
    let error=0n;
    for(let i=1;i<residues.length;i++){
     const l=residues[i-1],u=residues[i],rho=(l+u)/2n;
     check(l<rho&&rho<u,"interior");
     const st=[];
     for(let j=-Number(k)-2;j<=Number(k)+2;j++){
      const t=BigInt(j)*s+rho;if(t<=-H||t>=H)continue;
      const g=t<0n?1:-1,q=t+BigInt(g)*a,diff=mod(beta-q,D);
      check(diff!==0n&&diff!==H,"generic sign");
      const g2=diff<H?1:-1;
      st.push({z:2*j+g+g2,y:2*j+m*g});
     }
     // Independent weighted longest nondecreasing subsequence, grouped by
     // equal prefix output. Only equal desired outputs can share a group.
     const size=8*m+20,offset=4*m+10,bit=new Int32Array(size+1);
     let best=0;
     for(let j=0;j<st.length;){
      if(j)check(st[j-1].z<st[j].z,"prefix order");
      let end=j+1;while(end<st.length&&st[end].z===st[j].z)end++;
      const counts=new Map();
      for(let h=j;h<end;h++)counts.set(st[h].y,(counts.get(st[h].y)||0)+1);
      const updates=[];
      for(const [y,n] of counts){
       const ix=y+offset;check(ix>0&&ix<=size,"index");
       let v=0;for(let h=ix;h>0;h-=h&-h)v=Math.max(v,bit[h]);
       v+=n;best=Math.max(best,v);updates.push([ix,v]);fenwickQueries++;
      }
      for(const [ix,v] of updates)for(let h=ix;h<=size;h+=h&-h)bit[h]=Math.max(bit[h],v);
      j=end;
     }
     error+=BigInt(st.length-best)*(u-l);statesChecked+=st.length;residueCells++;
    }
    const expected=H-w+clamp(a-beta)+clamp(C+w-beta);
    check(error===expected,`two-target bound m=${m}, beta=${beta}`);
    targetEvaluations++;
   }
   for(let j=0;j<betas.length;j++){
    evaluate(betas[j]);
    if(j){const b=(betas[j]+betas[j-1])/2n;check(b>betas[j-1]&&b<betas[j],"beta interior");evaluate(b);targetCells++}
   }
   if(a===8n*(A+B)&&[5,7,11,13,17,19,23,31,53,61].includes(m)){
    examples.push({m,k:Number(k),nearerLower:r<a,antipodalStartCoefficient:2*Number(k)-1,antipodalEndOffset:r<a?"H-alpha":"(2k-1)alpha+w"});
   }
  }
 }
 return {status:"PASS_EXACT",modules,representatives,targetCells,targetEvaluations,residueCells,statesChecked,fenwickQueries,examples};
}
console.log(JSON.stringify(verify()));
