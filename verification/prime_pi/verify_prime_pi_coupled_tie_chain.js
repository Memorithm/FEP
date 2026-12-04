"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const A=3183098861837906n,B=A+1n,P=10n**16n,S=10n**30n,N=5n*P;
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<P*S&&lo*B>P*S,"Machin bounds");
 const den=[64n*B,64n*A],Q=[32n*N,32n*N],zero=[0n,0n];
 const add=(a,b)=>a.map((x,j)=>x+b[j]),sub=(a,b)=>a.map((x,j)=>x-b[j]),mul=(a,n)=>a.map(x=>x*BigInt(n));
 const int=n=>mul(den,n),mod=(x,d)=>(x%d+d)%d;
 let signs=0,arcs=0,localTransitions=0,pairTransitions=0,jointTransitions=0,localStates=0,pairStates=0,jointStates=0;
 function cmp(a,b){const x=sub(a,b);signs++;check(!(x[0]<0n&&x[1]>0n||x[0]>0n&&x[1]<0n),"unstable affine order");const v=x[0]||x[1];return v<0n?-1:v>0n?1:0}
 function sort(a){for(let i=1;i<a.length;i++){let j=i,x=a[i];while(j>0&&cmp(a[j-1],x)>0){a[j]=a[j-1];j--}a[j]=x}return a}
 const unique=a=>sort(a).filter((x,i)=>!i||cmp(x,a[i-1])!==0);
 function div(a,n){const d=BigInt(n);check(a.every(x=>x%d===0n),"exact scaling");return a.map(x=>x/d)}
 const D=mul(Q,2),eta=sub(int(8),Q),c=sub(int(1),div(mul(eta,3),4)),left=div(eta,2),right=eta;
 check(cmp(Q,int(7))>0&&cmp(Q,int(8))<0&&cmp(eta,int(1))<0&&cmp(eta,zero)>0,"module");
 check(cmp(add(left,c),eta)>0&&cmp(add(right,c),sub(int(2),eta))<0,"tie chain domain");
 function reduced(a,period=D){const r=a.map((x,j)=>mod(x,period[j]));check((a[0]-r[0])/period[0]===(a[1]-r[1])/period[1],"stable modulo");return r}
 const R=7,d=5,L=19,rad=R+1,V=rad**4,goal=V-1,goalPair=goal*V+goal,goalJoint=goalPair*V+goal;
 check(Number.isSafeInteger(V**3),"state key exact");
 // All possible cuts along rho=u+c: same-slope comparisons are constant;
 // opposite slopes or passage through zero have these affine forms.
 const cs=[left,right];
 for(let n=-12;n<=12;n++)for(let z=-80;z<=80;z++)for(let t=-2;t<=2;t++){
  const u=add(add(int(z),div(mul(Q,n),2)),div(mul(c,t),2));
  if(cmp(u,left)>0&&cmp(u,right)<0)cs.push(u);
 }
 const cuts=unique(cs),sets=[[0,1,2,3],[4,5,6,7],[0,1,2,7],[0,1,6,7],[0,5,6,7]];
 const vec=Array.from({length:V},(_,j)=>Array.from({length:4},(_,i)=>Math.floor(j/rad**(3-i))%rad)),key=a=>a.reduce((s,e)=>s*rad+e,0);
 function run(u){
  const rho=add(u,c),G=[
   {p:[0,-2,-4,-6].map(j=>add(mul(u,-1),int(j))),sg:[1,1,1,1],mon:true},
   {p:[0,2,4,6].map(j=>add(u,int(j))),sg:[-1,-1,-1,-1],mon:true},
   ...sets.map(a=>({p:a.map(j=>add(rho,int(2*(j-4)))),sg:a.map(j=>j<4?1:-1),base:a.map(j=>2*(j-4)),mon:false}))
  ];
  const layers=[];let cur=G.map(()=>new Set([0]));
  for(let i=0;i<L;i++){
   const l=Math.max(0,i-d-R),h=Math.min(i,R),nl=Math.max(0,i+1-d-R),nh=Math.min(i+1,R);
   const pos=G.map(g=>g.p.map((p,j)=>Array.from({length:h+1},(_,e)=>add(p,int(g.sg[j]*(i-2*e))))));
   const cs=[zero,D];for(const g of pos)for(const a of g)for(let e=l;e<=h;e++)cs.push(reduced(a[e]),reduced(add(a[e],Q)));
   const ordered=unique(cs),maps=[];
   for(let a=1;a<ordered.length;a++){
    const t=add(ordered[a],ordered[a-1]),twoD=mul(D,2),twoQ=mul(Q,2);
    const es=pos.map((g,z)=>g.map((p,j)=>p.map((x,e)=>{
     if(e<l)return 0;const r=reduced(sub(t,mul(x,2)),twoD);
     check(cmp(r,zero)>0&&cmp(r,twoQ)!==0,"open target");
     return Number((cmp(r,twoQ)<0)!==(G[z].sg[j]===1));
    })));
    maps.push(G.map((g,z)=>{
     const m=new Int32Array(V).fill(-1);
     for(const s of cur[z]){
      const e=vec[s],f=e.map((x,j)=>x+es[z][j][x]);if(f.some(x=>x<nl||x>nh))continue;
      if(g.mon&&f.some((x,j)=>j>0&&x<f[j-1]))continue;
      if(!g.mon&&f.some((x,j)=>j>0&&g.base[j]+g.sg[j]*(i+1-2*x)<g.base[j-1]+g.sg[j-1]*(i+1-2*f[j-1])))continue;
      m[s]=key(f);
     }return m;
    }));
    arcs++;
   }
   layers.push({maps,cur});
   cur=cur.map((S,z)=>{let out=new Set();for(const s of S){localStates++;for(const p of maps)if(p[z][s]>=0){out.add(p[z][s]);localTransitions++}}return out});
  }
  check(cur.every(s=>s.size===0||s.size===1&&s.has(goal)),"local terminal");
  let viable=G.map((_,z)=>new Set(cur[z]));
  for(let i=L-1;i>=0;i--){
   const a=layers[i];a.viable=viable;
   viable=a.cur.map((S,z)=>{let out=new Set();for(const s of S)if(a.maps.some(p=>viable[z].has(p[z][s])))out.add(s);return out})
  }
  let pair=new Set([0]),pairHist=[1];
  for(let i=0;i<L;i++){
   const a=layers[i],out=new Set();a.pair=pair;
   for(const s of pair){pairStates++;const x=Math.floor(s/V),y=s%V;
    for(const p of a.maps){const xx=p[0][x],yy=p[1][y];if(a.viable[0].has(xx)&&a.viable[1].has(yy)){out.add(xx*V+yy);pairTransitions++}}
   }pair=out;pairHist.push(pair.size);
  }
  check(pair.size===1&&pair.has(goalPair),"majority pair reachable");
  let pv=new Set(pair);
  for(let i=L-1;i>=0;i--){
   const a=layers[i];a.pv=pv;const out=new Set();
   for(const s of a.pair){const x=Math.floor(s/V),y=s%V;if(a.maps.some(p=>p[0][x]>=0&&p[1][y]>=0&&pv.has(p[0][x]*V+p[1][y])))out.add(s)}pv=out
  }
  check(pv.has(0),"backward pair reachable");
  const results=[];
  for(let z=2;z<G.length;z++){
   let joint=new Set([0]),hist=[1],peak=1;
   for(let i=0;i<L;i++){
    const a=layers[i],next=new Set();
    for(const s of joint){jointStates++;const x=Math.floor(s/(V*V)),y=Math.floor(s/V)%V,w=s%V;
     for(const p of a.maps){const xx=p[0][x],yy=p[1][y],ww=p[z][w];if(xx>=0&&yy>=0&&a.pv.has(xx*V+yy)&&a.viable[z].has(ww)){next.add((xx*V+yy)*V+ww);jointTransitions++}}
    }joint=next;hist.push(joint.size);peak=Math.max(peak,joint.size);
   }
   check(joint.size===0||joint.size===1&&joint.has(goalJoint),"joint terminal");
   results.push({indices:sets[z-2].map(j=>j-4),reachable:joint.has(goalJoint),peak,hist});
  }
  check(!results[0].reachable&&!results[1].reachable,"pure side obstruction");
  return {pairHist,results};
 }
 const repr=x=>x.map((v,j)=>({numerator:v.toString(),denominator:den[j].toString()}));
 const regions=[];
 for(let j=1;j<cuts.length;j++){const u=div(add(cuts[j-1],cuts[j]),2);regions.push({left:repr(cuts[j-1]),right:repr(cuts[j]),...run(u)})}
 return {status:"PASS_EXACT",m:5,R,L,signs,arcs,localTransitions,pairTransitions,jointTransitions,localStates,pairStates,jointStates,regions};
}
console.log(JSON.stringify(verify()));
