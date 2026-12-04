"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const A=3183098861837906n,B=A+1n,P=10n**16n,S=10n**30n,N=5n*P;
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<P*S&&lo*B>P*S,"Machin bounds");
 const den=[8n*B,8n*A],Q=[4n*N,4n*N],zero=[0n,0n];
 const add=(a,b)=>a.map((x,j)=>x+b[j]),sub=(a,b)=>a.map((x,j)=>x-b[j]),mul=(a,n)=>a.map(x=>x*BigInt(n));
 const int=n=>mul(den,n),mod=(x,d)=>(x%d+d)%d;
 let signs=0,arcs=0,statesChecked=0,transitions=0,oracleChecks=0;
 function cmp(a,b){const x=sub(a,b);signs++;check(!(x[0]<0n&&x[1]>0n||x[0]>0n&&x[1]<0n),"unstable affine order");const v=x[0]||x[1];return v<0n?-1:v>0n?1:0}
 function sort(a){for(let i=1;i<a.length;i++){let j=i,x=a[i];while(j>0&&cmp(a[j-1],x)>0){a[j]=a[j-1];j--}a[j]=x}return a}
 const unique=a=>sort(a).filter((x,i)=>!i||cmp(x,a[i-1])!==0);
 const D=mul(Q,2),k=3,d=5,eta=sub(int(8),Q);
 check(cmp(Q,int(6))>0&&cmp(Q,int(8))<0&&cmp(eta,int(1))<0&&cmp(eta,zero)>0,"module");
 function reduced(a){const r=a.map((x,j)=>mod(x,D[j]));check((a[0]-r[0])/D[0]===(a[1]-r[1])/D[1],"stable modulo");return r}
 function half(a){check(a.every(x=>x%2n===0n),"half exact");return a.map(x=>x/2n)}
 function chambers(L){
  const nMax=2+Math.ceil((4*k+2*L+2)/6),zMax=2*k+L+nMax*4+2,cs=[zero,eta];
  for(let n=-nMax;n<=nMax;n++)for(let z=-zMax;z<=zMax;z++){
   const u=add(int(z),half(mul(Q,n)));
   if(cmp(u,zero)>0&&cmp(u,eta)<0)cs.push(u);
  }
  return unique(cs);
 }
 function run(R,u){
  const L=d+2*R,n=k+1,rad=R+1,vec=[];
  function generate(a){if(a.length===n){vec.push(a);return}for(let e=a.at(-1)??0;e<=R;e++)generate([...a,e])}
  generate([]);const key=a=>a.reduce((s,e)=>s*rad+e,0),ids=new Map(vec.map((a,i)=>[key(a),i])),sz=vec.length;
  check(Number.isSafeInteger(sz*sz),"state key");
  const allR=ids.get(key(Array(n).fill(R)));
  let cur=new Set([0]),hist=[1],peak=1;
  for(let i=0;i<L;i++){
   const l=Math.max(0,i-d-R),h=Math.min(i,R),nextL=Math.max(0,i+1-d-R),nextH=Math.min(i+1,R);
   const ps=[[],[]],cuts=[zero,D];
   for(let J=l;J<=k+h;J++){
    ps[0][J]=sub(int(i-2*J),u);ps[1][J]=add(int(-i+2*J),u);
    for(const side of [0,1]){const p=ps[side][J];cuts.push(reduced(p),reduced(add(p,Q)))}
   }
   const cs=unique(cuts),patterns=[];
   for(let a=1;a<cs.length;a++){
    const t=add(cs[a-1],cs[a]),errs=[[],[]];
    for(let J=l;J<=k+h;J++)for(const side of [0,1]){
     const p=ps[side][J],r=sub(t,mul(p,2)),twoD=mul(D,2),twoQ=mul(Q,2),z=r.map((x,j)=>mod(x,twoD[j]));
     check((r[0]-z[0])/twoD[0]===(r[1]-z[1])/twoD[1],"stable target reduction");
     const s=cmp(z,twoQ);check(s!==0&&cmp(z,zero)>0,"open target");
     errs[side][J]=Number((s<0)!==(side===0));
    }
    const maps=[new Int32Array(sz).fill(-1),new Int32Array(sz).fill(-1)];
    for(let j=0;j<sz;j++){
     const a=vec[j];if(a[0]<l||a.at(-1)>h)continue;
     for(const side of [0,1]){
      const b=a.map((e,j)=>e+errs[side][j+e]);
      if(b[0]<nextL||b.at(-1)>nextH||b.some((e,j)=>j>0&&e<b[j-1]))continue;
      maps[side][j]=ids.get(key(b));check(maps[side][j]>=0,"successor id");
     }
    }
    patterns.push(maps);arcs++;
   }
   const next=new Set();
   for(const s of cur){const a=Math.floor(s/sz),b=s%sz;statesChecked++;
    for(const [x,y] of patterns){const j=x[a],l=y[b];if(j<0||l<0)continue;next.add(j*sz+l);transitions++}
   }
   if(cur.size){
    const s=cur.values().next().value,f=[vec[Math.floor(s/sz)],vec[s%sz]],coords=f.flatMap((a,side)=>a.map((e,j)=>ps[side][j+e]));
    const cs=unique([zero,D,...coords.flatMap(p=>[reduced(p),reduced(add(p,Q))])]),direct=new Set(),fast=new Set();
    for(let j=1;j<cs.length;j++){
     const t=add(cs[j-1],cs[j]),g=coords.map((p,j)=>{
      const r=sub(t,mul(p,2)),z=r.map((x,j)=>mod(x,2n*D[j]));return f[Math.floor(j/n)][j%n]+Number((cmp(z,mul(Q,2))<0)!==(j<n))
     });
     const a=g.slice(0,n),b=g.slice(n);
     if([a,b].some(x=>x[0]<nextL||x.at(-1)>nextH||x.some((e,j)=>j>0&&e<x[j-1])))continue;
     direct.add(ids.get(key(a))*sz+ids.get(key(b)));
    }
    for(const [a,b] of patterns){const x=a[Math.floor(s/sz)],y=b[s%sz];if(x>=0&&y>=0)fast.add(x*sz+y)}
    check(direct.size===fast.size&&[...direct].every(x=>fast.has(x)),"direct local oracle");oracleChecks++;
   }
   cur=next;hist.push(cur.size);peak=Math.max(peak,cur.size);if(!cur.size)break;
  }
  check(cur.size===0||hist.length===L+1&&cur.size===1&&cur.has(allR*sz+allR),"terminal state");
  return {peak,hist,reachable:cur.has(allR*sz+allR),terminal:cur.size};
 }
 const rows=[];
 for(const R of [4,5,6,7,8]){
  const L=d+2*R,cuts=chambers(L),regions=[];
  for(let j=1;j<cuts.length;j++){
   const u=half(add(cuts[j-1],cuts[j])),result=run(R,u);
   const repr=x=>x.map((v,j)=>({numerator:v.toString(),denominator:den[j].toString()}));
   regions.push({left:repr(cuts[j-1]),right:repr(cuts[j]),...result});
  }
  rows.push({R,L,chambers:regions.length,reachableChambers:regions.filter(r=>r.reachable).length,regions});
 }
 return {status:"PASS_EXACT",signs,arcs,statesChecked,transitions,oracleChecks,rows};
}
console.log(JSON.stringify(verify()));
