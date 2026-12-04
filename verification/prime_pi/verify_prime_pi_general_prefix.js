"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const mod=(a,b)=>(a%b+b)%b, min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y;
 const a0=16n*A,a1=16n*B,a=(a0+a1)/2n;
 let prefixes=0,residueCells=0,statesChecked=0,monotoneExtensions=0,actualChecks=0,partitionCrossChecks=0;
 const summaries=[];
 function engine(m){
  const D=16n*BigInt(m)*Q,H=D/2n,s=2n*a,k=H/s,r=H-k*s,w=min(r,s-r);
  check(H/(2n*a0)===k&&H/(2n*a1)===k,"k stable");
  const point=(j,h)=>{
    const l=BigInt(j)*a0+BigInt(h)*H,u=BigInt(j)*a1+BigInt(h)*H;
    const rl=mod(l,2n*a0),ru=mod(u,2n*a1),q=(l-rl)/(2n*a0);
    check(q===(u-ru)/(2n*a1),"stable residue quotient");
    return {j:BigInt(j)-2n*q,h:BigInt(h),l:rl,u:ru,v:(rl+ru)/2n};
  };
  const blank={j:0n,h:0n,l:0n,u:0n,v:0n};
  const end={j:2n,h:0n,l:2n*a0,u:2n*a1,v:s};
  const fixed=[blank,end,point(0,1),point(0,-1)];
  const normTarget=b=>{
    const v0=BigInt(b)*a0,v1=BigInt(b)*a1;
    const q0=(v0+H-mod(v0+H,D))/D,q1=(v1+H-mod(v1+H,D))/D;
    check(q0===q1,"stable target quotient");
    return q0;
  };
  const clip=x=>max(0n,min(w,x));
  const beta=b=>{const t=mod(BigInt(b)*a,D);return min(t,D-t)};
  function bound(word, cross=false){
   const cuts=[...fixed];
   for(let i=0;i<word.length;i++){
    const b=word[i],turn=normTarget(b);
    // |q-beta| < 2H+i*alpha; use both endpoint scales.
    const nMax=3+Number((BigInt(i)*a1)/H);
    for(let n=-nMax;n<=nMax;n++)cuts.push(point(b-(i%2),Number(BigInt(n)-2n*turn)));
   }
   cuts.sort((x,y)=>x.v<y.v?-1:x.v>y.v?1:0);
   const rc=[];
   for(const c of cuts){
    if(rc.length&&c.v===rc.at(-1).v){check(c.l===rc.at(-1).l&&c.u===rc.at(-1).u,"stable coincident cut");continue}
    if(rc.length)check(c.l>rc.at(-1).l&&c.u>rc.at(-1).u,"stable residue order");
    rc.push(c)
   }
   check(rc[0].v===0n&&rc.at(-1).v===s,"residue range");
   let lo=0n,hi=0n,err=0n,actualLo=0n,actualHi=0n;
   const targets=word.map(b=>BigInt(b)*a);
   for(let i=1;i<rc.length;i++){
    const l=rc[i-1],u=rc[i],rho=(l.v+u.v)/2n;
    check(l.v<rho&&rho<u.v,"interior");
    const st=[];
    for(let j=-Number(k)-2;j<=Number(k)+2;j++){
     const t=BigInt(j)*s+rho;if(t<=-H||t>=H)continue;
     const g=t<0n?1:-1;let z=0;
     for(const b of targets){const diff=mod(b-t-BigInt(z)*a,D);check(diff!==0n&&diff!==H,"generic sign");z+=diff<H?1:-1}
     st.push({z:2*j+z,y:2*j+m*g,ok:z===m*g});
    }
    const size=8*m+20,offset=4*m+10,bit=new Int32Array(size+1);let best=0;
    for(let j=0;j<st.length;){if(j)check(st[j-1].z<st[j].z,"prefix order");
     let end=j+1;while(end<st.length&&st[end].z===st[j].z)end++;
     const counts=new Map();for(let h=j;h<end;h++)counts.set(st[h].y,(counts.get(st[h].y)||0)+1);
     const updates=[];for(const [y,n] of counts){let ix=y+offset,v=0;check(ix>0&&ix<=size,"index");for(let h=ix;h>0;h-=h&-h)v=max(v,bit[h]);v+=n;best=max(best,v);updates.push([ix,v])}
     for(const [ix,v] of updates)for(let h=ix;h<=size;h+=h&-h)bit[h]=max(bit[h],v);j=end;
    }
    if(cross){
     const dp=st.map(()=>1);let b=0;
     for(let j=0;j<st.length;j++){for(let i=0;i<j;i++)if(st[i].z<st[j].z&&st[i].y<=st[j].y||st[i].z===st[j].z&&st[i].y===st[j].y)dp[j]=max(dp[j],dp[i]+1);b=max(b,dp[j])}
     check(b===best,"quadratic oracle");partitionCrossChecks++;
    }
    const n=BigInt(st.length-best),bad=BigInt(st.filter(x=>!x.ok).length);
    lo+=n*(u.l-l.l);hi+=n*(u.u-l.u);err+=n*(u.v-l.v);
    actualLo+=bad*(u.l-l.l);actualHi+=bad*(u.u-l.u);
    statesChecked+=st.length;residueCells++;
   }
   check(lo+hi===2n*err&&lo<=actualLo&&hi<=actualHi,"lower bound against actual prefix");
   prefixes++;actualChecks++;
   return {lo,hi,err,excluded:lo>=H&&hi>=H,allowed:lo<H&&hi<H};
  }
  return {bound,H,alpha:a,s,k,r,w,beta,clip};
 }
 for(const m of [5,7,11,13,17,19,23,29,31]){
  const E=engine(m),H=E.H,counts={m,firstTargets:0,firstAllowed:0,pairs:0,firstExcludedPairs:0,secondExcludedPairs:0,pairsAllowed:0,uncertain:0,strictStrengthening:0,examples:[]};
  const base=E.bound([],true);
  for(let b=0;b<=32;b++){
   const one=E.bound([b],true);
   const beta=E.beta(b),expected=H-E.w+E.clip(beta)-E.clip(beta-E.k*E.s);
   check(one.err===expected&&one.lo>=base.lo&&one.hi>=base.hi,"first formula and monotone");monotoneExtensions++;
   counts.firstTargets++;if(one.allowed)counts.firstAllowed++;
   for(let c=-32;c<=32;c++){
    const two=E.bound([b,c],b<=2&&Math.abs(c)<=2);counts.pairs++;
    check(two.lo>=one.lo&&two.hi>=one.hi,"prefix monotonicity");monotoneExtensions++;
    if(one.excluded)counts.firstExcludedPairs++;
    else if(two.excluded)counts.secondExcludedPairs++;
    else if(two.allowed){counts.pairsAllowed++;if(counts.examples.length<3)counts.examples.push([b,c])}
    else counts.uncertain++;
    if(two.lo>one.lo&&two.hi>one.hi)counts.strictStrengthening++;
   }
  }
  let seed=87341+m;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
  for(let j=0;j<64;j++){
   let word=[],old=base;
   for(let i=0;i<8;i++){
    word.push(rnd(65)-32);
    const v=E.bound(word,j<4);
    check(v.lo>=old.lo&&v.hi>=old.hi,"monotone arbitrary prefix");monotoneExtensions++;
    old=v;
   }
  }
  check(counts.pairs===counts.firstExcludedPairs+counts.secondExcludedPairs+counts.pairsAllowed+counts.uncertain,"classification");
  summaries.push(counts);
 }
 return{status:"PASS_EXACT",prefixes,residueCells,statesChecked,monotoneExtensions,actualChecks,partitionCrossChecks,summaries};
}
console.log(JSON.stringify(verify()));
