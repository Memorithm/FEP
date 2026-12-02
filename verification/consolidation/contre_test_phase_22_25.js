'use strict';
function audit(){
 const assert=(ok,label)=>{if(!ok)throw Error(label)}, counts={}, bump=(k,n=1)=>counts[k]=(counts[k]||0)+n;
 const table=K=>Array.from({length:K},(_,a)=>Array.from({length:K},(_,b)=>{let cw=(b-a+K)%K,ccw=(a-b+K)%K;return (a+Math.sign(ccw-cw)+K)%K}));
 const choose=(n,k)=>{if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a)};
 const rank=f=>new Set(f).size;
 const keys=f=>f.join(",");
 const compose=(f,g)=>f.map(x=>g[x]);
 const cuts=f=>f.map((x,i)=>x!==f[(i+1)%f.length]?i:-1).filter(i=>i>=0);
 const maxCycle=f=>{let best=1;for(let a=0;a<f.length;a++){const t=new Map();let x=a;while(!t.has(x)){t.set(x,t.size);x=f[x]}best=Math.max(best,t.size-t.get(x))}return best};
 const mono=[];
 for(let K=2;K<=9;K++){
  const t=table(K),gen=t[0].map((_,b)=>t.map(row=>row[b])),id=Array.from({length:K},(_,i)=>i),seen=new Set([keys(id)]),Q=[id],hist=Array(K+1).fill(0);
  let mx=1;
  for(let i=0;i<Q.length;i++){
   const f=Q[i],r=rank(f);hist[r]++;mx=Math.max(mx,maxCycle(f));bump("monoid_elements");
   if(r>1&&r<K){
    const D=cuts(f),I=new Set(f);
    assert(D.length===r&&Array.from({length:K},(_,j)=>j).some(j=>!D.includes(j)&&!D.includes((j+1)%K)),"kernel necessary");
    if(K%2)assert(Array.from({length:K},(_,j)=>j).some(j=>!I.has(j)&&!I.has((j+1)%K)),"image necessary");
    // All nonconstant maps encountered must be weakly circular monotone.
    assert(f.reduce((s,x,j)=>s+(f[(j+1)%K]-x+K)%K,0)===K,"orientation");
   }
   for(const g of gen){const v=compose(f,g),k=keys(v);if(!seen.has(k)){seen.add(k);Q.push(v)}bump("monoid_products")}
  }
  if(K>=5&&K%2){for(let r=2;r<=K-2;r++){const A=choose(K,r)-K/r*choose(r,K-r);assert(hist[r]===Math.round(r*A*A),"odd rank count");bump("odd_rank_counts")}assert(mx===K-2,"odd group order");}
  if(K>=6&&K%2===0)assert(hist[K-2]===2*K&&mx<=K-3,"even high rank");
  const historical={2:1,3:4,4:9,5:281,6:1549,7:7946,8:31577,9:173782};
  assert(Q.length===historical[K],"historical monoid cardinal");
  if(K<=4)assert(mx===1,"small aperiodic");
  mono.push({K,cardinal:Q.length,maxElementCycle:mx,hist});
 }
 // Compare exactly the compatible-prefix language from PR22, without enumerating the full monoid.
 for(let K=16;K<=128;K+=2){
  const t=table(K),gen=t[0].map((_,b)=>t.map(row=>row[b])),id=Array.from({length:K},(_,i)=>i);
  for(const extra of [false,true]){
   const missing=new Set([0,1,4,6,K/2+3,...(extra?[K/2+5]:[])]),seen=new Set([keys(id)]),Q=[id];
   for(let i=0;i<Q.length;i++)for(const g of gen){
    const v=compose(Q[i],g);bump("compatible_prefix_transitions");
    if(v.some((x,j)=>x===v[(j+1)%K]&&!missing.has(j)))continue;
    const k=keys(v);if(!seen.has(k)){seen.add(k);Q.push(v)}
   }
   assert(Q.length===3&&Q.every(f=>rank(f)>K-missing.size),"obstruction PR22");bump("obstruction_instances");
  }
 }
 const memo=new Map();function trees(a,b){const k=a+":"+b;if(memo.has(k))return memo.get(k);const r=[];if(a===b)r.push(a);else for(let c=a;c<b;c++)for(const L of trees(a,c))for(const R of trees(c+1,b))r.push([L,R]);memo.set(k,r);return r}
 const ev=(T,x,t)=>Number.isInteger(T)?x[T]:t[ev(T[0],x,t)][ev(T[1],x,t)];
 const last=T=>Number.isInteger(T)?T:last(T[1]);
 function parents(T,n){const p=Array(n).fill(-1);function walk(T){if(Number.isInteger(T))return;p[last(T[0])]=last(T[1]);walk(T[0]);walk(T[1])}walk(T);return p}
 function depth(p,i){let d=0;while(p[i]>=0){i=p[i];d++}return d}
 const t4=table(4),t5=table(5);
 const select=(T,l)=>Number.isInteger(T)?T:l[last(T[0])]===l[last(T[1])]?select(T[0],l):select(T[1],l);
 const query=(T,n,i,j)=>ev(T,Array.from({length:n},(_,k)=>2*Number(k===i)+Number(k>=i&&k!==j)),t4)>=2;
 const ancestor=(p,i,j)=>{while(p[i]>=0){i=p[i];if(i===j)return true}return false};
 const adaptive=[];
 // Polynomial evaluation by bottom-up convolution of distributions, no enumeration of input assignments.
 function polynomial(T,leaves,t,K,n){
  if(Number.isInteger(T))return leaves[T];
  const a=polynomial(T[0],leaves,t,K,n),b=polynomial(T[1],leaves,t,K,n),z=Array.from({length:K},()=>Array(n).fill(0));
  for(let x=0;x<K;x++)for(let y=0;y<K;y++)for(let i=0;i<n;i++)if(a[x][i])for(let j=0;j+i<n;j++)if(b[y][j])z[t[x][y]][i+j]+=a[x][i]*b[y][j];
  return z;
 }
 for(let n=2;n<=8;n++){
  let max4=0,max5=0;const tt=trees(0,n-1),sig4=new Set(),sig5=new Set();
  for(const T of tt){
   const p=parents(T,n),ds=p.map((_,i)=>depth(p,i)),bits=[];
   for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++){let v=query(T,n,i,j);assert(v===!ancestor(p,i,j),"ancestry");bits.push(+v);bump("PR23_ancestry")}
   assert(!sig4.has(bits.join("")),"fixed separation");sig4.add(bits.join(""));
   const stack=[],p4=Array(n).fill(-1);let q4=0;
   for(let j=0;j<n-1;j++){while(stack.length){let i=stack.at(-1);q4++;if(query(T,n,i,j))break;p4[stack.pop()]=j}stack.push(j)}
   for(const i of stack)p4[i]=n-1;
   assert(keys(p4)===keys(p)&&q4<=(n===2?0:2*n-5),"adaptive K4");max4=Math.max(max4,q4);bump("PR23_adaptive");
   let branch=[n-1],p5=Array(n).fill(-1),q5=0;
   for(let i=n-2;i>=0;i--){
    let d=branch.length-1;
    const probe=j=>{let x=Array(n).fill(1);x[i]=0;for(let k=0;k<=j;k++)x[branch[k]]=(j-k)%2?0:2;let v=ev(T,x,t5)!==(j%2?1:2);assert(v===(branch.indexOf(p[i])<=j&&(j-branch.indexOf(p[i]))%2===0),"prefix probe");q5++;bump("PR24_prefix");return v};
    let c=d;if(d>0){c=probe(d-1)?d-1:d;while(c>=2&&probe(c-2))c-=2}
    p5[i]=branch[c];branch=branch.slice(0,c+1).concat(i);
   }
   assert(keys(p5)===keys(p)&&q5<=2*(n-2)+Math.floor((n-2)/2),"adaptive K5");max5=Math.max(max5,q5);bump("PR24_adaptive");
   const depths=[],marked=[];
   for(let i=0;i<n;i++){
    const make=K=>Array.from({length:n},(_,j)=>{const a=Array.from({length:K},()=>Array(n).fill(0));if(K===4){if(j===i)a[2][0]=1;else{a[0][0]=1;a[1][1]=1}}else if(j===i){a[0][0]=1;a[1][0]=-1}else{a[1][0]=1;a[0][1]=1;a[2][1]=1}return a});
    const c=polynomial(T,make(4),t4,4,n)[2],degree=c.findLastIndex(x=>x!==0);
    let bcount=p.filter(x=>x===i).length,k=i;
    while(p[k]>=0){const parent=p[k];bcount+=p.filter((x,j)=>x===parent&&j<k).length;k=parent}
    assert(degree===n-1-ds[i]&&c[degree]===1&&c.every((v,j)=>v===choose(n-1-ds[i]-bcount,j-bcount)),"PR25 full binomial coefficients");bump("PR25_binomial_coefficients",n);
    const a=polynomial(T,make(5),t5,5,n),d=Array.from({length:n},(_,j)=>a.some(row=>row[j]!==0)).indexOf(true);
    assert(d===ds[i]&&a.map(row=>row[d]).join(",")===(d%2?"0,1,-1,0,0":"1,-1,0,0,0"),"PR25 valuation");
    depths.push(d);marked.push(a);bump("PR25_polynomials",2);
   }
   const root=marked[n-1],prev=marked[n-2];
   assert(root[2].every(v=>v===0)&&prev[0].every(v=>v===0),"marked support");
   const restored=prev[0].map((v,j)=>-(v-root[0][j]));
   for(let i=0;i<n;i++){const a=marked[i],centered=a.map((row,k)=>row.map((v,j)=>v-root[k][j]));const v=centered.map((row,k)=>row.map((x,j)=>x+(k===0?restored[j]:k===1?-restored[j]:0)));
    assert(v.every((row,k)=>row.every((x,j)=>x===a[k][j])),"standard component reconstruction");bump("PR25_centered")}
   assert(!sig5.has(keys(depths)),"depth separation");sig5.add(keys(depths));
  }
  // Critical-pair lower bound: evaluate the leaf selector on all low-bit inputs.
  for(let i=0;i<n-2;i++)for(let j=i+1;j<n-1;j++){
   let B=j;for(let a=j-1;a>i;a--)B=[a,B];let A=[[i,B],j+1],C=[i,[B,j+1]];
   for(let k=j+2;k<n;k++){A=[A,k];C=[C,k]}for(let k=i-1;k>=0;k--){A=[k,A];C=[k,C]}
   for(let mask=0;mask<2**n;mask++){const l=Array.from({length:n},(_,k)=>(mask>>k)&1),first=l.indexOf(l[n-1]),end=l.lastIndexOf(1-l[n-1]);assert((select(A,l)!==select(C,l))===(i===first&&j===end),"critical pair");bump("PR23_critical")}
  }
  adaptive.push({n,trees:tt.length,max4,max5});
 }
 // PR24: each distinct pair on the ternary submagma has a unit neighbor contrast (no tensor construction needed).
 for(const K of [4,5,6,9,11])for(let n=3;n<=6;n++){
  const t=table(K),T=trees(0,n-1),V=T.map(()=>[]);
  for(let m=0;m<3**n;m++){let z=m,x=[];for(let i=0;i<n;i++){x.push(z%3);z=Math.floor(z/3)}
   T.forEach((a,i)=>V[i].push(ev(a,x,t)));
  }
  for(let i=0;i<T.length;i++)for(let j=0;j<i;j++){
   assert(V[i].some((v,k)=>K===4?Math.abs(v-V[j][k])===2:Math.abs(v-V[j][k])===1),"PR24 witness contrast");bump("PR24_contrast_pairs")
  }
 }
 // Symmetry at K4: sum over all multiset assignments (coefficients represented by sorted digit keys).
 for(let n=2;n<=6;n++)for(const T of trees(0,n-1)){
  const h=new Map();
  for(let i=0;i<4**n;i++){let x=i,a=[];for(let j=0;j<n;j++){a.push(x%4);x=Math.floor(x/4)}let k=a.slice().sort().join(""),v=ev(T,a,t4);if(!h.has(k))h.set(k,[0,0,0,0]);h.get(k)[v]++;bump("PR24_sym_evals")}
  for(const [k,v] of h){const total=v.reduce((s,x)=>s+x,0);for(let j=0;j<4;j++)assert(n*v[j]===total*[...k].filter(c=>c===String(j)).length,"symmetry mean");bump("PR24_sym_multisets")}
 }
 return {scope:"Relecture, chapitres 17–18 et PR22–25; aucune extension de domaine",counts,mono,adaptive};
}
console.log(JSON.stringify(audit(),null,2));
