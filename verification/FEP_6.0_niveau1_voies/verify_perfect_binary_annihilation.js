/* FEP: universal binary annihilation of perfect-tree symmetrizations. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 let report=[],grandProducts=0;
 function symbolic(e,line=false){
  const ids=new Map(),memo=new Map();let prods=0,max=0;
  function variable(k){if(!ids.has(k))ids.set(k,ids.size);return new Set([1n<<BigInt(ids.get(k))]);}
  function sum(...ps){let r=new Set();for(let p of ps)for(let a of p){if(r.has(a))r.delete(a);else r.add(a);}return r;}
  function mul(a,b){let r=new Set();for(let x of a)for(let y of b){prods++;if(x&y)continue;let z=x|y;if(r.has(z))r.delete(z);else r.add(z);}max=Math.max(max,r.size);return r;}
  // Indices a*m+b, normalize coefficient of m using 2*m=-e.
  // Distinct symbolic variables may specialize to equal coordinates for small K.
  function norm([a,b]){if(line){assert(!a,"line index");return [a,b];}let k=Math.floor(a/2);return [a-2*k,b-k*e];}
  function add(i,j){return norm([i[0]+j[0],i[1]+j[1]]);}
  function shift(i,b){return add(i,[0,b]);}
  const zero=[0,0],l=line?null:[1,e-1],m=[1,0];
  function X(i){return variable("x"+norm(i).join(","));}
  const S=variable("S"),A=variable("A0"),Am=line?null:sum(S,A,X(zero),...(e?[]:[X(m)]));
  function A0(i){let [a,b]=norm(i),v=a?Am:A;let from=Math.min(b,0),to=Math.max(b,0);
   for(let j=from;j<to;j++){let t=[a,j];v=sum(v,X(shift(t,1)),...(line?[]:[X(shift(add(t,l),1))]));}return v;}
  function cached(k,h,i,f){let key=`${k}${h}:${norm(i).join(",")}`;if(!memo.has(key))memo.set(key,f());return memo.get(key);}
  function Y(h,i){return cached("y",h,i,()=>mul(Q(h,i),W(h,i)));}
  function Z(h,i){return cached("z",h,i,()=>mul(Q(h,i),Q(h,add(i,m))));}
  function Q(h,i){if(h===0)return X(i);return cached("q",h,i,()=>{let p=[Y(h-1,shift(i,-1)),Y(h-1,shift(i,1))];if(h===1)p.push(mul(S,X(shift(i,1))));if(!line&&!e)p.push(Z(h-1,i),Z(h-1,shift(i,1)));return sum(...p);});}
  function W(h,i){if(h===0)return A0(i);return cached("w",h,i,()=>{let p=[Y(h-1,i),Y(h-1,shift(i,1))];if(!line)p.push(Y(h-1,add(i,l)),Y(h-1,shift(add(i,l),1)));if(h===1)p.push(mul(S,A0(shift(i,1))));if(!line&&!e)p.push(Z(h-1,shift(i,1)),Z(h-1,shift(add(i,l),1)));return sum(...p);});}
  let sizes=[];for(let h=1;h<=4;h++)sizes.push(Q(h,zero).size);
  assert(sizes.join()===(line?"4,8,0,0":e?"6,37,180,0":"8,66,260,0"),"symbolic normal forms");
  report.push(`${line?"line":`K=2m+${e}`}: formal monomial counts h=1..4 = ${sizes.join(",")}; ${ids.size} generators; ${memo.size} memoized forms; ${prods} monomial products; max intermediate product ${max}`);
  grandProducts+=prods;
  // Specialize a formal polynomial to square-free label variables and
  // extract the coefficient of their full product, without expanding
  // the complete substituted polynomial. Every monomial of degree n
  // contributes the determinant (permanent mod 2) of its coefficient matrix.
  function coefficient(poly,a,K,i){
   const n=a.length,all=(1<<n)-1,linear=Array(ids.size).fill(0);
   const mod=x=>(x%K+K)%K;
   for(let [key,j] of ids){let mask=0;for(let t=0;t<n;t++){
    let x=a[t],ok=false;
    if(key==="S")ok=true;
    else if(key==="A0"){ok=K?mod(x-i)>0&&mod(x-i)<=Math.floor((K-1)/2):x>i;}
    else {let [u,b]=key.slice(1).split(",").map(Number),v=i+u*(K?Math.floor(K/2):0)+b;ok=K?x===mod(v):x===v;}
    if(ok)mask|=1<<t;
   }linear[j]=mask;}
   let result=0;
   for(let mon of poly){let rows=[];for(let j=0;j<ids.size;j++)if(mon&(1n<<BigInt(j)))rows.push(linear[j]);assert(rows.length===n,"homogeneity");
    let r=0;for(let bit=1;bit<=all&&r<n;bit<<=1){let p=r;while(p<n&&!(rows[p]&bit))p++;if(p===n)continue;[rows[p],rows[r]]=[rows[r],rows[p]];for(let j=r+1;j<n;j++)if(rows[j]&bit)rows[j]^=rows[r];r++;}
    if(r===n)result^=1;
   }return result;
  }
  return (a,K,i)=>coefficient(Q(Math.log2(a.length),zero),a,K,i);
 }
 const even=symbolic(0),odd=symbolic(1),line=symbolic(1,true);
 report.push(`${grandProducts} symbolic monomial products`);
 function f(a,b,K){if(!K)return a+Math.sign(b-a);let d=(b-a+K)%K;return (a+ +(d>0&&2*d<K)- +(2*d>K)+K)%K;}
 // Independent labelled subset recursion, using the original phase law
 // in both orders at every unordered equal bipartition.
 let subsetStates=0,products=0;
 function column(a,K){let N=1<<a.length,F=Array(N),pop=new Uint8Array(N);
  for(let m=1;m<N;m++)pop[m]=pop[m>>1]+(m&1);
  for(let i=0;i<a.length;i++)F[1<<i]=new Set([a[i]]);
  function toggle(v,x){if(v.has(x))v.delete(x);else v.add(x);}
  for(let n=2;n<=a.length;n*=2)for(let mask=1;mask<N;mask++)if(pop[mask]===n){
   let v=new Set(),lo=mask&-mask;subsetStates++;
   for(let left=(mask-1)&mask;left;left=(left-1)&mask)if((left&lo)&&pop[left]===n/2){
    for(let x of F[left])for(let y of F[mask^left]){toggle(v,f(x,y,K));toggle(v,f(y,x,K));products+=2;}
   }F[mask]=v;
  }return F[N-1];
 }
 let cases=0,coeffs=0,n16=0,seed=18271;
 function rng(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k;}
 function check(a,K){let c=column(a,K),special=K?(K%2?odd:even):line;
  let min=K?0:Math.min(...a),max=K?K-1:Math.max(...a);
  for(let i=min;i<=max;i++){assert(special(a,K,i)===+c.has(i),`recurrence replay K=${K} a=${a} i=${i}`);coeffs++;}
  if(a.length>=16){assert(c.size===0,"binary order sixteen");n16++;}
  if(!K&&a.length>=8)assert(c.size===0,"line order eight");
  cases++;return [...c].sort((a,b)=>a-b);
 }
 for(let K=4;K<=13;K++)for(let n of [2,4,8])for(let j=0;j<6;j++)check(Array.from({length:n},()=>rng(K)),K);
 for(let K of [0,16,17,31,32,63,64,101,128]){
  let a=Array.from({length:16},(_,i)=>i);
  check(a,K);
  let b=[];while(b.length<16){let x=K?rng(K):rng(45)-22;if(!b.includes(x))b.push(x);}
  check(b,K);
 }
 for(let n of [2,4,8])for(let j=0;j<10;j++)check(Array.from({length:n},()=>rng(20)-10),0);
 const witness=check([0,2,6,7,9,10,11,14],15);assert(witness.join()==="8,10","octary witness");
 const witnessLine=check([0,1,2,4],0);assert(witnessLine.join()==="1,3","quaternary line witness");
 report.push(`${cases} independent labelled-subset replays (${n16} at order sixteen); ${coeffs} specialized coefficient comparisons`);
 report.push(`${subsetStates} subset states; ${products} direct modular product contributions`);
 report.push(`Nonzero checks: K=15 order 8 support ${witness}; line order 4 support ${witnessLine}`);
 report.push("All assertions passed.");return report.join("\n")+"\n";
}
process.stdout.write(verify());
