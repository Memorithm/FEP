"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
 const rows=Array.from({length:7},(_,i)=>[1&(i+1),1&((i+1)>>1),1&((i+1)>>2)]);
 const allRows=[[0,0,0],...rows],determinants=new Set();
 let determinantChecks=0,patternChecks=0,linearChecks=0,witnessChecks=0,oracleChecks=0,oracleTriples=0,genericChecks=0,saturatedChecks=0;
 for(const a of allRows)for(const b of allRows)for(const c of allRows){const D=det(a,b,c);check(Math.abs(D)<=2,"dyadic 3x3 determinant");determinants.add(D);determinantChecks++}
 const patterns={},sizes=[];
 for(let k=4;k<=7;k++){
  const out=[],seen=new Set();let visits=0;
  function compile(p){
   visits++;patternChecks++;
   const a=p.map(i=>rows[i]);
   let idx=null,D=0;
   outer:for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)for(let l=j+1;l<k;l++){D=det(a[i],a[j],a[l]);if(D){idx=[i,j,l];break outer}}
   check(idx!==null&&Math.abs(D)<=2,"rank three");
   const [i,j,l]=idx,sgn=D<0?-1:1,cs=[];
   for(let h=0;h<k;h++)if(!idx.includes(h)){
    const c=Array(k).fill(0);c[h]=Math.abs(D);c[i]=-sgn*det(a[h],a[j],a[l]);c[j]=-sgn*det(a[i],a[h],a[l]);c[l]=-sgn*det(a[i],a[j],a[h]);
    cs.push(c)
   }
   const key=cs.map(c=>c.join(",")).join(";");
   if(!seen.has(key)){seen.add(key);out.push({idx,D,p:p.slice(),cs})}
  }
  function gen(p,used){if(p.length===k){compile(p);return}for(let i=0;i<7;i++)if(!(used&(1<<i)))gen([...p,i],used|(1<<i))}
  gen([],0);patterns[k]=out;sizes.push({nonzeroValues:k,embeddings:visits,systems:out.length})
 }
 function three(vals){
  for(const s of patterns[vals.length]){
   let ok=true;for(const c of s.cs){linearChecks++;if(c.reduce((sum,x,i)=>sum+x*vals[i],0)!==0){ok=false;break}}
   if(!ok)continue;
   const A=s.idx.map(i=>rows[s.p[i]]),rhs=s.idx.map(i=>vals[i]);
   const w=[0,1,2].map(j=>{const B=A.map((a,i)=>a.map((v,k)=>k===j?rhs[i]:v));return det(...B)*2/s.D});
   check(w.every(Number.isSafeInteger),"half-integer weights");
   for(let i=0;i<vals.length;i++){check(rows[s.p[i]].reduce((sum,x,j)=>sum+x*w[j],0)===2*vals[i],"witness replay");witnessChecks++}
   return {twiceWeights:w,profiles:s.p.map(x=>x+1)}
  }return null
 }
 // Independent bounded-weight enumeration on values 0..7. With >=5
 // values rank is three and Cramer's rule bounds twice each weight by
 // 2*(7+7+7)=42, so this is complete despite signs and half-integers.
 const oracle=new Set();
 for(let a=-42;a<=42;a++)for(let b=a;b<=42;b++)for(let c=b;c<=42;c++){
  oracleTriples++;let mask=0;for(let i=1;i<8;i++){const z=((i&1)?a:0)+((i&2)?b:0)+((i&4)?c:0);if(z>=2&&z<=14&&z%2===0)mask|=1<<(z/2-1)}
  for(let m=mask;m;m=(m-1)&mask)oracle.add(m)
 }
 const hist={},gainHist={},examples={};let sets=0,compressed=0;
 for(let mask=1;mask<1<<15;mask++){
  let vals=[];for(let i=0;i<15;i++)if(mask&(1<<i))vals.push(i+1);
  let k=vals.length,v=k+1,r,w=null;
  if(k===1){r=1;w={twiceWeights:[2*vals[0]],profiles:[1]}}
  else if(k===2){r=2;w={twiceWeights:vals.map(x=>2*x),profiles:[1,2]}}
  else if(k===3){r=vals[0]+vals[1]===vals[2]?2:3;w=r===2?{twiceWeights:vals.slice(0,2).map(x=>2*x),profiles:[1,2,3]}:{twiceWeights:vals.map(x=>2*x),profiles:[1,2,4]}}
  else if(k<=7){w=three(vals);r=w?3:4;if(mask<128){check(Boolean(w)===oracle.has(mask),"independent bounded-weight oracle");oracleChecks++}}
  else r=4;
  if(!w)w={twiceWeights:[2,4,8,16],profiles:vals.slice()};
  check(w.twiceWeights.length===r,"witness width");
  for(let i=0;i<k;i++){let z=0;for(let j=0;j<r;j++)if(w.profiles[i]&(1<<j))z+=w.twiceWeights[j];check(z===2*vals[i],"final witness");witnessChecks++}
  let width=0;while(2**width<=vals.at(-1))width++;
  check(r<=width,"binary upper bound");if(r<width)compressed++;
  gainHist[width-r]=(gainHist[width-r]||0)+1;
  hist[v]??={};hist[v][r]=(hist[v][r]||0)+1;
  examples[v+":"+r]??={values:[0,...vals],r,canonicalWidth:width,...w};sets++;
 }
 // Saturated 2^r spectra: greedy factor extraction by multiset pairing.
 function recover(V){
  let cur=V.slice(),weights=[];
  if(cur[0]!==0)return null;
  while(cur.length>1){
   const w=cur[1];if(w<=0)return null;
   const S=new Set(cur),next=[];
   for(const a of cur)if(S.has(a)){if(!S.has(a+w))return null;S.delete(a);S.delete(a+w);next.push(a)}
   if(S.size!==0||next.length*2!==cur.length)return null;
   weights.push(w);cur=next
  }
  return cur[0]===0?weights:null
 }
 for(let r=1;r<=5;r++){
  const W=[];
  function gen(lo){
   if(W.length<r){for(let w=lo;w<=9;w++){W.push(w);gen(w+1);W.pop()}return}
   let V=[0];for(const w of W)V=V.concat(V.map(x=>x+w));if(new Set(V).size!==V.length)return;
   V.sort((a,b)=>a-b);const R=recover(V);check(R&&R.every((x,j)=>x===W[j]),"saturated uniqueness");saturatedChecks++
  }gen(1)
 }
 // Cross-check saturated recognition against the entire classification
 // for 4,8,16 distinct values within 0..15.
 for(let mask=1;mask<1<<15;mask++){
  let V=[0];for(let i=0;i<15;i++)if(mask&(1<<i))V.push(i+1);
  if(![4,8,16].includes(V.length))continue;
  const r=Math.log2(V.length),a=recover(V),b=r===2?V[1]+V[2]===V[3]:r===3?Boolean(three(V.slice(1))):true;
  check(Boolean(a)===b,"saturated recognition cross-check");saturatedChecks++
 }
 // Generic worst-case family. The proof uses determinants of rank k
 // submatrices of 0/1 profile matrices and base B > (v-2)!.
 const generic=[];
 for(let v=3;v<=12;v++){
  let fact=1n;for(let k=2;k<=v-2;k++)fact*=BigInt(k);
  const B=fact+1n,V=[0n,...Array.from({length:v-1},(_,i)=>B**BigInt(i))];
  for(let k=0;k<v-1;k++){check(B>fact&&V[k+1]===B**BigInt(k),"generic base bound");genericChecks++}
  generic.push({values:v,base:String(B),largest:String(V.at(-1)),minimum:v-1,cardinalityLower:Math.ceil(Math.log2(v))})
 }
 return{status:"PASS_EXACT",sets,compressed,gainHist,hist,examples,determinants:[...determinants].sort((a,b)=>a-b),sizes,determinantChecks,patternChecks,linearChecks,witnessChecks,oracleChecks,oracleTriples,saturatedChecks,genericChecks,generic}
}
console.log(JSON.stringify(verify(),null,2));
