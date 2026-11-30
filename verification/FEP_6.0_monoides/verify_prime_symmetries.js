/* FEP: rotation stabilizers, exact BigInt counting and independent finite checks. Node.js. */
function verify() {
  const assert=(x,msg)=>{if(!x)throw Error(msg)};
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  function choose(n,r){if(r<0||r>n)return 0n;let c=1n;for(let i=1;i<=r;i++)c=c*BigInt(n-i+1)/BigInt(i);return c}
  function A(k,r){return choose(k,r)-BigInt(k)*choose(r,k-r)/BigInt(r)}
  function fixed(k,h,r){
    if(r===k)return 1n;
    if(r===1)return h===1?BigInt(k):0n;
    if(r<2||r>k-2||r%h)return 0n;
    const q=k/h,t=r/h;
    if(t<1||t>q-2)return 0n;
    return BigInt(r)*A(q,t)**2n;
  }
  function monoid(k){
    const ts=Array.from({length:k},(_,b)=>Array.from({length:k},(_,a)=>{const d=(b-a+k)%k;return (a+ +(0<2*d&&2*d<k)- +(2*d>k)+k)%k}));
    const id=Array.from({length:k},(_,i)=>String.fromCharCode(i)).join("");
    const seen=new Set([id]),todo=[id];
    for(let i=0;i<todo.length;i++){const f=todo[i];for(const t of ts){let g="";for(let j=0;j<k;j++)g+=String.fromCharCode(t[f.charCodeAt(j)]);if(!seen.has(g)){seen.add(g);todo.push(g)}}}
    return todo;
  }
  let maps=0, checks=0, subsetChecks=0;
  let lines=[];
  for(const k of [3,5,7,9]){
    const all=monoid(k);maps+=all.length;
    const ds=Array.from({length:k},(_,i)=>i+1).filter(h=>k%h===0);
    const counts=new Map();
    for(const f of all){const r=new Set(f).size;for(const h of ds){const q=k/h;let ok=true;for(let x=0;x<k;x++)if(f.charCodeAt((x+q)%k)!==(f.charCodeAt(x)+q)%k){ok=false;break}if(ok){const key=h+":"+r;counts.set(key,(counts.get(key)||0n)+1n)}}}
    for(const h of ds)for(let r=1;r<=k;r++){assert((counts.get(h+":"+r)||0n)===fixed(k,h,r),`K=${k},h=${h},r=${r}`);checks++;}
    lines.push(`K=${k}: ${all.length} maps; ${ds.length*k} fixed-rank checks; nonidentity maps fixed by order-3 subgroup=${k%3===0?Array.from({length:k-1},(_,i)=>fixed(k,3,i+1)).reduce((a,b)=>a+b,0n):"n/a"}`);
  }
  for(let k=3;k<=17;k+=2){
    for(let h=1;h<=k;h++)if(k%h===0){
      const q=k/h;let c=Array(k+1).fill(0n);
      for(let bits=1;bits<(1<<q)-1;bits++){let r=0,ad=false;for(let x=0;x<q;x++){if(bits>>x&1)r++;else if(!(bits>>((x+1)%q)&1))ad=true;}if(ad)c[r*h]++;}
      for(let r=1;r<k;r++){let expected=r%h===0&&r/h<=q-2?A(q,r/h):0n;assert(c[r]===expected,`subset K=${k},h=${h},r=${r}`);subsetChecks++;}
    }
  }
  const prime=k=>k>=2&&Array.from({length:Math.floor(Math.sqrt(k))-1},(_,i)=>i+2).every(d=>k%d);
  const primes=Array.from({length:101},(_,i)=>i).filter(prime);
  for(let k=3;k<=101;k+=2){
    const divs=Array.from({length:k-1},(_,i)=>i+2).filter(h=>k%h===0);
    let minRank=Infinity,maxOrder=1;
    for(const h of divs)for(let r=2;r<=k-2;r++)if(fixed(k,h,r)>0n){minRank=Math.min(minRank,r);maxOrder=Math.max(maxOrder,h);}
    if(prime(k)){assert(minRank===Infinity&&maxOrder===1,`prime ${k}`);for(let r=2;r<=k-2;r++)assert(fixed(k,1,r)%BigInt(k*k)===0n,`congruence ${k},${r}`);}
    else{const p=divs[0];assert(minRank===p&&maxOrder===k/p,`composite ${k}`);}
  }
  lines.push(`${maps} enumerated maps; ${checks} exact fixed-rank checks; ${subsetChecks} periodic-subset checks`);
  lines.push("Odd K=3..101: divisor-based symmetry criterion and prime congruences checked.");
  for(const k of [5,7,9,11,13,15,17,19,21,25,27,31,33]){
    let maxOrder=1,minRank="-";for(let h=2;h<k;h++)if(k%h===0){maxOrder=Math.max(maxOrder,h);if(minRank==="-")minRank=h;}
    const idx=primes.indexOf(k)+1;
    let total=0n;for(let r=1;r<=k;r++)total+=fixed(k,1,r);
    lines.push(`K=${k}, class=${idx===0?"composite":prime(idx)?"superprime":"prime"}, |M|=${total}, max_nonidentity_stabilizer=${maxOrder}, min_symmetric_rank=${minRank}`);
  }
  lines.push("All assertions passed.");
  return lines.join("\n")+"\n";
}
process.stdout.write(verify());
