'use strict';
function verifyDeletion(){
 const assert=(x,s)=>{if(!x)throw Error(s)},eq=(a,b)=>a.r===b.r&&a.t===b.t&&a.s===b.s&&String(a.m)===String(b.m)&&String(a.h)===String(b.h),mass=a=>a.h.reduce((s,h)=>s+h,0),same=(a,b)=>String(a.m)===String(b.m)&&String(a.h)===String(b.h);
 const profiles=[[2,2,2,2],[2,2,3,3],[2,2,5,2],[2,3,2,2],[2,1,5,5],[2,2,2,4]];
 const counts={triples:0,partial:0,all:0,empty:0,nonpositive:0,negativeMassAssembly:0,negativeMassEcho:0,echoMonotone:0,echoLength:0,assemblyCommutes:0,echoCommutes:0,allActive:0,allActiveCommutes:0,echoLengthEqual:0,echoGainUp:0,echoGainDown:0,antipodalOppositePolarity:0,assemblyScalarChecks:0},rows=[],witnesses={};
 for(const [B,L,K,S] of profiles){
 const tau=Math.ceil(S/4),cl=r=>Math.max(0,Math.min(S,r)),states=[],decs=[];
 function gen(m,h){decs.push({m,h});if(m.length<L)for(let a=0;a<B;a++)for(let v=1;v<=S;v++)gen([...m,a],[...h,v]);}gen([],[]);
 // Symmetry: resident phase=0, polarity=+1; entry relative phase and polarity exhaustive.
 for(const x of decs)for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(let s of [-1,1])states.push({...x,r,t,s});
 const z=(a,b)=>{let d=Math.abs(a.t-b.t);return a.s*b.s*(K-2*Math.min(d,K-d))};
 const F=(a,d)=>{let m=[],h=[];a.h.forEach((v,i)=>{if(v>d){m.push(a.m[i]);h.push(v-d)}});return {...a,m,h,r:Math.max(0,a.r-d)}};
 const A=(a,b)=>{
 const zz=z(a,b),r=a.m.map((m,i)=>({m,h:a.h[i],i,res:1})),c=[],v=[],used=new Set();
 for(let j=0;j<b.m.length;j++){let w=Math.min(b.r,b.h[j]),e=a.m.length?Math.floor(w*(K+zz)/(2*K)):w;if(e<tau)continue;
 let i=zz>0?a.m.findIndex((m,i)=>m===b.m[j]&&!used.has(i)):-1;
 if(i>=0){used.add(i);r[i].h=Math.min(S,r[i].h+Math.ceil(e/4));v.push(e)}else c.push({m:b.m[j],h:e,i:j,res:0});}
 let pool=r.concat(c).sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L);for(const x of pool)if(!x.res)v.push(x.h);
 pool.sort((a,b)=>b.res-a.res||a.i-b.i);
 let G=v.length?Math.floor(v.reduce((s,x)=>s+x,0)/v.length)-Math.floor(S*v.length/(2*L)):0;
 let d=(b.t-a.t+K)%K,step=d===0||2*d===K?0:d*2<K?1:-1;
 return {m:pool.map(x=>x.m),h:pool.map(x=>x.h),r:cl(a.r+G),t:!v.length?a.t:!a.m.length?b.t:(a.t+(zz>0?step:0)+K)%K,s:v.length&&!a.m.length?b.s:a.s,kept:pool,G};
 };
 const echo=(a,b)=>{let used=new Set(),m=[],h=[];for(let i=0;i<a.m.length;i++){let j=b.m.findIndex((v,j)=>v===a.m[i]&&!used.has(j));if(j>=0){used.add(j);m.push(a.m[i]);h.push(Math.min(a.h[i],b.h[j]))}}
 let dp=Array(b.m.length+1).fill(0);for(const x of a.m){let prev=0;for(let j=1;j<=b.m.length;j++){let old=dp[j];dp[j]=x===b.m[j-1]?prev+1:Math.max(dp[j],dp[j-1]);prev=old;}}
 const N=a.m.length+b.m.length,P=N?2*K*N+(8*K+z(a,b))*(m.length+dp.at(-1)):1,Q=N?10*K*N:5;
 return {m,h,r:cl(Math.floor(a.r*b.r*P/(S*Q))),t:(a.t+b.t)%K,s:a.s*b.s,P,Q};
 };
 let row={B,L,K,S,triples:0,partial:0,all:0,empty:0,assemblyCommutes:0,echoCommutes:0};
 for(const x of states){if(x.t!==0||x.s!==1)continue;for(const b of states){
 const y=A(x,b),e=echo(x,b),zz=z(x,b),active=b.h.map((h,j)=>({m:b.m[j],w:Math.min(b.r,h),j})).filter(v=>v.w>=tau);
 for(let d=1;d<S;d++){
 const f=F(x,d);if(x.m.length&&f.m.length===x.m.length)continue;
 const left=F(y,d),right=A(f,b),le=F(e,d),re=echo(f,b),ac=eq(left,right),ec=eq(le,re);
 const T=Math.max(0,x.r-d)+right.G;
 const scalarA=T<=0?x.r+y.G<=d:T>S-d?false:T===S-d?x.r+y.G>=S:x.r+y.G===T+d;
 assert((left.r===right.r)===scalarA,"assembly scalar exact");
 counts.assemblyScalarChecks++;if(K%2===0&&b.t===K/2&&x.s!==b.s){assert(zz===0,"antipodal interference");counts.antipodalOppositePolarity++;} const category=!x.m.length?"empty":!f.m.length?"all":"partial";counts[category]++;row[category]++;counts.triples++;row.triples++;if(ac){counts.assemblyCommutes++;row.assemblyCommutes++}if(ec){counts.echoCommutes++;row.echoCommutes++}
 const capture=(key)=>{if(!witnesses[key])witnesses[key]={B,L,K,S,d,x,b,left,right,le,re}};
 if(mass(right)<mass(left)){counts.negativeMassAssembly++;capture("assemblyMassReversal")}
 if(mass(re)<mass(le)){counts.negativeMassEcho++;capture("echoMassReversal")}
 if(zz<=0&&category==="partial"){
 counts.nonpositive++;assert(mass(right)-mass(left)>=y.kept.filter(v=>!v.res).reduce((s,v)=>s+Math.min(d,v.h),0),"nonpositive mass");
 assert(ac===(!y.kept.some(v=>!v.res)&&!right.kept.some(v=>!v.res)),"nonpositive commute");
 }
 if(category!=="partial"){
 assert(mass(right)>=mass(left),"total disappearance mass");
 let pred=!active.length;
 if(active.length&&category==="all"){
 counts.allActive++;
 const matched=[];let used=new Set(),ok=zz===K&&x.t===b.t&&x.s===b.s&&active.every(v=>v.w===1);
 for(const v of active){let i=x.m.findIndex((a,k)=>a===v.m&&!used.has(k));if(i<0){ok=false;break;}used.add(i);matched.push(i);if(x.h[i]!==d)ok=false;}
 // Need resident order of surviving confirmed indices to match the admitted word.
 const word=matched.slice().sort((a,b)=>a-b).map(i=>x.m[i]);
 ok=ok&&String(word)===String(active.map(v=>v.m));
 const G=1-Math.floor(S*active.length/(2*L));
 pred=ok&&x.r+G<=S&&(x.r>=d||G<=0);
 if(ac){counts.allActiveCommutes++;capture("allActiveCommute")}
 }
 assert(ac===pred,"empty after forgetting criterion "+JSON.stringify({B,L,K,S,x,b,d,ac,pred}));
 }
 // Echo: symbol occurrence ranks and original indices.
 let leftPairs=[],rightPairs=[];
 for(let a=0;a<B;a++){
 const I=x.m.map((v,i)=>v===a?i:-1).filter(i=>i>=0),J=b.m.map((v,i)=>v===a?i:-1).filter(i=>i>=0),U=I.filter(i=>x.h[i]>d);
 for(let k=0;k<Math.min(I.length,J.length);k++){let i=I[k],j=J[k],h=Math.min(x.h[i],b.h[j])-d;if(h>0)leftPairs.push({i,m:a,h})}
 for(let k=0;k<Math.min(U.length,J.length);k++){let i=U[k],j=J[k];rightPairs.push({i,m:a,h:Math.min(x.h[i]-d,b.h[j])})}
 }
 leftPairs.sort((a,b)=>a.i-b.i);rightPairs.sort((a,b)=>a.i-b.i);
 assert(String(leftPairs.map(v=>v.m))===String(le.m)&&String(leftPairs.map(v=>v.h))===String(le.h)&&String(rightPairs.map(v=>v.m))===String(re.m)&&String(rightPairs.map(v=>v.h))===String(re.h),"ordinal formula");
 assert(re.m.length>=le.m.length,"length");counts.echoLength++;
 if(re.m.length===le.m.length){counts.echoLengthEqual++;assert(String(leftPairs.map(v=>v.i))===String(rightPairs.map(v=>v.i)),"equal length provenance")}
 const mono=b.m.every((a,j)=>b.m.every((v,i)=>i>=j||v!==a||b.h[i]>=b.h[j]));
 if(mono){counts.echoMonotone++;assert(mass(re)>=mass(le),"monotone echo mass")}
 if(re.P*e.Q>e.P*re.Q){counts.echoGainUp++;capture("gainUp")}if(re.P*e.Q<e.P*re.Q){counts.echoGainDown++;capture("gainDown")}
 const k=Math.floor(Math.max(0,x.r-d)*b.r*re.P/(S*re.Q)),N=x.r*b.r*e.P,D=S*e.Q;
 const scalar=k===0?N<(d+1)*D:k>S-d?false:k===S-d?N>=S*D:(k+d)*D<=N&&N<(k+d+1)*D;
 const dec=leftPairs.length===rightPairs.length&&leftPairs.every((v,i)=>v.h===rightPairs[i].h);
 assert(ec===(dec&&scalar),"echo exact criterion");
 }
 }}
 rows.push(row);
 }
 assert(counts.antipodalOppositePolarity===rows.reduce((s,r)=>s+(r.K%2===0?r.triples/(2*r.K):0),0),"antipodal count");
 return {profiles,counts,rows,witnesses,status:"PASS_FINITE",normalization:"resident phase=0 polarity=+1; simultaneous rotation and polarity inversion preserve comparisons"};
}
console.log(JSON.stringify(verifyDeletion(),null,2));
