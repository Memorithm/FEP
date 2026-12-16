"use strict";
// Editorial provenance and byte-exact reproduction; no new mathematical result.
const fs=require("fs"),path=require("path"),crypto=require("crypto"),cp=require("child_process"),assert=require("assert");
const ROOT=path.resolve(__dirname,"../..");
const BASE="f0f2c262694f33535250e120fca842029c782be1";
const PDF="docs/FEP_Release_1.0_Niveau_1_manuel.pdf";
const SOURCE="research/reconstruction/CONSOLIDATION_P0.md";
const BUILDER="docs/source/build_reconstruction_chapter.js";
const PINS={
  "docs/source/FEP_6.0_manuel.src.html": "ea0f39f7e582f126d4e7230a8c987fccc951596e",
  "docs/source/FEP_niveau1_separation_exacte_K4.md": "f8d30673ab0a8a867d4cdd14a4f17c5979788ac5",
  "research/reconstruction/ANTERIORITE_ET_LECTURE.md": "84d77db13648cba48420d6379be44f28f54b9178",
  "research/reconstruction/BORNE_ADAPTATIVE_23_10.md": "d6518122683278773be0fedc6d3f2ddb1e232c16",
  "research/reconstruction/QUESTIONS_TERNAIRES_43_20.md": "e9ec62324daa353d9643392cd91c29303d5b6869",
  "research/reconstruction/TAMARI_LECTURE_DOUZE.md": "7f103def224fabd66b4c08737ecc7958b9782410",
  "research/reconstruction/BORNE_859_400.md": "b52829d09eda8dc080931a2bc9ebeff51f675089",
  "research/reconstruction/coupure13/README.md": "d57f6a91e16a3e035b04451eb8190fe933c602b2",
  "results/reconstruction/ternary_policy_12.txt": "2e10c65c486e70773a9dd2133db49c3d438470b4",
  "verification/reconstruction/verify_bound_859_400.py": "664f53dfa8495fef05fa90930ed2ca522a571060",
  "verification/reconstruction/verify_ternary_hybrid.py": "91ce25cc5a0f09329755a861fda5fd89c2c1d31a",
  "verification/reconstruction/verify_tamari.rs": "e6290db1d9e6d842ee6b4c8b22fc0cd5611f8c25",
  "verification/FEP_6.0_niveau1_voies/verify_nu4_exact.js": "a05ace1b25a13b2578b7cf69f5cb4263ca8738fc"
};
const hash=b=>crypto.createHash("sha256").update(b).digest("hex");
const gitBlob=b=>crypto.createHash("sha1").update(Buffer.from("blob "+b.length+"\0")).update(b).digest("hex");
const read=p=>fs.readFileSync(path.join(ROOT,p));
for(const [p,sha] of Object.entries(PINS))assert.strictEqual(gitBlob(read(p)),sha,"source pin: "+p);
const source=read(SOURCE),builder=read(BUILDER),api=require(path.join(ROOT,BUILDER));
assert.strictEqual(hash(source),"ea0cd14fec893196514a740b8e8b9c73c407347f325b2665637da63acee665d9");
assert.strictEqual(hash(builder),"d3d9334253ec0cc20fd5b7c5f8d416cad128a9d595602b657802e7f534d7ca6b");
const base=cp.execFileSync("git",["show",BASE+":"+PDF],{cwd:ROOT,maxBuffer:8*1024*1024});
assert.strictEqual(gitBlob(base),"e8e9b68ece2f7707a8c3d74ab5ad9097cc20fa24");
const preview=Buffer.from(api.standalone(source.toString("utf8")),"latin1");
assert.strictEqual(hash(preview),"8c6df6f59ddf57613ecb57bd0ebebf54345f7510dc074132c63ddbb87008d7a1","rendered preview");
const r=api.appendChapter(base.toString("latin1"),source.toString("utf8"));
const rebuilt=Buffer.from(r.pdf,"latin1"),actual=read(PDF);
assert(actual.equals(rebuilt),"cumulative PDF not reproduced");
assert(actual.subarray(0,base.length).equals(base),"historical PDF bytes changed");
assert.strictEqual(gitBlob(actual),"7c832b2a8d387f8ff51da562067706e373ab952c");
assert.strictEqual(r.basePages,44);assert.strictEqual(r.appendedPages,5);
const tail=r.pdf.match(/startxref\n(\d+)\n%%EOF\n$/);assert(tail);
const xref=r.pdf.slice(Number(tail[1])).split("\n");assert.strictEqual(xref[0],"xref");
let xrefRows=0;for(let i=1;i<xref.length&&xref[i]!=="trailer";){const [first,count]=xref[i++].split(" ").map(Number);assert(Number.isInteger(first)&&Number.isInteger(count)&&count>0);for(let j=0;j<count;j++){const row=xref[i++],pos=Number(row.slice(0,10));assert(r.pdf.startsWith((first+j)+" 0 obj\n",pos));xrefRows++;}}
console.log(JSON.stringify({status:"PASS_EXACT",sourcePins:Object.keys(PINS).length,basePages:r.basePages,appendedPages:r.appendedPages,retainedBytes:r.retainedBytes,updatedBytes:actual.length,previewSha256:hash(preview),pdfBlob:gitBlob(actual),xrefRows},null,2));
