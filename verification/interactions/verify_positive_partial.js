'use strict';
function verify(){
 const assert=(v,msg)=>{if(!v)throw Error(msg)},clamp=(r,S)=>Math.max(0,Math.min(S,r)),mass=x=>x.h.reduce((s,v)=>s+v,0);
 const eq=(x,y)=>x.r===y.r&&x.t===y.t&&x.s===y.s&&String(x.m)===String(y.m)&&String(x.h)===String(y.h);
 function intervals(S,d,G,J){
  const out=[],add=(a,b,l,h)=>{a=Math.max(a,l);b=Math.min(b,h);if(a<=b)out.push([a,b])};
  const M=S-d,R=clamp(J,S);
  if(R===0)add(0,d-G,0,d-1);
  else if(R<M)add(d+R-G,d+R-G,0,d-1);
  else if(R===M)add(S-G,d-1,0,d-1);
  add(d,d-Math.max(G,J),d,S);
  if(G===J)add(d+1-G,d+M-1-G,d,S);
  if(G>=J)add(S-J,S-J,d,S);
  return out;
 }
 let scalar=0,empty=0;for(let S=2;S<=24;S++)for(let d=1;d<S;d++)for(let G=-S;G<=S;G++)for(let J=-S;J<=S;J++){
  const R=intervals(S,d,G,J);if(!R.length)empty++;
  for(let r=0;r<=S;r++){assert(R.some(([a,b])=>a<=r&&r<=b)===(Math.max(0,clamp(r+G,S)-d)===clamp(Math.max(0,r-d)+J,S)),"scalar intervals");scalar++}
 }
 const profiles=[[2,2,2,3],[2,2,3,4],[2,2,5,3],[2,3,2,2],[3,2,2,2],[2,2,2,6]];
 const totals={scalar,emptyScalarSets:empty,decorTriples:0,fullStateTriples:0,commutingDecors:0,commutingStates:0,prefixSector:0,prefixMassEqual:0,prefixCommute:0,thresholdMassChecks:0,uniqueResidents:0,noTruncation:0,noTruncationCommute:0,noTruncationHighS:0,massReverse:0,zeroMassNotCommuting:0},rows=[],witnesses={};
 for(const [B,L,K,S] of profiles){
  const tau=Math.ceil(S/4),decs=[];function gen(m,h){decs.push({m,h});if(m.length<L)for(let a=0;a<B;a++)for(let v=1;v<=S;v++)gen([...m,a],[...h,v])}gen([],[]);
  const F=(x,d)=>({...x,m:x.m.filter((_,i)=>x.h[i]>d),h:x.h.filter(h=>h>d).map(h=>h-d),r:Math.max(0,x.r-d)});
  // Direct oracle: literal confirmation, sort, then restitution.
  function A(x,b){let zz=b.s*(K-2*Math.min(b.t,K-b.t)),p=x.m.length,R=x.m.map((m,i)=>({m,h:x.h[i],i,res:1})),V=[],used=new Set();
   for(let j=0;j<b.m.length;j++){let e=Math.floor(Math.min(b.r,b.h[j])*(K+zz)/(2*K));if(e<tau)continue;let i=x.m.findIndex((m,i)=>m===b.m[j]&&!used.has(i));if(i>=0){used.add(i);R[i].h=Math.min(S,R[i].h+Math.ceil(e/4));V.push(e)}else R.push({m:b.m[j],h:e,i:j,res:0})}
   let P=R.sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L);for(let v of P)if(!v.res)V.push(v.h);P.sort((a,b)=>b.res-a.res||a.i-b.i);
   let G=V.length?Math.floor(V.reduce((s,v)=>s+v,0)/V.length)-Math.floor(S*V.length/(2*L)):0;
   return {m:P.map(v=>v.m),h:P.map(v=>v.h),r:clamp(x.r+G,S),t:V.length?(b.t===0||2*b.t===K?0:2*b.t<K?1:K-1):0,s:1,G};
  }
  let row={B,L,K,S,decorTriples:0,fullStateTriples:0,prefixSector:0,commutingStates:0};
  // Independent predictor via ordinal ranks and threshold histograms, no sorting.
  function build(x,b,z,d,before){
   let E=b.m.map((m,j)=>({m,j,e:Math.floor(Math.min(b.r,b.h[j])*(K+z)/(2*K))})).filter(v=>v.e>=tau);
   let I=x.m.map((m,i)=>({m,i,h:x.h[i]})).filter(v=>before||v.h>d),P=[],V=[];
   for(let v of I){let k=I.filter(w=>w.i<v.i&&w.m===v.m).length,j=E.filter(w=>w.m===v.m)[k],c=j?Math.ceil(j.e/4):0;
    P.push({m:v.m,id:"r"+v.i,i:v.i,res:1,h:Math.min(S,v.h-(before?0:d)+c),c,j:j?.j});if(j)V.push(j.e)}
   for(let v of E){let k=E.filter(w=>w.j<v.j&&w.m===v.m).length;if(k>=I.filter(w=>w.m===v.m).length)P.push({m:v.m,id:"b"+v.j,i:v.j,res:0,h:v.e,c:0,j:v.j})}
   const levels=Array(S+1).fill(0);for(let v of P)levels[v.h]++;
   let cut=0,n=0;for(let t=S;t>=1;t--){n+=levels[t];if(n>=L){cut=t;break}}
   let slots=L-P.filter(v=>v.h>cut).length;
   const selected=P.filter(v=>v.h>cut||(v.h===cut&&slots-->0)); // P order: residents then candidates, both in original order.
   for(let v of selected)if(!v.res)V.push(v.h);
   let G=V.length?Math.floor(V.reduce((s,v)=>s+v,0)/V.length)-Math.floor(S*V.length/(2*L)):0;
   let out=selected.map(v=>({...v,h:Math.max(0,v.h-(before?d:0))})).filter(v=>v.h);
   return {P,selected,out,G,E,active:V.length>0,cut};
  }
  for(const a of decs){if(a.m.length<2)continue;
   for(let d=1;d<S;d++){const p=a.h.filter(h=>h>d).length;if(p===0||p===a.h.length)continue;
    const prefix=a.m.every((m,i)=>a.h[i]<=d||!a.m.some((v,j)=>j<i&&v===m&&a.h[j]<=d));
    for(const w of decs)for(let r_b=0;r_b<=S;r_b++)for(let t=0;t<K;t++)for(const s of [-1,1]){
     const z=s*(K-2*Math.min(t,K-t));if(z<=0)continue;const b={...w,r:r_b,t,s},x={...a,r:0,t:0,s:1},f=F(x,d);
     const Y=F(A(x,b),d),Z=A(f,b),P=build(x,b,z,d,true),Q=build(x,b,z,d,false);
     const dec=P.out.length===Q.out.length&&P.out.every((v,i)=>v.m===Q.out[i].m&&v.h===Q.out[i].h);
     assert(String(Y.m)===String(P.out.map(v=>v.m))&&String(Y.h)===String(P.out.map(v=>v.h))&&String(Z.m)===String(Q.out.map(v=>v.m))&&String(Z.h)===String(Q.out.map(v=>v.h)),"threshold predictor");
     const G=P.G,J=Q.G,R=intervals(S,d,G,J),phase=P.active===Q.active||t===0;
     assert(phase===(Y.t===Z.t),"phase predictor");assert(!dec||phase,"decor implies phase");
     totals.decorTriples++;row.decorTriples++;if(dec)totals.commutingDecors++;
     if(mass(Y)>mass(Z)){totals.massReverse++;if(!witnesses.reverse)witnesses.reverse={B,L,K,S,d,x:{...x},b,Y,Z}}
     if(mass(Y)===mass(Z)&&!dec){totals.zeroMassNotCommuting++;if(!witnesses.sameMass)witnesses.sameMass={B,L,K,S,d,x:{...x},b,Y,Z};}
     if(new Set(a.m).size===a.m.length){assert(prefix,"distinct resident symbols");totals.uniqueResidents++;}
     let layerGap=0;for(let h=1;h<=S;h++)layerGap+=Math.min(L,Q.P.filter(v=>v.h>=h).length)-Math.min(L,P.P.filter(v=>v.h>=h+d).length);assert(layerGap===mass(Z)-mass(Y),"general signed layer gap");totals.thresholdMassChecks++;
     if(prefix){
      totals.prefixSector++;row.prefixSector++;
      // Map a left deleted confirmed resident to the corresponding right candidate.
      const id=v=>v.res&&a.h[v.i]<=d?"b"+v.j:v.id;
      const leftPool=P.P.filter(v=>!v.res||a.h[v.i]>d||v.j!==undefined).map(v=>({id:id(v),h:Math.max(0,v.h-d)}));
      assert(leftPool.length===Q.P.length&&new Set(leftPool.map(v=>v.id)).size===Q.P.length,"pool bijection");
      for(let v of leftPool)assert(Q.P.find(w=>w.id===v.id)?.h>=v.h,"pool domination");
      let T=P.out.map(v=>({id:id(v),h:v.h})),ids=new Set(T.map(v=>v.id)),theta=T.length===L?Math.min(...T.map(v=>v.h)):0;
      const predicted=T.every(v=>Q.P.find(w=>w.id===v.id).h===v.h)&&Q.P.every(v=>ids.has(v.id)||v.h<=theta);
      assert(mass(Z)>=mass(Y)&&predicted===(mass(Z)===mass(Y)),"prefix exact mass");
      let gap=0;for(let h=1;h<=S;h++)gap+=Math.min(L,Q.P.filter(v=>v.h>=h).length)-Math.min(L,leftPool.filter(v=>v.h>=h).length);assert(gap===mass(Z)-mass(Y),"capped threshold gap");
      if(predicted)totals.prefixMassEqual++;
      if(dec){totals.prefixCommute++;}
      if(P.P.length<=L){
       totals.noTruncation++;const converted=P.P.filter(v=>v.res&&a.h[v.i]<=d&&v.j!==undefined);
       const cond=!P.P.some(v=>!v.res)&&P.P.filter(v=>v.res&&a.h[v.i]>d).every(v=>a.h[v.i]+v.c<=S)&&converted.every(v=>a.h[v.i]===d&&P.E.find(w=>w.j===v.j).e===1);
       assert(cond===(mass(Y)===mass(Z)),"untruncated mass criterion");
       if(dec)totals.noTruncationCommute++;
       if(S>=5){totals.noTruncationHighS++;assert(dec===cond,"untruncated high S complete decor");}
      }
     }
     for(let r=0;r<=S;r++){x.r=r;const y=F(A(x,b),d),right=A(F(x,d),b),act=eq(y,right),pred=dec&&phase&&R.some(([l,h])=>r>=l&&r<=h);
      assert(act===pred,"full commutation");totals.fullStateTriples++;row.fullStateTriples++;if(act){totals.commutingStates++;row.commutingStates++;}}
    }
   }
  }
  rows.push(row);
 }
 return {profiles,totals,rows,witnesses,status:"PASS_FINITE"};
}
console.log(JSON.stringify(verify(),null,2));
