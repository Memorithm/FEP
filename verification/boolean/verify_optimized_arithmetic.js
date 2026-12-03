'use strict';
function verifyOptimized(){
 const assert=(v,m)=>{if(!v)throw Error(m)},key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]),cl=(v,S)=>Math.max(0,Math.min(S,v));
 // Independent oracle, rank-by-count selection, LCS subsequences not needed:
 // all reachable motifs are repetitions of the same symbol, so LCS=min(lengths).
 function core(L,K,S){
  const tau=Math.ceil(S/4),C=b=>({m:Array(L).fill(0),h:Array(L).fill(tau),r:0,t:0,s:b?-1:1}),J=b=>({...C(b),r:tau});
  function z(a,b){let d=(b.t-a.t+K)%K;return a.s*b.s*(K-2*Math.min(d,K-d))}
  function A(a,b){
   let zz=z(a,b),R=a.m.map((m,i)=>({m,h:a.h[i],i,res:1})),V=[],admitted=b.m.map((m,i)=>({m,i,e:a.m.length?Math.floor(Math.min(b.r,b.h[i])*(K+zz)/(2*K)):Math.min(b.r,b.h[i])})).filter(v=>v.e>=tau);
   for(let v of admitted){let k=admitted.filter(w=>w.i<v.i&&w.m===v.m).length,I=a.m.map((m,i)=>m===v.m?i:-1).filter(i=>i>=0);
    if(zz>0&&k<I.length){let i=I[k];R[i].h=Math.min(S,R[i].h+Math.ceil(v.e/4));V.push(v.e)}else R.push({m:v.m,h:v.e,i:v.i,res:0})}
   let Q=R.filter(v=>R.filter(w=>w.h>v.h||w.h===v.h&&(w.res>v.res||w.res===v.res&&w.i<v.i)).length<L);
   V.push(...Q.filter(v=>!v.res).map(v=>v.h));if(!V.length)return a;
   let d=(b.t-a.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
   return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:cl(a.r+Math.floor(V.reduce((u,v)=>u+v,0)/V.length)-Math.floor(S*V.length/(2*L)),S),t:a.m.length?(a.t+(zz>0?step:0)+K)%K:b.t,s:a.m.length?a.s:b.s};
  }
  function E(a,b){let zz=z(a,b),q=b.m.length;if(!q||zz>=0||q>a.m.length||b.m.some((v,i)=>v!==a.m[i]))return a;
   let loss=a.h.map((h,i)=>i<q?Math.min(h,Math.floor(Math.min(b.r,b.h[i])*(-zz)/K)):0),h=a.h.map((v,i)=>v-loss[i]);
   return {...a,m:a.m.filter((_,i)=>h[i]>0),h:h.filter(v=>v>0),r:Math.max(0,a.r-Math.floor(loss.reduce((u,v)=>u+v,0)/q))};
  }
  function T(a,b){assert(a.m.every(v=>v===0)&&b.m.every(v=>v===0),"single-symbol domain");let n=a.m.length+b.m.length,c=Math.min(a.m.length,b.m.length),P=n?2*K*n+(8*K+z(a,b))*2*c:1,Q=n?10*K*n:5;
   return {m:a.m.slice(0,c),h:a.h.slice(0,c).map((h,i)=>Math.min(h,b.h[i])),r:cl(Math.floor(a.r*b.r*P/(S*Q)),S),t:(a.t+b.t)%K,s:a.s*b.s};}
  return {C,J,A,E,T};
 }

 // DAG compiler. All operations are native FEP; no bit inspection in evaluation.
 function compile(n,kind){
  const nodes=[],cache=new Map();
  function add(op,args,name){let k=JSON.stringify([op,args,name]);if(cache.has(k))return cache.get(k);let i=nodes.length;nodes.push({op,args,name,d:args.length?1+Math.max(...args.map(j=>nodes[j].d)):0});cache.set(k,i);return i}
  const x=Array.from({length:n},(_,i)=>add("input",[],`x${i}`)),y=x.map((_,i)=>add("input",[],`y${i}`)),bin=add("input",[],"bin"),C=[0,1].map(i=>add("constant",[],"C"+i)),J=[0,1].map(i=>add("constant",[],"J"+i));
  const raw=(a,b)=>add("T",[a,b]),erase=(a,b)=>add("E",[a,b]),assembly=(a,b)=>add("A",[a,b]);
  // Constant folding applies exclusively on normalized code wires.
  const xor=(a,b)=>a===b?C[0]:a===C[0]?b:b===C[0]?a:raw(a,b);
  const and=(a,b)=>a===C[0]||b===C[0]?C[0]:a===C[1]?b:b===C[1]||a===b?a:raw(assembly(raw(a,erase(b,J[1])),J[1]),C[1]);
  const andNot=(a,b)=>a===C[0]||b===C[1]||a===b?C[0]:b===C[0]?a:a===C[1]?xor(b,C[1]):raw(assembly(raw(a,erase(b,J[0])),J[0]),C[0]);
  const fa=(a,b,c)=>{let p=xor(a,b);return [xor(p,c),xor(a,and(xor(a,c),p))]};
  function ripple(a,b,c){let out=[];for(let i=0;i<a.length;i++){let [s,h]=fa(a[i],b[i],c);out.push(s);c=h}return [...out,c]}
  function prefix(a,b,c){let p=a.map((v,i)=>xor(v,b[i])),P=p.slice(),G=a.map((v,i)=>and(v,b[i]));
   // c is constant zero for multiplication, so the prefix G is the actual carry.
   const join=(lo,hi,NP,NG)=>{NP[hi]=and(P[lo],P[hi]);NG[hi]=xor(G[hi],and(G[lo],P[hi]));};
   let d=1;for(;d<a.length;d*=2){let NP=P.slice(),NG=G.slice();for(let i=2*d-1;i<a.length;i+=2*d)join(i-d,i,NP,NG);P=NP;G=NG}
   for(d/=4;d>=1;d/=2){let NP=P.slice(),NG=G.slice();for(let i=3*d-1;i<a.length;i+=2*d)join(i-d,i,NP,NG);P=NP;G=NG}
   return p.map((v,i)=>i===0?v:xor(v,G[i-1])).concat([G.at(-1)]);
  }
  let out=[],compressors=0,rounds=0;
  if(kind==="sub"||kind==="lt"){
   let c=kind==="lt"?C[0]:bin;
   for(let i=0;i<n;i++){let p=xor(x[i],y[i]);out.push(xor(p,c));c=xor(y[i],andNot(xor(y[i],c),p));}
   out=kind==="lt"?[c]:out.concat([c]);
  }else if(kind==="sub-prefix"||kind==="lt-prefix"){
   let p=x.map((v,i)=>xor(v,y[i])),P=p.map(v=>xor(v,C[1])),G=x.map((v,i)=>andNot(y[i],v));
   let c=kind==="lt-prefix"?C[0]:bin;
   G[0]=xor(y[0],andNot(xor(y[0],c),p[0]));
   const join=(lo,hi,NP,NG)=>{NP[hi]=and(P[lo],P[hi]);NG[hi]=xor(G[hi],and(G[lo],P[hi]))};
   let d=1;for(;d<n;d*=2){let NP=P.slice(),NG=G.slice();for(let i=2*d-1;i<n;i+=2*d)join(i-d,i,NP,NG);P=NP;G=NG}
   for(d/=4;d>=1;d/=2){let NP=P.slice(),NG=G.slice();for(let i=3*d-1;i<n;i+=2*d)join(i-d,i,NP,NG);P=NP;G=NG}
   out=kind==="lt-prefix"?[G.at(-1)]:p.map((v,i)=>xor(v,i===0?c:G[i-1])).concat([G.at(-1)]);
  }else if(kind==="mul-tree"){
   let rows=y.map((v,j)=>Array.from({length:2*n},(_,k)=>k>=j&&k<j+n?and(x[k-j],v):C[0]));
   while(rows.length>2){let next=[],j=0;for(;j+2<rows.length;j+=3){let a=[],b=[C[0]];for(let i=0;i<2*n;i++){let [s,h]=fa(rows[j][i],rows[j+1][i],rows[j+2][i]);a.push(s);if(i+1<2*n)b.push(h);compressors++}next.push(a,b)}next.push(...rows.slice(j));rows=next;rounds++}
   out=prefix(rows[0],rows[1]??Array(2*n).fill(C[0]),C[0]).slice(0,2*n);
  }else if(kind==="mul-row"||kind==="mul-csa"){
   let cols=Array.from({length:2*n},()=>[]);
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)cols[i+j].push(and(x[i],y[j]));
   if(kind==="mul-row"){
    let row=Array(2*n).fill(C[0]);for(let j=0;j<n;j++){let v=Array(2*n).fill(C[0]);for(let i=0;i<n;i++)v[i+j]=and(x[i],y[j]);row=ripple(row,v,C[0]).slice(0,2*n);}
    out=row;
   }else{
    while(cols.some(v=>v.length>2)){let next=cols.map(()=>[]);for(let j=0;j<cols.length;j++){
     let k=0;for(;k+2<cols[j].length;k+=3){let [s,c]=fa(...cols[j].slice(k,k+3));next[j].push(s);if(j+1<cols.length)next[j+1].push(c);compressors++}
     next[j].push(...cols[j].slice(k));
    }cols=next;rounds++;}
    const a=cols.map(v=>v[0]??C[0]),b=cols.map(v=>v[1]??C[0]);out=prefix(a,b,C[0]).slice(0,2*n);
   }
  }else throw Error(kind);
  const used=new Set();function visit(i){if(used.has(i))return;used.add(i);nodes[i].args.forEach(visit)}out.forEach(visit);
  const counts={A:0,E:0,T:0};for(let i of used)if(nodes[i].args.length)counts[nodes[i].op]++;
  const cost=Object.values(counts).reduce((a,b)=>a+b,0),depth=Math.max(...out.map(i=>nodes[i].d));
  function run(ops,a,b,c){let V=[];for(let i=0;i<nodes.length;i++){if(!used.has(i))continue;let v=nodes[i];if(v.op==="input")V[i]=ops.C(v.name==="bin"?c:Number(((v.name[0]==="x"?a:b)>>BigInt(v.name.slice(1)))&1n));else if(v.op==="constant")V[i]=ops[v.name[0]](Number(v.name[1]));else V[i]=ops[v.op](...v.args.map(j=>V[j]));}return out.map(i=>V[i]);}
  return {n,kind,cost,depth,counts,compressors,rounds,run};
 }
 function compactProduct(ops,bits){let n=bits.length;if(n===0)return ops.C(1);if(n===1)return bits[0];let d=(n-1)%2;
  let v=[bits[0],...bits.slice(1).map(x=>ops.E(x,ops.J(1)))];
  function reduce(a){if(a.length===1)return a[0];let k=a.length>>1;return ops.T(reduce(a.slice(0,k)),reduce(a.slice(k)))}
  return ops.T(ops.A(reduce(v),ops.J(d)),ops.C(d));
 }
 function presence(ops,b){const x=ops.C(b);return ops.T(x,ops.E(x,ops.J(1)))}
 const profiles=[[1,2,1],[1,3,5],[2,5,16],[3,4,63],[6,8,1000],[8,13,3]];
 let totals={profiles:profiles.length,productTruthChecks:0,presenceAnd:0,presenceRoundTrips:0,subtractions:0,comparisons:0,multiplications:0,wideCases:0,outputStates:0};
 let seed=0x9e3779b9;const rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return BigInt(seed>>>0)};
 const word=n=>{let v=0n;for(let i=0;i<n;i+=32)v|=rand()<<BigInt(i);return v&((1n<<BigInt(n))-1n)};
 const widths=[1,2,3,4,5,8,16,32,64],designs=widths.flatMap(n=>["sub","lt","sub-prefix","lt-prefix","mul-row","mul-csa","mul-tree"].map(k=>compile(n,k)));
 for(let c of designs){if(c.kind==="mul-tree"){let r=c.n,k=0;while(r>2){r=2*Math.floor(r/3)+r%3;k++}assert(c.rounds===k,"row compression rounds");assert(c.cost<=20*c.n*c.n+44*c.n,"quadratic upper bound");}}
 for(let [L,K,S] of profiles){let ops=core(L,K,S),tau=Math.ceil(S/4);
  for(let n=0;n<=10;n++)for(let m=0;m<2**n;m++){let bits=Array.from({length:n},(_,i)=>ops.C(m>>i&1));assert(key(compactProduct(ops,bits))===key(ops.C(Number(m===2**n-1))),"product");totals.productTruthChecks++}
  for(let a of [0,1]){let p=presence(ops,a),expect={m:a?Array(L).fill(0):[],h:a?Array(L).fill(tau):[],r:0,t:0,s:1};
   assert(key(p)===key(expect),"presence encode");assert(key(ops.T(ops.A(p,ops.J(1)),ops.C(1)))===key(ops.C(a)),"presence decode");totals.presenceRoundTrips++;
   for(let b of [0,1]){assert(key(ops.T(p,presence(ops,b)))===key(presence(ops,a&b)),"presence and");totals.presenceAnd++}
  }
  for(let c of designs){if(c.kind.startsWith("mul")&&c.n>32)continue;let n=c.n,m=(1n<<BigInt(n))-1n;
   function test(a,b,bin,wide){let v=c.run(ops,a,b,bin),want;
    if(c.kind.startsWith("sub")){let diff=a-b-BigInt(bin);want=(diff&m)|(BigInt(diff<0n)<<BigInt(n));totals.subtractions++}
    else if(c.kind.startsWith("lt")){want=BigInt(a<b);totals.comparisons++}
    else {want=a*b;totals.multiplications++}
    for(let i=0;i<v.length;i++){assert(key(v[i])===key(ops.C(Number(want>>BigInt(i)&1n))),JSON.stringify([c.kind,n,i]));totals.outputStates++}if(wide)totals.wideCases++;
   }
   if(n<=4){for(let a=0n;a<=m;a++)for(let b=0n;b<=m;b++)for(let bin of c.kind.startsWith("sub")?[0,1]:[0])test(a,b,bin,false)}
   else {for(let [a,b,bin] of [[0n,0n,0],[0n,m,1],[m,0n,0],[m,m,1],[m,1n,0],[1n,m,0]])test(a,b,bin,true);for(let j=0;j<12;j++)test(word(n),word(n),Number(rand()&1n),true)}
  }
 }
 return {status:"PASS_EXACT",profiles,totals,designs:designs.map(({run,...v})=>v),scope:"all bit inputs to width four; deterministic samples above; multiplier evaluation bounded at width 32, graph counts through 64; shared original rank-count oracle pinned to parent"};
}
console.log(JSON.stringify(verifyOptimized(),null,2));
