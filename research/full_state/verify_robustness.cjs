/* FEP: exhaustive rank and protection certificates. */
function verify(R,L){
 const {assert}=R,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function states(p){let out=[];function go(m,h){for(let r=0;r<=p.S;r++)for(let t=0;t<p.K;t++)for(let s of [-1,1])out.push([m,r,t,s,h]);if(m.length<p.L)for(let c=0;c<p.B;c++)for(let f=1;f<=p.S;f++)go(m+c,h.concat(f));}go("",[]);return out;}
 // Independent labelled sorting oracle, matching each admitted entry to the first free resident.
 function tagged(a,b,p){
  let d=(b[2]-a[2]+p.K)%p.K,z=a[3]*b[3]*(p.K-2*Math.min(d,p.K-d)),u=a[0],h=a[4].slice(),used=new Set(),pool=[];
  for(let j=0;j<b[0].length;j++){let e=Math.floor(Math.min(b[1],b[4][j])*(p.K+z)/(2*p.K));if(e<Math.ceil(p.S/4))continue;
   let k=-1;if(z>0)for(let i=0;i<u.length;i++)if(u[i]===b[0][j]&&!used.has(i)){k=i;break;}
   if(k<0)pool.push({h:e,side:1,i:j});else{used.add(k);h[k]=Math.min(p.S,h[k]+Math.ceil(e/4));}}
  for(let i=0;i<u.length;i++)pool.push({h:h[i],side:0,i});
  return pool.sort((a,b)=>b.h-a.h||a.side-b.side||a.i-b.i).slice(0,p.L);
 }
 let pairs=0,ranks=0,guarantees=0,resilienceChecks=0,rows=[];
 for(let p of [...L.profiles,{B:3,L:2,K:3,S:2}]){
  let all=states(p),local=0;for(let a of all){if(!a[0].length)continue;let n=a[0].length;
   let minR=Array(p.S+1).fill(Infinity),minH=Array.from({length:p.S+1},()=>Array(n).fill(Infinity));
   for(let b of all){let v=R.inspect(a,b,p),out=L.ops.assemble(a,b,p),tags=tagged(a,b,p);
    assert(eq(v.out,out),"full output");pairs++;local++;
    for(let i=0;i<n;i++){let tag=tags.find(x=>x.side===0&&x.i===i);assert(v.cert[i].kept===!!tag&&(!tag||v.cert[i].H===tag.h),"rank");ranks++;}
    let E=Math.min(b[1],Math.max(0,...b[4]));minR[E]=Math.min(minR[E],out[1]);
    for(let i=0;i<n;i++){let tag=tags.find(x=>x.side===0&&x.i===i);minH[E][i]=Math.min(minH[E][i],tag?tag.h:-1);}
   }
   for(let E=0;E<=p.S;E++){
    if(E){minR[E]=Math.min(minR[E],minR[E-1]);for(let i=0;i<n;i++)minH[E][i]=Math.min(minH[E][i],minH[E-1][i]);}
    assert(minR[E]===R.worstResilience(a[1],E,p),"worst resilience");resilienceChecks++;
    if(new Set(a[0]).size===p.B)continue;
    for(let i=0;i<n;i++)for(let d=0;d<=p.S+1;d++){
     let g=R.guarantee(a,i,E,d,p),h=minH[E][i],t=Math.ceil(p.S/4);
     assert(g.survivesSelection===(h>=1)&&g.survivesForgetting===(h>d)&&g.admissible===(h-d>=t&&minR[E]-d>=t),"robust guarantee");
     if(g.survivesSelection)assert(g.minimumForceIfRetained===Math.max(0,h-d),"min force");
     guarantees++;
    }
   }
  }rows.push({p,states:all.length,pairs:local});
 }
 const p={B:36,L:6,K:8,S:1000},a=["012345",1000,0,1,[1000,990,900,800,700,600]],b=["666666",1000,0,1,[1000,1000,1000,1000,1000,1000]],w=R.inspect(a,b,p);
 assert(w.cert[0].kept&&w.cert.slice(1).every(x=>!x.kept),"arbitrary strong competitors");
 let c=["012345",250,0,1,[250,250,250,250,250,250]],v=R.inspect(a,c,p);assert(v.r1===750&&v.cert.every(x=>x.gain===63),"friction counterexample");
 let ref=[0,249,250,500,900,1000].map(E=>({E,minimumResilience:R.worstResilience(1000,E,p),minimumSafeForce:E<250?260:Math.max(E,260),minimumInitialResilience:E<250?260:510}));
 return {status:"PASS",pairs,ranks,guarantees,resilienceChecks,rows,reference:{competitor:{a,b,out:w.out,ranks:w.cert},friction:{a,b:c,out:v.out},capTable:ref}};
}
process.stdout.write(JSON.stringify(verify(require('./robustness_core.cjs'),require('./full_state_core.cjs')),null,2)+'\n');
