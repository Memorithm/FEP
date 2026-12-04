"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
 const mod=(a,b)=>(a%b+b)%b,add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,n)=>a.map(x=>x*n);
 const U=[1n,0n,0n],V=[0n,1n,0n],C=n=>[0n,0n,BigInt(n)],tri=[[0n,0n,1n],[1n,0n,1n],[0n,2n,1n]];
 const dot=(l,p)=>l.reduce((s,x,i)=>s+x*p[i],0n);
 const norm=p=>{const d=gcd(gcd(p[0],p[1]),p[2]);check(d>0n&&p[2]!==0n,"finite");return mul(p,p[2]<0n?-1n:1n).map(x=>x/d)};
 const same=(a,b)=>a.every((x,i)=>x===b[i]);
 function clip(poly,line,side){
  const out=[],push=p=>{if(!out.length||!same(out.at(-1),p))out.push(p)};
  for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],a=side*dot(line,p),b=side*dot(line,q);if(a>=0n)push(p);if(a*b<0n)push(norm(sub(mul(p,dot(line,q)),mul(q,dot(line,p)))))}
  if(out.length>1&&same(out[0],out.at(-1)))out.pop();check(out.length>=3,"polygon");return out;
 }
 let lineChecks=0,cells=0,arcChecks=0,transitions=0,largeKChecks=0,oracleChecks=0;
 const results=[];
 for(const [R,T,kMin] of [[2,7,3],[3,11,3],[4,15,5]]){
 const kMax=T+2,rad=R+1;
 const states=[];for(let a=0;a<=R;a++)for(let b=a;b<=R;b++)for(let c=0;c<=R;c++)for(let d=c;d<=R;d++)states.push([a,b,c,d]);
 const key=f=>f.reduce((s,x)=>s*rad+x,0),good=f=>f[0]<=f[1]&&f[2]<=f[3]&&f.every(x=>x<=R);
 const offsets=(i,f)=>[add(mul(U,-1n),C(i-2*f[0])),add(V,C(i-2*f[1])),add(U,C(-i+2*f[2])),add(mul(V,-1n),C(-i+2*f[3]))];
 const rows=[];
 for(let k=kMin;k<=kMax;k++){
  const H=add(add(U,V),C(2*k)),lines=new Map();
  function line(a,n=0){
   lineChecks++;const vs=tri.map(p=>dot(a,p));
   if(k===kMax&&n){check(vs.every(x=>BigInt(n)*x>=0n)&&vs.some(x=>BigInt(n)*x>0n),"uniform comparison");largeKChecks++}
   const d=gcd(gcd(a[0],a[1]),a[2]);if(!d)return;
   a=a.map(x=>x/d);if(a.find(x=>x!==0n)<0n)a=mul(a,-1n);
   if(vs.some(x=>x<0n)&&vs.some(x=>x>0n))lines.set(a.join(","),a)
  }
  for(let i=0;i<T;i++)for(const f of states){
   if(f.some(x=>x>i))continue;
   const p=offsets(i,f);
   for(const a of p)for(let n=-T;n<=T;n++)line(add(a,mul(H,BigInt(n))),n);
   for(let j=0;j<4;j++)for(let l=0;l<j;l++)for(let n=-T;n<=T;n++)line(add(sub(p[j],p[l]),mul(H,BigInt(n))),n);
  }
  let polys=[tri];for(const l of lines.values()){const out=[];for(const p of polys){const v=p.map(x=>dot(l,x));if(v.some(x=>x<0n)&&v.some(x=>x>0n))out.push(clip(p,l,1n),clip(p,l,-1n));else out.push(p)}polys=out}
  let maxLive=0,terminalLive=0,signatures=new Map();
  for(const poly of polys){
   const p=norm(poly.reduce(add,[0n,0n,0n]));check(p[0]>0n&&p[1]>0n&&2n*p[0]+p[1]<2n*p[2],"interior");for(const l of lines.values())check(dot(l,p)!==0n,"interior line");
   const h=dot(H,p),D=2n*h;let cur=new Map([[0,[0,0,0,0]]]),hist=[1];
   const arc=start=>{const x=mod(start,D),y=x+h;return y<=D?[[x,y]]:[[x,D],[0n,y-D]]};
   for(let i=0;i<T;i++){
    const next=new Map();
    for(const f of cur.values()){
     const b=offsets(i,f).map(x=>dot(x,p)),q=[b[0],b[1]-h,b[2],b[3]+h],local=new Set();
     const cuts=[...new Set([0n,D,...q.flatMap(x=>[mod(x,D),mod(x+h,D)])])].sort((a,b)=>a<b?-1:a>b?1:0);
     for(let j=1;j<cuts.length;j++){const target=cuts[j]+cuts[j-1];const g=f.map((x,l)=>x+Number((mod(target-2n*q[l],2n*D)<2n*h)!==(l<2)));arcChecks++;if(good(g)){next.set(key(g),g);local.add(key(g));transitions++}}
     // Independent check by intersecting the required open semicircles.
     for(let mask=0;mask<16;mask++){
      const g=f.map((x,j)=>x+((mask>>j)&1));if(!good(g))continue;
      let intervals=[[0n,D]];
      for(let j=0;j<4;j++){
       const plus=(j<2)===((mask&(1<<j))===0),allowed=arc(plus?q[j]:q[j]-h),out=[];
       for(const [a,b] of intervals)for(const [c,d] of allowed){const l=a>c?a:c,r=b<d?b:d;if(l<r)out.push([l,r])}
       intervals=out;
      }
      check(local.has(key(g))===(intervals.length>0),"independent transition oracle");oracleChecks++;
     }
    }
    cur=next;hist.push(cur.size);maxLive=Math.max(maxLive,cur.size);
   }
   check(cur.size===0,`terminal obstruction R=${R}, k=${k}`);
   terminalLive+=cur.size;const sig=hist.join(",");signatures.set(sig,(signatures.get(sig)||0)+1);cells++;
  }
  rows.push({k,lines:lines.size,cells:polys.length,maxLive,terminalLive,signatures:[...signatures].map(([hist,cells])=>({hist,cells}))});
 }
 results.push({R,T,kMin,kMax,rows});
 }
 return{status:"PASS_EXACT",lineChecks,cells,arcChecks,transitions,largeKChecks,oracleChecks,results}
}
console.log(JSON.stringify(verify()));
