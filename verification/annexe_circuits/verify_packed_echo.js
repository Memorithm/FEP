'use strict';
function verifyPackedEcho(){
 const assert=(v,m)=>{if(!v)throw Error(m)},key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]);
 function encode(f,t,s){let m=[],h=[];for(let i=0;i<f.length;i++)if(f[i]>0){m.push(i);h.push(f[i])}return {m,h,r:0,t,s}}
 // Literal greedy ordinal matching and scalar score with DP LCS.
 function echo(a,b,K,S){const used=new Set(),m=[],h=[];for(let i=0;i<a.m.length;i++){let j=b.m.findIndex((v,j)=>v===a.m[i]&&!used.has(j));if(j>=0){used.add(j);m.push(a.m[i]);h.push(Math.min(a.h[i],b.h[j]))}}
 const l=Array(b.m.length+1).fill(0);for(let x of a.m){let p=0;for(let j=1;j<=b.m.length;j++){let v=l[j];l[j]=x===b.m[j-1]?p+1:Math.max(l[j],l[j-1]);p=v}}
 let n=a.m.length+b.m.length,d=(b.t-a.t+K)%K,z=a.s*b.s*(K-2*Math.min(d,K-d)),P=n?2*K*n+(8*K+z)*(m.length+l.at(-1)):1,Q=n?10*K*n:5;
 return {m,h,r:Math.max(0,Math.min(S,Math.floor(a.r*b.r*P/(S*Q)))),t:(a.t+b.t)%K,s:a.s*b.s};}
 function F(a,d){return {...a,m:a.m.filter((_,i)=>a.h[i]>d),h:a.h.filter(h=>h>d).map(h=>h-d),r:Math.max(0,a.r-d)}}
 const profiles=[[2,1,2,1],[2,2,3,2],[3,2,4,3],[3,3,2,2],[4,2,5,1],[36,6,8,1000]];
 let totals={profiles:profiles.length,pairs:0,forgetChecks:0,associativity:0,identities:0,localInverses:0,packedBits:0},rows=[],seed=0x9e3779b9;
 function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
 for(let [B,L,K,S] of profiles){let d=Math.min(B,L),count=2n*BigInt(K)*BigInt(S+1)**BigInt(d),D=[];
 function enumerate(f){if(f.length===d){for(let t=0;t<K;t++)for(let s of [-1,1])D.push({f,t,s,x:encode(f,t,s)});return}for(let h=0;h<=S;h++)enumerate(f.concat(h))}
 function sample(){let f=Array.from({length:d},()=>rand(S+1)),t=rand(K),s=rand(2)?1:-1;return {f,t,s,x:encode(f,t,s)}}
 let complete=count<=1000n;if(complete)enumerate([]);
 let identity=encode(Array(d).fill(S),0,1);
 function pair(a,b){let y=echo(a.x,b.x,K,S),want=encode(a.f.map((h,i)=>Math.min(h,b.f[i])),(a.t+b.t)%K,a.s*b.s);
 assert(key(y)===key(want),"packed echo");totals.pairs++;
 let delay=rand(S+2);assert(key(F(y,delay))===key(echo(F(a.x,delay),F(b.x,delay),K,S)),"diagonal forgetting");totals.forgetChecks++;
 let c=complete?D[rand(D.length)]:sample();assert(key(echo(y,c.x,K,S))===key(echo(a.x,echo(b.x,c.x,K,S),K,S)),"associativity");totals.associativity++}
 if(complete){for(let a of D)for(let b of D)pair(a,b)}else for(let i=0;i<20000;i++)pair(sample(),sample());
 let tests=complete?D:Array.from({length:2000},sample);
 for(let a of tests){assert(key(echo(a.x,identity,K,S))===key(a.x)&&key(echo(identity,a.x,K,S))===key(a.x),"identity");totals.identities++;
 const inv=encode(a.f,(K-a.t)%K,a.s),e=encode(a.f,0,1);assert(key(echo(a.x,inv,K,S))===key(e)&&key(echo(inv,a.x,K,S))===key(e),"local inverse");totals.localInverses++}
 // Independent presence AND, sign XOR and (even K) phase XOR in the same echo.
 let bits=d+1+Number(K%2===0);
 for(let j=0;j<Math.min(4096,2**(2*bits));j++){
 let a=rand(2**bits),b=rand(2**bits),mask=(1<<d)-1,make=v=>encode(Array.from({length:d},(_,i)=>(v>>i&1)?S:0),K%2===0?(v>>(d+1)&1)*(K/2):0,v>>d&1?-1:1);
 let want=(a&b&mask)|((a^b)&~mask);
 assert(key(echo(make(a),make(b),K,S))===key(make(want)),"simultaneous lanes");totals.packedBits++}
 rows.push({B,L,K,S,d,states:count.toString(),exhaustivePairs:complete,bitLanes:bits,andLanes:d,xorLanes:bits-d})
 }
 return {status:"PASS_EXACT",totals,rows,scope:"fixed ordered distinct-symbol sector; zero resilience; exact echo and diagonal forgetting"};
}
console.log(JSON.stringify(verifyPackedEcho(),null,2));
