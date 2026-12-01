/* FEP: verify negative-polarity echo survival. */
function verify(E,L){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 let orbitChecks=0,terms=0,returnChecks=0,inverseChecks=0,thresholdChecks=0,monotoneChecks=0,exclusions=0,exactWord=0;
 for(let K=2;K<=64;K++)for(let t=0;t<K;t++)for(let x=0;x<K;x++)for(let s of [-1,1]){
 let z=E.orbit(K,t,x,s);assert(z.reduce((a,b)=>a+b,0)===E.expected(K,t,x,s),"alternating sum "+[K,t,x,s]);orbitChecks++;terms+=z.length;}
 // Entire scalar grid, including mismatched motifs via admissible overlap fractions.
 for(let K=2;K<=12;K++)for(let t=0;t<K;t++)for(let x=0;x<K;x++)for(let s of [-1,1])for(let [c,N] of [[0,0],[1,2],[3,4],[5,6],[11,12],[2,2]]){
 const S=8;let prev=S+1,first=S+1;
 for(let rb=0;rb<=S;rb++){
  let gs=E.gains(K,t,x,s,S,rb,c,N),T=E.survival(gs,S).threshold;
  let F=Array.from({length:S+1},(_,r)=>E.forward(r,gs,S));
  let brute=S+1;
  for(let r=1;r<=S;r++){let y=r;for(let j=0;j<=S;j++){let v=F[y];if(v===y)break;y=v;}if(y>0){brute=Math.min(brute,r);}}
  assert(T===brute,"threshold");thresholdChecks++;
  assert(T<=prev,"entry resilience monotonic");prev=T;monotoneChecks++;
  if(T<=S)first=Math.min(first,rb);
  for(let y=1;y<=S;y++){let b=F.findIndex(v=>v>=y);assert(E.inverse(y,gs,S)===(b<0?S+1:b),"inverse");inverseChecks++;}
  if(T<=S){let q=K/E.gcd(K,t),z=E.orbit(K,t,x,s),sum=z.reduce((a,b)=>a+b,0);
   if(q%4!==2){assert(q===1&&z.every(v=>v===0)&&c===N&&N>0&&rb===S,"exclusion");exclusions++;}
   assert(c===N&&N>0,"motif equality bound");exactWord++;
  }
  returnChecks+=F.length;
 }
 assert(E.critical(K,t,x,s,S,c,N)===first,"critical");
 }
 const reference=[];
 for(let t=0;t<8;t++)for(let x=0;x<8;x++)for(let s of [-1,1]){
  let S=1000,rb=E.critical(8,t,x,s,S,2,2);
  if(rb<=S){let threshold=E.survival(E.gains(8,t,x,s,S,rb,2,2),S).threshold;
   // Compare threshold and its predecessor with actual reference echo.
   let b=["0",rb,t,-1,[S]],phase=(x+t)%8;
   function actual(r){let a=["0",r,phase,s,[S]],d=E.orbit(8,t,x,s).length;for(let j=0;j<=S;j++){let y=a;for(let i=0;i<d;i++)y=L.ops.echo(y,b,{B:10,L:6,K:8,S});if(y[1]===a[1])return y[1];a=y;}throw Error("no convergence");}
   assert(actual(threshold)>0&&actual(threshold-1)===0,"reference survival");
   reference.push({theta_b:t,relativePhase:x,initialPolarity:s,criticalRb:rb,survivalThreshold:threshold});
  }
 }
 return {status:"PASS",orbitChecks,terms,returnChecks,inverseChecks,thresholdChecks,monotoneChecks,exclusions,exactWord,reference};
}
process.stdout.write(JSON.stringify(verify(require('./echo_survival_core.cjs'),require('./full_state_core.cjs')),null,2)+'\n');
