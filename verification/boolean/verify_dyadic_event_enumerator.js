"use strict";

function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const range=n=>Array.from({length:n},(_,i)=>i);
 const bit=i=>1n<<BigInt(i);
 const mask=a=>a.reduce((s,i)=>s|bit(i),0n);
 const choose=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n+1-i)/BigInt(i);return a};
 const pairs=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
 let corePairs=0,coreInconsistent=0,forcedInconsistent=0,coreLevelChecks=0,optionalBranches=0,levelChecks=0,legacyChoices=0,legacyFinalChoices=0,legacyOracleChoices=0,candidateSetChecks=0,candidateSetItems=0;
 const levelWidths=[0,0,0];
 let normalizations=0,histograms=0,removals=0,histogramChecks=0,directQueries=0,directTerms=0,histOracleQueries=0,histOracleTerms=0,histOracleProfiles=0,histOracleCases=0,histOracleMassChecks=0;
 let graphs=0,choices=0,consistent=0,seedChecks=0,coverChecks=0,conditionalChecks=0,rejectionChecks=0,greedySteps=0,finalChoices=0,oracleForms=0,oracleBad=0,witnesses=0;
 function pascal(n){
  const a=[[1n]];for(let i=1;i<=n;i++)a.push(Array.from({length:i+1},(_,j)=>(a[i-1][j-1]||0n)+(a[i-1][j]||0n)));
  return a
 }
 const binLookup=bin=>(i,j)=>i>=0&&j>=0&&j<=i?bin[i][j]:0n;
 function histCount(m,k,s,comb,oracle=false){
  if(oracle)histOracleQueries++;else directQueries++;
  if(k<0||k>m[0]+m[1]+m[2]||s<0||s>2*k)return 0n;
  const lo=Math.max(0,Math.ceil((s-m[1])/2),s-k),hi=Math.min(m[2],Math.floor(s/2),m[0]+s-k);
  let z=0n;
  for(let j=lo;j<=hi;j++){
   z+=comb(m[2],j)*comb(m[1],s-2*j)*comb(m[0],k-s+j);
   if(oracle)histOracleTerms++;else directTerms++
  }
  return z
 }
 // DYAD-20: exact canonical equivalence of counting queries.
 let queries=0,outside=0,hits=0,misses=0,canonicalTerms=0,zeroSupport=0,singleLevel=0,twoLevels=0,threeLevels=0;
 let singletonChecks=0,threeLevelCandidates=0,singletonRequests=0,threeLevelRequests=0,reflectionChoices=0,maxConstructorTerms=0,syntheticSingletonChecks=0,syntheticSingletonMax=0;
 let syntheticCanonical=0,syntheticThree=0,syntheticTerms=0;
 let scopes=0,rawUnique=0,canonicalUnique=0,peakCache=0,queryParity=0,symmetryChecks=0;
 function canonical(m,k,s){
  const [a,b,c]=m,N=a+b+c,W=b+2*c;
  const orbit=[[a,b,c,k,s],[c,b,a,k,2*k-s],[a,b,c,N-k,W-s],[c,b,a,N-k,2*(N-k)-W+s]];
  let best=orbit[0];
  for(const x of orbit.slice(1))for(let i=0;i<5;i++){
   if(x[i]<best[i]){best=x;break}if(x[i]>best[i])break;
  }
  return best
 }
 function directCanonical(a,b,c,k,s,comb,constructor=false){
  if(constructor&&a&&b&&c){ok(Math.min(a,c)===1,"singleton extreme in query");threeLevelRequests++}
  // Reflection lets the smaller extreme determine the summation index.
  if(a<c){[a,c]=[c,a];s=2*k-s;if(constructor)reflectionChoices++}
  const N=a+b+c;
  const low=Math.max(0,Math.min(b,k-a))+2*Math.max(0,k-a-b);
  const high=2*Math.min(c,k)+Math.max(0,Math.min(b,k-c));
  if(k<0||k>N||s<low||s>high){zeroSupport++;return 0n}
  const levels=[a,b,c].map((v,i)=>[i,v]).filter(x=>x[1]>0);
  if(levels.length<=1){singleLevel++;const t=levels.length?levels[0][0]:0;return s===t*k?comb(N,k):0n}
  if(levels.length===2){
   twoLevels++;const [[i,mi],[j,mj]]=levels,d=s-i*k;
   if(d%(j-i)!==0)return 0n;
   const v=d/(j-i);return comb(mj,v)*comb(mi,k-v)
  }
  threeLevels++;
  if(constructor){ok(c===1,"singleton summation");singletonRequests++}
  const lo=Math.max(0,Math.ceil((s-b)/2),s-k),hi=Math.min(c,Math.floor(s/2),a+s-k);
  const terms=Math.max(0,hi-lo+1);if(constructor){ok(terms<=2,"two-term bound");maxConstructorTerms=Math.max(maxConstructorTerms,terms)}
  let z=0n;for(let j=lo;j<=hi;j++){z+=comb(c,j)*comb(b,s-2*j)*comb(a,k-s+j);canonicalTerms++}
  return z
 }
 function cacheScope(comb){
  const cache=new Map(),raw=new Set();scopes++;
  return {
   count(m,k,s){
    queries++;
    // Test-only oracle: the old uncached kernel on every logical request.
    if(m.every(v=>v>0))ok(Math.min(m[0],m[2])===1,"singleton extreme in every logical request");
    const expected=histCount(m,k,s,comb);
    let z;
    if(k<0||k>m[0]+m[1]+m[2]||s<0||s>2*k){outside++;z=0n}
    else{
     raw.add([...m,k,s].join(","));
     const x=canonical(m,k,s),key=x.join(",");
     if(cache.has(key)){hits++;z=cache.get(key)}
     else{misses++;z=directCanonical(...x,comb,true);cache.set(key,z)}
    }
    ok(z===expected,"uncached query parity");queryParity++;return z
   },
   close(){rawUnique+=raw.size;canonicalUnique+=cache.size;peakCache=Math.max(peakCache,cache.size);return cache.size}
  }
 }
 // Independent exhaustive subset oracle for all triples of
 // multiplicities 0..5. This is bounded qualification only.
 function auditHistograms(){
  const comb=binLookup(pascal(15));
  for(let a=0;a<=5;a++)for(let b=0;b<=5;b++)for(let c=0;c<=5;c++){
   const m=[a,b,c],e=m.flatMap((v,i)=>Array(v).fill(i)),n=e.length;
   const D=Array.from({length:n+1},()=>Array(2*n+1).fill(0n));
   for(let bits=0;bits<2**n;bits++){
    let k=0,s=0;for(let i=0;i<n;i++)if(bits&(1<<i)){k++;s+=e[i]}
    D[k][s]++;histOracleProfiles++
   }
   for(let k=0;k<=n;k++){
    let mass=0n;
    for(let s=-1;s<=2*n+1;s++){
     const v=histCount(m,k,s,comb,true);
     ok(v===(D[k][s]||0n),"exhaustive histogram oracle");
     const N=a+b+c,W=b+2*c;
     for(const [mm,kk,ss] of [[[c,b,a],k,2*k-s],[m,N-k,W-s],[[c,b,a],N-k,2*(N-k)-W+s]]){
      // Independent comparison with the enumerated original distribution.
      const z=histCount(mm,kk,ss,comb,true);
      ok(z===v,"symmetry oracle");symmetryChecks++;
      ok(canonical(mm,kk,ss).join(",")===canonical(m,k,s).join(","),"canonical orbit");
     }
     // Audit the optimized canonical kernel, including genuine
     // three-level distributions not seen in the ten constructors.
     const previous=[zeroSupport,singleLevel,twoLevels,threeLevels,canonicalTerms];
     const actual=directCanonical(...canonical(m,k,s),comb);
     ok(actual===v,"optimized synthetic histogram oracle");
     syntheticCanonical++;syntheticThree+=threeLevels-previous[3];syntheticTerms+=canonicalTerms-previous[4];
     if(a>0&&b>0&&c>0&&Math.min(a,c)===1){
      syntheticSingletonChecks++;
      const terms=canonicalTerms-previous[4];ok(terms<=2,"synthetic singleton two terms");syntheticSingletonMax=Math.max(syntheticSingletonMax,terms);
     }
     [zeroSupport,singleLevel,twoLevels,threeLevels,canonicalTerms]=previous;
     mass+=v
    }
    ok(mass===comb(n,k),"histogram binomial mass");histOracleMassChecks++
   }
   histOracleCases++
  }
 }
 // DYAD-22: a face coordinate is a hole, not an extra run.
 let compressedConfigurations=0,runChecks=0,maxRuns=0,runHistogram=Array(12).fill(0);
 let prefixChecks=0,oldRowTerms=0,newRowTerms=0,levelReads=0,histogramParity=0,finalScoreChecks=0;
 let storedCandidates=0,storedDenseWords=0,storedRunWords=0;
 function compress(w,f,q){
  const n=w.length,free=range(n).filter(i=>i!==f);
  const beta=Math.min(...free.map(i=>w[i])),runs=[];
  for(const i of range(n)){
   const v=i===f?(i?runs.at(-1)[2]:w[free[0]]):w[i];
   if(runs.length&&runs.at(-1)[2]===v)runs.at(-1)[1]=i+1;
   else runs.push([i,i+1,v])
  }
  ok(runs.length<=11,"interval bound");
  const x={f,beta,runs,n};
  for(const i of range(n)){ok(weightAt(x,i)===w[i],"exact decode");runChecks++}
  ok(runs.every(([l,r,v])=>l<r&&Number.isInteger((v-beta)/q)&&v>=beta&&v<=beta+2*q),"interval levels");
  compressedConfigurations++;maxRuns=Math.max(maxRuns,runs.length);runHistogram[runs.length]++;
  return x
 }
 // DYAD-23: direct interval reconstruction from at most four active edges.
 let directEncodings=0,breakpointEvaluations=0,peakBreakpoints=0,directRunParity=0,directTrivialChecks=0,directDenseWordsAvoided=0;
 // DYAD-24: local core consistency and sparse adjacent differences.
 let exactCountChecks=0,exactCountTotal=0;
 let eventPairs=0,eventCoreRejects=0,eventNonzero=0,eventForced=0,eventOptional=0,eventGap=0,eventPairParity=0,eventChoices=0,eventDenseCoreSlots=0,eventDenseExtraSlots=0,eventMaxDelta=0;
 function eventCore(q,h,ak,bk){
  // ak is the index of the M1 source, bk that of M2.
  // h is the omitted core target j_h, or -1.
  if(h<0&&((ak<0)!==(bk<0)))return null;
  const delta=new Map(),add=(k,v)=>{if(!v)return;const x=(delta.get(k)||0)+v;if(x)delta.set(k,x);else delta.delete(k)};
  if(ak>=0)add((ak+q-1)%q,1);
  if(bk>=0)add(bk,-1);
  if(h>=0)add((h+q-1)%q,Number(bk>=0)-Number(ak>=0));
  return delta
 }
 function eventProlong(q,c,h,extraHole,ak,bk){
  const delta=eventCore(q,h,ak,bk);
  if(delta===null)return null;
  let x=-1,y=-1;
  for(const [k,v] of delta){
   ok(v===1||v===-1,"unit adjacent difference");
   if(k>=c||k===extraHole)continue;
   if(v<0){ok(x<0,"at most one forced M3");x=k}
   else{ok(y<0,"at most one forced M4");y=k}
  }
  return {x,y,delta}
 }
 function directEncode(q,c,f,I,edges,offset,selected,b){
  const n=2*q+c,period=2*q,baseI=I[0],baseJ=q-baseI,sign=1-2*b;
  const mod=x=>(x+period)%period;
  const hole=f>=baseJ&&f<baseJ+q?mod(2*(f-baseJ)-1):-1;
  const start=hole<0?0:mod(hole+1);
  const distance=p=>mod(p-start);
  const events=[];
  if(selected[0]>=0){const k=edges[selected[0]][0]-baseI;events.push([mod(2*k),-sign])}
  if(selected[1]>=0){const k=edges[selected[1]][0]-baseI;events.push([mod(2*k+1),sign])}
  const core=p=>{
   let z=0;const d=distance(p);
   for(const [t,v] of events){const e=distance(t);if(e>0&&e<=d)z+=v}
   return z
  };
  const iLevel=k=>core(2*k);
  let special=-1;
  if(selected[2]>=0&&selected[3]>=0&&edges[selected[2]][1]===edges[selected[3]][1])special=edges[selected[2]][1]-2*q;
  // The core is piecewise constant in cyclic position. Project every
  // possible linear boundary to I and J, then shift the I cuts by one
  // for the adjacent maximum/minimum on the additional targets.
  const cuts=[0,period,start,...events.map(e=>e[0])];
  const ic=new Set([0,q]),jc=new Set([0,1,q]);
  for(const t of cuts){
   const a=Math.ceil(t/2),j=Math.ceil((t+1)/2);
   if(a>=0&&a<=q)ic.add(a);
   if(j>=1&&j<=q)jc.add(j)
  }
  const ec=new Set([0,c]);
  for(const t of ic)for(const x of [t,t-1])if(x>=0&&x<=c)ec.add(x);
  if(special>=0){ec.add(special);ec.add(special+1)}
  const breaks=new Set([0,n]);
  for(const t of ic)breaks.add(baseI+t);
  for(const t of jc)breaks.add(baseJ+t);
  for(const t of ec)breaks.add(2*q+t);
  if(f>=0){breaks.add(f);breaks.add(f+1)}
  const B=[...breaks].sort((a,b)=>a-b);
  ok(B.length<=32,"constant breakpoint bound");peakBreakpoints=Math.max(peakBreakpoints,B.length);
  const relative=i=>{
   if(i>=baseI&&i<baseI+q)return iLevel(i-baseI);
   if(i<2*q)return core(mod(2*(i-baseJ)-1));
   const k=i-2*q,x=iLevel(k),y=iLevel((k+1)%q);
   return (sign>0?Math.max(x,y):Math.min(x,y))+(k===special?sign:0)
  };
  // Compute the common offset from the reference sum, without a vector.
  let isum=0;const IC=[...ic].sort((a,b)=>a-b);
  for(let j=0;j+1<IC.length;j++)isum+=(IC[j+1]-IC[j])*iLevel(IC[j]);
  const a0=b-isum,runs=[];
  for(let j=0;j+1<B.length;j++){
   const l=B[j],r=B[j+1];if(l===r)continue;
   const i=l===f?(f===0?1:f-1):l;
   const v=a0+q*relative(i);breakpointEvaluations++;
   if(runs.length&&runs.at(-1)[2]===v)runs.at(-1)[1]=r;
   else runs.push([l,r,v])
  }
  ok(runs.length<=11,"direct interval bound");
  const beta=Math.min(...runs.map(r=>r[2]));
  directEncodings++;directDenseWordsAvoided+=n;
  return {f,beta,runs,n}
 }
 function trivialCompressed(x,q){
  let ones=0;
  for(const [l,r,v] of x.runs){
   const count=r-l-Number(x.f>=l&&x.f<r);
   if(!count)continue;
   if(v!==0&&v!==q)return false;
   if(v===q)ones+=count
  }
  return ones<=1
 }
 function runAt(x,i){
  for(const [l,r,v] of x.runs)if(l<=i&&i<r)return v;
  throw Error("uncovered index")
 }
 function weightAt(x,i){return i===x.f?0:runAt(x,i)}
 function dense(x){return range(x.n).map(i=>weightAt(x,i))}
 function prefix(n,m){
  const p=[0];for(let i=0;i<n;i++)p.push(p[i]+Number(Boolean(m&bit(i))));return p
 }
 function score(x,p){
  let z=0;for(const [l,r,v] of x.runs)z+=v*(p[r]-p[l]);
  if(x.f>=0&&p[x.f+1]!==p[x.f])z-=runAt(x,x.f);
  return z
 }
 function level(x,i,q){levelReads++;return i===x.f?0:(runAt(x,i)-x.beta)/q}
 function counts(x,q){
  const m=[0,0,0];for(const [l,r,v] of x.runs)m[(v-x.beta)/q]+=r-l;
  if(x.f>=0)m[(runAt(x,x.f)-x.beta)/q]--;
  return m
 }
 function build(q,c){
  const beforeEvent=[eventPairs,eventCoreRejects,eventNonzero,eventForced,eventOptional,eventGap,eventChoices,eventDenseCoreSlots,eventDenseExtraSlots];
  const beforeDirect=[directEncodings,breakpointEvaluations,directDenseWordsAvoided];
  const beforeStored=[storedCandidates,storedDenseWords,storedRunWords],beforePrefix=prefixChecks,beforeOld=oldRowTerms,beforeNew=newRowTerms;let caseMaxRuns=0;
  const beforeChoices=choices,beforeFinal=finalChoices,beforeCorePairs=corePairs,beforeLegacy=legacyChoices;
  const n=2*q+c,ids=range(n),all=mask(ids),S=new Set([0n]),refs=[ids.slice(0,q),ids.slice(q,2*q)].map(I=>{
   const J=ids.filter(i=>!I.includes(i)),M=[I.map((i,k)=>[i,J[k]]),I.map((i,k)=>[i,J[(k+1)%q]]),range(c).map(k=>[I[k],J[q+k]]),range(c).map(k=>[I[(k+1)%q],J[q+k]])];
   const base=mask(I);S.add(base);
   for(const E of M){let sw=base;for(const [i,j] of E){S.add(base^bit(i)^bit(j));sw^=bit(i)^bit(j)}S.add(sw);for(const [i,j] of E)S.add(sw^bit(i)^bit(j))}
   return {I,M,base}
  });
  const seed=S.size;ok(seed<=8*n+11,"seed bound");
  const groups=[];for(let i=0;i<n;i+=Math.floor(c/2))groups.push(ids.slice(i,i+Math.floor(c/2)));
  const covers=[];
  for(const [a,b] of pairs(range(groups.length))){const z=[...groups[a],...groups[b]];for(const i of ids)if(z.length<c&&!z.includes(i))z.push(i);const om=mask(z);covers.push(om);S.add(all^om)}
  for(const [i,j] of pairs(ids)){ok(covers.some(m=>(m&bit(i))&&(m&bit(j))),"pair cover");coverChecks++}
  const before=S.size;
  function enumerate(f,final=false){
   const ref=refs.find(r=>!r.I.includes(f)),{I,base}=ref,free=ids.filter(i=>i!==f),M=ref.M.map(E=>E.filter(([,j])=>j!==f));
   const edges=M.flat(),offset=[];let z=0;for(const E of M){offset.push(z);z+=E.length}
   const adj=Array.from({length:n},()=>[]);
   edges.forEach(([i,j],k)=>{adj[i].push([j,k,1]);adj[j].push([i,k,-1])});
   const root=I[0],tree=[root],parent=Array(n).fill(null),seen=new Set(tree);
   for(let p=0;p<tree.length;p++)for(const [j,k,sgn] of adj[tree[p]])if(!seen.has(j)){seen.add(j);tree.push(j);parent[j]=[tree[p],k,sgn]}
   ok(tree.length===free.length,"connected after deletion");graphs++;
   for(const E of M){
    let a=base;for(const [i,j] of E){ok(S.has(base^bit(i)^bit(j)),"single swap");a^=bit(i)^bit(j)}
    ok(S.has(a),"complete surviving swap");seedChecks++
   }
   const rows=[...S].filter(m=>f<0||!(m&bit(f))).map(m=>free.filter(i=>m&bit(i)));
   const rowPrefixes=rows.map(row=>{const p=prefix(n,mask(row));ok(p[n]===row.length,"prefix cardinal");return p});
   const pending=[],oraclePending=[],D=Array(n).fill(0);
   let coherentHere=0,oracleCoherent=0,emittedHere=0;
   function audit(selected,b,oracle=false){
    if(oracle)legacyOracleChoices++;
    else {emittedHere++;if(final)finalChoices++;else choices++}
    const active=new Set(selected.filter(x=>x>=0)),sgn=1-2*b;D[root]=0;
    for(const j of tree.slice(1)){const [p,k,s]=parent[j];D[j]=D[p]+s*sgn*Number(active.has(k))}
    if(edges.some(([i,j],k)=>D[j]-D[i]!==sgn*Number(active.has(k)))){
     ok(oracle,"optimized enumeration must be coherent");return;
    }
    if(oracle)oracleCoherent++;
    else {coherentHere++;if(!final)consistent++}
    const a0=b-I.reduce((s,i)=>s+D[i],0),w=ids.map(i=>i===f?0:a0+q*D[i]);
    ok(w.every(x=>Math.abs(x)<=8*q+1),"coefficient bound");
    const levels=free.map(i=>D[i]),width=Math.max(...levels)-Math.min(...levels);
    ok(width<=2,"three consecutive levels");
    if(width===2){
     const mn=Math.min(...levels),mx=Math.max(...levels);
     ok(Math.min(levels.filter(v=>v===mn).length,levels.filter(v=>v===mx).length)===1,"singleton extreme in coherent configuration");
     if(!oracle)singletonChecks++;
    }
    if(!oracle){levelChecks++;levelWidths[width]++}
    const x=oracle?null:directEncode(q,c,f,I,edges,offset,selected,b);
    const trivial=free.every(i=>w[i]===0||w[i]===q)&&free.filter(i=>w[i]===q).length<=1;
    if(x){
     const old=compress(w,f,q);
     ok(JSON.stringify(x)===JSON.stringify(old),"direct interval encoding parity");directRunParity++;
     ok(trivialCompressed(x,q)===trivial,"compressed trivial parity");directTrivialChecks++;
     caseMaxRuns=Math.max(caseMaxRuns,x.runs.length)
    }
    if(oracle?trivial:trivialCompressed(x,q))return;
    for(let j=0;j<rows.length;j++){
     const a=oracle?rows[j].reduce((s,i)=>s+w[i],0):score(x,rowPrefixes[j]);
     if(!oracle){ok(a===rows[j].reduce((s,i)=>s+w[i],0),"interval row score parity");prefixChecks++;oldRowTerms+=rows[j].length;newRowTerms+=x.runs.length}
     if(a!==0&&a!==q)return
    }
    if(!oracle&&width===2)threeLevelCandidates++;
    if(oracle)oraclePending.push({f,w});
    else{pending.push(x);storedCandidates++;storedDenseWords+=n;storedRunWords+=3*x.runs.length}

   }
   const raw=2*M.reduce((v,E)=>v*(E.length+1),1);
   if(final)legacyFinalChoices+=raw;else legacyChoices+=raw;
   // The core is a cycle, or a path after deletion of a core target.
   const coreEdges=edges.slice(0,offset[2]),coreAdj=ids.map(()=>[]);
   coreEdges.forEach(([i,j],k)=>{coreAdj[i].push([j,k,1]);coreAdj[j].push([i,k,-1])});
   const coreTree=[root],coreParent=new Map([[root,null]]);
   for(let p=0;p<coreTree.length;p++)for(const [j,k,sgn] of coreAdj[coreTree[p]])if(!coreParent.has(j)){
    coreParent.set(j,[coreTree[p],k,sgn]);coreTree.push(j)
   }
   ok(coreTree.length===new Set(coreEdges.flat()).size&&I.every(i=>coreParent.has(i)),"core connectivity");
   const extra4=new Map(M[3].map(([i,j],k)=>[j,{i,k:offset[3]+k}]));
   const extras=M[2].map(([i,j],k)=>{const a=extra4.get(j);ok(a&&coreParent.has(i)&&coreParent.has(a.i),"extra attachment");return [i,a.i,offset[2]+k,a.k]});
   ok(extras.length===M[3].length,"paired extra targets");
   const d=ids.map(()=>0),baseI=I[0],baseJ=q-baseI;
   const h=f>=baseJ&&f<baseJ+q?f-baseJ:-1,extraHole=f>=2*q?f-2*q:-1;
   const byExtra=new Map(extras.map(e=>[edges[e[2]][1]-2*q,e]));
   function emit(a,b,x,y){eventChoices+=2;audit([a,b,x,y],0);audit([a,b,x,y],1)}
   for(let ia=-1;ia<M[0].length;ia++)for(let ib=-1;ib<M[1].length;ib++){
    const a=ia<0?-1:offset[0]+ia,b=ib<0?-1:offset[1]+ib;
    const ak=a<0?-1:edges[a][0]-baseI,bk=b<0?-1:edges[b][0]-baseI;
    corePairs++;eventPairs++;eventDenseCoreSlots+=coreTree.length;
    const ev=eventProlong(q,c,h,extraHole,ak,bk);
    // Qualification oracle only: former per-pair graph traversal.
    d[root]=0;
    for(const j of coreTree.slice(1)){const [p,k,s]=coreParent.get(j);d[j]=d[p]+s*Number(k===a||k===b)}
    const oldCoherent=!coreEdges.some(([i,j],k)=>d[j]-d[i]!==Number(k===a||k===b));
    ok(Boolean(ev)===oldCoherent,"event core coherence parity");eventPairParity++;
    if(!ev){coreInconsistent++;eventCoreRejects++;continue}
    const levels=coreTree.map(i=>d[i]);ok(Math.max(...levels)-Math.min(...levels)<=1,"core two levels");coreLevelChecks++;
    eventNonzero+=ev.delta.size;eventMaxDelta=Math.max(eventMaxDelta,ev.delta.size);
    if(h>=0&&ev.delta.has((h+q-1)%q))eventGap++;
    for(let k=0;k<q;k++)ok((ev.delta.get(k)||0)===d[I[k]]-d[I[(k+1)%q]],"event adjacent parity");
    let ox=-1,oy=-1,valid=true;const optional=[];
    for(const [i,j,k,l] of extras){
     const delta=d[i]-d[j];
     if(delta===0)optional.push([k,l]);
     else if(delta===-1&&ox<0)ox=k;
     else if(delta===1&&oy<0)oy=l;
     else {valid=false;break}
    }
    eventDenseExtraSlots+=extras.length;
    const x=ev.x<0?-1:byExtra.get(ev.x)[2],y=ev.y<0?-1:byExtra.get(ev.y)[3];
    ok(valid&&x===ox&&y===oy,"forced budget parity");
    if(x>=0||y>=0)eventForced++;
    emit(a,b,x,y);
    if(x<0&&y<0){
     ok(optional.length===extras.length,"all extras optional");
     for(let k=0;k<c;k++)if(k!==extraHole){const e=byExtra.get(k);emit(a,b,e[2],e[3]);optionalBranches++;eventOptional++}
    }
   }
   const m=extras.length,baseCount=q*q+Number(h<0),unforced=m+(q-m)*(q-m)+Number(h<0);
   const exact=2*(baseCount+m*unforced);
   ok(emittedHere===exact,"closed coherent configuration count");
   exactCountChecks++;exactCountTotal+=exact;
   ok(emittedHere<=2*(M[0].length+1)*(M[1].length+1)*(extras.length+1),"reduced enumeration bound");
   // Qualification only: old four-way enumeration, not needed in production.
   function gen(j,sel){if(j===4){audit(sel,0,true);audit(sel,1,true);return}gen(j+1,[...sel,-1]);for(let k=0;k<M[j].length;k++)gen(j+1,[...sel,offset[j]+k])}
   gen(0,[]);
   const keys=a=>a.map(x=>(x.w||dense(x)).join(",")).sort();
   ok(oracleCoherent===coherentHere,"coherent assignment parity");
   ok(JSON.stringify(keys(oraclePending))===JSON.stringify(keys(pending)),"candidate multiset parity");
   candidateSetChecks++;candidateSetItems+=pending.length;
   return pending
  }
  let pending=ids.concat([-1]).flatMap(f=>enumerate(f)),initial=pending.length,added=[];
  const three=pending.filter(x=>{const a=x.runs.map(r=>r[2]);return Math.max(...a)-Math.min(...a)===2*q});
  const counterexample=three.find(x=>x.f===7&&dense(x).every((w,i)=>w===(i===15?q:i===16?-q:0)));
  let counterexampleCertificate=null;
  if(q===8&&c===6){
   ok(counterexample,"known counterexample must survive");
   const rows=[...S].filter(m=>!(m&bit(7)));
   const values=rows.map(m=>Number(Boolean(m&bit(15)))-Number(Boolean(m&bit(16))));
   ok(values.every(v=>v===0||v===1),"counterexample compatible");
   const rejection=ids.filter(i=>i!==7&&i!==15&&i!==16).slice(0,q-1).concat([16]);
   const bad=mask(rejection);ok(!(bad&bit(7))&&!(bad&bit(15))&&(bad&bit(16))&&rejection.length===q&&!S.has(bad),"negative witness");
   counterexampleCertificate={f:7,w:dense(counterexample),faceRows:rows.length,zeros:values.filter(v=>!v).length,ones:values.filter(v=>v===1).length,rejectingProfile:String(bad),rejectingIndices:rejection};
  }
  const bin=pascal(n),comb=binLookup(bin);
  let peakBins=0,peakCandidates=0,caseHistograms=0,caseRemovals=0;
  const beforeQueries=directQueries,beforeTerms=directTerms,baseCounters=[queries,outside,hits,misses,canonicalTerms,rawUnique,canonicalUnique,scopes,zeroSupport,singleLevel,twoLevels,threeLevels];let casePeakCache=0;
  let cache;const openCache=()=>{cache=cacheScope(comb)};const closeCache=()=>{casePeakCache=Math.max(casePeakCache,cache.close())};
  function histogram(x){
   const m=counts(x,q),oracle=[0,0,0],free=ids.filter(i=>i!==x.f);
   for(const i of free)oracle[level(x,i,q)]++;
   ok(m.every((v,i)=>v===oracle[i]),"histogram interval parity");histogramParity++;
   normalizations++;histograms++;caseHistograms++;
   return {...x,m,sum:0,alive:true,count:free.length}
  }
  function remove(x,i){
   if(i===x.f)return;
   ok(x.m[level(x,i,q)]>0,"positive multiplicity");
   x.m[level(x,i,q)]--;x.count--;removals++;caseRemovals++;
   ok(x.m.reduce((s,v)=>s+v,0)===x.count,"histogram mass");histogramChecks++;
  }
  const lookup=(x,k,p)=>cache.count(x.m,k,-x.beta-p)+cache.count(x.m,k,1-x.beta-p);
  while(pending.length){
   const T=pending.map(histogram);peakBins=Math.max(peakBins,3*T.length);peakCandidates=Math.max(peakCandidates,T.length);
   let m=0n,k=0;const total=comb(n,q);
   openCache();let initialBad=0n;
   for(const x of T)initialBad+=comb(x.count,q)-lookup(x,q,0);
   closeCache();ok(120n*initialBad>=BigInt(T.length)*total,"uniform rejection");rejectionChecks++;
   let oldNum=initialBad,oldDen=total;
   for(let i=0;i<n;i++){
    for(const x of T)if(x.alive)remove(x,i);
    function badCount(include){
     const rem=q-k-Number(include);let total=0n;
     for(const x of T){
      if(!x.alive||(include&&i===x.f))continue;
      const completions=comb(x.count,rem),good=lookup(x,rem,x.sum+(include?level(x,i,q):0));
      ok(good<=completions,"good count");total+=completions-good
     }return total
    }
    openCache();const d0=comb(n-i-1,q-k),d1=comb(n-i-1,q-k-1),a0=d0?badCount(false):0n,a1=d1?badCount(true):0n;
    closeCache();ok(a0+a1===oldNum&&d0+d1===oldDen,"conditional partition");
    const inc=Boolean(d1&&(!d0||a1*d0>a0*d1)),nextNum=inc?a1:a0,nextDen=inc?d1:d0;
    ok(nextDen>0n&&nextNum*oldDen>=oldNum*nextDen,"nondecreasing expectation");conditionalChecks++;
    oldNum=nextNum;oldDen=nextDen;
    if(inc){m|=bit(i);k++;for(const x of T){if(i===x.f){x.alive=false;x.m=[]}else x.sum+=level(x,i,q)}}
   }
   ok(k===q&&oldDen===1n,"selected layer");
   const p=prefix(n,m);
   const next=pending.filter(x=>{if(x.f>=0&&(m&bit(x.f)))return true;const v=score(x,p);
    ok(v===ids.reduce((s,i)=>s+((m&bit(i))?weightAt(x,i):0),0),"final score parity");finalScoreChecks++;return v===0||v===q});
   ok(BigInt(pending.length-next.length)===oldNum&&120*(pending.length-next.length)>=pending.length&&!S.has(m),"actual rejection");S.add(m);added.push(m);greedySteps++;pending=next
  }
  for(const f of [-1,...ids])ok(enumerate(f,true).length===0,"final polynomial enumeration");
  if(n<=12)for(const f of [-1,...ids]){
   const {I}=refs.find(r=>!r.I.includes(f)),free=ids.filter(i=>i!==f);
   const E=refs.find(r=>!r.I.includes(f)).M.flat().filter(([,j])=>j!==f),adj=ids.map(()=>[]);
   for(const [i,j] of E){adj[i].push(j);adj[j].push(i)}
   const root=I[0],tree=[root],parents=new Map([[root,-1]]);
   for(let p=0;p<tree.length;p++)for(const j of adj[tree[p]])if(!parents.has(j)){parents.set(j,tree[p]);tree.push(j)}
   const rows=[...S].filter(m=>f<0||!(m&bit(f))).map(m=>free.filter(i=>m&bit(i)));
   const d=ids.map(()=>0);
   for(let code=0;code<2**free.length;code++){
    const b=code&1;for(let j=1;j<tree.length;j++){const v=tree[j],p=parents.get(v),sign=I.includes(p)?1:-1;d[v]=d[p]+sign*(((code>>j)&1)-b)}
    const a0=b-I.reduce((s,i)=>s+d[i],0),w=ids.map(i=>a0+q*d[i]);oracleForms++;
    if(rows.every(a=>{let s=a.reduce((s,i)=>s+w[i],0);return s===0||s===q})){
     ok(free.every(i=>w[i]===0||w[i]===q)&&free.filter(i=>w[i]===q).length<=1,"independent full basis oracle");oracleBad++;
    }
   }
  }
  const bound=2*(n+1)*(q+1)**2*(c+1);ok(initial<=bound&&choices-beforeChoices<=bound&&finalChoices-beforeFinal<=bound,"candidate budget");
  const r=n+1;let fac=1n;for(let i=2;i<=r+1;i++)fac*=BigInt(i);
  const B=BigInt(q)*fac+1n,N=ids.map(i=>B**BigInt(i));
  for(const m of S){const a=ids.filter(i=>m&bit(i)),h=a.length/q;ok([0,1,2].includes(h),"layer");const z=a.reduce((s,i)=>s+N[i],0n);ok(z%BigInt(q)===0n&&z/BigInt(q)===BigInt(h)+a.filter(i=>i).reduce((s,i)=>s+(N[i]-1n)/BigInt(q),0n),"integer witness");witnesses++}
  return {q,c,n,seed,coverAdded:before-seed,initialCandidates:initial,added:added.length,cardinality:S.size,event:{pairs:eventPairs-beforeEvent[0],rejects:eventCoreRejects-beforeEvent[1],nonzero:eventNonzero-beforeEvent[2],forced:eventForced-beforeEvent[3],optional:eventOptional-beforeEvent[4],gap:eventGap-beforeEvent[5],choices:eventChoices-beforeEvent[6],denseCoreSlots:eventDenseCoreSlots-beforeEvent[7],denseExtraSlots:eventDenseExtraSlots-beforeEvent[8]},direct:{encodings:directEncodings-beforeDirect[0],breakpointEvaluations:breakpointEvaluations-beforeDirect[1],denseWordsAvoided:directDenseWordsAvoided-beforeDirect[2]},intervals:{maxRuns:caseMaxRuns,candidates:storedCandidates-beforeStored[0],denseWords:storedDenseWords-beforeStored[1],runWords:storedRunWords-beforeStored[2],prefixChecks:prefixChecks-beforePrefix,oldRowTerms:oldRowTerms-beforeOld,newRowTerms:newRowTerms-beforeNew},newChoices:choices-beforeChoices,newFinalChoices:finalChoices-beforeFinal,oldChoices:legacyChoices-beforeLegacy,caseCorePairs:corePairs-beforeCorePairs,peakBins,peakCandidates,caseHistograms,caseRemovals,threeLevelInitial:three.length,counterexampleCertificate,caseDirectQueries:directQueries-beforeQueries,caseDirectTerms:directTerms-beforeTerms,binomialCells:(n+1)*(n+2)/2,cache:{queries:queries-baseCounters[0],outside:outside-baseCounters[1],hits:hits-baseCounters[2],misses:misses-baseCounters[3],terms:canonicalTerms-baseCounters[4],rawUnique:rawUnique-baseCounters[5],canonicalUnique:canonicalUnique-baseCounters[6],scopes:scopes-baseCounters[7],zeroSupport:zeroSupport-baseCounters[8],singleLevel:singleLevel-baseCounters[9],twoLevels:twoLevels-baseCounters[10],threeLevels:threeLevels-baseCounters[11],peakEntries:casePeakCache},profiles:[...S].map(String)}
 }
 auditHistograms();
 const cases=[];for(const [q,c] of [[2,2],[3,2],[3,3],[4,2],[4,4],[5,4],[6,3],[8,4],[12,4],[16,4],[8,6]])cases.push(build(q,c));
 return {status:"PASS_EXACT",exactCountChecks,exactCountTotal,eventPairs,eventCoreRejects,eventNonzero,eventForced,eventOptional,eventGap,eventPairParity,eventChoices,eventDenseCoreSlots,eventDenseExtraSlots,eventMaxDelta,directEncodings,breakpointEvaluations,peakBreakpoints,directRunParity,directTrivialChecks,directDenseWordsAvoided,compressedConfigurations,runChecks,maxRuns,runHistogram,prefixChecks,oldRowTerms,newRowTerms,levelReads,histogramParity,finalScoreChecks,storedCandidates,storedDenseWords,storedRunWords,singletonChecks,threeLevelCandidates,singletonRequests,threeLevelRequests,reflectionChoices,maxConstructorTerms,syntheticSingletonChecks,syntheticSingletonMax,syntheticCanonical,syntheticThree,syntheticTerms,queries,outside,hits,misses,canonicalTerms,zeroSupport,singleLevel,twoLevels,threeLevels,scopes,rawUnique,canonicalUnique,peakCache,queryParity,symmetryChecks,corePairs,coreInconsistent,forcedInconsistent,coreLevelChecks,optionalBranches,levelChecks,levelWidths,legacyChoices,legacyFinalChoices,legacyOracleChoices,candidateSetChecks,candidateSetItems,normalizations,histograms,removals,histogramChecks,directQueries,directTerms,histOracleQueries,histOracleTerms,histOracleProfiles,histOracleCases,histOracleMassChecks,graphs,choices,consistent,seedChecks,coverChecks,conditionalChecks,rejectionChecks,greedySteps,finalChoices,oracleForms,oracleBad,witnesses,cases}
}
function compare(result,baseline){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 let caseFields=0,profileParity=0,counterParity=0;
 ok(result.cases.length===baseline.cases.length,"case count");
 for(let j=0;j<baseline.cases.length;j++){
  const a=baseline.cases[j],b=result.cases[j];
  for(const k of Object.keys(a)){
   if(k==="previousPeakRolling"||k==="previousPeakLegacy"){b[k]=a[k];continue}
   ok(JSON.stringify(a[k])===JSON.stringify(b[k]),"parity "+j+" "+k);caseFields++;
   if(k==="profiles")profileParity+=a[k].length
  }
 }
 for(const k of Object.keys(baseline)){
  if(["cases","parity"].includes(k))continue;
  ok(JSON.stringify(result[k])===JSON.stringify(baseline[k]),"counter parity "+k);counterParity++
 }
 ok(result.eventPairs===result.corePairs&&result.eventPairParity===result.eventPairs&&result.eventCoreRejects===result.coreInconsistent&&result.eventChoices===result.directEncodings&&result.eventOptional===result.optionalBranches&&result.eventMaxDelta<=2&&result.exactCountTotal===result.eventChoices&&result.exactCountChecks===result.graphs,"event accounting");
 return {caseFields,profileParity,counterParity}
}
const result=verify();
result.parity=compare(result,require("../../results/boolean/dyadic_direct_intervals.json"));
console.log(JSON.stringify(result,null,2));
