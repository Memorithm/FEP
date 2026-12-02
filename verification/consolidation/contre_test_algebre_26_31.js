'use strict';
function auditAlgebra(){
 const C={},assert=(ok,where)=>{if(!ok)throw Error(where)},hit=(k,n=1)=>C[k]=(C[k]||0)+n;
 const range=n=>Array.from({length:n},(_,i)=>i),tab=M=>range(M).map(a=>range(M).map(b=>{const cw=(b-a+M)%M,cc=(a-b+M)%M;return (a+Math.sign(cc-cw)+M)%M}));
 const zero=n=>Array(n).fill(0),basis=(n,i)=>zero(n).map((_,j)=>Number(j===i));
 const mod=(a,p)=>(a%p+p)%p;
 const inv=(a,p)=>{for(let i=1;i<p;i++)if(mod(a*i,p)===1)return i;throw Error("inverse")};
 function span(n,p){let rows=Array(n).fill(null),size=0;return {add(v){v=v.map(x=>mod(x,p));for(let i=0;i<n;i++)if(v[i]){if(rows[i]){const k=v[i];for(let j=i;j<n;j++)v[j]=mod(v[j]-k*rows[i][j],p)}else{const k=inv(v[i],p);v=v.map(x=>mod(x*k,p));rows[i]=v;size++;return v}}return null},get size(){return size},get rows(){return rows.filter(Boolean)}}}
 const plus=(x,y,p)=>x.map((v,i)=>mod(v+y[i],p)),minus=(x,y,p)=>x.map((v,i)=>mod(v-y[i],p)),eq=(x,y)=>x.every((v,i)=>v===y[i]);
 function product(x,y,t,p){let z=zero(t.length);for(let i=0;i<x.length;i++)if(x[i])for(let j=0;j<y.length;j++)if(y[j])z[t[i][j]]=mod(z[t[i][j]]+x[i]*y[j],p);return z}
 const eps=(x,p)=>mod(x.reduce((s,v)=>s+v,0),p);
 // PR26: finite encodings and existing accumulator bounds, not a new coding.
 for(const a of [-1,0,1])for(const b of [-1,0,1]){const z=a+Math.sign(b-a);assert(Number(z===1)===(Number(b===1)&(1^Number(a===-1)))&&Number(z===-1)===(Number(b===-1)&(1^Number(a===1))),"ternary ANF");hit("PR26_ternary")}
 for(const a of [-1,1])for(const b of [-1,1]){assert(Number(a*b===-1)===(Number(a===-1)^Number(b===-1)),"polarity");hit("PR26_polarity")}
 for(const [K,L,S] of [[2,1,1],[5,3,9],[8,6,1000]])for(let N=0;N<=2*L;N++)for(let q=0;q<=N;q++)for(let z=-K;z<=K;z++){
   const P=N?2*K*N+(8*K+z)*q:1,D=N?10*K*N:5;
   assert(P>=0&&5*P>=D&&10*P<=11*D&&S*S*P<=22*K*L*S*S&&S*D<=20*K*L*S,"echo accumulator");hit("PR26_echo_bounds")
 }
 // PR27: complete partition enumeration by class-pair multiplication table.
 const congruences=[];
 for(let M=2;M<=8;M++){
  const t=tab(M),a=[0];let found=0;
  function walk(max){if(a.length===M){hit("PR27_partitions");const m=max+1,f=Array(m*m).fill(-1);for(let i=0;i<M;i++)for(let j=0;j<M;j++){const k=m*a[i]+a[j],v=a[t[i][j]];if(f[k]!==-1&&f[k]!==v)return;f[k]=v}found++;return}for(let j=0;j<=max+1;j++){a.push(j);walk(Math.max(max,j));a.pop()}}
  walk(0);assert(found===([0,1,2,5,5][M]??2),"congruence count");congruences.push([M,found]);
  if(M>=4)for(let d=2;d<M;d++)if(M%d===0){const u=tab(d);assert(t.some((row,a)=>row.some((v,b)=>v%d!==u[a%d][b%d])),"CRT witness");hit("PR27_reduction")}
 }
 // All ordered basis triples, no rotation normalization; Jacobi via six nested commutators.
 const jacobi=[];
 for(let M=2;M<=16;M++){
  const t=tab(M),E=range(M).map(i=>basis(M,i));
  for(const p of [2,3,5]){
   const V=span(M,p),br=(a,b)=>minus(product(a,b,t,p),product(b,a,t,p),p);
   for(let a=0;a<M;a++)for(let b=0;b<M;b++)for(let c=0;c<M;c++){
    const v=plus(plus(br(br(E[a],E[b]),E[c]),br(br(E[b],E[c]),E[a]),p),br(br(E[c],E[a]),E[b]),p);V.add(v);hit("PR27_Jacobi_triples")
   }
   const expected=p===2?(M<=4?0:M%2?M-1:M-2):(M<=3?0:M===6||M%4===0?M-2:M-1);
   assert(V.size===expected,"Jacobi rank "+[M,p,V.size,expected]);jacobi.push([M,p,V.size]);hit("PR27_ranks")
  }
 }
 // PR28: invariant-subspace generation via independent incremental row reduction.
 const ideals=[];
 for(let M=4;M<=7;M++)for(const p of [2,3]){
  const t=tab(M),E=range(M).map(i=>basis(M,i)),hist={};
  for(let j=0;j<p**M;j++){
   let k=j,x=range(M).map(()=>{let v=k%p;k=Math.floor(k/p);return v}),V=span(M,p),Q=[];
   let v=V.add(x);if(v)Q.push(v);
   for(let q=0;q<Q.length;q++)for(const e of E)for(const y of [product(Q[q],e,t,p),product(e,Q[q],t,p)]){const w=V.add(y);if(w)Q.push(w)}
   let expected;
   if(M!==4)expected=j===0?0:eps(x,p)===0?M-1:M;
   else if(j===0)expected=0;else if(eps(x,p)!==0)expected=4;else if(mod(x[0]+x[2],p)!==0)expected=3;else expected=Number(x[0]!==0||x[2]!==0)+Number(x[1]!==0||x[3]!==0);
   assert(V.size===expected,"ideal dimension "+[M,p,j,V.size,expected]);hist[expected]=(hist[expected]||0)+1;hit("PR28_principal_ideals");
  }
  if(M>=5){const W=E.slice(1).map(e=>minus(e,E[0],p)),V=span(M,p);for(const x of W)for(const y of W)V.add(product(x,y,t,p));assert(V.size===M-1,"W perfect")}else{const W=E.slice(1).map(e=>minus(e,E[0],p)),V=span(M,p);for(const x of W)for(const y of W)V.add(product(x,y,t,p));assert(V.size===2,"W^2");const U=V.rows;for(const x of U)for(const y of U)assert(eq(product(x,y,t,p),zero(M)),"U^2")}
  ideals.push({M,p,hist});
 }
 // PR29: replay only the published experimental paths, without changing their status.
 const t16=tab(16),id=range(16);for(const [seq,expected] of [
  [[1,[7,8],6,12,5],[2,2,2,3,5,5,6,6,7,8,10,11,11,13,0,1]],
  [[1,[7,8],6,15,13,3],[1,1,1,2,3,3,4,4,7,9,13,14,14,15,15,0]]
 ]){let f=id;for(const v of seq){if(Array.isArray(v)){const [a,b]=v;assert(f.includes(a)&&!f.includes(b)&&[1,15].includes((b-a+16)%16),"experimental vacancy");f=f.map(x=>x===a?b:x)}else f=f.map(x=>t16[x][v]);hit("PR29_experimental_steps")}assert(eq(f,expected),"experimental witness")}
 // PR30: square counts over F2 and F4 with explicit multiplication table.
 const field4=[[0,0,0,0],[0,1,2,3],[0,2,3,1],[0,3,1,2]],squares=[];
 for(const q of [2,4])for(const M of [4,5,6]){
  const t=tab(M);let nil=0,idem=0;
  for(let j=0;j<q**M;j++){
   let k=j,x=range(M).map(()=>{let v=k%q;k=Math.floor(k/q);return v}),z=zero(M);
   for(let a=0;a<M;a++)for(let b=0;b<M;b++)z[t[a][b]]^=field4[x[a]][x[b]];
   nil+=Number(z.every(v=>v===0));idem+=Number(eq(z,x));hit("PR30_squares")
  }
  assert(nil===(M===4?q**3:M===5?5*q-4:16*q-15)&&idem===(M===4?q**3+1:M===5?10*q-8:16*q-8),"square count");squares.push({M,q,nil,idem})
 }
 // All linear maps on F2^4, not just maps with prescribed augmentation.
 const t4=tab(4);let automorphisms=0,derivations=0;
 for(let a=0;a<65536;a++){
  const columns=range(4).map(j=>range(4).map(i=>(a>>(4*j+i))&1)),E=range(4).map(i=>basis(4,i));
  let aut=true,der=true;
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const target=columns[t4[i][j]];
   if(aut&&!eq(target,product(columns[i],columns[j],t4,2)))aut=false;
   if(der&&!eq(target,plus(product(columns[i],E[j],t4,2),product(E[i],columns[j],t4,2),2)))der=false;
  }
  if(aut){const V=span(4,2);columns.forEach(x=>V.add(x));if(V.size===4)automorphisms++}
  if(der)derivations++;hit("PR30_linear_maps")
 }
 assert(automorphisms===8&&derivations===16,"A4 map counts");
 // PR31: build all coefficient rows from the trilinear associator and Leibniz law.
 const nuclei=[];
 for(let M=5;M<=12;M++)for(const p of [2,3,5]){
  const t=tab(M),V=[span(M,p),span(M,p),span(M,p)];
  for(let mode=0;mode<3;mode++)for(let a=0;a<M;a++)for(let b=0;b<M;b++){
   const rows=range(M).map(()=>zero(M));
   for(let j=0;j<M;j++){
    const x=mode===0?j:a,y=mode===0?a:mode===1?j:b,z=mode===2?j:b;
    rows[t[t[x][y]][z]][j]++;rows[t[x][t[y][z]]][j]--;
   }
   rows.forEach(v=>V[mode].add(v));hit("PR31_associator_systems")
  }
  const m=Math.floor(M/2),right=M%2?Number(m%p===0):m%2===0?Number((m-1)%p===0):((m-1)/2)%p===0?2:1;
  assert(M-V[0].size===0&&M-V[1].size===0&&M-V[2].size===right,"nuclei "+[M,p,...V.map(x=>M-x.size),right]);
  const D=span(M*M,p);
  for(let a=0;a<M;a++)for(let b=0;b<M;b++){
   const rows=range(M).map(()=>zero(M*M));
   for(let i=0;i<M;i++){rows[i][M*t[a][b]+i]++;rows[t[i][b]][M*a+i]--;rows[t[a][i]][M*b+i]--}
   rows.forEach(v=>D.add(v));hit("PR31_Leibniz_pairs")
  }
  assert(D.size===M*M,"derivation rank");
  nuclei.push({M,p,left:0,middle:0,right,derivations:0})
 }
 return {scope:"PR26–31; contre-tests finis dans les domaines historiques, PR29 expérimentale",counts:C,congruences,jacobi,ideals,squares,automorphisms,derivations,nuclei};
}
console.log(JSON.stringify(auditAlgebra(),null,2));
