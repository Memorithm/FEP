"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const floor=(a,b)=>{check(b>0n,"denominator");let q=a/b;return a<0n&&a%b!==0n?q-1n:q};
 const ceil=(a,b)=>-floor(-a,b);
 const clamp=(a,M)=>a<0n?0n:a>M?M:a;
 const isqrt=n=>{check(n>=0n,"sqrt domain");let a=0n,b=n+1n;while(b-a>1n){let c=(a+b)>>1n;if(c*c<=n)a=c;else b=c}return a};
 const csqrt=n=>{let a=isqrt(n);return a*a===n?a:a+1n};
 const rat=(a,b=1)=>[BigInt(a),BigInt(b)];
 const leaf=(a,b)=>({op:"leaf",r:rat(a,b)});
 const F=(x,y,a,b)=>({op:"F",x,y,r:rat(a,b)});
 const E=(x,y,a,b)=>({op:"E",x,y,r:rat(a,b)});
 const J=(x,y)=>({op:"J",x,y});
 const C=(a,b)=>({op:"C",r:rat(a,b)});
 let intervalNodes=0,quantizedNodes=0,nestingChecks=0,nativeChecks=0,pointChecks=0,referenceChecks=0;
 // For each node the interval encloses both the unrounded continuous
 // evaluation and the native integer evaluation with floor-rounded leaves.
 function evaluate(t,M,prev=null){
  let x=t.x?evaluate(t.x,M,prev?.x):null,y=t.y?evaluate(t.y,M,prev?.y):null,l,u,z;
  const [a,b]=t.r??[0n,1n];
  if(t.op==="leaf"){l=floor(M*a,b);u=ceil(M*a,b);z=l}
  else if(t.op==="C"){l=M-ceil(M*a,b);u=M-floor(M*a,b);z=u}
  else if(t.op==="F"){l=clamp(x.l+y.l-ceil(M*a,b),M);u=clamp(x.u+y.u-floor(M*a,b),M);z=clamp(x.z+y.z-floor(M*a,b),M)}
  else if(t.op==="E"){l=clamp(floor(a*x.l*y.l,b*M),M);u=clamp(ceil(a*x.u*y.u,b*M),M);z=clamp(floor(a*x.z*y.z,b*M),M)}
  else if(t.op==="J"){l=isqrt(x.l*y.l);u=csqrt(x.u*y.u);z=isqrt(x.z*y.z)}
  else throw Error("op");
  check(0n<=l&&l<=z&&z<=u&&u<=M,"enclosure");intervalNodes++;nativeChecks++;
  if(prev){check(l>=2n*prev.l&&u<=2n*prev.u,"nested interval");nestingChecks++}
  return {l,u,z,x,y};
 }
 // Independent native evaluator: direct original integer laws.
 function native(t,M){
  quantizedNodes++;const [a,b]=t.r??[0n,1n];
  if(t.op==="leaf")return M*a/b;
  if(t.op==="C")return M-M*a/b;
  const x=native(t.x,M),y=native(t.y,M);
  if(t.op==="F")return clamp(x+y-M*a/b,M);
  if(t.op==="E")return clamp(a*x*y/(b*M),M);
  if(t.op==="J"){let q=0n;for(let i=1n;i*i<=x*y;i*=2n)q=i; // independent bitwise root
   let r=0n;while(q>0n){if((r+q)*(r+q)<=x*y)r+=q;q>>=1n}return r}
  throw Error("op")
 }
 // Rational oracle for subtrees containing no J. Exact, unrounded.
 function rational(t){
  const [a,b]=t.r??[0n,1n],clip=([p,q])=>p<0n?[0n,1n]:p>q?[1n,1n]:[p,q];
  if(t.op==="leaf")return [a,b];
  if(t.op==="C")return [b-a,b];
  if(t.op==="J")return null;
  const x=rational(t.x),y=rational(t.y);if(!x||!y)return null;
  const [p,q]=x,[r,s]=y;
  return t.op==="F"?clip([p*s*b+r*q*b-a*q*s,q*s*b]):clip([a*p*r,b*q*s]);
 }
 let trees=0;
 const examples=[];
 for(const a of [0,1,2,3,4])for(const b of [0,1,2,3,4])for(const c of [0,1,2,3,4]){
  const X=leaf(a,4),Y=leaf(b,4),Z=leaf(c,4);
  const ts=[F(E(X,Y,6,5),Z,1,3),E(F(X,Y,1,3),Z,11,10),J(F(X,Y,1,3),Z),F(J(X,Y),Z,2,5),E(J(X,Y),C(1,3),6,5),J(E(X,Y,1,1),J(Z,C(2,7))),F(C(1,3),E(X,Y,1,1),2,7)];
  for(const t of ts){trees++;const r=rational(t);let prev=null;
   for(let j=0;j<=7;j++){
    const M=4n<<BigInt(j),v=evaluate(t,M,prev);
    check(v.z===native(t,M),"native oracle");referenceChecks++;
    if(r){check(v.l*r[1]<=M*r[0]&&M*r[0]<=v.u*r[1],"rational enclosure");pointChecks++}
    prev=v;
   }
  }
 }
 // Explicit failure of projecting the composition at a single outer rounding:
 // S=2; E(1/2,1/2)=1/4 ->0; F(E,1,1/2) coarse=1/2,
 // refined continuous=3/4, outer ceil gives 1 rather than 1/2.
 const example=F(E(leaf(1,2),leaf(1,2),1,1),leaf(1,1),1,2);
 const a=evaluate(example,2n),b=evaluate(example,4n,a);
 check(a.z===1n&&b.z===3n&&ceil(b.z,2n)===2n,"outer projection fails");
 // Sharp exponent family: native first echo 0 at S; h square roots with 1.
 // continuous x=(1/(2S))^(1/2^h); certify exact dyadic brackets by powers.
 let sharpChecks=0;
 const sharp=[];
 for(const S of [2n,4n,16n,64n,256n,1024n,4096n,65536n])for(let h=0;h<=4;h++){
  let t=E(leaf(1,S),leaf(1,2),1,1);for(let i=0;i<h;i++)t=J(t,leaf(1,1));
  let p=evaluate(t,S);check(p.z===0n,"zero coarse chain");
  let M=S;
  for(let j=1;j<=16;j++){M*=2n;p=evaluate(t,M,p)}
  const e=1n<<BigInt(h);
  check(2n*S*p.l**e<=M**e&&M**e<=2n*S*p.u**e,"exact power enclosure");
  check(p.z>0n,"fine nonzero");
  sharpChecks++;
  sharp.push({S:Number(S),h,refinedResolution:M.toString(),lower:p.l.toString(),upper:p.u.toString(),native:p.z.toString()})
 }
 return {status:"PASS_EXACT",trees,intervalNodes,quantizedNodes,nestingChecks,nativeChecks,pointChecks,referenceChecks,sharpChecks,projectionCounterexample:{S:2,coarse:a.z.toString(),fineResolution:4,fine:b.z.toString(),outerCeil:ceil(b.z,2n).toString()},sharp}
}
console.log(JSON.stringify(verify(),null,2));
