"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 // Form p*n+q*a; domain n>0, n/2<a<=n.
 const A=(p,q=0)=>[p,q],add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[0],-x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,n)=>x.map(v=>v*n),eq=(x,y)=>x.every((v,i)=>v===y[i]);
 const ge=x=>2*x[0]+x[1]>=0&&x[0]+x[1]>=0;
 const gt=x=>ge(x)&&x[0]+x[1]>0;
 const n=A(1),a=A(0,1),K=A(27),centers=[17,18,19,24,25,0,4,5,10,11,12],lengths=[a,...Array(10).fill(n)];
 const table=[
 [A(0),A(4),A(8),A(12),A(16,1)],
 [A(0,-1),A(4,1),A(8,1),A(12,1),A(17)],
 [A(-1,-1),A(5,1),A(9,1),A(13,1),A(18)],
 [A(-2,-1),A(6,1),A(10,1),A(14,1),A(19)],
 [A(-3),A(5,1),A(11,1),A(15,1),A(20)],
 [A(-2),A(4,1),A(12,1),A(16,1),A(21)],
 [A(-1),A(3,1),A(11,1),A(17,1),A(22)],
 [A(0),A(4),A(10,1),A(18,1),A(23)],
 [A(1),A(5),A(9,1),A(19,1),A(24)],
 [A(2),A(6),A(10),A(18,1),A(25)],
 [A(3),A(7),A(11),A(17,1),A(26)],
 [A(4),A(8),A(12),A(16,1),A(27)]
 ];
 let symbolicSteps=0,distinctChecks=0,markedSteps=0,fullSteps=0,gridChecks=0,depthChecks=0,rankChecks=0;
 for(const row of table){for(let j=0;j<5;j++){check(gt(sub(j===4?add(row[0],K):row[j+1],row[j])),"strict cyclic order");distinctChecks++}}
 const certificates=[];
 for(let i=0;i<centers.length;i++){
  const row=[];
  for(let j=0;j<5;j++){
   const x=table[i][j],y=table[i+1][j],len=lengths[i],opts=[];
   for(let k=-2;k<=2;k++)for(const s of [-1,1]){
    const b=A(centers[i]+27*k),d=mul(sub(b,x),s);
    if(!ge(d)||!gt(sub(K,mul(d,2))))continue;
    if(ge(sub(len,d))&&eq(y,b))opts.push({k,s,branch:"saturated"});
    if(ge(sub(d,len))&&eq(y,add(x,mul(len,s))))opts.push({k,s,branch:"full-step"})
   }
   check(opts.length>0,"symbolic block "+i+"/"+j);row.push(opts);symbolicSteps++;
  }
  certificates.push(row)
 }
 check(table.at(-1).every((x,j)=>eq(x,j===4?add(table[0][0],K):table[0][j+1])),"cycle terminal identity");
 const mod=(x,K)=>(x%K+K)%K,range=K=>Array.from({length:K},(_,i)=>i),move=(x,b,K)=>{const d=mod(b-x,K);return mod(x+(d===0||2*d===K?0:2*d<K?1:-1),K)};
 const evalAt=(x,n,a)=>x[0]*n+x[1]*a;
 const shortening=[];
 for(let n=1;n<=64;n++){
  const K=27*n,a=Math.floor(n/2)+1;
  let p=table[0].map(x=>mod(evalAt(x,n,a),K));
  for(let i=0;i<centers.length;i++){
   for(let j=0;j<(i===0?a:n);j++){p=p.map(x=>move(x,centers[i]*n,K));markedSteps+=5}
   check(p.every((x,j)=>x===mod(evalAt(table[i+1][j],n,a),K)),"numeric marked replay");
  }
  shortening.push({n,K,length:10*n+a,cycle:table[0].map(x=>evalAt(x,n,a))})
 }
 // A14 residue classes conjugate the full orbit, hence also the
 // transient depth. Directly verify histograms and powers.
 const U=[17,18,19,20,21,4,25,9,9,10,11,12,16];
 function depth(F){
  const n=F.length,deg=Array(n).fill(0);for(const x of F)deg[x]++;
  const q=range(n).filter(x=>deg[x]===0);
  for(let i=0;i<q.length;i++){const y=F[q[i]];if(--deg[y]===0)q.push(y)}
  const out=Array(n).fill(0);for(let i=q.length-1;i>=0;i--)out[q[i]]=out[F[q[i]]]+1;
  return out
 }
 function replay(n){
  let F=range(27*n);for(const b of U)for(let i=0;i<n;i++){F=F.map(x=>move(x,n*b,F.length));fullSteps++}
  return F
 }
 const rep=[null,replay(1),replay(2),replay(3)],depths=rep.map(x=>x&&depth(x));
 const stabilization=[];
 for(const n of [1,2,3,4,5,6,7,8,9,10,16,32,64]){
  const F=n<=3?rep[n]:replay(n),D=depth(F),hist=Array(4).fill(0),a=Math.floor(n/2),b=Math.ceil(n/2);
  for(let i=0;i<F.length;i++){
   const r=i%n,k=Math.floor(i/n),s=r===0?1:2*r===n?2:3,t=r===0?0:2*r<=n?1:2;
   check(D[i]===depths[s][s*k+t],"depth type");depthChecks++;hist[D[i]]++;
   if(r===0){check(F[i]===n*rep[1][k],"grid");gridChecks++}
  }
  check(hist.every((v,i)=>v===[5*b,22*n,4*a,a][i]),"depth histogram");
  const rank=new Set(F).size;check(rank===5*n,"rank");rankChecks++;
  let G=range(F.length),first=null;
  for(let i=1;i<=3;i++){
   G=G.map(x=>F[x]);const I=[...new Set(G)];
   if(I.every(x=>G[G[G[G[G[x]]]]]===x&&G[x]!==x)&&first===null)first=i;
  }
  check(first===(n===1?1:3),"minimal power preserving order");
  stabilization.push({n,rank,periodic:hist[0],hist,height:n===1?1:3,rankRestorationLower:Math.ceil((rank-hist[0])/2),firstPowerLocalOrderFive:first})
 }
 return{status:"PASS_EXACT",symbolicSteps,distinctChecks,markedSteps,fullSteps,gridChecks,depthChecks,rankChecks,certificates,shortening,stabilization}
}
console.log(JSON.stringify(verify(),null,2));
