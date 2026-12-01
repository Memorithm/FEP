'use strict';
function verify() {
  const assert=(cond,msg)=>{if(!cond)throw Error(msg)};
  const mod=(a,p)=>((a%p)+p)%p;
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const T=(t,p,q)=>t===0?0:mod(t+(2*t<p?-q:2*t>p?q:0),p);
  let profiles=0,orbits=0,transitions=0,nearPi=0,subunit=0;
  for(let p=1;p<=96;p++)for(let q=1;q<=96;q++){
    if(gcd(p,q)!==1)continue;
    profiles++; if(p<q)subunit++;
    const d=q%p, s=Math.min(d,p-d);
    let fixed=0, basin0=0, basinA=0;
    const pairs=new Set();
    for(let start=0;start<p;start++){
      orbits++;
      if(T(start,p,q)===start)fixed++;
      let t=start;const seen=new Map();
      while(!seen.has(t)){seen.set(t,seen.size);t=T(t,p,q);transitions++}
      const period=seen.size-seen.get(t);
      assert(period<=2,`period ${p}/${q}: ${start}`);
      if(s>0)assert(seen.get(t)<=Math.ceil(p/(2*s)),`transient ${p}/${q}`);
      if(period===1){
        if(t===0)basin0++;
        else {assert(2*t===p,"unexpected fixed point");basinA++}
      } else {
        const u=T(t,p,q);
        pairs.add(`${Math.min(t,u)},${Math.max(t,u)}`);
      }
    }
    const a=Number(p%2===0);
    assert(fixed===1+a,`fixed ${p}/${q}`);
    if(p===1||p===2){assert(pairs.size===0&&basin0===1&&basinA===a,"degenerate");continue}
    const near=1+2*Math.floor((p-1)/(2*s));
    const attractive=2*d<p;
    assert(basin0===(attractive?near:1),`basin0 ${p}/${q}`);
    assert(basinA===(attractive?a:a*near),`basinA ${p}/${q}`);
    assert(pairs.size===s-1+Number(!attractive&&p%2===1),`pairs ${p}/${q}`);
  }
  for(let q=1;q<=96;q++)for(let p=3*q+1;p<4*q;p++){
    if(gcd(p,q)!==1)continue;
    const t=p-3*q,u=mod(t-q,p);
    assert(t!==u&&T(t,p,q)===u&&T(u,p,q)===t,`near pi ${p}/${q}`);
    nearPi++;
  }
  for(const [p,q] of [[22,7],[333,106],[355,113]]){
    const t=p-3*q,u=mod(t-q,p);
    assert(T(t,p,q)===u&&T(u,p,q)===t,"pi approximation");
  }
  return {profiles,subunit,orbits,transitions,nearPi,piApproximations:3};
}
console.log(JSON.stringify(verify()));
