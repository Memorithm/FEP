'use strict';
function synthesize(){
 const S=1,B=2,L=1,K=2,states=[];
 for(let a=-1;a<B;a++)for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(let s of [-1,1])states.push({a,h:a<0?0:1,r,t,s});
 const N=states.length,idx=new Map(states.map((x,i)=>[JSON.stringify(x),i])),id=x=>{let i=idx.get(JSON.stringify(x));if(i===undefined)throw Error(JSON.stringify(x));return i};
 const z=(a,b)=>a.s*b.s*(K-2*Math.min(Math.abs(a.t-b.t),K-Math.abs(a.t-b.t)));
 const A=(a,b)=>{if(b.a<0||!b.r)return a; if(a.a<0)return {...b};if(z(a,b)===K&&a.a===b.a)return {...a,r:1};return a};
 const E=(a,b)=>a.a>=0&&a.a===b.a&&b.r&&z(a,b)===-K?{...a,a:-1,h:0,r:0}:a;
 const T=(a,b)=>{let hit=a.a>=0&&a.a===b.a;let r=hit&&a.r&&b.r&&z(a,b)>=0?1:0;return {a:hit?a.a:-1,h:hit?1:0,r,t:(a.t+b.t)%K,s:a.s*b.s}};
 const ops=[A,E,T],names=["⊕","⊖","⊗"],tables=ops.map(op=>states.map(a=>states.map(b=>id(op(a,b))))),forget=states.map(a=>id({...a,a:-1,h:0,r:0}));
 const c=[id({a:0,h:1,r:0,t:0,s:1}),id({a:0,h:1,r:0,t:0,s:-1})],encode=v=>v.reduceRight((s,x)=>s*N+x,0),decode=k=>Array.from({length:4},()=>{let x=k%N;k=Math.floor(k/N);return x});
 const target=new Map();for(let i=0;i<16;i++)target.set(encode(Array.from({length:4},(_,j)=>c[(i>>j)&1])),i);
 let layers=[],seen=new Map(),found={},pairs=0,limit=4,maxPairs=80000000,complete=-1;
 function insert(layer,v,op,left,right){let k=encode(v);if(seen.has(k))return;let item={k,v,cost:layer,op,left,right};seen.set(k,item);layers[layer].push(item);if(target.has(k))found[target.get(k)]=item;}
 layers[0]=[];for(let i=0;i<N;i++)insert(0,[i,i,i,i],"constant",i);insert(0,[c[0],c[0],c[1],c[1]],"x");insert(0,[c[0],c[1],c[0],c[1]],"y");complete=0;
 for(let cost=1;cost<=limit;cost++){layers[cost]=[];let work=layers[cost-1].length;for(let l=0;l<cost;l++)work+=layers[l].length*layers[cost-1-l].length*3;if(pairs+work>maxPairs)break;
 for(let a of layers[cost-1]){insert(cost,a.v.map(x=>forget[x]),"F1",a.k);pairs++;}
 for(let l=0;l<cost;l++){let r=cost-1-l;for(let a of layers[l])for(let b of layers[r])for(let i=0;i<3;i++){let t=tables[i],v=a.v.map((x,j)=>t[x][b.v[j]]);insert(cost,v,names[i],a.k,b.k);pairs++}}
 complete=cost;if(Object.keys(found).length===16)break;
 }
 // For S=1, F0 is the identity and all F_d with d>=1 equal F1.
 function expr(item){if(item.op==="constant")return {constant:states[item.left]};if(item.op==="x"||item.op==="y")return item.op;if(item.op==="F1")return ["F1",expr(seen.get(item.left))];return [item.op,expr(seen.get(item.left)),expr(seen.get(item.right))]}
 return {status:"PASS_EXACT_BOUNDED",profile:{B,L,K,S,N},encoding:c.map(i=>states[i]),grammar:"formula trees over ⊕,⊖,⊗,F1 (all nonidentity forgetting maps at S=1); x,y and every valid state as leaves, repeated variables allowed; excludes shared DAG subexpressions",completedCost:complete,layerCounts:layers.slice(0,complete+1).map(l=>l.length),operationPairs:pairs,targets:Array.from({length:16},(_,i)=>found[i]?{mask:i,cost:found[i].cost,expression:expr(found[i])}:{mask:i,costLowerBound:complete+1})};
}
console.log(JSON.stringify(synthesize(),null,2));
