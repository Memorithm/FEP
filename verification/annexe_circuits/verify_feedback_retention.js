'use strict';
function verifyFeedback(){
 const assert=(v,m)=>{if(!v)throw Error(m)},key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]),cl=(r,S)=>Math.max(0,Math.min(S,r));
 function kernel(L,K,S){
  const tau=Math.ceil(S/4);
  function z(a,b){let d=(b.t-a.t+K)%K;return a.s*b.s*(K-2*Math.min(d,K-d))}
  function A(a,b){
   let zz=z(a,b),pool=a.m.map((m,i)=>({m,h:a.h[i],i,res:1})),V=[],used=new Set();
   for(let j=0;j<b.m.length;j++){
    let w=Math.min(b.r,b.h[j]),e=a.m.length?Math.floor(w*(K+zz)/(2*K)):w;
    if(e<tau)continue;
    let i=zz>0?a.m.findIndex((v,i)=>v===b.m[j]&&!used.has(i)):-1;
    if(i>=0){used.add(i);pool[i].h=Math.min(S,pool[i].h+Math.ceil(e/4));V.push(e)}
    else pool.push({m:b.m[j],h:e,i:j,res:0});
   }
   let Q=pool.sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L).sort((a,b)=>b.res-a.res||a.i-b.i);
   for(let q of Q)if(!q.res)V.push(q.h);
   if(!V.length)return a;
   let d=(b.t-a.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
   return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:cl(a.r+Math.floor(V.reduce((u,v)=>u+v,0)/V.length)-Math.floor(S*V.length/(2*L)),S),t:a.m.length?(a.t+(zz>0?step:0)+K)%K:b.t,s:a.m.length?a.s:b.s};
  }
  function T(a,b){
   let used=new Set(),m=[],h=[];
   for(let i=0;i<a.m.length;i++){let j=b.m.findIndex((v,j)=>v===a.m[i]&&!used.has(j));if(j>=0){used.add(j);m.push(a.m[i]);h.push(Math.min(a.h[i],b.h[j]))}}
   let dp=Array(b.m.length+1).fill(0);for(let x of a.m){let p=0;for(let j=1;j<=b.m.length;j++){let v=dp[j];dp[j]=x===b.m[j-1]?p+1:Math.max(dp[j],dp[j-1]);p=v}}
   let n=a.m.length+b.m.length,P=n?2*K*n+(8*K+z(a,b))*(m.length+dp.at(-1)):1,Q=n?10*K*n:5;
   return {m,h,r:cl(Math.floor(a.r*b.r*P/(S*Q)),S),t:(a.t+b.t)%K,s:a.s*b.s}
  }
  function E(a,b){let zz=z(a,b),q=b.m.length;if(!q||zz>=0||q>a.m.length||b.m.some((v,i)=>v!==a.m[i]))return a;
   let losses=a.h.map((h,i)=>i<q?Math.min(h,Math.floor(Math.min(b.r,b.h[i])*(-zz)/K)):0),h=a.h.map((v,i)=>v-losses[i]);
   return {...a,m:a.m.filter((_,i)=>h[i]>0),h:h.filter(v=>v>0),r:Math.max(0,a.r-Math.floor(losses.reduce((u,v)=>u+v,0)/q))}
  }
  return {A,T,E,tau}
 }


 function F(x,d){return {...x,m:x.m.filter((_,i)=>x.h[i]>d),h:x.h.filter(h=>h>d).map(h=>h-d),r:Math.max(0,x.r-d)}}
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const totals={profiles:0,guardChecks:0,controlTables:0,controlChecks:0,feedbackSteps:0,positiveCases:0,negativeCycles:0,negativeSteps:0,mutualCases:0,mutualSteps:0,arbitraryUpdates:0,arbitraryLaneChecks:0};
 let rows=[],official=null,seed=0x9e3779b9;
 const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
 for(let [B,L,K,S] of [[2,1,2,1],[2,1,3,5],[2,2,2,2],[2,2,5,8],[3,3,3,17],[3,3,8,63],[6,6,5,128],[36,6,8,1000]]){
  let {A,T,E,tau}=kernel(L,K,S),g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),w=Math.min(B,L),N=2**w;
  const empty=(s=1)=>({m:[],h:[],r:0,t:0,s}),one=(i,s=1,h=1,r=0)=>({m:[i],h:[h],r,t:0,s}),J=(i,s=1)=>one(i,s,S,S);
  const encode=h=>({m:h.map((v,i)=>v?i:-1).filter(i=>i>=0),h:h.filter(v=>v>0),r:0,t:0,s:1}),M=encode(Array(w).fill(S));
  const C=b=>one(0,b?-1:1),xor=T,not=x=>T(x,C(1));
  const and=(x,y)=>T(A(T(x,E(y,one(0,-1,tau,tau))),one(0,-1,tau,tau)),C(1));
  // Threshold gate from an immutable snapshot, no runtime inspection of a bit.
  const iso=(x,i,theta,s)=>T(one(i,s),F(x,theta-1));
  const low=(x,i,j,theta)=>E(A(iso(x,i,theta,-1),J(j)),J(i));
  const high=(x,i,j,theta)=>{let v=E(A(iso(x,i,theta,1),J(i,-1)),J(i,-1));return E(A(v,J(j)),J(i))};
  const guard=(x,i,theta)=>T(A(A(empty(),high(x,i,0,theta)),J(0,-1)),C(1));
  const pulse=(v,j)=>E(A(E(not(v),J(0,-1)),J(j)),J(0));
  const normalize=x=>T(M,x);
  // ANF compilation occurs before evaluation. No predicate on X is inspected in the evaluator.
  function compiler(table){let a=table.slice();for(let i=0;i<w;i++)for(let m=0;m<N;m++)if(m&(1<<i))a[m]^=a[m^(1<<i)];
   let terms=a.map((v,m)=>v?m:-1).filter(m=>m>=0);
   return bits=>{let y=C(0);for(let m of terms){let z=C(1);for(let i=0;i<w;i++)if(m>>i&1)z=and(z,bits[i]);y=xor(y,z)}return y};
  }
  function update(x,pulses,d){return normalize(F(pulses.reduce((y,b)=>A(y,b),x),d))}
  const scalar=(h,b,d)=>Math.max(0,(b?(h?Math.min(S,h+c):g):h)-d);
  let boundaries=[...new Set([0,1,tau,Math.max(0,tau-1),S-1,S])];
  for(let i=0;i<w;i++)for(let j=0;j<w;j++)for(let h of boundaries)for(let theta of [...new Set([1,tau,Math.max(1,S-1),S])]){
   let a=Array(w).fill(0);a[i]=h;let x=encode(a),b=Number(h>=theta);
   assert(key(guard(x,i,theta))===key(C(b)),"threshold code");
   for(let [v,want] of [[high(x,i,j,theta),b],[low(x,i,j,theta),1-b],[pulse(C(b),j),b]]){
    assert(v.m.length?want===1&&key(v)===key(one(j,1,S,g)):want===0,"active pulse");totals.guardChecks++;
   }
  }
  // Exhaust all Boolean functions on <=3 bits, then deterministic functions at wider width.
  let tables=[];
  if(w<=3)for(let m=0;m<2**N;m++)tables.push(Array.from({length:N},(_,i)=>m>>i&1));
  else for(let j=0;j<20;j++)tables.push(Array.from({length:N},()=>rand(2)));
  for(let table of tables){let f=compiler(table);for(let m=0;m<N;m++){let bits=Array.from({length:w},(_,i)=>C(m>>i&1)),v=f(bits);
   assert(key(v)===key(C(table[m])),"ANF control");totals.controlChecks++}totals.controlTables++}
  // All controls computed from the same previous state, then applied in fixed order.
  for(let n=0;n<128;n++){
   let hs=Array.from({length:w},()=>rand(S+1)),theta=Array.from({length:w},()=>1+rand(S)),d=rand(S+1),x=encode(hs);
   let tables=Array.from({length:w},()=>Array.from({length:N},()=>rand(2))),rules=tables.map(compiler);
   let inputs=theta.map((v,i)=>guard(x,i,v)),raw=rules.map((f,j)=>pulse(f(inputs),j));
   let bits=hs.reduce((m,h,i)=>m|((h>=theta[i]?1:0)<<i),0),expected=encode(hs.map((h,i)=>scalar(h,tables[i][bits],d)));
   assert(key(update(x,raw,d))===key(expected),"simultaneous arbitrary controlled refresh");
   totals.arbitraryUpdates++;totals.arbitraryLaneChecks+=w;
  }
  // Positive feedback: low basin decays, high basin remains above threshold.
  for(let d of [...new Set([1,Math.max(1,c-1),c])])for(let theta of [...new Set([1,tau,Math.max(1,S-d)])]){
   if(d>c||d>=S||theta>S-d)continue;
   for(let h0 of boundaries){let h=h0,x=encode([h,...Array(w-1).fill(0)]),on=h>=theta;
    let horizon=Math.ceil(S/d)+Math.ceil(S/Math.max(1,c-d))+2;
    for(let n=0;n<horizon;n++){x=update(x,[high(x,0,0,theta)],d);h=scalar(h,Number(h>=theta),d);
     assert(key(x)===key(encode([h,...Array(w-1).fill(0)])),"positive feedback");assert((h>=theta)===on,"basin invariant");totals.feedbackSteps++;
     if(!h||on&&(c===d||h===S-d))break;
    }
    assert(on?h>=theta:h===0,"positive attractor");totals.positiveCases++;
   }
  }
  // Negative feedback: unsaturated interval is a translation modulo c.
  let ds=[...new Set([1,Math.max(1,Math.floor(c/2)),c-1,7])].filter(d=>d>0&&d<c);
  for(let d of ds)for(let theta of [...new Set([d+1,Math.floor(S/2),S-c+1])]){
   if(theta<=d||theta+c-1>S)continue;
   let q=c/gcd(c,d),lo=theta-d,hi=theta+c-d-1;
   let starts=c<=32?Array.from({length:c},(_,i)=>lo+i):[lo,lo+1,theta-1,theta,hi];
   for(let h0 of new Set(starts)){
    let h=h0,x=encode([h,...Array(w-1).fill(0)]),origin=key(x);
    for(let n=1;n<=q;n++){
     x=update(x,[low(x,0,0,theta)],d);h=lo+((h0-lo-n*d)%c+c)%c;
     assert(key(x)===key(encode([h,...Array(w-1).fill(0)]))&&h>=lo&&h<=hi,"negative feedback rotation");
     assert((key(x)===origin)===(n===q),"minimal period");totals.negativeSteps++;
    }
    totals.negativeCycles++;
   }
  }
  if(w>=2&&c>1){
   let d=1,theta=Math.min(tau,S-d),hmax=S-d;
   const mutual=x=>update(x,[low(x,1,0,theta),low(x,0,1,theta)],d);
   for(let [a,b] of [[hmax,0],[0,hmax],[theta,0],[0,theta],[hmax,theta-1],[theta-1,hmax]]){
    let x=encode([a,b,...Array(w-2).fill(0)]),left=a>=theta,right=b>=theta;
    assert(left!==right,"exclusive basin");
    for(let n=0;n<2*S+2;n++){x=mutual(x);[a,b]=[scalar(a,Number(b<theta),d),scalar(b,Number(a<theta),d)];
     assert(key(x)===key(encode([a,b,...Array(w-2).fill(0)])),"mutual feedback");
     assert((a>=theta)===left&&(b>=theta)===right,"mutual basin");totals.mutualSteps++;
     if(left&&a===hmax&&b===0||right&&b===hmax&&a===0)break;
    }
    assert(left?a===hmax&&b===0:b===hmax&&a===0,"mutual attractor");totals.mutualCases++;
   }
  }
  if(B===36){
   let theta=500,d=7,h0=theta-d,q=c/gcd(c,d),x=encode([h0,...Array(w-1).fill(0)]),trace=[h0];
   for(let n=1;n<=q;n++){x=update(x,[low(x,0,0,theta)],d);trace.push(x.h[0]);}
   assert(key(x)===key(encode([h0,...Array(w-1).fill(0)])),"official orbit");
   official={B,L,K,S,g,c,theta,d,q,range:[theta-d,theta+c-d-1],trace,mutualStable:[[S-1,0],[0,S-1]]};
  }
  totals.profiles++;rows.push({B,L,K,S,w,tau,g,c});
 }
 return {status:"PASS_EXACT",totals,rows,official,scope:"threshold guards and native ANF control of fixed synchronous refresh; full decorated state checks; positive and negative feedback and mutual inhibition; no runtime bit inspection in constructed maps"};
}
console.log(JSON.stringify(verifyFeedback(),null,2));
