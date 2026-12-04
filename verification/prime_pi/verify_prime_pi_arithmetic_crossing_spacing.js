"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const min=Math.min,max=Math.max,ceil=(x,y)=>Math.floor((x+y-1)/y),mod=(x,y)=>(x%y+y)%y;
 const num=x=>{const n=Number(x);check(Number.isSafeInteger(n)&&BigInt(n)===x,"safe integer");return n};
 function arithmetic(m){
  const k0=BigInt(m)*Q/(4n*B),k1=BigInt(m)*Q/(4n*A);check(k0===k1,"stable k");
  const t0=BigInt(m)*Q-4n*k0*B,t1=BigInt(m)*Q-4n*k0*A,d0=2n*B,d1=2n*A;
  check(t0>0n&&t1<2n*d1&&t0*d1<t1*d0,"theta bracket");
  const lower=t1<d1;check(lower||t0>d0,"stable branch");
  const [e0,f0,e1,f1]=lower?[t0,d0,t1,d1]:[2n*d1-t1,d1,2n*d0-t0,d0];
  check(e0>0n&&e1<f1&&e0*f1<e1*f0,"eta bracket");
  const q=f1/e1;check(q===f0/e0&&q>=1n,"stable q");
  const M=lower?2n*k0*q+1n:2n*(k0+1n)*q-1n;
  // q Qphys - eta lies in [M-1,M); compare exact affine expressions.
  for(const [t,den] of [[t0,d0],[t1,d1]]){
   const eta=lower?t:2n*den-t;
   const val=q*(2n*k0*den+t)-eta;
   check(val>=(M-1n)*den&&val<M*den,"exact lattice spacing floor");
  }
  return{k:num(k0),q:num(q),M:num(M),branch:lower?"lower":"upper"};
 }
 function count(d,k){let c=0;for(let j=0;j<=k;j++)c+=max(0,min(k,d-1-j)+1);return c}
 function cap(d,k,M,R,i){
  const l=max(0,i-d-R),h=min(i,R),D=min(k+h-l,i-2*l,2*(k+h)-i);
  return D<0?0:min(k+1,1+Math.floor(D/M));
 }
 function oldCap(d,k,R,i){
  const l=max(0,i-d-R),h=min(i,R);
  return max(0,min(k+1,ceil(k+h-l+1,2*k),ceil(min(i-2*l+2,2*k+1-i+2*h),2*k)));
 }
 let evaluations=0,monotoneChecks=0,dominanceChecks=0,closedChecks=0;
 function capacity(d,k,M,R){
  const L=d+2*R;let c=0;check(Number.isSafeInteger((L+k+M)**2),"bounded exact arithmetic");
  for(let i=0;i<L;i++)c+=cap(d,k,M,R,i);
  check(M*c<=L*(M+k)+R*(R+d),"closed bound");closedChecks++;return c;
 }
 const rows=[];
 for(const m of [5,7,11,13,17,19,23,29,31,53,61,101,223,233,251,997,1009]){
  const {k,q,M,branch}=arithmetic(m),C=count(m,k);
  check(m>=k+2&&m<=2*k,"module regime");
  check(C===(k+1)**2-(2*k-m+1)*(2*k-m+2)/2,"pair count");
  const test=R=>{evaluations++;return capacity(m,k,M,R)<C};
  let l=0,h=1;check(test(0),"initial exclusion");
  while(test(h)){l=h;h*=2;check(h<2**28,"threshold bound")}
  while(h-l>1){const mid=Math.floor((l+h)/2);if(test(mid))l=mid;else h=mid}
  const before=capacity(m,k,M,l),after=capacity(m,k,M,h);
  check(h===l+1&&before<C&&after>=C,"threshold");
  for(let i=0;i<m+2*l;i++){
   const c=cap(m,k,M,l,i);
   check(c<=cap(m,k,M,h,i),"monotonicity");monotoneChecks++;
   check(c<=oldCap(m,k,l,i),"dominance");dominanceChecks++;
  }
  let old=0,oldHi=h;
  const oldSum=R=>{let c=0;for(let i=0;i<m+2*R;i++)c+=oldCap(m,k,R,i);return c};
  check(oldSum(0)<C&&oldSum(h)>=C,"old threshold bracket");
  while(oldHi-old>1){const mid=Math.floor((old+oldHi)/2);if(oldSum(mid)<C)old=mid;else oldHi=mid}
  const single=2*(M-k)>=C-m;
  if(single)check(m+2*h===C+(C-m)%2,"single crossing threshold");
  rows.push({m,k,q,M,branch,requiredCrossings:C,oldExcludedLength:m+2*old,excludedLength:m+2*l,capacityAtExcluded:before,firstUnexcludedLength:m+2*h,capacityAtNext:after,singleCrossingCondition:single});
 }
 // Exact local oracle: positions scaled to integers, targets represented
 // by twice the midpoints of all open phase arcs.
 let localConfigurations=0,targetArcs=0,positiveCrossings=0,centrePairs=0,maxLocalCrossings=0,sharpLocalWitnesses=0;
 function inspect(k,d,R,i,scale,u,v,a,b,onlyTarget=null){
  const theta=u+v,eta=min(theta,2*scale-theta),q=Math.floor(scale/eta),M=theta<scale?2*k*q+1:2*(k+1)*q-1;
  check(0<u&&u<eta&&eta<scale&&2*u+v<2*scale,"triangle");
  const H=2*k*scale+theta,D=2*H,l=max(0,i-d-R),h=min(i,R);
  for(const z of [a,b])check(z.length===k+1&&z.every((e,j)=>e>=l&&e<=h&&(j===0||e>=z[j-1])),"admissible counters");
  const x=a.map((e,j)=>-u+(i-2*(j+e))*scale),y=b.map((e,j)=>u+(-i+2*(j+e))*scale);
  const cuts=[...new Set([0,D,...[...x,...y].flatMap(z=>[mod(z,D),mod(z+H,D)])])].sort((a,b)=>a-b);
  const targets=onlyTarget===null?cuts.slice(1).map((z,j)=>z+cuts[j]):[onlyTarget];
  let witnessed=false;
  for(const t of targets){
   const sign=z=>{const r=mod(t-2*z,2*D);check(r!==0&&r!==2*H,"open target");return r<2*H?1:-1};
   const xs=x.map(sign),ys=y.map(sign),hits=[];
   for(let j=0;j<=k;j++)for(let n=0;n<=k;n++)if(x[j]<y[n]&&x[j]+scale*xs[j]>y[n]+scale*ys[n]){
    check(y[n]-x[j]===2*u&&xs[j]===1&&ys[n]===-1,"crossing gap");
    const J=j+a[j],K=n+b[n];
    check(J+K===i,"integer crossing equation");
    const centre=t+2*D*(Math.floor((2*x[j]-t)/(2*D))+1);
    check(2*x[j]<centre&&centre<2*y[n],"attractive centre");
    hits.push({centre,J});
   }
   for(let j=0;j<hits.length;j++)for(let n=0;n<j;n++){
    const dc=Math.abs(hits[j].centre-hits[n].centre),dj=Math.abs(hits[j].J-hits[n].J);
    check(dc>0&&dc%(2*D)===0,"distinct centres");
    check(dc/(2*D)>=q&&dj>=M,"arithmetic separation");
    centrePairs++;
    if(dc/(2*D)===q&&dj===M)witnessed=true;
   }
   check(hits.length<=cap(d,k,M,R,i),"strengthened local capacity");
   targetArcs++;positiveCrossings+=hits.length;maxLocalCrossings=max(maxLocalCrossings,hits.length);
  }
  localConfigurations++;
  return witnessed;
 }
 let seed=34167;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
 const scale=64;
 for(let k=3;k<=8;k++)for(const R of [0,1,2,4,8,16,32,64,128,256])for(let t=0;t<40;t++){
  const d=k+2,L=d+2*R,i=rnd(L),l=max(0,i-d-R),h=min(i,R);
  const u=1+rnd(scale-1);let v=1+rnd(2*scale-2*u-1);if(u+v===scale)continue;
  const e=()=>Array.from({length:k+1},()=>l+rnd(h-l+1)).sort((a,b)=>a-b);
  inspect(k,d,R,i,scale,u,v,e(),e());
 }
 // Sharpness of the arithmetic spacing alone in admissible local
 // configurations. This does not claim global reachability.
 for(let k=3;k<=8;k++)for(let q=1;q<=16;q++)for(const lower of [true,false]){
  const scale=2*(2*q+1),eta=4,theta=lower?eta:2*scale-eta,u=3,v=theta-u;
  const M=lower?2*k*q+1:2*(k+1)*q-1,R=M-k,i=M,d=k+2;
  const e=Array.from({length:k+1},(_,j)=>Math.floor(R*j/k));
  const H=2*k*scale+theta,D=2*H,target=2*mod(q*H,D);
  check(inspect(k,d,R,i,scale,u,v,e,e,target),"sharp local spacing witness");sharpLocalWitnesses++;
 }
 return{status:"PASS_EXACT",evaluations,monotoneChecks,dominanceChecks,closedChecks,localConfigurations,targetArcs,positiveCrossings,centrePairs,maxLocalCrossings,sharpLocalWitnesses,rows};
}
console.log(JSON.stringify(verify()));
