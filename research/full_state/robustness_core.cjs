/* FEP: exact selection ranks and worst-case protection certificates. */
function robustness(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const tau=p=>Math.ceil(p.S/4);
 function inspect(a,b,p){
  let [u,r,t,s,h]=a,[v,rb,tb,sb,hb]=b;
  assert(u.length>0,"resident nonempty");
  let dd=mod(tb-t,p.K),z=s*sb*(p.K-2*Math.min(dd,p.K-dd));
  const e=hb.map(x=>Math.floor(Math.min(rb,x)*(p.K+z)/(2*p.K)));
  let admitted=e.map((x,j)=>({x,j,c:v[j]})).filter(x=>x.x>=tau(p)),counts={},candidates=[],gain=Array(u.length).fill(0),confirm=[];
  for(let {x,j,c} of admitted){
   let i=-1;
   if(z>0){let n=counts[c]||0;counts[c]=n+1;for(let k=0;k<u.length;k++)if(u[k]===c&&n--===0){i=k;break;}}
   if(i<0)candidates.push({e:x,j,c});
   else{gain[i]=Math.ceil(x/4);confirm.push(x);}
  }
  let H=h.map((x,i)=>Math.min(p.S,x+gain[i]));
  let cert=H.map((x,i)=>{
   let A=H.filter((y,j)=>y>x||(y===x&&j<i)).length;
   let C=candidates.filter(y=>y.e>x).length;
   return {i,H:x,A,C,rank:1+A+C,kept:A+C<p.L,gain:gain[i]};
  });
  let kc=candidates.filter(c=>{
   let A=H.filter(x=>x>=c.e).length;
   let C=candidates.filter(x=>x.e>c.e||(x.e===c.e&&x.j<c.j)).length;
   return A+C<p.L;
  });
  let V=confirm.concat(kc.map(x=>x.e)),n=V.length,g=n?Math.floor(V.reduce((a,b)=>a+b,0)/n):0,phi=n?Math.floor(p.S*n/(2*p.L)):0;
  let r1=Math.min(p.S,Math.max(0,r+g-phi));
  let step=dd===0||2*dd===p.K?0:2*dd<p.K?1:-1;
  let kept=cert.filter(x=>x.kept);
  return {z,cert,candidates:kc,n,g,phi,r1,out:[kept.map(x=>u[x.i]).join("")+kc.map(x=>x.c).join(""),r1,n&&z>0?mod(t+step,p.K):t,s,kept.map(x=>x.H).concat(kc.map(x=>x.e))]};
 }
 function worstResilience(r,E,p){return E<tau(p)?r:Math.max(0,r+Math.min(0,tau(p)-Math.floor(p.S/2)));}
 function guarantee(a,i,E,d,p){
  assert(a[0].length&&Number.isInteger(i)&&i>=0&&i<a[0].length,"occurrence");
  assert(new Set(a[0]).size<p.B,"requires absent symbol");
  assert(Number.isInteger(E)&&E>=0&&E<=p.S&&Number.isInteger(d)&&d>=0,"cap/duration");
  let h=a[4][i],r=worstResilience(a[1],E,p);
  let survivesSelection=E<tau(p)||h>=E;
  return {survivesSelection,survivesForgetting:survivesSelection&&h>d,admissible:survivesSelection&&h-d>=tau(p)&&r-d>=tau(p),worstResilience:r,minimumForceIfRetained:survivesSelection?Math.max(0,h-d):null};
 }
 return {inspect,guarantee,worstResilience,assert};
}
module.exports=robustness();
