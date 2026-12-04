"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const min=Math.min,max=Math.max,sub=(x,y)=>[x[0]-y[0],x[1]-y[1]],add=(x,y)=>[x[0]+y[0],x[1]+y[1]],abs=x=>x<0n?-x:x;
 const num=x=>{const n=Number(x);check(Number.isSafeInteger(n)&&BigInt(n)===x,"safe integer");return n};
 let affineChecks=0,candidateChecks=0,occupationChecks=0,directOracleChecks=0,dominanceChecks=0,monotoneChecks=0,evaluations=0,partialChecks=0;
 function sign(x){affineChecks++;check(!(x[0]<0n&&x[1]>0n||x[0]>0n&&x[1]<0n),"unstable affine sign");const s=x[0]||x[1];return s<0n?-1:s>0n?1:0}
 const cmp=(x,y)=>sign(sub(x,y)),zero=[0n,0n];

 // Insertion sort fixes the number and order of comparisons across JS engines.
 function stableSort(arr){for(let i=1;i<arr.length;i++){const x=arr[i];let j=i;while(j>0&&cmp(arr[j-1],x)>0){arr[j]=arr[j-1];j--}arr[j]=x;}return arr;}
 function engine(m){
  const N=BigInt(m)*Q,den=[2n*B,2n*A],half=[N,N];
  const k0=N/(2n*den[0]),k1=N/(2n*den[1]);check(k0===k1,"stable k");
  const k=num(k0),theta=den.map(d=>N-2n*k0*d);
  const lower=cmp(theta,den)<0;check(cmp(theta,den)!==0,"irrational branch");
  const eta=lower?theta:sub(den.map(x=>2n*x),theta);
  check(sign(eta)>0&&cmp(eta,den)<0,"eta range");
  const q0=den[0]/eta[0],q1=den[1]/eta[1];check(q0===q1,"stable q");
  const q=num(q0),M=lower?2*k*q+1:2*(k+1)*q-1,C=(k+1)**2-(2*k-m+1)*(2*k-m+2)/2;
  check(m>=k+2&&m<=2*k,"module regime");
  const Rmax=Math.ceil((C-m)/2),Dmax=k+Rmax;
  check(Number.isSafeInteger((Dmax+M+m)**2),"bounded integer arithmetic");
  const candidates=[{j:0,r:zero}],thresholds=[0],sorted=[zero];let best=1;
  const nMax=num((BigInt(Dmax+1)*den[0])/N);
  for(let n=1;n<=nMax;n++){
   const j0=BigInt(n)*N/den[0],j1=BigInt(n)*N/den[1];check(j0===j1,"stable floor nQ");
   for(const j of [j0,j0+1n]){
    if(j>BigInt(Dmax))continue;
    const r=den.map(d=>j*d-BigInt(n)*N);candidateChecks++;
    if(cmp(r,eta)>=0||cmp(r,eta.map(x=>-x))<=0)continue;
    const J=num(j);check(J>candidates.at(-1).j,"ordered candidate indices");
    candidates.push({j:J,r});sorted.push(r);stableSort(sorted);
    let l=0,current=0;
    for(let h=0;h<sorted.length;h++){
     while(cmp(sub(sorted[h],sorted[l]),eta)>=0)l++;
     current=max(current,h-l+1);
    }
    occupationChecks++;check(current>=best&&current<=best+1,"incremental maximum");
    if(current>best){thresholds.push(J);best=current}
   }
  }
  check(thresholds.every((t,i)=>t>=i*M),"spacing dominance");
  function occupation(D){let l=0,h=thresholds.length;while(l+1<h){const mid=(l+h)>>1;if(thresholds[mid]<=D)l=mid;else h=mid}return l+1}
  // Direct oracle: sort every integer phase J mod Q, duplicate the
  // circular array, and scan intervals of width strictly less than eta.
  function direct(D){
   const points=[];
   for(let j=0;j<=D;j++){
    const x=den.map(d=>BigInt(j)*d),n0=x[0]/N,n1=x[1]/N;check(n0===n1,"stable direct quotient");
    points.push(x.map(v=>v-n0*N));
   }
   stableSort(points);const all=[...points,...points.map(x=>add(x,half))];
   let l=0,b=1;
   for(let h=0;h<all.length;h++){while(h-l>=points.length||cmp(sub(all[h],all[l]),eta)>=0)l++;b=max(b,h-l+1)}
   return b;
  }
  const tests=new Set(Array.from({length:min(128,Dmax)+1},(_,i)=>i));
  for(const t of thresholds)if(t<=512){tests.add(t);if(t>0)tests.add(t-1)}
  for(const D of tests){check(direct(D)===occupation(D),"direct circular oracle");directOracleChecks++}
  function width(R,i){const l=max(0,i-m-R),h=min(i,R);return min(k+h-l,i-2*l,2*(k+h)-i)}
  function cap(R,i,old=false){const D=width(R,i);return D<0?0:min(k+1,old?1+Math.floor(D/M):occupation(D))}
  function sum(R,old=false){evaluations++;let n=0;for(let i=0;i<m+2*R;i++)n+=cap(R,i,old);return n}
  function threshold(old){let l=0,h=Rmax;check(sum(l,old)<C&&sum(h,old)>=C,"threshold bracket");
   while(h-l>1){let mid=Math.floor((l+h)/2);if(sum(mid,old)<C)l=mid;else h=mid}
   const before=sum(l,old),after=sum(h,old);check(before<C&&after>=C,"threshold");return{R:l,L:m+2*l,before,after}
  }
  const old=threshold(true),now=threshold(false);check(now.R>=old.R,"horizon dominance");
  for(let i=0;i<now.L;i++){const c=cap(now.R,i);check(c<=cap(now.R,i,true),"capacity dominance");dominanceChecks++;check(c<=cap(now.R+1,i),"capacity monotonicity");monotoneChecks++}
  // Optional partial loss: at the first unexcluded horizon, if L<C,
  // two crossings are impossible for u below the nearest nonzero
  // signed lattice residual in the maximal feasible J span.
  const nextR=now.R+1,nextL=now.L+2;
  let delta=eta;
  if(nextL<C){
   for(const {j,r} of candidates){if(j===0||j>k+nextR)continue;const ar=sign(r)<0?r.map(x=>-x):r;if(cmp(ar,delta)<0)delta=ar}
   check(sign(delta)>0&&cmp(delta,eta)<=0,"positive partial obstruction");
   partialChecks++;
  }
  const partial=nextL<C?{widthLower:{numerator:delta[0].toString(),denominator:den[0].toString()},widthUpper:{numerator:delta[1].toString(),denominator:den[1].toString()}}:null;
  // Endpoint order may reverse for a decreasing affine residual;
  // report the two endpoint values explicitly instead of sorted labels.
  if(partial){partial.widthAtQLower=partial.widthLower;partial.widthAtQUpper=partial.widthUpper;delete partial.widthLower;delete partial.widthUpper}
  return {m,k,q,M,C,Dmax,candidates:candidates.length,occupationThresholds:thresholds,oldExcludedLength:old.L,excludedLength:now.L,capacityAtExcluded:now.before,firstUnexcludedLength:nextL,capacityAtNext:now.after,partialAtNext:partial}
 }
 const rows=[5,7,11,13,17,19,23,29,31,53,61,101,223,233,251,997,1009].map(engine);
 return {status:"PASS_EXACT",affineChecks,candidateChecks,occupationChecks,directOracleChecks,dominanceChecks,monotoneChecks,evaluations,partialChecks,rows};
}
console.log(JSON.stringify(verify()));
