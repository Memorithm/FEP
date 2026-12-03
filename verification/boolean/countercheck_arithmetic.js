'use strict';
function countercheckArithmetic(){
 const assert=(a,m)=>{if(!a)throw Error(m)};
 // Uniform sector, all fields except the fixed phase and symbol:
 // [length (0 or L), uniform strength (0 if empty), resilience, polarity].
 function ops(L,S){
  const tau=Math.ceil(S/4),cl=r=>Math.max(0,Math.min(S,r)),C=b=>[L,tau,0,b?-1:1],J=[L,tau,tau,-1],N=C(1);
  function T(a,b){let full=a[0]&&b[0],sign=a[3]*b[3],r=cl(Math.floor(a[2]*b[2]*(full?10+sign:2)/(10*S)));return [full?L:0,full?Math.min(a[1],b[1]):0,r,sign]}
  function E(a,b){if(!a[0]||!b[0]||a[3]===b[3])return a;let d=Math.min(a[1],b[1],b[2]),h=a[1]-d;return [h?L:0,h,Math.max(0,a[2]-d),a[3]]}
  function A(a,b){if(!b[0]||a[0]&&a[3]!==b[3])return a;let e=Math.min(b[1],b[2]);if(e<tau)return a;return [L,a[0]?Math.min(S,a[1]+Math.ceil(e/4)):e,cl(a[2]+e-Math.floor(S/2)),b[3]]}
  const AND=(x,y)=>T(A(T(x,E(y,J)),J),N);
  return {C,T,AND};
 }
 // Recursive inclusive scan independent of iterative schedule.
 function scan(P,G,T,AND){
  const n=P.length;if(n===1)return [[P[0],G[0]]];const k=Math.floor(n/2);
  const a=scan(P.slice(0,k),G.slice(0,k),T,AND),b=scan(P.slice(k),G.slice(k),T,AND),[p,g]=a.at(-1);
  return a.concat(b.map(([q,h])=>[AND(p,q),T(h,AND(g,q))]));
 }
 const profiles=[[1,1],[1,5],[2,16],[3,63],[6,1000],[8,3]],widths=[1,2,3,4,5,7,8,15,16,31,32,63,64,127,128];
 let cases=0,states=0,seed=123456789n,mod=(1n<<64n)-1n;
 function rand(n){let out=0n;for(let i=0;i<n;i+=64){seed=(6364136223846793005n*seed+1442695040888963407n)&mod;out|=seed<<BigInt(i)}return out&((1n<<BigInt(n))-1n)}
 for(let [L,S] of profiles){const {C,T,AND}=ops(L,S);for(let n of widths){
  function run(a,b,c){const x=Array.from({length:n},(_,i)=>C(Number(a>>BigInt(i)&1n))),y=Array.from({length:n},(_,i)=>C(Number(b>>BigInt(i)&1n))),cin=C(c),P=x.map((v,i)=>T(v,y[i])),G=x.map((v,i)=>AND(v,y[i]));
   const prefixes=scan(P,G,T,AND),carry=[cin,...prefixes.map(([p,g])=>T(g,AND(cin,p)))],out=P.map((p,i)=>T(p,carry[i])).concat([carry.at(-1)]);
   let expected=a+b+BigInt(c);assert(out.length===n+1,"output shape");for(let i=0;i<=n;i++){assert(String(out[i])===String(C(Number(expected>>BigInt(i)&1n))),"countercheck");states++}
   for(let i=0;i<=n;i++){const m=(1n<<BigInt(i))-1n,bit=Number(((a&m)+(b&m)+BigInt(c))>>BigInt(i)&1n);assert(String(carry[i])===String(C(bit)),"carry prefix");}
   cases++;
  }
  if(n<=4){for(let a=0n;a<1n<<BigInt(n);a++)for(let b=0n;b<1n<<BigInt(n);b++)for(let c of [0,1])run(a,b,c)}
  else{let m=(1n<<BigInt(n))-1n;for(let [a,b,c] of [[m,0n,1],[m,m,1],[0n,0n,0]])run(a,b,c);for(let i=0;i<16;i++)run(rand(n),rand(n),Number(rand(1)));}
 }}
 return {status:"PASS_EXACT",profiles,widths,cases,outputStates:states,intermediateCarryChecks:states,scope:"independent uniform-sector algebra and recursive prefix construction; phase zero, one symbol, no partial motifs"};
}
console.log(JSON.stringify(countercheckArithmetic(),null,2));
