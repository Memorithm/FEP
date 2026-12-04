"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const min=(...a)=>Math.min(...a),max=(...a)=>Math.max(...a),ceil=(x,y)=>Math.floor((x+y-1)/y),mod=(x,y)=>(x%y+y)%y;
 function count(d,k){let c=0;for(let j=0;j<=k;j++)c+=max(0,min(k,d-1-j)+1);return c}
 function cap(d,k,R,i){const L=d+2*R,emin=max(0,i-d-R),emax=min(i,R),h=min(i-2*emin+2,2*k+1-i+2*emax);
  return max(0,min(k+1,ceil(k+emax-emin+1,2*k),ceil(h,2*k)));
 }
 function capacity(d,k,R){let s=0;for(let i=0;i<d+2*R;i++)s+=cap(d,k,R,i);return s}
 let evaluations=0,monotoneChecks=0,coarseChecks=0;
 const rows=[];
 for(const m of [5,7,11,13,17,19,23,29,31,53,61,101,251,1009]){
  const k0=BigInt(m)*Q/(4n*B),k1=BigInt(m)*Q/(4n*A);check(k0===k1,"stable k");
  const k=Number(k0),C=count(m,k);
  check(m>=k+2&&m<=2*k,"m regime");
  check(C===(k+1)**2-(2*k-m+1)*(2*k-m+2)/2,"pair count");
  function test(R){evaluations++;const L=m+2*R,c=capacity(m,k,R);
   check(2*k*c<=3*k*L+R*(R+m),"coarse analytic envelope");coarseChecks++;
   return c<C;
  }
  let l=0,h=1;check(test(0),"initial exclusion");
  while(test(h)){l=h;h*=2;check(h<2**30,"search range")}
  while(h-l>1){const mid=Math.floor((l+h)/2);if(test(mid))l=mid;else h=mid}
  const before=capacity(m,k,l),after=capacity(m,k,h);
  check(h===l+1&&before<C&&after>=C,"threshold");
  for(let i=0;i<m+2*l;i++){check(cap(m,k,l,i)<=cap(m,k,h,i),"pointwise monotonicity");monotoneChecks++}
  rows.push({m,k,requiredCrossings:C,excludedBudget:l,excludedLength:m+2*l,capacityAtExcluded:before,firstUnexcludedLength:m+2*h,capacityAtNext:after});
 }
 // Exact local checks with rational physical phases. Each chain's errors
 // are nondecreasing from the near to the far endpoint, as required.
 let localConfigurations=0,targetArcs=0,positiveCrossings=0,maxLocalCrossings=0;
 let seed=34167;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
 const scale=16;
 for(let k=3;k<=8;k++)for(let R=0;R<=12;R++)for(let trial=0;trial<24;trial++){
  const d=k+2,L=d+2*R,i=rnd(L),emin=max(0,i-d-R),emax=min(i,R),u=1+rnd(scale-1),v=1+rnd(2*scale-2*u-1),H=2*k*scale+u+v,D=2*H;
  const e=()=>Array.from({length:k+1},()=>emin+rnd(emax-emin+1)).sort((a,b)=>a-b);
  const a=e(),b=e(),x=a.map((z,j)=>-u-2*j*scale+(i-2*z)*scale),y=b.map((z,j)=>u+2*j*scale+(-i+2*z)*scale);
  for(let j=1;j<=k;j++)check(x[j-1]-x[j]>=2*scale&&y[j]-y[j-1]>=2*scale,"spacing");
  const cuts=[...new Set([0,D,...[...x,...y].flatMap(z=>[mod(z,D),mod(z+H,D)])])].sort((a,b)=>a-b);
  for(let j=1;j<cuts.length;j++){
   const t=cuts[j]+cuts[j-1],sign=z=>mod(t-2*z,2*D)<2*H?1:-1;
   let c=0;const centres=new Set();
   for(const p of x)for(const q of y)if(p<q&&p+scale*sign(p)>q+scale*sign(q)){
    check(q-p<2*scale&&sign(p)===1&&sign(q)===-1,"forward crossing");
    const centre=t+2*D*(Math.floor((2*p-t)/(2*D))+1);
    check(2*p<centre&&centre<2*q&&!centres.has(centre),"unique attractive centre");
    centres.add(centre);c++;
   }
   check(c<=cap(d,k,R,i),"local capacity");targetArcs++;positiveCrossings+=c;maxLocalCrossings=max(maxLocalCrossings,c);
  }
  localConfigurations++;
 }
 return{status:"PASS_EXACT",evaluations,monotoneChecks,coarseChecks,localConfigurations,targetArcs,positiveCrossings,maxLocalCrossings,rows};
}
console.log(JSON.stringify(verify()));
