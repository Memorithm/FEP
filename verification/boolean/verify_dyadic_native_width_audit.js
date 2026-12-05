"use strict";

function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,q)=>(a%q+q)%q;
 // Transliteration of native plan, not execution of Rust.
 function plan(q,c,h,e,a,b){
  if(h<0&&((a>=0)!==(b>=0)))return null;
  if(h<0&&a<0)return [-1,-1];
  const g=mod(h-1,q),aa=a<0?g:mod(a-1,q),bb=b<0?g:b;
  if(aa===bb)return [-1,-1];
  const allowed=k=>k<c&&k!==e;
  return [allowed(bb)?bb:-1,allowed(aa)?aa:-1]
 }
 // Independent graph propagation: no sparse difference formula.
 function oracle(q,c,h,e,a,b,adj){
  const v=Array(2*q).fill(null),todo=[0];v[0]=0;
  for(let t=0;t<todo.length;t++){
   const i=todo[t];
   for(const [j,k,typ,sgn] of adj[i]){
    const next=v[i]+sgn*Number(k===(typ===0?a:b));
    if(v[j]===null){v[j]=next;todo.push(j)}else if(v[j]!==next)return null;
   }
  }
  ok(todo.length===2*q-Number(h>=0),"connectivity");
  let x=-1,y=-1;
  for(let k=0;k<c;k++)if(k!==e){
   const d=v[k]-v[(k+1)%q];
   ok(Math.abs(d)<=1,"core width");
   if(d<0){ok(x<0,"M3 budget");x=k}
   if(d>0){ok(y<0,"M4 budget");y=k}
  }
  return [x,y]
 }
 let parameters=0,domains=0,pairs=0,incoherent=0,coherent=0,forced=0,optional=0,configurations=0,domainChecks=0,maxConfigurations=0;
 const boundary=[];
 for(let q=2;2*q+2<=48;q++)for(let c=2;c<=q&&2*q+c<=48;c++){
  const n=2*q+c;parameters++;let total=0;
  for(let f=-1;f<n;f++){
   domains++;
   const h=f>=0&&f<2*q?f%q:-1,e=f>=2*q?f-2*q:-1,adj=Array.from({length:2*q},()=>[]);
   for(let k=0;k<q;k++)for(let t=0;t<2;t++){
    const j=(k+t)%q;if(j===h)continue;
    adj[k].push([q+j,k,t,1]);adj[q+j].push([k,k,t,-1]);
   }
   let count=0;
   for(let a=-1;a<q;a++)if(h<0||a!==h)for(let b=-1;b<q;b++)if(h<0||b!==mod(h-1,q)){
    pairs++;const x=plan(q,c,h,e,a,b),y=oracle(q,c,h,e,a,b,adj);
    ok((x===null)===(y===null),"closure parity");
    if(!x){incoherent++;continue}
    coherent++;ok(x[0]===y[0]&&x[1]===y[1],"forced parity");
    const m=c-Number(e>=0);
    if(x[0]>=0||x[1]>=0){forced++;count+=2}else{optional++;count+=2*(m+1)}
   }
   const m=c-Number(e>=0),eps=Number(h<0),expected=2*(q*q+eps+m*(m+(q-m)**2+eps));
   ok(count===expected,"domain count");domainChecks++;total+=count
  }
  configurations+=total;maxConfigurations=Math.max(maxConfigurations,total);
  if(n===48)boundary.push({q,c,n,configurations:total})
 }
 return {status:"PASS_EXACT",parameters,domains,pairs,incoherent,coherent,forced,optional,configurations,domainChecks,maxConfigurations,boundary}
}
console.log(JSON.stringify(verify(),null,2));
