'use strict';
function verifyWitnesses(){
 const assert=(x,s)=>{if(!x)throw Error(s)},H=x=>x.h.reduce((s,v)=>s+v,0);
 // Aligned single-symbol assembly with one admitted confirmation and L=2.
 const A=(x,b,S)=>{let h=x.h.slice(),e=Math.min(b.r,b.h[0]);assert(e>=Math.ceil(S/4),"admission");if(h.length)h[0]=Math.min(S,h[0]+Math.ceil(e/4));else h=[e];return {h,r:Math.min(S,Math.max(0,x.r+e-Math.floor(S/4)))}};
 const F=(x,d)=>({h:x.h.filter(h=>h>d).map(h=>h-d),r:Math.max(0,x.r-d)});
 const examples=[];
 for(let S=2;S<=256;S++)for(let d=1;d<S;d++){
 const x={h:[d,S],r:0},b={h:[S],r:S},a=F(A(x,b,S),d),c=A(F(x,d),b,S),inc=Math.ceil(S/4),loss=Math.max(0,Math.min(inc,S-d)-Math.min(inc,d));
 assert(H(a)-H(c)===Math.min(inc,S-d)-Math.min(inc,d),"family");
 if(S===20&&d===1)examples.push({S,d,x,b,a,c,delta:H(c)-H(a)});
 }
 const S=3,d=1,x={h:[1,3],r:1},b={h:[1,3],r:3};
 // Initial empty aligned assembly with both admitted candidates gives x.
 const init={h:[1,3],r:Math.floor((1+3)/2)-Math.floor(3*2/4)};
 assert(JSON.stringify(init)===JSON.stringify(x),"consolidated source");
 // full score 11/10, after deletion score Q=2/3 -> 4/5.
 const y={h:x.h.map((h,i)=>Math.min(h,b.h[i])),r:Math.min(S,Math.floor(x.r*b.r*11/(10*S)))};
 const yF=F(y,d),f=F(x,d),fy={h:[Math.min(f.h[0],b.h[0])],r:Math.floor(f.r*b.r*4/(5*S))};
 assert(H(yF)===2&&H(fy)===1,"consolidated echo reversal");
 return {status:"PASS_FINITE",assembly_family_checks:32640,examples,consolidated_echo:{S,d,init,x,b,echo_then_forget:yF,forget_then_echo:fy}};
}
console.log(JSON.stringify(verifyWitnesses(),null,2));
