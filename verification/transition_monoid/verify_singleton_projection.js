'use strict';
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)},cl=(v,S)=>Math.max(0,Math.min(S,v)),key=x=>JSON.stringify([x.a,x.h,x.r,x.t,x.s]);
 function A(x,b,K,S){const tau=Math.ceil(S/4),z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t))),e=x.a<0?Math.min(b.r,b.h):Math.floor(Math.min(b.r,b.h)*(K+z)/(2*K));if(e<tau)return x;
 let confirmed=x.a===b.a&&z>0,admitted=x.a<0||(!confirmed&&e>x.h);if(!confirmed&&!admitted)return x;
 let d=(b.t-x.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
 return {a:confirmed?x.a:b.a,h:confirmed?Math.min(S,x.h+Math.ceil(e/4)):e,r:cl(x.r+e-Math.floor(S/2),S),t:x.a<0?b.t:(x.t+(z>0?step:0)+K)%K,s:x.a<0?b.s:x.s};}
 function E(x,b,K){if(x.a<0||x.a!==b.a)return x;let z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t)));if(z>=0)return x;
 let d=Math.min(x.h,Math.floor(Math.min(b.r,b.h)*(-z)/K));return {...x,a:x.h===d?-1:x.a,h:x.h-d,r:Math.max(0,x.r-d)}}
 function codes(B,K,S){const tau=Math.ceil(S/4),r=Math.max(0,tau-Math.floor(S/2));let C=[];for(let a=0;a<B;a++)for(let t=0;t<K;t++)for(let s of [-1,1])C.push({a,h:tau,r,t,s});return C}
 function drop(x,c,K,n){let u={...c,h:1,r:1,s:-c.s};for(let j=0;j<n;j++)x=E(x,u,K);return x}
 function install(x,c,K,S){return A(x,{...c,r:c.h},K,S)}
 function block(x,c,K,S){let tau=c.h,y=install(x,c,K,S);y=install(drop(y,c,K,S),c,K,S);for(let j=0;j<Math.ceil((S-1)/tau);j++)y=install(drop(y,c,K,tau),c,K,S);return y}
 function fuse(x,a,b,K,S){return install(drop(drop(x,a,K,a.h),b,K,b.h),b,K,S)}
 const rows=[],totals={profiles:0,states:0,blockChecks:0,projectionChecks:0,localFusionChecks:0,localProductChecks:0};
 for(let B of [2,3])for(let K of [2,3,4,5,7,9])for(let S of [1,2,3,4,5,8,17]){
  let C=codes(B,K,S),Ckeys=new Set(C.map(key)),states=[];for(let a=-1;a<B;a++)for(let h=a<0?0:1;h<=(a<0?0:S);h++)for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(let s of [-1,1])states.push({a,h,r,t,s});
  let projection=x=>C.reduce((y,c)=>block(y,c,K,S),x),image=new Set(),m=C.length;
  for(let x of states){
   for(let c of C){let out=block(x,c,K,S);assert(key(out)===key(x)||key(out)===key(c),"block capture");if(Ckeys.has(key(x)))assert(key(out)===key(x),"block fixes codes");totals.blockChecks++}
   let p=projection(x);assert(Ckeys.has(key(p)),"projection image");assert(key(projection(p))===key(p),"idempotent");if(Ckeys.has(key(x)))assert(key(x)===key(p),"fixed");image.add(key(p));totals.projectionChecks++;
  }
  assert(image.size===m,"rank");let omega=C.at(-1),D=C.slice(0,-1),n=D.length;
  const e=x=>fuse(projection(x),omega,D[0],K,S);
  // All elementary fusions on the local image; test one per full state for each profile.
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)for(let k=0;k<n;k++){assert(key(fuse(D[k],D[i],D[j],K,S))===key(D[k===i?j:k]),"fusion");totals.localFusionChecks++}
  for(let x of states){let p=e(x),v=fuse(p,D[0],D[1],K,S);assert(key(e(p))===key(p)&&key(e(v))===key(v),"local product");totals.localProductChecks++}
  rows.push({B,L:1,K,S,states:states.length,rank:m,localRank:n,blockLength:1+(S+1)+Math.ceil((S-1)/Math.ceil(S/4))*(Math.ceil(S/4)+1)});totals.profiles++;totals.states+=states.length;
 }
 return {status:"PASS_EXACT",totals,rows};
}
console.log(JSON.stringify(verify(),null,2));
