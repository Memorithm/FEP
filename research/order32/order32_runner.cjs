#!/usr/bin/env node
"use strict";
// FEP: durable, bounded autonomous research runner. No dependencies.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const C=require("./order32_core.cjs");
const hash=x=>crypto.createHash("sha256").update(x).digest("hex");
const fingerprint=hash(fs.readFileSync(require.resolve("./order32_core.cjs")));
const args=process.argv.slice(2),cmd=args.shift()||"status",opts={};
while(args.length){const k=args.shift();if(!k.startsWith("--")||!args.length||Object.hasOwn(opts,k))throw Error("bad arguments: "+k);opts[k]=args.shift();}
function number(k,d,lo,hi){const x=opts[k]===undefined?d:Number(opts[k]);if(!Number.isSafeInteger(x)||x<lo||x>hi)throw Error("bad "+k);return x;}
const root=path.resolve(opts["--state"]||"./fep-order32-state"),maxK=number("--max-k",32,15,64),shards=number("--shards",1,1,16),shard=number("--shard",0,0,shards-1),seconds=number("--seconds",60,1,2700),base=number("--work-limit",3000000,10000,30000000);
for(const k of Object.keys(opts))if(!["--state","--max-k","--shards","--shard","--seconds","--work-limit"].includes(k))throw Error("unknown option "+k);
const tasks=C.tasks(maxK),key=t=>[t.n,t.k,t.p].join("-"),file=t=>path.join(root,key(t)+".json");
function load(t){if(!fs.existsSync(file(t)))return C.fresh(t);
 const x=JSON.parse(fs.readFileSync(file(t),"utf8")),raw=JSON.stringify(x.state);
 C.assert(x.engine===fingerprint&&x.sha256===hash(raw),"checkpoint fingerprint/hash mismatch "+key(t));
 C.assert(JSON.stringify(x.state.t)===JSON.stringify(t),"checkpoint task mismatch");return x.state;
}
function save(s){fs.mkdirSync(root,{recursive:true,mode:0o700});let f=file(s.t),tmp=f+"."+process.pid+".tmp",raw=JSON.stringify(s),data=JSON.stringify({engine:fingerprint,sha256:hash(raw),state:s})+"\n";
 let fd=fs.openSync(tmp,"w",0o600);try{fs.writeFileSync(fd,data);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}fs.renameSync(tmp,f);
 let d=fs.openSync(root,"r");try{fs.fsyncSync(d);}finally{fs.closeSync(d);}
}
const finished=s=>["BOUND_REACHED","EXHAUSTED"].includes(s.status)&&s.replayed===true;
function summary(){let rows=tasks.map(t=>{let s=load(t);return {task:key(t),order:t.n,K:t.k,p:t.p,certified:finished(s),status:s.status,valuation:s.vals,index_exponent:C.score(s.vals),proven_lower_index_exponent:C.target(t),systematic:s.systematic,samples:s.samples,skips:s.skips,blocked:s.blocked,witnesses:s.w.length};});
 let orders={};for(let n of [16,32]){let r=rows.filter(x=>x.order===n);orders[n]={tasks:r.length,certified:r.filter(x=>x.certified).length,open:r.filter(x=>!x.certified).length};}
 return {protocol:"FEP-order32-v1",engine:fingerprint,maxK,orders,finite_scope_complete:rows.every(r=>r.certified),universal_order32_complete:false,universal_obligations:["classify all K beyond the finite search range","prove universal image constraints and parametric witnesses, or exact equivalent theorem","independent mathematical review"],rows};
}
function run(){fs.mkdirSync(root,{recursive:true,mode:0o700});
 // Each worker is assigned a disjoint deterministic shard. The scheduler
 // must lock the state root (RemoteOps does). Never overlap the same shard.
 let mine=tasks.filter((_,i)=>i%shards===shard),deadline=Date.now()+seconds*1000,ticks=0;
 while(Date.now()<deadline){
  let queue=mine.map(t=>load(t)).filter(s=>!finished(s));
  if(!queue.length)break;
  // Fair interleaving: the smallest number of processed candidates goes first.
  // Ties alternate through the task list, so order 32 is never gated on 16.
  queue.sort((a,b)=>(a.systematic+a.samples+a.blocked+(a.replayDeferred||0))-(b.systematic+b.samples+b.blocked+(b.replayDeferred||0))||a.t.n-b.t.n||a.t.k-b.t.k||a.t.p-b.t.p);
  let s=queue[0],ev=C.evaluator(s.t);
  for(let quantum=0;quantum<4&&Date.now()<deadline&&!finished(s);quantum++){
  let lim=Math.min(30000000,base*2**Math.min(4,Math.floor(s.blocked/3))),before=C.score(s.vals);
  if(s.status==="OPEN")C.advance(s,ev,lim);
  if(s.status!=="OPEN"&&!s.replayed){
   try{C.replay(s,Math.min(300000000,lim*10));s.replayed=true;}
   catch(e){if(e.message!=="WORK_LIMIT")throw e;s.replayDeferred=(s.replayDeferred||0)+1;console.error("REPLAY_BUDGET: "+key(s.t)+"; no certification recorded");}
  }
  save(s);ticks++;
  if(ticks%10===0||s.replayed||C.score(s.vals)!==before)console.log(JSON.stringify({event:"checkpoint",task:key(s.t),status:s.status,replayed:!!s.replayed,index:C.score(s.vals),bound:C.target(s.t),systematic:s.systematic,samples:s.samples,skips:s.skips,blocked:s.blocked}));
  }
 }
 console.log(JSON.stringify({event:"slice_end",shard,ticks,orders:summary().orders}));
}
if(cmd==="selftest"){console.log(JSON.stringify(C.selftest()));}
else if(cmd==="slice")run();
else if(cmd==="status")console.log(JSON.stringify(summary(),null,2));
else if(cmd==="replay"){let n=0;for(let t of tasks.filter((_,i)=>i%shards===shard)){let s=load(t);if(s.w.length){C.replay(s,300000000);n++;}}console.log(JSON.stringify({event:"replay_pass",tasks:n}));}
else throw Error("command: selftest | slice | status | replay");
