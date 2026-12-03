'use strict';
function verifyArithmetic(){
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
 function circuit(n,kind){
  let nodes=[],intern=new Map();
  function add(op,args,name){let k=JSON.stringify([op,args,name]);if(intern.has(k))return intern.get(k);let i=nodes.length;nodes.push({op,args,name,depth:args.length?1+Math.max(...args.map(j=>nodes[j].depth)):0});intern.set(k,i);return i}
  const x=Array.from({length:n},(_,i)=>add("input",[],`x${i}`)),y=Array.from({length:n},(_,i)=>add("input",[],`y${i}`)),c0=add("input",[],"cin"),j1=add("constant",[],"J1"),c1=add("constant",[],"C1");
  const xor=(a,b)=>add("T",[a,b]),and=(a,b)=>add("T",[add("A",[xor(a,add("E",[b,j1])),j1]),c1]);
  // x,y inputs are little endian; each AND masks its second operand.
  const p=x.map((a,i)=>xor(a,y[i])),sum=[],carry=[c0];let cells=0;
  if(kind==="compact"){for(let i=0;i<n;i++){let c=carry[i];sum.push(xor(p[i],c));carry.push(xor(x[i],and(xor(x[i],c),p[i])))}}
  else if(kind==="fast-ripple"){const g=x.map((a,i)=>and(a,y[i]));for(let i=0;i<n;i++){let c=carry[i];sum.push(xor(p[i],c));carry.push(xor(g[i],and(c,p[i])))}}
  else if(kind==="prefix"){
   let P=p.slice(),G=x.map((a,i)=>and(a,y[i]));
   for(let d=1;d<n;d*=2){let newP=P.slice(),newG=G.slice();
    for(let i=d;i<n;i++){newP[i]=and(P[i-d],P[i]);newG[i]=xor(G[i],and(G[i-d],P[i]));cells++}
    P=newP;G=newG;
   }
   for(let i=0;i<n;i++){carry.push(xor(G[i],and(c0,P[i])));sum.push(xor(p[i],carry[i]));}
  }else if(kind==="prefix-folded"||kind==="brent-kung-folded"){
   let P=p.slice(),G=x.map((a,i)=>i===0?xor(a,and(xor(a,c0),p[0])):and(a,y[i]));
   const join=(lo,hi,P,G,NP,NG)=>{NP[hi]=and(P[lo],P[hi]);NG[hi]=xor(G[hi],and(G[lo],P[hi]));cells++};
   if(kind==="prefix-folded"){
    for(let d=1;d<n;d*=2){let NP=P.slice(),NG=G.slice();
     for(let i=d;i<n;i++)join(i-d,i,P,G,NP,NG);
     P=NP;G=NG;}
   }else{
    let d=1;for(;d<n;d*=2){let NP=P.slice(),NG=G.slice();
     for(let i=2*d-1;i<n;i+=2*d)join(i-d,i,P,G,NP,NG);
     P=NP;G=NG;}
    for(d/=4;d>=1;d/=2){let NP=P.slice(),NG=G.slice();
     for(let i=3*d-1;i<n;i+=2*d)join(i-d,i,P,G,NP,NG);
     P=NP;G=NG;}
   }
   for(let i=0;i<n;i++){carry.push(G[i]);sum.push(xor(p[i],carry[i]));}
  }else throw Error(kind);
  const out=[...sum,carry[n]],used=new Set();
  function mark(i){if(used.has(i))return;used.add(i);nodes[i].args.forEach(mark)}out.forEach(mark);
  const gates=[...used].filter(i=>nodes[i].args.length),depth=Math.max(...out.map(i=>nodes[i].depth)),counts={T:0,A:0,E:0};
  for(let i of gates)counts[nodes[i].op]++;
  // Topologically evaluate only live nodes; constants are free leaves, not operations.
  function run(ops,a,b,c){
   const V=[];for(let i=0;i<nodes.length;i++){if(!used.has(i))continue;let v=nodes[i];
    if(v.op==="input"){let bit=v.name==="cin"?c:Number(((v.name[0]==="x"?a:b)>>BigInt(v.name.slice(1)))&1n);V[i]=ops.C(bit)}
    else if(v.op==="constant")V[i]=v.name==="J1"?ops.J(1):ops.C(1);else V[i]=ops[v.op](...v.args.map(j=>V[j]));
   }
   return out.map(i=>V[i]);
  }
  return {n,kind,cost:gates.length,depth,counts,cells,run};
 }
 const kinds=["compact","fast-ripple","prefix","prefix-folded","brent-kung-folded"],widths=[1,2,3,4,8,16,32,64,128];
 let designs=widths.flatMap(n=>kinds.map(k=>circuit(n,k)));
 for(let c of designs){let n=c.n,m=0;for(let d=1;d<n;d*=2)m+=n-d;
  if(c.kind==="compact")assert(c.cost===8*n&&c.depth===5*n+1,"compact cost");
  else if(c.kind==="fast-ripple")assert(c.cost<=11*n&&c.depth<=4*n+2,"fast ripple");
  else if(c.kind==="prefix")assert(c.cost<=11*n+8*m&&c.depth<=10+5*Math.ceil(Math.log2(n)),"prefix bound");
  else {assert(c.cost<=6*n+2+8*c.cells,"folded cost bound");
   if(c.kind==="prefix-folded")assert(c.cells===m&&c.depth<=7+5*Math.ceil(Math.log2(n)),"folded prefix depth");
   else {assert(c.cells<=2*n&&c.depth<=7+10*Math.ceil(Math.log2(n)),"Brent-Kung bound");
    if(n>=2&&(n&(n-1))===0)assert(c.cells===2*n-Math.log2(n)-2,"Brent-Kung cells");}
  }
 }
 let profiles=[[1,2,1],[1,3,5],[2,5,16],[3,4,63],[6,8,1000],[8,13,3]],totals={profiles:profiles.length,exhaustiveAdditions:0,wideAdditions:0,outputStates:0,carryCases:0};
 let seed=0x9e3779b9;const rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return BigInt(seed>>>0)};
 function word(n){let a=0n;for(let j=0;j<n;j+=32)a|=rand()<<BigInt(j);return a&((1n<<BigInt(n))-1n)}
 function test(c,ops,a,b,cin){let out=c.run(ops,a,b,cin),want=a+b+BigInt(cin);
  for(let j=0;j<out.length;j++){let bit=Number((want>>BigInt(j))&1n);assert(key(out[j])===key(ops.C(bit)),"addition "+[c.n,c.kind,a,b,cin,j]);totals.outputStates++}totals.carryCases++;
 }
 for(let [L,K,S] of profiles){let ops=core(L,K,S);for(let c of designs){
  if(c.n<=4){for(let a=0n;a<1n<<BigInt(c.n);a++)for(let b=0n;b<1n<<BigInt(c.n);b++)for(let cin of [0,1]){test(c,ops,a,b,cin);totals.exhaustiveAdditions++}}
  else {let m=(1n<<BigInt(c.n))-1n,edge=[[0n,0n,0],[m,0n,1],[m,m,1],[m,m,0],[0n,m,1],[1n,m,0],[m>>1n,1n,0]];
   for(let [a,b,cin] of edge){test(c,ops,a,b,cin);totals.wideAdditions++}
   for(let i=0;i<32;i++){test(c,ops,word(c.n),word(c.n),Number(rand()&1n));totals.wideAdditions++}
  }
 }}
 return {status:"PASS_EXACT",scope:"complete output states in constant-symbol sector; no hardware latency claim",profiles,totals,designs:designs.map(({run,...c})=>c)};
}
console.log(JSON.stringify(verifyArithmetic(),null,2));
