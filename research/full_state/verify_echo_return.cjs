/* FEP: exact fixed-right echo cycle criterion and scalar reduction. */
const L=require('./full_state_core.cjs');
function verify(L){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a;};
 const order=(b,p)=>{let d=p.K/gcd(p.K,b[2]),e=b[3]===1?1:2;return d*e/gcd(d,e);};
 function states(p){let out=[];function rec(m,h){for(let r=0;r<=p.S;r++)for(let t=0;t<p.K;t++)for(let s of [-1,1])out.push([m,r,t,s,h]);if(m.length<p.L)for(let c=0;c<p.B;c++)for(let f=1;f<=p.S;f++)rec(m+c,h.concat(f));}rec("",[]);return out;}
 function graph(next){let n=next.length,depth=Array(n).fill(-1),period=Array(n).fill(0),cycles=0;
 for(let i=0;i<n;i++){if(depth[i]>=0)continue;let stack=[],pos=new Map(),j=i;while(depth[j]<0&&!pos.has(j)){pos.set(j,stack.length);stack.push(j);j=next[j];}if(depth[j]<0){let s=pos.get(j),len=stack.length-s;cycles++;for(let k=s;k<stack.length;k++){depth[stack[k]]=0;period[stack[k]]=len;}stack.length=s;}while(stack.length){let k=stack.pop();depth[k]=depth[next[k]]+1;period[k]=period[next[k]];}}return {depth,period,cycles};}
 function decorated(a,b){let counters={},m="",h=[];for(let i=0;i<a[0].length;i++){let c=a[0][i],n=counters[c]||0;counters[c]=n+1;let positions=[];for(let j=0;j<b[0].length;j++)if(b[0][j]===c)positions.push(j);if(n<positions.length){m+=c;h.push(Math.min(a[4][i],b[4][positions[n]]));}}return [m,h];}
 function lcs(a,b){let best=0;for(let mask=0;mask<2**a.length;mask++){let j=0,n=0,ok=true;for(let i=0;i<a.length;i++)if(mask&(1<<i)){j=b.indexOf(a[i],j);if(j<0){ok=false;break;}j++;n++;}if(ok)best=Math.max(best,n);}return best;}
 function gain(p,w,b,t,s,cL){let N=w.length+b[0].length,d=mod(t-b[2],p.K),z=s*b[3]*(p.K-2*Math.min(d,p.K-d));return [BigInt(b[1])*BigInt(N?2*p.K*N+(8*p.K+z)*cL:1),BigInt(p.S)*BigInt(N?10*p.K*N:5)];}
 let rows=[],total=0,returnChecks=0,positiveCycles=0,subcritical=0;
 for(let p of L.profiles.slice(0,4)){let all=states(p),N=all.length,ids=new Map(all.map((x,i)=>[JSON.stringify(x),i])),periods=new Set(),maxDepth=0,cycles=0,predictedCycles=0,pos=0;
  for(let b of all){let d=order(b,p),next=all.map(a=>ids.get(JSON.stringify(L.ops.echo(a,b,p)))),g=graph(next),pred=0;
   for(let i=0;i<N;i++){let a=all[i],w=decorated(a,b),fixed=w[0]===a[0]&&w[1].join()===a[4].join();
    assert(g.period[i]===d,"period");assert(g.depth[i]<=1+p.S*d,"transient bound");maxDepth=Math.max(maxDepth,g.depth[i]);
    if(fixed){
     let r=a[1],t=a[2],s=a[3],P=1n,Q=1n,cL=w[0].length+lcs(w[0],b[0]);
     for(let j=0;j<d;j++){let [num,den]=gain(p,w[0],b,t,s,cL);P*=num;Q*=den;r=Math.min(p.S,Number(BigInt(r)*num/den));t=mod(t+b[2],p.K);s*=b[3];}
     assert(t===a[2]&&s===a[3],"group return");returnChecks++;
     let periodic=r===a[1];assert(periodic===(g.depth[i]===0),"cycle criterion "+JSON.stringify({a,b,p,r,depth:g.depth[i]}));
     if(P<Q){assert(a[1]===0||!periodic,"subcritical no positive cycle");subcritical++;}
     if(periodic){pred++;if(a[1]>0)pos++;}
    }else assert(g.depth[i]>0,"decorated transient");
   }
   assert(pred%d===0&&pred/d===g.cycles,"cycle count");predictedCycles+=pred/d;cycles+=g.cycles;periods.add(d);total+=N;
  }
  positiveCycles+=pos;let max=p.K%2?p.K*2:p.K;
  assert([...periods].sort((a,b)=>a-b).join()===Array.from({length:max},(_,i)=>i+1).filter(x=>max%x===0).join(),"period spectrum");
  rows.push({profile:p,states:N,pairs:N*N,periods:[...periods].sort((a,b)=>a-b),maxDepth,cycles,predictedCycles,positivePeriodicStates:pos});
 }
 const p={B:10,L:6,K:8,S:1000};let a=["0",1000,0,1,[1000]],b=["0",1000,0,-1,[1000]],r=L.ops.echo(a,b,p),s=L.ops.echo(r,b,p);
 assert(r[1]===900&&s[1]===990,"polarity contraction");
 let c=["0",1000,4,1,[1000]],u=L.ops.echo(a,c,p),v=L.ops.echo(u,c,p);
 assert(JSON.stringify(a)===JSON.stringify(v)&&u[1]===1000,"positive antipodal cycle");
 return {status:"PASS",pairs:total,returnChecks,subcritical,positivePeriodicStatePairs:positiveCycles,rows,referencePolarity:[a,r,s],referenceAntipodal:[a,u,v]};
}
process.stdout.write(JSON.stringify(verify(L),null,2)+'\n');
