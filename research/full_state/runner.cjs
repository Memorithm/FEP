#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const L=require("./full_state_core.cjs");
const hash=x=>crypto.createHash("sha256").update(x).digest("hex");
const engine=hash(fs.readFileSync(require.resolve("./full_state_core.cjs")));
const tasks=L.profiles.flatMap(p=>Object.keys(L.ops).map(op=>({p,op,id:[p.B,p.L,p.K,p.S,op].join("-")})));
const [cmd="status",dir="./full-state-checkpoints",limit="3"]=process.argv.slice(2);
const cap=Number(limit);if(!Number.isInteger(cap)||cap<1||cap>tasks.length)throw Error("bad task limit");
fs.mkdirSync(dir,{recursive:true,mode:0o700});
function read(t){let f=path.join(dir,t.id+".json");if(!fs.existsSync(f))return null;let x=JSON.parse(fs.readFileSync(f,"utf8"));if(x.engine!==engine||x.sha256!==hash(JSON.stringify(x.result))||JSON.stringify(x.result.p)!==JSON.stringify(t.p)||x.result.op!==t.op)throw Error("checkpoint mismatch "+t.id);return x.result;}
function save(t,r){let f=path.join(dir,t.id+".json"),tmp=f+"."+process.pid+".tmp";let fd=fs.openSync(tmp,"wx",0o600);try{fs.writeFileSync(fd,JSON.stringify({engine,sha256:hash(JSON.stringify(r)),result:r})+"\n");fs.fsyncSync(fd);}finally{fs.closeSync(fd);}fs.renameSync(tmp,f);let d=fs.openSync(dir,"r");try{fs.fsyncSync(d);}finally{fs.closeSync(d);}}
function status(){const rows=tasks.map(t=>{let r=read(t);if(!r)return {id:t.id,status:"OPEN"};const {fixtures,...summary}=r;return {id:t.id,...summary};});return {protocol:"FEP-full-state-v1",engine,scope:"finite full-state profiles; reference coefficients",completed:rows.filter(r=>r.status==="V").length,total:tasks.length,universal_claims:false,rows};}
if(cmd==="selftest")console.log(JSON.stringify(L.selftest()));
else if(cmd==="slice"){let n=0;for(let t of tasks){if(read(t))continue;if(n===cap)break;save(t,L.run(t.p,t.op));n++;}console.log(JSON.stringify(status(),null,2));}
else if(cmd==="status")console.log(JSON.stringify(status(),null,2));
else if(cmd==="fixtures")console.log(JSON.stringify(tasks.flatMap(t=>read(t)?.fixtures||[])));
else throw Error("selftest | slice | status | fixtures");
