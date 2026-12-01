/* FEP: exact assembly fibres by survivor masks and rank cutoffs. */
function assemblyFibres(){
 const mod=(a,k)=>(a%k+k)%k,assert=(p,m)=>{if(!p)throw Error(m)};
 function scalar(r,g,S){let lo,hi;if(r===0){lo=0;hi=Math.min(S,-g);}else if(r===S){lo=Math.max(0,S-g);hi=S;}else{lo=r-g;hi=lo;if(lo<0||lo>S)return 0n;}return hi<lo?0n:BigInt(hi-lo+1);}
 function forceExact(H,c,S){if(H===S)return BigInt(Math.min(S,c+1));return H>c?1n:0n;}
 function forceBelow(M,c,S){return M>=S?BigInt(S):BigInt(Math.max(0,M-c));}
 const cmp=(a,b)=>b.H-a.H||a.side-b.side||a.i-b.i;
 function count(y,b,p){
  let [m,r,t,s,h]=y,[v,rb,tb,sb,hb]=b,{S,L,K,B}=p,tau=Math.ceil(S/4);
  assert(m.length<=L&&v.length<=L&&h.length===m.length&&hb.length===v.length,"dimensions");
  let total=0n;
  // Empty resident: every admitted candidate fits; phase and polarity are overwritten only on admission.
  let E=hb.map(x=>Math.min(x,rb)),ids=E.map((x,j)=>j).filter(j=>E[j]>=tau),n=ids.length;
  if(m===ids.map(j=>v[j]).join("")&&h.join()===ids.map(j=>E[j]).join()){
   if(!n)total+=1n;
   else if(t===tb&&s===sb){let a=Math.floor(ids.reduce((a,j)=>a+E[j],0)/n)-Math.floor(S*n/(2*L));total+=BigInt(2*K)*scalar(r,a,S);}
  }
  if(!m.length)return total; // a nonempty resident cannot assemble to an empty word
  const support=[...new Set(v)],others=B-support.length;
  // A nonempty resident moves by at most one phase unit, and preserves polarity.
  for(let ta of new Set([t,mod(t-1,K),mod(t+1,K)])){
   let dd=mod(tb-ta,K),z=s*sb*(K-2*Math.min(dd,K-dd)),step=dd===0||2*dd===K?0:2*dd<K?1:-1;
   let ev=E.map(x=>Math.floor(x*(K+z)/(2*K))),admitted=ev.map((x,j)=>j).filter(j=>ev[j]>=tau);
   // At most L positions, choose surviving resident mask. Surviving symbols are fixed by the output prefix.
   for(let l=1;l<=L;l++)for(let mask=0;mask<2**l;mask++){
    let k=0;for(let i=0;i<l;i++)k+=(mask>>i)&1;
    let nc=m.length-k;if(nc<0||nc>admitted.length||k>l||m.length<L&&k!==l)continue;
    let w=Array(l),pos=Array(l).fill(-1),q=0;
    for(let i=0;i<l;i++)if(mask&(1<<i)){w[i]=m[q];pos[i]=q++;}
    function leaf(weight){
     let gain=Array(l).fill(0),confirm=[],candidates=[],used=new Set();
     for(let j of admitted){let i=-1;if(z>0)for(let k=0;k<l;k++)if(w[k]===v[j]&&!used.has(k)){i=k;break;}
      if(i<0)candidates.push({i:j,H:ev[j],side:1});else{used.add(i);gain[i]=Math.ceil(ev[j]/4);confirm.push(ev[j]);}}
     if(nc>candidates.length||m.length!==Math.min(L,l+candidates.length))return;
     let cs=candidates.slice().sort(cmp),keep=cs.slice(0,nc).sort((a,b)=>a.i-b.i);
     if(keep.some((c,j)=>v[c.i]!==m[k+j]||c.H!==h[k+j]))return;
     let selected=keep.slice(),ways=weight;
     for(let i=0;i<l;i++)if(pos[i]>=0){let H=h[pos[i]];ways*=forceExact(H,gain[i],S);if(!ways)return;selected.push({i,H,side:0});}
     let worst=selected.reduce((a,b)=>cmp(a,b)<0?b:a);
     if(cs.slice(nc).some(c=>cmp(c,worst)<0))return;
     for(let i=0;i<l;i++)if(pos[i]<0){let bound=worst.H-(worst.side===1||i<worst.i?1:0);ways*=forceBelow(bound,gain[i],S);if(!ways)return;}
     let V=confirm.concat(keep.map(c=>c.H)),n=V.length,g=n?Math.floor(V.reduce((a,b)=>a+b,0)/n)-Math.floor(S*n/(2*L)):0;
     if(mod(ta+(n&&z>0?step:0),K)!==t)return;
     total+=ways*scalar(r,g,S);
    }
    function rec(i,weight){if(i===l){leaf(weight);return;}if(pos[i]>=0){rec(i+1,weight);return;}
     for(let c of support){w[i]=c;rec(i+1,weight);}
     if(others){w[i]=null;rec(i+1,weight*BigInt(others));}
    }
    rec(0,1n);
   }
  }return total;
 }
 return {scalar,forceExact,forceBelow,count,assert};
}
module.exports=assemblyFibres();
