"use strict";

function verify(reference,width){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const range=n=>Array.from({length:n},(_,i)=>i),bit=i=>1n<<BigInt(i);
 const mod=(a,q)=>(a%q+q)%q;
 let graphPairs=0,scoreChecks=0,queryCount=0,queryMisses=0,terms=0,decisions=0,corrections=0;
 function build(q,c){
  const n=2*q+c,ids=range(n),all=bit(n)-1n,S=new Set([0n]);
  const refs=[0,q].map(base=>{
   const I=ids.slice(base,base+q),J=ids.filter(i=>!I.includes(i)),M=[I.map((i,k)=>[i,J[k]]),I.map((i,k)=>[i,J[(k+1)%q]]),range(c).map(k=>[I[k],J[q+k]]),range(c).map(k=>[I[(k+1)%q],J[q+k]])];
   const r=I.reduce((s,i)=>s|bit(i),0n);S.add(r);
   for(const E of M){let sw=r;for(const [i,j] of E){S.add(r^bit(i)^bit(j));sw^=bit(i)^bit(j)}S.add(sw);for(const [i,j] of E)S.add(sw^bit(i)^bit(j))}
   return {I,J,M}
  });
  const seed=S.size,groups=[];for(let i=0;i<n;i+=Math.floor(c/2))groups.push(ids.slice(i,i+Math.floor(c/2)));
  for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){
   const a=[...groups[i],...groups[j]];for(const k of ids)if(a.length<c&&!a.includes(k))a.push(k);
   S.add(all^a.reduce((s,i)=>s|bit(i),0n))
  }
  const coverAdded=S.size-seed;
  function enumerate(){
   const pending=[];let total=0;
   // Numeric prefix counts are exact on this finite width; masks use BigInt.
   const rows=[...S].map(mask=>{
    const p=new Int32Array(n+1);for(let i=0;i<n;i++)p[i+1]=p[i]+Number(Boolean(mask&bit(i)));return {mask,p}
   });
   for(let f=-1;f<n;f++){
    const {I,J,M}=refs.find(r=>!r.I.includes(f)),free=ids.filter(i=>i!==f),adj=ids.map(()=>[]);
    for(let t=0;t<2;t++)for(let k=0;k<q;k++){
     const [i,j]=M[t][k];if(j===f)continue;
     adj[i].push([j,t,k,1]);adj[j].push([i,t,k,-1])
    }
    const root=I[0],tree=[root],parent=ids.map(()=>null),seen=new Set(tree);
    for(let t=0;t<tree.length;t++)for(const [j,l,k,s] of adj[tree[t]])if(!seen.has(j)){seen.add(j);tree.push(j);parent[j]=[tree[t],l,k,s]}
    ok(tree.length===2*q-Number(J.slice(0,q).includes(f)),"core connectivity");
    const relevant=rows.filter(x=>f<0||!(x.mask&bit(f)));
    const d=new Int32Array(n);let domain=0;
    function emit(a,b,x,y){
     // d already holds the propagated core values with positive sign.
     for(let k=0;k<c;k++)if(J[q+k]!==f)d[J[q+k]]=Math.max(d[I[k]],d[I[(k+1)%q]])+Number(k===x&&x===y);
     const sum=I.reduce((s,i)=>s+d[i],0);
     for(const b0 of [0,1]){
      const sig=1-2*b0,w=Int32Array.from(ids,i=>i===f?0:b0+sig*(q*d[i]-sum));domain++;
      let trivial=true,ones=0;for(const i of free){if(w[i]===q)ones++;else if(w[i]!==0)trivial=false}
      if(trivial&&ones<=1)continue;
      // Build differences from dense coefficients (not native event encoding).
      const jumps=[];for(let i=0;i<n;i++){const diff=w[i]-(i?w[i-1]:0);if(diff)jumps.push([i,diff])}
      let valid=true;for(const {p} of relevant){
       let score=0;for(const [i,v] of jumps)score+=v*(p[n]-p[i]);scoreChecks++;
       if(score!==0&&score!==q){valid=false;break}
      }
      if(valid){
       const beta=Math.min(...free.map(i=>w[i])),e=Int32Array.from(ids,i=>i===f?0:(w[i]-beta)/q);
       ok(free.every(i=>Number.isInteger(e[i])&&e[i]>=0&&e[i]<=2),"levels");
       pending.push({f,w,beta,e})
      }
     }
    }
    for(let a=-1;a<q;a++)if(a<0||M[0][a][1]!==f)for(let b=-1;b<q;b++)if(b<0||M[1][b][1]!==f){
     graphPairs++;d[root]=0;
     for(const j of tree.slice(1)){const [p,t,k,s]=parent[j];d[j]=d[p]+s*Number(k===(t===0?a:b))}
     let good=true;
     for(let t=0;t<2;t++)for(let k=0;k<q;k++){
      const [i,j]=M[t][k];if(j!==f&&d[j]-d[i]!==Number(k===(t===0?a:b)))good=false
     }
     if(!good)continue;
     let x=-1,y=-1;for(let k=0;k<c;k++)if(J[q+k]!==f){
      const diff=d[I[k]]-d[I[(k+1)%q]];
      if(diff===-1){ok(x<0,"M3 budget");x=k}else if(diff===1){ok(y<0,"M4 budget");y=k}else ok(diff===0,"core width")
     }
     emit(a,b,x,y);if(x<0&&y<0)for(let k=0;k<c;k++)if(J[q+k]!==f)emit(a,b,k,k)
    }
    total+=domain
   }
   return {pending,total}
  }
  const first=enumerate();let pending=first.pending,initialCandidates=pending.length,added=0;
  const threeLevelInitial=pending.filter(x=>new Set(ids.filter(i=>i!==x.f).map(i=>x.e[i])).size===3).length;
  const bin=[[1n]];for(let i=1;i<=n;i++)bin.push(range(i+1).map(j=>(bin[i-1][j-1]||0n)+(bin[i-1][j]||0n)));
  const C=(n,k)=>n>=0&&k>=0&&k<=n?bin[n][k]:0n;
  // General histogram sum: deliberately no singleton or symmetry assumption.
  let cache;
  function count(m,k,s){
   queryCount++;if(k<0||k>m[0]+m[1]+m[2]||s<0||s>2*k)return 0n;
   const key=[...m,k,s].join(",");if(cache.has(key))return cache.get(key);
   queryMisses++;let z=0n;for(let j=0;j<=Math.min(m[2],k);j++){z+=C(m[2],j)*C(m[1],s-2*j)*C(m[0],k-s+j);terms++}
   cache.set(key,z);return z
  }
  while(pending.length){
   const T=pending.map(x=>{const m=[0,0,0];for(const i of ids)if(i!==x.f)m[x.e[i]]++;return {...x,m,sum:0,alive:true,N:n-Number(x.f>=0)}});
   const bad=(x,k,p)=>{const a=C(x.N,k)-count(x.m,k,-x.beta-p)-count(x.m,k,1-x.beta-p);ok(a>=0n,"negative reject count");return a};
   cache=new Map();let num=T.reduce((s,x)=>s+bad(x,q,0),0n),den=C(n,q),mask=0n,k=0;
   ok(120n*num>=BigInt(T.length)*den,"uniform reject");
   for(const i of ids){
    for(const x of T)if(x.alive&&i!==x.f){ok(x.m[x.e[i]]>0,"histogram decrement");x.m[x.e[i]]--;x.N--}
    cache=new Map();
    const d0=C(n-i-1,q-k),d1=C(n-i-1,q-k-1);
    const calc=inc=>T.reduce((s,x)=>s+(!x.alive||(inc&&i===x.f)?0n:bad(x,q-k-Number(inc),x.sum+(inc?x.e[i]:0))),0n);
    const a0=d0?calc(false):0n,a1=d1?calc(true):0n;
    ok(a0+a1===num&&d0+d1===den,"partition");
    const inc=Boolean(d1&&(!d0||a1*d0>a0*d1)),nn=inc?a1:a0,dd=inc?d1:d0;
    ok(nn*den>=num*dd&&dd>0n,"monotone expectation");num=nn;den=dd;decisions++;
    if(inc){mask|=bit(i);k++;for(const x of T)if(x.alive){if(i===x.f)x.alive=false;else x.sum+=x.e[i]}}
   }
   ok(k===q&&den===1n,"layer");
   const before=pending.length,chosen=ids.filter(i=>mask&bit(i));
   pending=pending.filter(x=>{if(x.f>=0&&(mask&bit(x.f)))return true;const v=chosen.reduce((s,i)=>s+x.w[i],0);return v===0||v===q});
   ok(BigInt(before-pending.length)===num&&120*(before-pending.length)>=before&&!S.has(mask),"rejection parity");S.add(mask);added++;corrections++
  }
  const final=enumerate();ok(final.pending.length===0&&final.total===first.total,"final rigidity");
  return {q,c,n,seed,coverAdded,initialCandidates,threeLevelInitial,added,cardinality:S.size,newChoices:first.total,newFinalChoices:final.total,profiles:[...S].map(String)}
 }
 const cases=[];let historicalProfiles=0,boundaryProfiles=0;
 for(const x of reference.totals.cases){const a=build(x.q,x.c);ok(JSON.stringify(a)===JSON.stringify(x),"historical profile parity "+x.q+","+x.c);historicalProfiles+=a.cardinality;cases.push(a)}
 for(const x of width.boundary){const a=build(x.q,x.c);ok(a.newChoices===x.configurations,"boundary count parity");boundaryProfiles+=a.cardinality;cases.push(a)}
 return {status:"PASS_EXACT",historicalProfiles,boundaryProfiles,graphPairs,scoreChecks,queryCount,queryMisses,terms,decisions,corrections,cases}
}
console.log(JSON.stringify(verify(require("../../results/boolean/dyadic_native_event_reference.json"),require("../../results/boolean/dyadic_native_width_audit.json")),null,2));
