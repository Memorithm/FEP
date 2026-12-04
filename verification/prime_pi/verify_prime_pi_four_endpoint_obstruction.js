"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a;};
 const mod=(a,b)=>(a%b+b)%b;
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,n)=>a.map(x=>x*n);
 const U=[1n,0n,0n],V=[0n,1n,0n],C=n=>[0n,0n,BigInt(n)];
 const flags=st=>Array.from({length:4},(_,j)=>(st>>j)&1);
 const good=f=>f[0]<=f[1]&&f[2]<=f[3]&&f.every(x=>x<=1);
 const bits=f=>f.reduce((s,x,j)=>s+(x<<j),0);
 const show=st=>flags(st).join("");
 const base=(i,f)=>[add(mul(U,-1n),C(i-2*f[0])),add(V,C(i-2*f[1])),add(U,C(-i+2*f[2])),add(mul(V,-1n),C(-i+2*f[3]))];
 const triangle=[[0n,0n,1n],[1n,0n,1n],[0n,2n,1n]];
 const evalLine=(l,p)=>l.reduce((s,x,i)=>s+x*p[i],0n);
 const regimes=[
  {name:"u>v",point:[4n,2n,8n],expected:[["0000"],["0000","0100","0001","1111"],["1100","0101","1101","0011","0111"],["1111"],[]]},
  {name:"u<v<1",point:[2n,4n,8n],expected:[["0000"],["0000","1101","0111","1111"],["0101","1101","0111"],["1111"],[]]},
  {name:"v>1",point:[1n,10n,8n],expected:[["0000"],["0000","1101","0111","1111"],["0101","1101","0111","1111"],["1111"],[]]}
 ];
 let lineChecks=0,cells=0,checks=0,transitions=0,oracleChecks=0,reachableStates=0,largeKChecks=0;
 const profiles=[];
 for(const k of [3,4,5]){
  const H=add(add(U,V),C(2*k)),lines=new Map();
  function line(a){
   lineChecks++;
   const d=gcd(gcd(a[0],a[1]),a[2]);if(!d)return;
   a=a.map(x=>x/d);if(a.find(x=>x!==0n)<0n)a=mul(a,-1n);
   const v=triangle.map(p=>evalLine(a,p));
   if(v.some(x=>x<0n)&&v.some(x=>x>0n))lines.set(a.join(","),a);
  }
  for(let i=0;i<4;i++)for(let st=0;st<16;st++){
   const f=flags(st);if(!good(f)||(i===0&&st!==0))continue;
   const p=base(i,f);
   for(const a of p){
    line(a);
    // Each reduced endpoint offset is strictly between -5 and 5
    // on the open triangle. Check the bound at its vertices.
    const vals=triangle.map(x=>evalLine(a,x));
    check(vals.every(x=>x>=-5n&&x<=5n),"offset bound");
    if(k===5)largeKChecks++;
   }
   for(let j=0;j<4;j++)for(let h=0;h<j;h++)for(const n of [-1n,0n,1n]){
    line(add(sub(p[j],p[h]),mul(H,n)));
    if(k===5&&n!==0n){
     // H grows with k; signs of p[j]-p[h]+/-H are fixed for k>=5.
     const vals=triangle.map(x=>evalLine(add(sub(p[j],p[h]),mul(H,n)),x));
     check(vals.every(x=>n*x>=0n)&&vals.some(x=>n*x>0n),"uniform large-k comparison");
     largeKChecks++;
    }
   }
  }
  check([...lines.keys()].sort().join(";")==="0,1,-1;1,-1,0","complete interior arrangement");
  const rows=[];
  for(const reg of regimes){
   const p=reg.point;
   check(p[0]>0n&&p[1]>0n&&2n*p[0]+p[1]<2n*p[2],"interior triangle");
   for(const l of lines.values())check(evalLine(l,p)!==0n,"interior arrangement");
   const u=p[0],v=p[1],h=2n*BigInt(k)*p[2]+u+v,D=2n*h;
   let states=new Set([0]),hist=[["0000"]];
   // Independent oracle: intersect the four open target semicircles.
   const arc=start=>{const x=mod(start,D),y=x+h;return y<=D?[[x,y]]:[[x,D],[0n,y-D]]};
   for(let i=0;i<4;i++){
    const next=new Set();
    for(const st of states){
     reachableStates++;
     const f=flags(st),b=base(i,f).map(x=>evalLine(x,p));
     check(b.every(x=>abs(x)<5n*p[2]),"offset strict");
     const q=[b[0],b[1]-h,b[2],b[3]+h];
     const cuts=[...new Set([0n,D,...q.flatMap(x=>[mod(x,D),mod(x+h,D)])])].sort((a,b)=>a<b?-1:a>b?1:0);
     const local=new Set();
     for(let j=1;j<cuts.length;j++){
      const target=cuts[j]+cuts[j-1]; // twice the midpoint
      const f2=f.map((x,l)=>x+Number((mod(target-2n*q[l],2n*D)<2n*h)!==(l<2)));
      checks++;
      if(!good(f2))continue;local.add(bits(f2));next.add(bits(f2));transitions++;
     }
     for(let t=0;t<16;t++){
      const g=flags(t);
      if(!good(g)||g.some((x,j)=>x<f[j]))continue;
      let intervals=[[0n,D]];
      for(let j=0;j<4;j++){
       const plus=(j<2)===(g[j]===f[j]);
       const allowed=arc(plus?q[j]:q[j]-h);
       const newIntervals=[];
       for(const [a,b] of intervals)for(const [c,d] of allowed){
        const l=a>c?a:c,r=b<d?b:d;if(l<r)newIntervals.push([l,r]);
       }
       intervals=newIntervals;
      }
      check(local.has(t)===(intervals.length>0),"independent semicircle intersection");
      oracleChecks++;
     }
    }
    states=next;
    hist.push([...states].sort((a,b)=>a-b).map(show));
   }
   check(JSON.stringify(hist)===JSON.stringify(reg.expected),"complete endpoint automaton");
   check(states.size===0,"four endpoint obstruction");
   cells++;rows.push({region:reg.name,states:hist});
  }
  profiles.push({k,lines:[...lines.keys()].sort(),regions:rows});
 }
 return {status:"PASS_EXACT",lineChecks,cells,checks,transitions,oracleChecks,reachableStates,largeKChecks,profiles};
}
console.log(JSON.stringify(verify()));
