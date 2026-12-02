'use strict';
function verify(){
 const assert=(x,s)=>{if(!x)throw Error(s)},eq=(a,b)=>a.r===b.r&&a.t===b.t&&a.s===b.s&&String(a.m)===String(b.m)&&String(a.h)===String(b.h),sum=a=>a.reduce((s,x)=>s+x,0),same=(a,b)=>String(a.m)===String(b.m)&&String(a.h)===String(b.h);
 const profiles=[[2,1,5,5],[2,2,2,2],[2,2,3,2],[2,2,5,2],[2,2,3,3],[2,3,2,1],[2,3,3,1],[3,2,2,1]];
 let totals={pairs:0,negative:0,nontrivial:0,nontrivialFull:0,nontrivialNoEviction:0,commutations:0,commuteChecks:0,echoChecks:0,echoCommutes:0,largeDChecks:0},rows=[],witnesses={};
 for(const [B,L,K,S] of profiles){
 const tau=Math.ceil(S/4),clamp=r=>Math.max(0,Math.min(S,r)),states=[],decs=[];
 function gen(m,h){decs.push({m,h});if(m.length<L)for(let a=0;a<B;a++)for(let v=1;v<=S;v++)gen([...m,a],[...h,v]);}gen([],[]);
 for(const x of decs)for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(const s of [-1,1])states.push({...x,r,t,s});
 const z=(a,b)=>{let d=Math.abs(a.t-b.t);return a.s*b.s*(K-2*Math.min(d,K-d))};
 const F=(a,d)=>{let m=[],h=[];a.h.forEach((v,i)=>{if(v>d){m.push(a.m[i]);h.push(v-d)}});return {...a,m,h,r:Math.max(0,a.r-d)}};
 // Direct oracle: literal rank sort and ordinal matching.
 function A(a,b){
  const zz=z(a,b),R=a.m.map((sym,i)=>({sym,h:a.h[i],resident:true,index:i})),V=[];
  for(let j=0;j<b.m.length;j++){let e=Math.min(b.r,b.h[j]);if(a.m.length)e=Math.floor(e*(K+zz)/(2*K));if(e<tau)continue;
   let match=zz>0?R.find(v=>v.resident&&!v.matched&&v.sym===b.m[j]):undefined;
   if(match){match.matched=true;match.h=Math.min(S,match.h+Math.ceil(e/4));V.push(e)}else R.push({sym:b.m[j],h:e,resident:false,index:j});}
  R.sort((u,v)=>v.h-u.h||Number(v.resident)-Number(u.resident)||u.index-v.index);let kept=R.slice(0,L);for(const v of kept)if(!v.resident)V.push(v.h);
  if(!V.length)return a;kept.sort((u,v)=>Number(v.resident)-Number(u.resident)||u.index-v.index);
  let d=(b.t-a.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
  return {m:kept.map(v=>v.sym),h:kept.map(v=>v.h),r:clamp(a.r+Math.floor(sum(V)/V.length)-Math.floor(S*V.length/(2*L))),t:a.m.length?(a.t+(zz>0?step:0)+K)%K:b.t,s:a.m.length?a.s:b.s};
 }
 function E(a,b){const zz=z(a,b);if(!b.m.length||b.m.length>a.m.length||zz>=0||!b.m.every((v,i)=>v===a.m[i]))return a;
  let m=[],h=[],loss=0;for(let i=0;i<a.m.length;i++){let d=i<b.m.length?Math.min(a.h[i],Math.floor(Math.min(b.r,b.h[i])*(-zz)/K)):0;loss+=d;if(a.h[i]>d){m.push(a.m[i]);h.push(a.h[i]-d)}}return {...a,m,h,r:Math.max(0,a.r-Math.floor(loss/b.m.length))};
 }
 function echo(a,b){let used=new Set(),m=[],h=[];for(let i=0;i<a.m.length;i++){let j=b.m.findIndex((v,j)=>v===a.m[i]&&!used.has(j));if(j>=0){used.add(j);m.push(a.m[i]);h.push(Math.min(a.h[i],b.h[j]))}}
  const N=a.m.length+b.m.length,D=Array.from({length:a.m.length+1},()=>Array(b.m.length+1).fill(0));
  for(let i=1;i<=a.m.length;i++)for(let j=1;j<=b.m.length;j++)D[i][j]=a.m[i-1]===b.m[j-1]?D[i-1][j-1]+1:Math.max(D[i-1][j],D[i][j-1]);
  const P=N?2*K*N+(8*K+z(a,b))*(m.length+D[a.m.length][b.m.length]):1,Q=N?10*K*N:5;
  return {m,h,r:clamp(Math.floor(a.r*b.r*P/(S*Q))),t:(a.t+b.t)%K,s:a.s*b.s};
 }
 // Predictor: count competitors rather than sort; explicit gain/loss and suffix matching.
 function plan(a,b,zz){
  const raw=b.h.map(h=>Math.min(h,b.r)),ev=raw.map(w=>Math.floor(w*(K+zz)/(2*K))),inc=a.h.map(()=>0),conf=[],cand=[];
  let admitted={};
  for(let j=0;j<b.m.length;j++)if(ev[j]>=tau){
   let i=-1;if(zz>0){const idx=a.m.map((v,k)=>v===b.m[j]?k:-1).filter(k=>k>=0),k=admitted[b.m[j]]||0;if(k<idx.length){i=idx[k];admitted[b.m[j]]=k+1}}
   if(i>=0){inc[i]=Math.ceil(ev[j]/4);conf.push(ev[j])}else cand.push({m:b.m[j],h:ev[j],i:j,r:0});
  }
  const pool=a.m.map((m,i)=>({m,h:Math.min(S,a.h[i]+inc[i]),i,r:1})).concat(cand);
  const keep=pool.filter(x=>pool.filter(y=>y.h>x.h||(y.h===x.h&&(y.r>x.r||(y.r===x.r&&y.i<x.i)))).length<L);
  let c=keep.filter(x=>!x.r),V=conf.concat(c.map(x=>x.h)),G=V.length?Math.floor(sum(V)/V.length)-Math.floor(S*V.length/(2*L)):0;
  return {keep,c,inc,G,raw,n:V.length};
 }
 function reversible(a,b,y,zz){
  if(!b.m.length)return true;
  if(!a.m.length)return b.h.every(h=>Math.min(b.r,h)<tau);
  if(zz>=0)return eq(a,y);
  const P=plan(a,b,zz),k=P.keep.length,q=b.m.length,p=a.m.length;
  const prefix=q<=k&&b.m.every((v,i)=>P.keep[i].m===v);
  if(!prefix)return P.c.length===0;
  const loss=P.keep.slice(0,q).map((v,i)=>Math.min(v.h,Math.floor(P.raw[i]*(-zz)/K)));
  const tail=P.keep.slice(q),front=P.keep.slice(0,q).map((v,i)=>({...v,h:v.h-loss[i]})).filter(v=>v.h>0);
  if(front.length!==p-tail.length||tail.some((v,i)=>v.m!==a.m[p-tail.length+i]||v.h!==a.h[p-tail.length+i])||front.some((v,i)=>v.m!==a.m[i]||v.h!==a.h[i]))return false;
  const D=Math.floor(sum(loss)/q),G=P.G;
  return G<D?a.r===0:G===D?a.r<=S-D:a.r===S-D;
 }
 let row={B,L,K,S,N:states.length,pairs:0,returns:0,nontrivial:0,commuteChecks:0,commutations:0,echoChecks:0,echoCommutes:0};
 for(const a of states)for(const b of states){
  const zz=z(a,b),y=A(a,b),ret=eq(E(y,b),a),pred=reversible(a,b,y,zz);assert(ret===pred,"return "+JSON.stringify({B,L,K,S,a,b,y,ret,pred}));row.pairs++;totals.pairs++;if(zz<0)totals.negative++;
  if(ret){row.returns++;if(!eq(a,y)){row.nontrivial++;totals.nontrivial++;let P=plan(a,b,zz),noEv=P.keep.filter(x=>x.r).length===a.m.length;if(a.m.length===L)totals.nontrivialFull++;if(noEv)totals.nontrivialNoEviction++;let key=noEv?"noEviction":a.m.length===L?"full":"other";if(!witnesses[key])witnesses[key]={B,L,K,S,a,b,y,out:E(y,b)};}}
  const active=b.h.some(h=>Math.min(b.r,h)>=tau);
  // Universal d>=S criterion.
  assert(eq(F(y,S),A(F(a,S),b))===!active,"large d");totals.largeDChecks++;
  if(!a.m.length)continue;
  for(let d=1;d<Math.min(...a.h);d++){
   const P=plan(a,b,zz),ad=F(a,d),R=plan(ad,b,zz),left=F(y,d),right=A(ad,b),act=eq(left,right);
   const decoration=P.c.length===0&&R.c.length===0&&P.inc.every((v,i)=>a.h[i]+v<=S);
   const scalar=a.r+P.G<=S&&(a.r>=d||P.G<=0);
   assert(act===(decoration&&scalar),"assembly commute "+JSON.stringify({B,L,K,S,d,a,b,P,R,act,decoration,scalar,left,right}));
   const lower=sum(P.c.map(v=>Math.min(d,v.h)))+sum(P.keep.filter(v=>v.r).map(v=>Math.min(d,Math.max(0,a.h[v.i]+P.inc[v.i]-S))));
   assert(sum(right.h)-sum(left.h)>=lower,"quantitative mass lower bound");
   row.commuteChecks++;totals.commuteChecks++;if(act){row.commutations++;totals.commutations++}
   const el=F(echo(a,b),d),er=echo(ad,b);let used=new Set(),dom=true;
   for(let i=0;i<a.m.length;i++){let j=b.m.findIndex((v,j)=>v===a.m[i]&&!used.has(j));if(j>=0){used.add(j);if(b.h[j]<a.h[i])dom=false}}
   let actE=eq(el,er);assert(same(el,er)===dom,"echo decoration");
   // Second LCS computation: enumerate subsequences of the resident word.
   let lcs=0;for(let mask=0;mask<2**a.m.length;mask++){let j=0,n=0,ok=true;for(let i=0;i<a.m.length;i++)if(mask&(1<<i)){while(j<b.m.length&&b.m[j]!==a.m[i])j++;if(j===b.m.length){ok=false;break;}j++;n++;}if(ok)lcs=Math.max(lcs,n);}
   const N=a.m.length+b.m.length,ln=b.r*(N?2*K*N+(8*K+zz)*(used.size+lcs):1),ld=S*(N?10*K*N:5),k=Math.floor(ln*Math.max(0,a.r-d)/ld);
   const scalarEcho=k===0?ln*a.r<(d+1)*ld:k>S-d?false:k===S-d?ln*a.r>=S*ld:(k+d)*ld<=ln*a.r&&ln*a.r<(k+d+1)*ld;
   assert(actE===(dom&&scalarEcho),"echo scalar criterion");
   row.echoChecks++;totals.echoChecks++;if(actE){row.echoCommutes++;totals.echoCommutes++}
  }
 }
 rows.push(row);
 }
 return {profiles,totals,rows,witnesses,status:"PASS_FINITE"};
}
console.log(JSON.stringify(verify(),null,2));
