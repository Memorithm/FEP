/* FEP factorial phase and rotation filtration; Node.js, no dependencies. */
function verify() {
  const assert=(x,msg)=>{if(!x)throw Error(msg);};
  const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a;};
  const step=(a,b,k)=>{const d=(b-a+k)%k;return (a+ +(0<2*d&&2*d<k)- +(2*d>k)+k)%k;};
  const dist=(a,b,k)=>Math.min((a-b+k)%k,(b-a+k)%k);
  const limit=10000;
  const isp=Array(limit+1).fill(true);isp[0]=isp[1]=false;
  for(let i=2;i*i<=limit;i++)if(isp[i])for(let j=i*i;j<=limit;j+=i)isp[j]=false;
  const primes=[];for(let i=2;i<=limit;i++)if(isp[i])primes.push(i);
  let wilson=0;
  for(let k=5;k<=2000;k++){
    let f=1;
    for(let n=1;n<k;n++)f=(f*n)%k;
    assert(f===(isp[k]?k-1:0),`Wilson residue ${k}`);
    assert(step(0,f,k)===(isp[k]?k-1:0),`Wilson phase ${k}`);
    wilson++;
  }
  function choose(n,r){if(r<0||r>n)return 0n;let c=1n;for(let i=1;i<=r;i++)c=c*BigInt(n-i+1)/BigInt(i);return c;}
  function A(k,r){return choose(k,r)-BigInt(k)*choose(r,k-r)/BigInt(r);}
  function total(k){let s=1n+BigInt(k);for(let r=2;r<=k-2;r++)s+=BigInt(r)*A(k,r)**2n;return s;}
  function expected(k,d){if(d===1)return 1n;if(d===k)return total(k);return 1n+BigInt(k/d)*(total(d)-1n-BigInt(d)+BigInt(d*d));}
  function monoid(k){
    const ts=Array.from({length:k},(_,b)=>Array.from({length:k},(_,a)=>step(a,b,k)));
    const id=Array.from({length:k},(_,a)=>String.fromCharCode(a)).join("");
    const seen=new Set([id]),q=[id];
    for(let i=0;i<q.length;i++)for(const t of ts){let g="";for(let a=0;a<k;a++)g+=String.fromCharCode(t[q[i].charCodeAt(a)]);if(!seen.has(g)){seen.add(g);q.push(g);}}
    return q;
  }
  let maps=0,fixedChecks=0;
  const rows=[];
  for(const k of [3,5,7,9]){
    const all=monoid(k);maps+=all.length;
    let v=1;let values=[];
    for(let n=0;n<=k;n++){
      if(n>0)v=(v*n)%k;
      let fixed=0;
      for(const f of all){let ok=true;for(let a=0;a<k;a++)if(f.charCodeAt((a+v)%k)!==(f.charCodeAt(a)+v)%k){ok=false;break;}if(ok)fixed++;}
      assert(BigInt(fixed)===expected(k,gcd(k,v)),`fixed ${k},${n}`);
      values.push(fixed);fixedChecks++;
    }
    rows.push(`K=${k}: factorial fixed counts n=0..K: ${values.join(",")}`);
  }
  let thresholdChecks=0;
  for(let k=3;k<=301;k+=2){
    let v=1,d=1,first=0,zero=0;
    for(let n=1;n<=k;n++){v=v*n%k;let e=gcd(k,v);assert(e%d===0,`filtration ${k},${n}`);d=e;if(!first&&d>1)first=n;if(!v){zero=n;break;}}
    const p=primes.find(x=>k%x===0);assert(first===p,`first ${k}`);
    assert((zero===k)===isp[k],`zero ${k}`);thresholdChecks++;
  }
  let roughChecks=0;
  let fact=1n;
  for(let n=2;n<=30;n++){
    fact*=BigInt(n);
    for(const k of [fact-1n,fact+1n])if(k>=3n){for(let j=2;j<=n;j++){assert(k%BigInt(j)!==0n,`rough ${n},${j}`);roughChecks++;}}
  }
  // Exploratory metrics: n=0..p-1, excluding the terminal zero at n=p.
  // Distinct phase fraction and nonzero associator fraction for consecutive triples.
  function metrics(p){
    let v=1,vals=[1],seen=new Set([1]),nonassoc=0;
    for(let n=1;n<p;n++){v=v*n%p;vals.push(v);seen.add(v);}
    for(let i=2;i<vals.length;i++){
      const [a,b,c]=[vals[i-2],vals[i-1],vals[i]];
      if(step(step(a,b,p),c,p)!==step(a,step(b,c,p),p))nonassoc++;
    }
    return [seen.size/p,nonassoc/(p-2)];
  }
  const metricsByPrime=primes.map(p=>p>=5?metrics(p):null);
  const names=["distinct factorial phases / p","nonzero associators / (p-2)"];
  let pairs=0;const stat=names.map(()=>({super:0,neighbors:0,positive:0,negative:0,tie:0}));
  for(let j=1;j<primes.length-1;j++){
    if(primes[j]<11||!isp[j+1])continue;
    assert(!isp[j]&&!isp[j+2],`neighbor indices ${j+1}`);
    pairs++;
    for(let l=0;l<2;l++){
      const x=metricsByPrime[j][l],y=(metricsByPrime[j-1][l]+metricsByPrime[j+1][l])/2,d=x-y,s=stat[l];
      s.super+=x;s.neighbors+=y;if(d>1e-14)s.positive++;else if(d< -1e-14)s.negative++;else s.tie++;
    }
  }
  const lines=[`${wilson} Wilson residue and phase checks K=5..2000`,`${maps} independently enumerated maps; ${fixedChecks} factorial fixed-set checks`,...rows,`${thresholdChecks} odd module threshold checks K=3..301`,`${roughChecks} factorial-neighbor divisibility checks n=2..30`,`Exploratory paired comparisons: ${pairs} superprimes p>=11, p and both neighboring primes <=10000`];
  for(let i=0;i<2;i++){const s=stat[i];lines.push(`${names[i]}: super=${(s.super/pairs).toFixed(8)} neighbors=${(s.neighbors/pairs).toFixed(8)} difference=${((s.super-s.neighbors)/pairs).toFixed(8)} positive=${s.positive} negative=${s.negative} ties=${s.tie}`);}
  lines.push("All assertions passed.");
  return lines.join("\n")+"\n";
}
process.stdout.write(verify());
