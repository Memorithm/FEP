"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const mod=(a,b)=>(a%b+b)%b, a0=16n*A,a1=16n*B,a=(a0+a1)/2n;
 let normalizations=0,appendChecks=0,openCells=0,pointChecks=0,distinctIdempotents=0,coincidentSuffixes=0;
 function engine(m){
  const D=16n*BigInt(m)*Q,H=D/2n,s=2n*a,k=H/s,r=H-k*s,w=r<s-r?r:s-r,cache=new Map();
  function cut(j,h){
   const key=j+":"+h;if(cache.has(key))return cache.get(key);
   const v0=BigInt(j)*a0+BigInt(h)*H,v1=BigInt(j)*a1+BigInt(h)*H,l=mod(v0,D),u=mod(v1,D);
   check(v0-l===v1-u,"stable circle quotient");
   const c={j,h,l,u,v:(l+u)/2n};cache.set(key,c);return c;
  }
  function ordered(cs){
   const map=new Map(cs.map(c=>[c.j+":"+c.h,c]));map.set("0:0",cut(0,0));
   const ar=[...map.values()].sort((x,y)=>x.v<y.v?-1:x.v>y.v?1:0);
   check(ar[0].j===0&&ar[0].h===0,"anchor");
   for(let i=1;i<ar.length;i++)check(ar[i-1].l<ar[i].l&&ar[i-1].u<ar[i].u,"stable cut order");
   return ar;
  }
  const step=(t,z,b)=>{const r=mod(BigInt(b-z)*a-t,D);return z+(r===0n||r===H?0:r<H?1:-1)};
  function make(cs,ev){
   const cuts=ordered(cs),entries=cuts.map((c,i)=>{
    const u=cuts[i+1]?.v??D,t=(c.v+u)/2n;check(c.v<t&&t<u,"interior");
    openCells++;const right=ev(t);
    const point=c.h===0?ev(c.v):null;if(c.h===0)pointChecks++;
    return {...c,right,point};
   });
   const kept=entries.filter((c,i)=>i===0||entries[(i+entries.length-1)%entries.length].right!==c.right||(c.h===0&&c.point!==c.right));
   const key=JSON.stringify(kept.map(c=>[c.j,c.h,c.right,c.point]));
   normalizations++;return{entries:kept,key};
  }
  function direct(word){
   const cuts=[cut(0,0)];
   for(let i=0;i<word.length;i++)for(let v=-i;v<=i;v++)for(let h=0;h<=1;h++)cuts.push(cut(word[i]-v,h));
   return make(cuts,t=>{let z=0;for(const b of word)z=step(t,z,b);return z});
  }
  function value(F,t){
   let l=0,u=F.entries.length;
   while(l+1<u){const mid=(l+u)>>1;if(F.entries[mid].v<=t)l=mid;else u=mid}
   const e=F.entries[l];return e.v===t&&e.point!==null?e.point:e.right;
  }
  function append(F,b){
   const cuts=[...F.entries];
   for(let i=0;i<F.entries.length;i++){
    const c=F.entries[i],u=F.entries[i+1]?.v??D;
    for(let h=0;h<=1;h++){const x=cut(b-c.right,h);if(c.v<x.v&&x.v<u)cuts.push(x)}
   }
   return make(cuts,t=>step(t,value(F,t),b));
  }
  // Chain filter computed from canonical partition (not word syntax).
  function bound(F,remaining=null){
   const cs=new Map();
   const add=(j,h)=>{
    const n0=BigInt(j)*a0+BigInt(h)*H,n1=BigInt(j)*a1+BigInt(h)*H,l=mod(n0,2n*a0),u=mod(n1,2n*a1);
    check((n0-l)/(2n*a0)===(n1-u)/(2n*a1),"stable residue");
    const v=(l+u)/2n;if(cs.has(v)){const old=cs.get(v);check(old.l===l&&old.u===u,"coincident residue")}else cs.set(v,{l,u,v});
   };
   add(0,0);add(0,1);add(0,-1);
   // Lift canonical circle cuts into [-H,H), adjusting by +/- 1.
   for(const c of F.entries){const n0=BigInt(c.j)*a0+BigInt(c.h)*H,n1=BigInt(c.j)*a1+BigInt(c.h)*H;
    const q0=(n0+H-mod(n0+H,D))/D,q1=(n1+H-mod(n1+H,D))/D;check(q0===q1,"stable lift");
    add(c.j,c.h-2*Number(q0));
   }
   cs.set(s,{v:s,l:2n*a0,u:2n*a1});
   const ar=[...cs.values()].sort((x,y)=>x.v<y.v?-1:x.v>y.v?1:0);
   let lo=0n,hi=0n;
   for(let i=1;i<ar.length;i++){
    const l=ar[i-1],u=ar[i];check(l.l<u.l&&l.u<u.u,"residue order");const rho=(l.v+u.v)/2n,st=[];
    for(let j=-Number(k)-2;j<=Number(k)+2;j++){const t=BigInt(j)*s+rho;if(t<=-H||t>=H)continue;st.push({z:2*j+value(F,mod(t,D)),y:2*j+(t<0n?m:-m)})}
    const feasible=st.map(x=>remaining===null||Math.abs(x.y-x.z)<=remaining);
    const dp=st.map((_,i)=>feasible[i]?1:0);let best=0;
    for(let j=0;j<st.length;j++){if(j)check(st[j-1].z<=st[j].z,"order");if(!feasible[j])continue;for(let i=0;i<j;i++)if(feasible[i]&&(st[i].z<st[j].z&&st[i].y<=st[j].y||st[i].z===st[j].z&&st[i].y===st[j].y))dp[j]=Math.max(dp[j],dp[i]+1);best=Math.max(best,dp[j])}
    lo+=BigInt(st.length-best)*(u.l-l.l);hi+=BigInt(st.length-best)*(u.u-l.u);
   }
   check((lo<H)===(hi<H),"classification stable");return{lo,hi,allowed:lo<H&&hi<H};
  }
  function generic(F){return JSON.stringify(F.entries.filter((c,i)=>i===0||F.entries[(i+F.entries.length-1)%F.entries.length].right!==c.right).map(c=>[c.j,c.h,c.right]));}
  function error(F){const cuts=ordered([...F.entries,cut(0,1)]);let lo=0n,hi=0n;for(let i=0;i<cuts.length;i++){const c=cuts[i],u=cuts[i+1]??{v:D,l:D,u:D},t=(c.v+u.v)/2n;if(value(F,t)!==(t<H?-m:m)){lo+=u.l-c.l;hi+=u.u-c.u}}return {lo,hi};}
  return{D,H,direct,append,value,bound,cut,generic,error};
 }

 const rows=[];
 let equivalenceChecks=0,horizonChecks=0,finiteDifferencePairs=0;
 for(const m of [5,7]){
  const E=engine(m),root=E.direct([]),b=Number(E.H/a),alphabet=[-b-1,-b,-1,0,1,b,b+1],limit=m+2;
  for(const finiteHorizon of [false,true]){
   let frontier=[{F:root,w:[]}],seen=new Map([[E.generic(root),{F:root,w:[]}]]),depths=[],bestError=E.D,bestWord=[];
   for(let L=1;L<=limit;L++){
    let next=[],tested=0,pruned=0,duplicates=0,complete=0,horizonPruned=0;
    for(const {F,w} of frontier)for(const c of alphabet){
     const G=E.append(F,c),word=[...w,c];tested++;
     const basic=E.bound(G),e=E.error(G);
     check(basic.lo<=e.lo&&basic.hi<=e.hi,"basic lower bound");
     check((e.lo<E.H)===(e.hi<E.H),"stable error");
     if(e.lo<bestError){bestError=e.lo;bestWord=word}
     if(e.lo<E.H)complete++;
     if(!basic.allowed){pruned++;continue}
     if(finiteHorizon){
      const h=E.bound(G,limit-L);
      check(h.lo>=basic.lo&&h.hi>=basic.hi&&h.lo<=e.lo&&h.hi<=e.hi,"horizon lower bound");
      horizonChecks++;
      if(!h.allowed){horizonPruned++;continue}
     }
     const key=E.generic(G);
     if(seen.has(key)){duplicates++;const prev=seen.get(key);if(prev.F.key!==G.key){
      finiteDifferencePairs++;
      if(finiteDifferencePairs<=64){for(const x of alphabet){check(E.generic(E.append(prev.F,x))===E.generic(E.append(G,x)),"generic right congruence");equivalenceChecks++}}
     }continue}
     const item={F:G,w:word};seen.set(key,item);next.push(item);
    }
    depths.push({L,tested,pruned,horizonPruned,duplicates,newStates:next.length,improving:complete});
    frontier=next;if(!frontier.length)break;
   }
   check(depths.every(x=>x.improving===0),"no improvement in bounded search");
   rows.push({m,alphabet,limit,finiteHorizon,depths,seen:seen.size,bestError: bestError===E.D?"1":bestError===E.H?"1/2":"certified above 1/2",bestWord});
  }
 }
 return {status:"PASS_EXACT",rows,normalizations,openCells,pointChecks,equivalenceChecks,horizonChecks,finiteDifferencePairs};
}
console.log(JSON.stringify(verify()));
