"use strict";

function verify() {
  let profiles=0, ranks=0, delays=0, transitions=0;
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
  for(let p=3;p<=160;p++)for(let q=1;q<p;q++){
    if(gcd(p,q)!==1)continue;
    const h=Math.min(q,p-q), F=1+(p%2===0?1:0),
      c=(2*q>p&&p%2===1)?0:1, A=(p-F)/2;
    const T=Array.from({length:p},(_,j)=>
      (j+(2*j===p||j===0?0:2*j<p?-q:q)+p)%p);
    const tau=Math.floor((A-1+c)/h);
    const expected=t=>F+2*Math.max(A-t*h,h-c);
    let image=new Set(T.keys());
    for(let t=0;t<=tau+2;t++){
      assert(image.size===expected(t),`rank ${p},${q},${t}`);
      ranks++;image=new Set([...image].map(j=>T[j]));
    }
    const counts=Array(tau+1).fill(0);
    for(let j=0;j<p;j++){
      let x=j,t=0;
      while(T[T[x]]!==x){
        x=T[x];t++;transitions++;assert(t<=tau,`tau ${p},${q}`);
      }
      counts[t]++;delays++;
    }
    for(let t=1;t<=tau+1;t++)
      assert(counts.slice(t).reduce((a,b)=>a+b,0)===
        2*Math.max(0,A-t*h+c),`tail ${p},${q},${t}`);
    assert(counts[tau]>0,`max ${p},${q}`);
    profiles++;
  }
  return {profiles,ranks,delays,transitions};
}
console.log(JSON.stringify(verify()));
