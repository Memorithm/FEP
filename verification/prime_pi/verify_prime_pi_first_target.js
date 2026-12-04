"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const mod=(a,b)=>(a%b+b)%b, min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y;
 const sort=x=>[...x].sort((a,b)=>a<b?-1:a>b?1:0);
 let modules=0,representatives=0,targetCells=0,targetEvaluations=0,residueCells=0,statesChecked=0;
 const examples=[];
 for(let m=5;m<=64;m++){
  modules++;const D=16n*BigInt(m)*Q,H=D/2n;
  for(const a of [16n*A,8n*(A+B),16n*B]){
   representatives++;
   const s=2n*a,k=H/s,r=H-k*s,w=min(r,s-r);
   check(k>=3n&&k<=BigInt(m-2)&&0n<w&&w<a,"regime");
   const fixed=[0n,s,r,s-r];
   const constants=[-H,0n,H];
   const bc=new Set([0n,H]);
   for(const c of constants)for(const f of fixed){for(let b=mod(f-c,s);b<=H;b+=s)bc.add(b)}
   for(const b of [w,k*s,k*s+w])check(bc.has(b),"breakpoint");
   const betas=sort(bc),clip=x=>max(0n,min(w,x));
   function evalBeta(beta){
    const cuts=new Set(fixed);for(const c of constants)cuts.add(mod(beta+c,s));
    const rc=sort(cuts);let error=0n;
    for(let i=1;i<rc.length;i++){
     const l=rc[i-1],u=rc[i],rho=(l+u)/2n;check(l<rho&&rho<u,"interior");
     const st=[];for(let j=-Number(k)-2;j<=Number(k)+2;j++){
      const t=BigInt(j)*s+rho;if(t<=-H||t>=H)continue;
      const g=t<0n?1:-1,z=mod(beta-t,D);check(z!==0n&&z!==H,"generic");
      st.push({z:2*j+(z<H?1:-1),y:2*j+m*g});
     }
     const size=8*m+20,offset=4*m+10,bit=new Int32Array(size+1);let best=0;
     for(let j=0;j<st.length;){if(j)check(st[j-1].z<st[j].z,"order");let end=j+1;while(end<st.length&&st[end].z===st[j].z)end++;
      const counts=new Map();for(let h=j;h<end;h++)counts.set(st[h].y,(counts.get(st[h].y)||0)+1);
      const updates=[];for(const [y,n] of counts){let ix=y+offset,v=0;check(ix>0&&ix<=size,"index");for(let h=ix;h>0;h-=h&-h)v=max(v,bit[h]);v+=n;best=max(best,v);updates.push([ix,v])}
      for(const [ix,v] of updates)for(let h=ix;h<=size;h+=h&-h)bit[h]=max(bit[h],v);j=end;
     }
     error+=BigInt(st.length-best)*(u-l);statesChecked+=st.length;residueCells++;
    }
    check(error===H-w+clip(beta)-clip(beta-k*s),`first target formula m=${m}, beta=${beta}`);
    targetEvaluations++;
   }
   for(let j=0;j<betas.length;j++){evalBeta(betas[j]);if(j){const b=(betas[j]+betas[j-1])/2n;check(b>betas[j-1]&&b<betas[j],"midpoint");evalBeta(b);targetCells++}}
   if(a===8n*(A+B)&&[5,7,11,13,17,19,23,31,53,61].includes(m))examples.push({m,k:Number(k),nearerLower:r<a});
  }
 }
 return{status:"PASS_EXACT",modules,representatives,targetCells,targetEvaluations,residueCells,statesChecked,examples}
}
console.log(JSON.stringify(verify()));
