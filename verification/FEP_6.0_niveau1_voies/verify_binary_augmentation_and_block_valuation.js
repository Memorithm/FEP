/* FEP: augmentation-zero quadratic identity, parity distinction and stronger valuation bounds. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 let lines=[],symbolicProducts=0,subsetProducts=0,subsetStates=0;
 function symbolic(e,line=false){
  const ids=new Map(),memo=new Map();let prods=0;
  function variable(k){if(!ids.has(k))ids.set(k,ids.size);return new Set([1n<<BigInt(ids.get(k))]);}
  function sum(...ps){let r=new Set();for(let p of ps)for(let a of p){if(r.has(a))r.delete(a);else r.add(a);}return r;}
  function mul(a,b){let r=new Set();for(let x of a)for(let y of b){prods++;if(x&y)continue;let z=x|y;if(r.has(z))r.delete(z);else r.add(z);}return r;}
  function norm([a,b]){if(line){assert(!a,"line index");return [a,b];}let k=Math.floor(a/2);return [a-2*k,b-k*e];}
  function add(i,j){return norm([i[0]+j[0],i[1]+j[1]]);}
  function shift(i,b){return add(i,[0,b]);}
  const zero=[0,0],l=line?null:[1,e-1],m=[1,0];
  function X(i){return variable("x"+norm(i).join(","));}
  const A=variable("A0"),Am=line?null:sum(A,X(zero),...(e?[]:[X(m)]));
  // Specialization S=0 from the beginning.
  function A0(i){let [a,b]=norm(i),v=a?Am:A;for(let j=Math.min(b,0);j<Math.max(b,0);j++){let t=[a,j];v=sum(v,X(shift(t,1)),...(line?[]:[X(shift(add(t,l),1))]));}return v;}
  function cached(k,h,i,f){let key=`${k}${h}:${norm(i).join(",")}`;if(!memo.has(key))memo.set(key,f());return memo.get(key);}
  function Y(h,i){return cached("y",h,i,()=>mul(Q(h,i),W(h,i)));}
  function Z(h,i){return cached("z",h,i,()=>mul(Q(h,i),Q(h,add(i,m))));}
  function Q(h,i){if(h===0)return X(i);return cached("q",h,i,()=>sum(Y(h-1,shift(i,-1)),Y(h-1,shift(i,1)),...(!line&&!e?[Z(h-1,i),Z(h-1,shift(i,1))]:[])));}
  function W(h,i){if(h===0)return A0(i);return cached("w",h,i,()=>sum(Y(h-1,i),Y(h-1,shift(i,1)),...(!line?[Y(h-1,add(i,l)),Y(h-1,shift(add(i,l),1))]:[]),...(!line&&!e?[Z(h-1,shift(i,1)),Z(h-1,shift(add(i,l),1))]:[])));}
  let sizes=[];for(let h=1;h<=4;h++)sizes.push(Q(h,zero).size);
  assert(sizes.join()===(line?"3,2,0,0":e?"5,23,71,0":"7,46,0,0"),"symbolic forms");
  if(e&&!line){
   let names=["A0","x0,0","x0,-1","x1,0","x1,1","x0,-2","x0,-3","x1,-2"];
   let mask=0n;for(let s of names){assert(ids.has(s),"generator");mask|=1n<<BigInt(ids.get(s));}
   assert(Q(3,zero).has(mask),"nonzero odd witness monomial");
   for(let s of ids.keys())if(s!=="A0"){let [a,b]=s.slice(1).split(",").map(Number);assert((a===0||a===1)&&Math.abs(b)<=4,"coordinate range");}
  }
  symbolicProducts+=prods;lines.push(`${line?"Z":`K=2m+${e}`} S=0: monomial counts ${sizes.join(",")}; ${ids.size} generators; ${prods} monomial products`);
 }
 symbolic(0);symbolic(1);symbolic(1,true);
 // Independent evaluator: unordered partitions and both original root orders.
 function col(a,k,q){
  const N=1<<a.length,F=Array(N),pop=new Uint8Array(N);
  const T=Array.from({length:k},(_,x)=>Array.from({length:k},(_,y)=>{let d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k)}));
  for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);
  for(let i=0;i<a.length;i++){let v=new Uint32Array(k);for(let x of a[i])v[mod(x,k)]++;F[1<<i]=[];for(let j=0;j<k;j++)if(v[j]%q)F[1<<i].push(j,v[j]%q);}
  let v=new Uint32Array(k);
  for(let n=2;n<=a.length;n*=2)for(let mask=1;mask<N;mask++)if(pop[mask]===n){
   v.fill(0);let lo=mask&-mask;subsetStates++;
   for(let s=(mask-1)&mask;s;s=(s-1)&mask)if((s&lo)&&pop[s]===n/2){let A=F[s],B=F[mask^s];for(let i=0;i<A.length;i+=2)for(let j=0;j<B.length;j+=2){let x=A[i],y=B[j],c=A[i+1]*B[j+1];v[T[x][y]]=(v[T[x][y]]+c)%q;v[T[y][x]]=(v[T[y][x]]+c)%q;subsetProducts+=2;}}
   let w=[];for(let i=0;i<k;i++)if(v[i]%q)w.push(i,v[i]%q);F[mask]=w;
  }return F[N-1];
 }
 let oddCases=0,evenCases=0,seed=18271;
 function rng(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%k;}
 for(let k=21;k<=101;k+=2){let m=k>>1,r=k-5,a=[[5,r],[0,r],[k-1,r],[m,5],[m+1,r],[k-2,r],[k-3,r],[m-2,5]];let c=col(a,k,2);assert(c[0]===0&&c[1]===1,`odd restricted nonzero K=${k}`);oddCases++;}
 for(let k=4;k<=80;k+=2)for(let j=0;j<4;j++){let a=Array.from({length:8},()=>[rng(k),rng(k)]);assert(col(a,k,2).length===0,`even restricted zero K=${k}`);evenCases++;}
 const examples=[
  {k:31,a:[3,4,5,6,7,8,9,10,12,16,17,20,21,22,23,28],want:[4,8,5,16,7,16,8,8,9,16,18,16,20,24,22,20,23,8,24,28],valuation:2},
  {k:32,a:[3,4,6,7,8,9,12,13,15,21,22,23,24,26,27,30],want:[6,8,7,16,8,8,21,16,22,24,23,16,24,8,26,16,27,16],valuation:3}
 ];
 for(let {k,a,want,valuation} of examples){let c=col(a.map(x=>[x]),k,32);assert(c.join()===want.join(),"mod32 witness");let vals=c.filter((_,i)=>i%2).map(x=>{let v=0;while(x%2===0){x/=2;v++;}return v;});assert(Math.min(...vals)===valuation,"valuation");lines.push(`K=${k}, order16 witness ${a.join(",")}: mod32 ${c.join(",")}; min valuation=${valuation}`);}
 function bound(h,r,shift){if(h<shift)return 0n;let t=Math.floor((h-shift)/r),s=(h-shift)%r,b=1n<<BigInt(r);return (1n<<BigInt(s))*((b**BigInt(t)-1n)/(b-1n));}
 let checks=0;
 for(let [r,shift] of [[4,0],[3,1],[3,0]])for(let h=shift;h<=64;h++){
  let b=bound(h,r,shift);
  assert(bound(h+1,r,shift)>=2n*b,"doubling");
  assert(bound(h+r,r,shift)===(1n<<BigInt(r))*b+(1n<<BigInt((h-shift)%r)),"block formula");
  assert(bound(h+r,r,shift)>=(1n<<BigInt(r))*b+1n,"block lower bound");
  if(h>=1)assert(b<(1n<<BigInt(h))-1n,"augmentation bound");
  checks++;
 }
 for(let h=4;h<=12;h++)lines.push(`h=${h}, n=${2**h}, bounds odd/even/Z=${bound(h,4,0)}/${bound(h,3,1)}/${bound(h,3,0)}`);
 lines.push(`${symbolicProducts} symbolic monomial products; ${oddCases} odd nonzero restricted witnesses; ${evenCases} even restricted replays; 2 order16 mod32 witnesses`);
 lines.push(`${subsetStates} subset states; ${subsetProducts} modular product contributions; ${checks} exact bound recurrence checks`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
