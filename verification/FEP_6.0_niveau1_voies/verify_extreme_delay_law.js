'use strict';
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a, assert=(v,m)=>{if(!v)throw Error(m)};
 let profiles=0,thresholds=0,fibres=0,ratioChecks=0,exactBounds=0;
 const snapshots=[];
 for(const P of [128,256,512,1024,2048]){
  const phi=Array(P+1).fill(0).map((_,i)=>i),mu=Array(P+1).fill(0);mu[1]=1;
  for(let i=1;i<=P;i++)for(let j=2*i;j<=P;j+=i)mu[j]-=mu[i];
  for(let i=2;i<=P;i++)if(phi[i]===i)for(let j=i;j<=P;j+=i)phi[j]-=phi[j]/i;
  const H=Array(P+2).fill(0),rows=[];let total=0;
  for(let q=2;2*q<P;q++){
   const hst=Array(P+2).fill(0),divs=[];
   for(let d=1;d<=q;d++)if(q%d===0)divs.push(d);
   for(let p=2*q+1;p<=P;p++)if(gcd(p,q)===1){
    const n=Math.floor(p/q),h=Math.floor(n/2)+1,r=n+1,e=+(r===2*h-1&&2*(3*h-2)*q<=3*p);
    const tau=Math.ceil(3*n/4),sat=Math.max(tau,Math.ceil((p-h-1+2*e)/2));
    assert(Math.abs(4*q*tau-3*p)<=4*q,"tau approximation");
    assert(Math.abs(4*q*sat-(2*q-1)*p)<=8*q,"sat approximation");
    assert(Math.abs(3*sat-(2*q-1)*tau)<=2*(2*q-1)+6,"ratio bound");
    ratioChecks++;hst[tau]++;H[tau]++;total++;
   }
   for(let i=P;i>=0;i--)hst[i]+=hst[i+1];
   rows.push({q,hst,divs});
  }
  for(let i=P;i>=0;i--)H[i]+=H[i+1];profiles+=total;
  const sample=[];
  for(const B of [8,16,32,64])for(let A=1;2*A<=B;A++){
   const T=Math.ceil(A*P/B),L=Math.floor(4*(T-1)/3)+1;
   let actual=0; const byQ=[];
   for(const {q,hst,divs} of rows){
    if(L*q>=P && 4*A*q>=3*B)continue;
    const c=hst[T],v=divs.reduce((s,d)=>s+mu[d]*Math.max(0,Math.floor(P/d)-L*q/d),0);
    assert(v===c,"exact tail fibre");
    const scale=3*B*q,expected=P*phi[q]*Math.max(0,3*B-4*A*q);
    const bound=divs.length+2*phi[q];
    assert(Math.abs(c*scale-expected)<=bound*scale,"finite extreme bound");
    if(4*A>=B&&c>0)assert(q===2||4*A===B&&q===3,"exclusive q=2 above 1/4 on tested grid");
    actual+=c;fibres++;exactBounds++;
    if(c)byQ.push([q,c]);
   }
   assert(actual===H[T],"total tail");thresholds++;
   if(B===32&&[4,6,8,10,12].includes(A))sample.push({x:A/B,T,count:actual,byQ});
  }
  snapshots.push({P,total,sample});
 }
 return {profiles,thresholds,fibres,ratioChecks,exactBounds,snapshots};
}
console.log(JSON.stringify(verify()));
