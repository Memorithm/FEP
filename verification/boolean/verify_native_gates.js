'use strict';
function verifyBoolean(){
 const assert=(x,m)=>{if(!x)throw Error(m)},cl=(v,S)=>Math.max(0,Math.min(S,v)),key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]),sum=a=>a.reduce((s,v)=>s+v,0);
 function A(x,b,L,K,S){const z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t))),P=x.m.map((m,i)=>({m,h:x.h[i],i,res:1})),V=[],seen=new Set();
 for(let j=0;j<b.m.length;j++){let w=Math.min(b.r,b.h[j]),e=x.m.length?Math.floor(w*(K+z)/(2*K)):w;if(e<Math.ceil(S/4))continue;let i=z>0?x.m.findIndex((m,i)=>m===b.m[j]&&!seen.has(i)):-1;
 if(i>=0){seen.add(i);P[i].h=Math.min(S,P[i].h+Math.ceil(e/4));V.push(e)}else P.push({m:b.m[j],h:e,i:j,res:0})}
 let Q=P.sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L).sort((a,b)=>b.res-a.res||a.i-b.i);
 for(let v of Q)if(!v.res)V.push(v.h);
 let G=V.length?Math.floor(sum(V)/V.length)-Math.floor(S*V.length/(2*L)):0,d=(b.t-x.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
 return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:cl(x.r+G,S),t:V.length?x.m.length?(x.t+(z>0?step:0)+K)%K:b.t:x.t,s:V.length&&!x.m.length?b.s:x.s};}
 function E(x,b,K){let z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t)));if(!b.m.length||b.m.length>x.m.length||z>=0||!b.m.every((m,i)=>m===x.m[i]))return x;
 let m=[],h=[],loss=0;for(let i=0;i<x.m.length;i++){let d=i<b.m.length?Math.min(x.h[i],Math.floor(Math.min(b.r,b.h[i])*(-z)/K)):0;loss+=d;if(x.h[i]>d){m.push(x.m[i]);h.push(x.h[i]-d)}}return {...x,m,h,r:Math.max(0,x.r-Math.floor(loss/b.m.length))};}
 function T(x,b,K,S){let used=new Set(),m=[],h=[];for(let i=0;i<x.m.length;i++){let j=b.m.findIndex((v,j)=>v===x.m[i]&&!used.has(j));if(j>=0){used.add(j);m.push(x.m[i]);h.push(Math.min(x.h[i],b.h[j]))}}
 let dp=Array(b.m.length+1).fill(0);for(let a of x.m){let prev=0;for(let j=1;j<=b.m.length;j++){let old=dp[j];dp[j]=a===b.m[j-1]?prev+1:Math.max(dp[j],dp[j-1]);prev=old;}}
 let N=x.m.length+b.m.length,z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t))),P=N?2*K*N+(8*K+z)*(m.length+dp.at(-1)):1,Q=N?10*K*N:5;
 return {m,h,r:cl(Math.floor(x.r*b.r*P/(S*Q)),S),t:(x.t+b.t)%K,s:x.s*b.s};}
 let totals={profiles:0,unary:0,binary:0,ternary:0,parity:0,formulas:0,canalizing:0,majorityCompact:0,ternaryANF:0,gateExecutions:0},rows=[],example=null;
 for(let L of [1,2,3,6,8])for(let K of [2,3,4,5,8,13])for(let S of [1,2,3,4,5,16,63,1000]){
 const tau=Math.ceil(S/4),C=b=>({m:Array(L).fill(0),h:Array(L).fill(tau),r:0,t:0,s:b?-1:1}),J=b=>({...C(b),r:tau}),nt=x=>T(x,C(1),K,S),xor=(x,y)=>T(x,y,K,S);
 const canal=(x,y,erased,constant,flip)=>T(A(T(x,E(y,J(1-erased),K),K,S),J(constant^flip),L,K,S),C(flip),K,S);
 const or=(x,y)=>canal(x,y,1,1,0),nand=(x,y)=>canal(x,y,0,1,0),and=(x,y)=>canal(x,y,0,0,1),nor=(x,y)=>canal(x,y,1,0,1),maj=(x,y,z)=>xor(and(x,y),and(xor(x,y),z)),compactMaj=(x,y,z)=>xor(x,and(xor(x,y),xor(x,z)));
 const check=(v,b,label)=>assert(key(v)===key(C(b)),label+JSON.stringify({L,K,S,v,b}));
 const gates=[["AND",and,(a,b)=>a&b],["OR",or,(a,b)=>a|b],["XOR",xor,(a,b)=>a^b],["NAND",nand,(a,b)=>1-(a&b)],["NOR",nor,(a,b)=>1-(a|b)],["XNOR",(x,y)=>nt(xor(x,y)),(a,b)=>1-(a^b)]];
 let truth={};for(let a of [0,1]){check(nt(C(a)),1-a,"NOT");totals.unary++;for(let b of [0,1]){
 for(let [n,f,g] of gates){check(f(C(a),C(b)),g(a,b),n);totals.binary++;(truth[n]??=[]).push(g(a,b));}
 for(let c of [0,1]){check(maj(C(a),C(b),C(c)),Number(a+b+c>=2),"MAJ");totals.ternary++;check(compactMaj(C(a),C(b),C(c)),Number(a+b+c>=2),"MAJ compact");totals.majorityCompact++;}}}
 // All 16 binary functions by XOR of monomials (algebraic normal form), constants included.
 for(let mask=0;mask<16;mask++){
 const f=(a,b)=>(mask>>(2*a+b))&1,coeff=[f(0,0),f(1,0)^f(0,0),f(0,1)^f(0,0),f(1,1)^f(1,0)^f(0,1)^f(0,0)];
 for(let a of [0,1])for(let b of [0,1]){if(coeff[3]){const erased=coeff[1],constant=f(0,erased),flip=f(0,1-erased)^(1-erased);check(canal(C(a),C(b),erased,constant,flip),f(a,b),"canalizing");totals.canalizing++;}let v=C(coeff[0]);if(coeff[1])v=xor(v,C(a));if(coeff[2])v=xor(v,C(b));if(coeff[3])v=xor(v,and(C(a),C(b)));check(v,f(a,b),"ANF");totals.formulas++;}
 }
 // All 256 ternary functions on 12 representative profiles, via the Boolean Möbius transform.
 if([1,6].includes(L)&&[2,3,8].includes(K)&&[1,1000].includes(S)){
  for(let truthMask=0;truthMask<256;truthMask++){
   const coefficients=Array.from({length:8},(_,m)=>(truthMask>>m)&1);
   for(let j=0;j<3;j++)for(let m=0;m<8;m++)if(m&(1<<j))coefficients[m]^=coefficients[m^(1<<j)];
   for(let m=0;m<8;m++){
    const inputs=Array.from({length:3},(_,j)=>C((m>>j)&1));let terms=[];
    for(let k=0;k<8;k++)if(coefficients[k]){let factors=inputs.filter((_,j)=>k&(1<<j));terms.push(factors.length?factors.reduce(and):C(1));}
    let out=terms.length?terms.reduce(xor):C(0);check(out,(truthMask>>m)&1,"ternary ANF");totals.ternaryANF++;
   }
  }
 }
 // All bit words of length 1..8: sequential parity, plus balanced reduction.
 function bal(a){if(a.length===1)return a[0];let k=a.length>>1;return xor(bal(a.slice(0,k)),bal(a.slice(k)))}
 for(let n=1;n<=8;n++)for(let m=0;m<2**n;m++){let bits=Array.from({length:n},(_,i)=>(m>>i)&1),v=bits.map(C),expected=bits.reduce((a,b)=>a^b,0);check(v.reduce(xor),expected,"parity");check(bal(v),expected,"balanced parity");totals.parity+=2;}
 totals.profiles++;rows.push({B:2,L,K,S,not:1,xor:1,or:4,nand:4,and:4,nor:4,majority:7,majorityDepth:6,majorityParallel:10,majorityParallelDepth:5});
 if(L===6&&K===8&&S===1000)example={encoding:[C(0),C(1)],constants:[J(0),J(1)],truth};
 }
 delete totals.gateExecutions;
 return {status:"PASS_EXACT",totals,rows,reference:example};
}
console.log(JSON.stringify(verifyBoolean(),null,2));
