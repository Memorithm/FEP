"use strict";

function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const range=n=>Array.from({length:n},(_,i)=>i);
 const bit=i=>1n<<BigInt(i);
 const mask=a=>a.reduce((s,i)=>s|bit(i),0n);
 const choose=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n+1-i)/BigInt(i);return a};
 const pairs=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
 let graphs=0,choices=0,consistent=0,seedChecks=0,coverChecks=0,dpTables=0,dpCells=0,conditionalChecks=0,rejectionChecks=0,greedySteps=0,finalChoices=0,oracleForms=0,oracleBad=0,witnesses=0;
 function build(q,c){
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
   const pending=[],D=Array(n).fill(0);
   function audit(selected,b){
    if(final)finalChoices++;else choices++;
    const active=new Set(selected.filter(x=>x>=0)),sgn=1-2*b;D[root]=0;
    for(const j of tree.slice(1)){const [p,k,s]=parent[j];D[j]=D[p]+s*sgn*Number(active.has(k))}
    if(edges.some(([i,j],k)=>D[j]-D[i]!==sgn*Number(active.has(k))))return;
    if(!final)consistent++;
    const a0=b-I.reduce((s,i)=>s+D[i],0),w=ids.map(i=>i===f?0:a0+q*D[i]);
    ok(w.every(x=>Math.abs(x)<=8*q+1),"coefficient bound");
    if(free.every(i=>w[i]===0||w[i]===q)&&free.filter(i=>w[i]===q).length<=1)return;
    for(const row of rows){const a=row.reduce((s,i)=>s+w[i],0);if(a!==0&&a!==q)return}
    pending.push({f,w});
   }
   function gen(j,sel){if(j===4){audit(sel,0);audit(sel,1);return}gen(j+1,[...sel,-1]);for(let k=0;k<M[j].length;k++)gen(j+1,[...sel,offset[j]+k])}
   gen(0,[]);return pending
  }
  let pending=ids.concat([-1]).flatMap(f=>enumerate(f)),initial=pending.length,added=[];
  function table(x){
   const dp=Array(n+1);dp[n]=[new Map([[0,1n]])];
   for(let i=n-1;i>=0;i--){
    dp[i]=Array.from({length:Math.min(q,n-i)+1},()=>new Map());
    for(let k=0;k<dp[i].length;k++){
     const out=dp[i][k],skip=dp[i+1][k];if(skip)for(const [v,a] of skip)out.set(v,a);
     if(i!==x.f&&k&&dp[i+1][k-1])for(const [v,a] of dp[i+1][k-1])out.set(v+x.w[i],(out.get(v+x.w[i])||0n)+a);
     dpCells+=out.size;
    }
   }dpTables++;return dp
  }
  while(pending.length){
   const T=pending.map(x=>({...x,dp:table(x),sum:0,alive:true}));
   function badCount(i,k,include){
    const rem=q-k-Number(include),start=i+1;let total=0n;
    for(const x of T){
     if(!x.alive||(include&&i===x.f))continue;
     const a=x.sum+(include?x.w[i]:0),left=n-start-Number(x.f>=start);
     const completions=choose(left,rem),d=x.dp[start][rem];
     const good=(d?.get(-a)||0n)+(d?.get(q-a)||0n);
     ok(good<=completions,"DP good count");total+=completions-good
    }return total
   }
   let m=0n,k=0;const total=choose(n,q);
   let initialBad=0n;
   for(const x of T){const d=x.dp[0][q];initialBad+=choose(n-Number(x.f>=0),q)-(d?.get(0)||0n)-(d?.get(q)||0n)}
   ok(120n*initialBad>=BigInt(T.length)*total,"uniform rejection");rejectionChecks++;
   let oldNum=initialBad,oldDen=total;
   for(let i=0;i<n;i++){
    const d0=choose(n-i-1,q-k),d1=choose(n-i-1,q-k-1),a0=d0?badCount(i,k,false):0n,a1=d1?badCount(i,k,true):0n;
    ok(a0+a1===oldNum&&d0+d1===oldDen,"conditional partition");
    const inc=Boolean(d1&&(!d0||a1*d0>a0*d1)),nextNum=inc?a1:a0,nextDen=inc?d1:d0;
    ok(nextDen>0n&&nextNum*oldDen>=oldNum*nextDen,"nondecreasing expectation");conditionalChecks++;
    oldNum=nextNum;oldDen=nextDen;
    if(inc){m|=bit(i);k++;for(const x of T){if(i===x.f)x.alive=false;else x.sum+=x.w[i]}}
   }
   ok(k===q&&oldDen===1n,"selected layer");
   const next=pending.filter(x=>{if(x.f>=0&&(m&bit(x.f)))return true;const v=ids.reduce((s,i)=>s+((m&bit(i))?x.w[i]:0),0);return v===0||v===q});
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
  const bound=2*(n+1)*(q+1)**2*(c+1)**2;ok(initial<=bound,"candidate budget");
  const r=n+1;let fac=1n;for(let i=2;i<=r+1;i++)fac*=BigInt(i);
  const B=BigInt(q)*fac+1n,N=ids.map(i=>B**BigInt(i));
  for(const m of S){const a=ids.filter(i=>m&bit(i)),h=a.length/q;ok([0,1,2].includes(h),"layer");const z=a.reduce((s,i)=>s+N[i],0n);ok(z%BigInt(q)===0n&&z/BigInt(q)===BigInt(h)+a.filter(i=>i).reduce((s,i)=>s+(N[i]-1n)/BigInt(q),0n),"integer witness");witnesses++}
  return {q,c,n,seed,coverAdded:before-seed,initialCandidates:initial,added:added.length,cardinality:S.size,profiles:[...S].map(String)}
 }
 const cases=[];for(const [q,c] of [[2,2],[3,2],[3,3],[4,2],[4,4],[5,4],[6,3],[8,4],[12,4],[16,4]])cases.push(build(q,c));
 return {status:"PASS_EXACT",graphs,choices,consistent,seedChecks,coverChecks,dpTables,dpCells,conditionalChecks,rejectionChecks,greedySteps,finalChoices,oracleForms,oracleBad,witnesses,cases}
}
console.log(JSON.stringify(verify(),null,2));
