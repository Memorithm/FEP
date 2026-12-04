"use strict";
// Weighted image-set SCCs and independent finite word enumeration.
function compute() {
  const gcd = (a,b) => { a=Math.abs(a); b=Math.abs(b); while(b) [a,b]=[b,a%b]; return a; };
  const require = (ok,why) => { if (!ok) throw Error(why); };
  const step = (x,b,K) => {
    const d=(b-x+K)%K;
    return (x+K+(d===0 || 2*d===K ? 0 : 2*d<K ? 1 : -1))%K;
  };
  const primes = n => {const a=[];for(let p=2;p<=n;p++){if(n%p!==0)continue;a.push(p);while(n%p===0)n/=p;}return a;};
  function scan(K) {
    const S=1<<K, pos=Array.from({length:S},(_,m)=>{
      const a=[];for(let i=0;i<K;i++) if(m&(1<<i)) a.push(i);return a;
    });
    const T=Array.from({length:K},(_,b)=>pos[S-1].map(x=>step(x,b,K)));
    for(const t of T) require([0,K].includes(t.reduce((sum,y,x)=>sum+(t[(x+1)%K]-y+K)%K,0)), "orientation");
    const orders=new Set([1]);let arcs=0, components=0;
    for(let r=2;r<K;r++) {
      const sets=pos.map((a,i)=>a.length===r?i:0).filter(Boolean);
      const ix=new Int32Array(S).fill(-1); sets.forEach((s,i)=>ix[s]=i);
      const N=sets.length, adj=sets.map(()=>[]), rev=sets.map(()=>[]);
      for(let i=0;i<N;i++) for(const t of T) {
        const ls=pos[sets[i]];let m=0;
        for(const x of ls)m|=1<<t[x];
        const j=ix[m]; if(j<0)continue;
        const w=pos[m].indexOf(t[ls[0]]);
        for(let l=0;l<r;l++)require(t[ls[l]]===pos[m][(l+w)%r],"nonrotation");
        adj[i].push([j,w]);rev[j].push(i);arcs++;
      }
      const seen=new Uint8Array(N), finish=[];
      for(let i=0;i<N;i++) {
        if(seen[i])continue;
        const todo=[[i,0]];seen[i]=1;
        while(todo.length) {
          const t=todo[todo.length-1], x=t[0];
          if(t[1]===adj[x].length){finish.push(x);todo.pop();continue;}
          const [y]=adj[x][t[1]++];if(!seen[y]){seen[y]=1;todo.push([y,0]);}
        }
      }
      const label=new Int32Array(N).fill(-1), pot=new Int32Array(N).fill(-1);
      let c=0;
      for(let k=finish.length-1;k>=0;k--) {
        const root=finish[k];if(label[root]>=0)continue;
        label[root]=c;const fifo=[root];
        for(let i=0;i<fifo.length;i++)for(const y of rev[fifo[i]])if(label[y]<0){label[y]=c;fifo.push(y);}
        let div=r;pot[root]=0;const work=[root];
        for(let i=0;i<work.length;i++) {
          const x=work[i];
          for(const [y,w] of adj[x]) if(label[y]===c) {
            if(pot[y]<0){pot[y]=(pot[x]+w)%r;work.push(y);}
            div=gcd(div,pot[x]+w-pot[y]);
          }
        }
        require(work.length===fifo.length,"SCC mismatch");
        orders.add(r/div);c++;components++;
      }
    }
    const full=new Set();
    for(const n of orders)for(let k=1;k<=n;k++)if(n%k===0)full.add(k);
    const group_orders=[...full].sort((a,b)=>a-b);
    const prime_orders=[...new Set(group_orders.flatMap(primes))].sort((a,b)=>a-b);
    return {K,arcs,components,group_orders,prime_orders};
  }
  function direct(K) {
    const I=Array.from({length:K},(_,i)=>i), todo=[I], keys=new Set([I.join(",")]), prime=new Set();
    for(let i=0;i<todo.length;i++){
      const W=todo[i],done=new Uint8Array(K);
      for(let j=0;j<K;j++) if(!done[j]){
        const visited=new Map();let x=j;
        while(!done[x]&&!visited.has(x)){visited.set(x,visited.size);x=W[x];}
        if(visited.has(x))for(const p of primes(visited.size-visited.get(x)))prime.add(p);
        for(const x of visited.keys())done[x]=1;
      }
      for(let b=0;b<K;b++){
        const V=W.map(x=>step(x,b,K)),key=V.join(",");
        if(!keys.has(key)){keys.add(key);todo.push(V);}
      }
    }
    return {K,transformations:keys.size,prime_orders:[...prime].sort((a,b)=>a-b)};
  }
  const cases=Array.from({length:15},(_,i)=>scan(i+2));
  const crosscheck=Array.from({length:8},(_,i)=>direct(i+2));
  const maxKnown=[1,1,1,3,3,5,5,7,7,9,8,11,9,13,11];
  for(const [i,c] of cases.entries()){
    require(c.group_orders.at(-1)===maxKnown[i],"max group order disagrees with chapter 17 data");
    if(i<crosscheck.length)require(JSON.stringify(c.prime_orders)===JSON.stringify(crosscheck[i].prime_orders),"direct prime orders");
    if(c.K>=5&&c.K%2)require(c.group_orders.length===c.K-2,"odd orders");
  }
  return {status:"PASS_PHASE_MODULAR_SPECTRUM",cases,crosscheck};
}
console.log(JSON.stringify(compute(), null, 2));
