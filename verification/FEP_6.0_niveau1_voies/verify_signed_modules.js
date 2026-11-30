/* FEP signed modulus and integer-line extension, exact rational rounding. Node.js, no dependencies. */
function verify() {
  const mod=(a,k)=>((a%k)+k)%k;
  const phase=(x,k)=>k===0?x:mod(x,Math.abs(k));
  const dist=(a,b,k)=>k===0?Math.abs(b-a):Math.min(mod(b-a,Math.abs(k)),mod(a-b,Math.abs(k)));
  const step=(a,b,k)=>{if(!k)return Math.sign(b-a);const m=Math.abs(k),d=mod(b-a,m);return +(0<2*d&&2*d<m)- +(2*d>m);};
  const ratio=(A,B,D,k)=>{A=BigInt(A);B=BigInt(B);D=BigInt(D);if(k){const M=BigInt(Math.abs(k));return Number((A*M+B)/(D*M));}return Number(A/D)-(A%D===0n&&B<0n?1:0);};
  const clamp=(x,S)=>Math.min(S,Math.max(0,x));
  const state=(m,r,t,s,h)=>({m,r,t,s,h});
  const project=(x,k)=>({...x,t:phase(x.t,k)});
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const assert=(p,msg)=>{if(!p)throw Error(msg);};
  function context(a,b,k){const s=a.s*b.s,d=dist(a.t,b.t,k);return {s,d,zsign:k?Math.sign(s*(Math.abs(k)-2*d)):s};}
  function assemble(a,b,k,L,S){
    const {s,d,zsign}=context(a,b,k),h=a.h.slice(),used=new Set(), candidates=[],V=[];
    for(let j=0;j<b.m.length;j++){
      const v=Math.min(b.r,b.h[j]);
      const e=a.m.length===0?v:ratio(v*(1+s),-2*v*s*d,2,k);
      if(e<Math.ceil(S/4))continue;
      let i=-1;
      if(zsign>0)i=a.m.findIndex((c,i)=>c===b.m[j]&&!used.has(i));
      if(i>=0){used.add(i);h[i]=Math.min(S,h[i]+Math.ceil(e/4));V.push(e);}
      else candidates.push({c:b.m[j],h:e,i:j,origin:1});
    }
    const items=a.m.map((c,i)=>({c,h:h[i],i,origin:0})).concat(candidates);
    const kept=items.sort((a,b)=>b.h-a.h||a.origin-b.origin||a.i-b.i).slice(0,L).sort((a,b)=>a.origin-b.origin||a.i-b.i);
    V.push(...kept.filter(x=>x.origin===1).map(x=>x.h));
    if(!V.length)return a;
    return state(kept.map(x=>x.c),clamp(a.r+Math.floor(V.reduce((a,b)=>a+b,0)/V.length)-Math.floor(S*V.length/(2*L)),S),
      a.m.length?phase(a.t+(zsign>0?step(a.t,b.t,k):0),k):b.t,a.m.length?a.s:b.s,kept.map(x=>x.h));
  }
  function echo(a,b,k,S){
    const {s,d}=context(a,b,k),used=new Set(),m=[],h=[];
    for(let i=0;i<a.m.length;i++){const j=b.m.findIndex((c,j)=>c===a.m[i]&&!used.has(j));if(j>=0){used.add(j);m.push(a.m[i]);h.push(Math.min(a.h[i],b.h[j]));}}
    let dp=Array(b.m.length+1).fill(0);
    for(const c of a.m){let next=[0];for(let j=0;j<b.m.length;j++)next.push(c===b.m[j]?dp[j]+1:Math.max(dp[j+1],next[j]));dp=next;}
    const N=a.m.length+b.m.length,p=m.length+dp[dp.length-1],R=a.r*b.r;
    const r=N?ratio(R*(2*N+(8+s)*p),-2*s*d*R*p,10*S*N,k):ratio(R,0,5*S,k);
    return state(m,clamp(r,S),phase(a.t+b.t,k),s,h);
  }
  function erase(a,b,k){
    const {s,d,zsign}=context(a,b,k);
    if(!b.m.length||b.m.length>a.m.length||!b.m.every((c,j)=>c===a.m[j])||zsign>=0)return a;
    let loss=0;const m=[],h=[];
    for(let j=0;j<a.m.length;j++){
      let delta=0;if(j<b.m.length){const v=Math.min(b.r,b.h[j]);delta=Math.min(a.h[j],ratio(-v*s,2*v*s*d,1,k));loss+=delta;}
      if(a.h[j]>delta){m.push(a.m[j]);h.push(a.h[j]-delta);}
    }
    return state(m,Math.max(0,a.r-Math.floor(loss/b.m.length)),a.t,a.s,h);
  }
  const conj=(a,k)=>state(a.m.slice().reverse(),a.r,phase(-a.t,k),a.s,a.h.slice().reverse());
  const decay=(a,d)=>state(a.m.filter((_,i)=>a.h[i]>d),Math.max(0,a.r-d),a.t,a.s,a.h.filter(h=>h>d).map(h=>h-d));
  const operations=(a,b,k,L,S)=>[assemble(a,b,k,L,S),echo(a,b,k,S),erase(a,b,k),conj(a,k),decay(a,2)];
  let seed=20261130;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
  function randomState(L,S){const n=rnd(L+1);return state(Array.from({length:n},()=>rnd(3)),rnd(S+1),rnd(61)-30,rnd(2)?1:-1,Array.from({length:n},()=>1+rnd(S)));}
  let count=0,stabilized=0;
  for(let i=0;i<2000;i++){
    const L=1+rnd(6),S=[2,3,7,20,1000][i%5];
    let a=randomState(L,S),b=randomState(L,S);
    if(i%3===0){b={...b,s:-a.s,m:a.m.slice(0,1),h:a.h.slice(0,1)};}
    if(i%7===0)b={...b,t:a.t};
    const M=1+rnd(64),ap=project(a,M),bp=project(b,M);
    assert(same(operations(ap,bp,M,L,S),operations(ap,bp,-M,L,S)),"signed modulus");count++;
    const rho=Math.abs(a.t-b.t),R=a.r*b.r,N=a.m.length+b.m.length;
    const bound=1+Math.max(2*rho,2*S*rho,2*rho*R*N);
    const lim=operations(a,b,0,L,S);
    for(const k of [bound,bound+1,-bound,-bound-1]){
      const got=operations(project(a,k),project(b,k),k,L,S);
      assert(same(got,lim.map(x=>project(x,k))),JSON.stringify({i,k,S,L,a,b,got,expected:lim.map(x=>project(x,k))}));stabilized++;
    }
  }
  const a=state([0],500,0,1,[1000]),b=state([0],500,1,1,[1000]);
  assert(echo(a,b,0,1000).r===274,"echo floor boundary");
  assert(ratio(2000,-2000,2,0)===999,"admission floor boundary");
  assert(ratio(1000,-2000,1,0)===999,"erasure floor boundary");
  const f=(a,b,k)=>phase(a+step(a,b,k),k);
  let mx=0,triples=0;
  for(let b=-100;b<=100;b++)for(let c=-100;c<=100;c++){const d=Math.abs(f(f(0,b,0),c,0)-f(0,f(b,c,0),0));mx=Math.max(mx,d);triples++;}
  assert(mx===1,"linear defect");
  for(let k=4;k<=64;k++){for(let a=0;a<3;a++)for(let b=0;b<3;b++){const expected=k===4?[[0,1,0],[0,1,2],[2,1,2]][a][b]:f(a,b,0);assert(f(a,b,k)===expected,"ternary phase");}}
  return [`${count} signed modulus state-pair checks`,`${stabilized} exact stabilization comparisons (five operations each)`,`Three integer-rounding boundary witnesses passed`,`${triples} linear phase triples; maximum defect ${mx}`,`Ternary restrictions checked for K=4..64`,`All assertions passed.`].join("\n")+"\n";
}
process.stdout.write(verify());
