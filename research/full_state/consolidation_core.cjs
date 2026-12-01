/* FEP: exact confirmation-forgetting scalar schedules. */
function consolidation(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 function parameters(p,e,d){assert(e.length>=1&&e.length<=p.L&&e.every(x=>Number.isSafeInteger(x)&&x>=Math.ceil(p.S/4)&&x<=p.S),"admissible evidence");assert(Number.isSafeInteger(d)&&d>=0&&d<=p.S,"forget duration");let n=e.length,g=Math.floor(e.reduce((a,b)=>a+b,0)/n),phi=Math.floor(p.S*n/(2*p.L));return {n,g,phi,c:e.map(x=>Math.ceil(x/4)),a:g-phi,d,C:p.S-d};}
 function scalar(x,a,d,S){return Math.max(0,Math.min(S-d,x+a-d));}
 function classify(p,e,d){let k=parameters(p,e,d),delta=[...k.c,k.a].map(x=>x-d),tau=Math.ceil(p.S/4);return {...k,delta,protects: k.C>=tau&&delta.every(x=>x>=0),neutral:delta.every(x=>x===0),strictUnsaturatedFixedPossible:k.C>tau&&delta.every(x=>x===0)};}
 // Exact affine upper-clipped composition while requiring all intermediate states >= tau.
 // x_i=min(C_i,x_{i-1}+delta_i), valid until an admissibility violation.
 function coordinate(schedule,S,tau){
  let P=0,C=Infinity,R=tau;for(let {a,d} of schedule){let v=a-d;P+=v;C=Math.min(S-d,C+v);R=Math.max(R,tau-P);if(C<tau)return {viable:false,reason:"prefix ceiling",P,C,R};}
  if(P<0||R>S||C<R)return {viable:false,reason:"negative drift or incompatible return",P,C,R};
  return {viable:true,P,C,R,fixed:P===0?[R,Math.min(C,S)]:[C,C]};
 }
 // Exclude upper saturation even at the intermediate consolidation step.
 function unsaturated(schedule,S,tau){
  let P=0,R=tau,U=S-1;for(let {a,d} of schedule){P+=a-d;R=Math.max(R,tau-P);U=Math.min(U,S-1-d-P);}
  return P===0&&R<=U?{P,R,U}:null;
 }
 function periodic(p,events){let ks=events.map(x=>parameters(p,x.e,x.d));let n=ks[0].n;assert(ks.every(x=>x.n===n),"constant motif");let tau=Math.ceil(p.S/4);
 return Array.from({length:n+1},(_,i)=>coordinate(ks.map(k=>({a:i<n?k.c[i]:k.a,d:k.d})),p.S,tau));}
 return {parameters,scalar,classify,coordinate,unsaturated,periodic,assert};
}
module.exports=consolidation();
