"use strict";
// Editorial provenance guard, not a proof checker or a new metric search.
const fs=require("fs"), path=require("path"), crypto=require("crypto"), assert=require("assert");
const root=path.resolve(__dirname,"../..");
const read=p=>fs.readFileSync(path.join(root,p));
const blob=b=>crypto.createHash("sha1").update(Buffer.from("blob "+b.length+"\0")).update(b).digest("hex");
const pins={
  "docs/source/FEP_6.0_manuel.src.html": "ea0f39f7e582f126d4e7230a8c987fccc951596e",
  "research/boolean/FUSION_A1_CIRCUITS.md": "f36758d6d114a39bcb9c0ffb0887620181868486",
  "research/boolean/FUSION_A2_WORD_LENGTH.md": "fe30878e60ba1882c6809bd35731e996ec7a361b",
  "research/boolean/FUSION_A3_MARKED_SUBSET_METRICS.md": "f722d9776cd8711c579f044d1b081883097c8ef1",
  "research/boolean/FUSION_A4_ORDER_TWO_LOCALITY.md": "9a6596fb7231941c88a3c2ea1dc488f99e7b3553",
  "research/boolean/FUSION_A5_ORDER_THREE_METRIC.md": "2982153d1617bc1afe31cebaab8fd4f4fadf8cf8",
  "research/boolean/FUSION_A6_ORDER_FOUR_CYCLIC_METRIC.md": "26124c9a17c25bf588fda244e5e4217361d89db5",
  "research/boolean/FUSION_A7_ORDER_FOUR_LOCAL_UPPER.md": "c2362be71e77981b1b0ac85446f3284244fd6f3e",
  "research/boolean/FUSION_A8_ORDER_FOUR_ODD_LOCAL.md": "2ddfe9bea7adac7d36a7ca81c890d18d03586d01",
  "research/boolean/FUSION_A9_ORDER_FOUR_EVEN_EXCLUSION.md": "d886f1164cd0b03c846cacd95d181f6975a4d0d7",
  "research/boolean/FUSION_A10_PERIODIC_CANDIDATE_FILTER.md": "5714a5d8a687e2419629dc699bd1b00bc7a1c4e8",
  "research/boolean/FUSION_A11_ORDER_FOUR_UNIVERSAL_LOCALITY.md": "78cdc5f6a86c62f6c7eaa386f2e4f53b1e45e801",
  "research/boolean/FUSION_A12_ORDER_FIVE_SECTOR_METRICS.md": "ab2ec017441f09965eb1b17cd16daad7c87fb7c1",
  "research/boolean/FUSION_A13_ORDER_FIVE_LOCALITY_COUNTEREXAMPLES.md": "dd0b958819cc26ba7ef80f672072e38d6c37dfb9",
  "research/boolean/FUSION_A14_MODULAR_DILATION.md": "ffd4cfaf2f301cea21288dcf913cbec38115d426"
};
const source="research/boolean/CONSOLIDATION_P0_WORD_METRICS.md";
const expectedNote="501b43d244bb02b4babd3958cb38ac6e74af9079";
const replays=[
  {
    "script": "verification/boolean/verify_phase_modular_spectrum.js",
    "expected": "results/boolean/phase_modular_spectrum.json"
  },
  {
    "script": "verification/boolean/verify_modular_word_length.js",
    "expected": "results/boolean/modular_word_length.json"
  },
  {
    "script": "verification/boolean/verify_maximal_local_word_length.js",
    "expected": "results/boolean/maximal_local_word_length.json"
  },
  {
    "script": "verification/boolean/verify_marked_subset_word_metrics.js",
    "expected": "results/boolean/marked_subset_word_metrics.json"
  },
  {
    "script": "verification/boolean/verify_order_two_locality.js",
    "expected": "results/boolean/order_two_locality.json"
  },
  {
    "script": "verification/boolean/verify_order_two_symbolic_exclusion.js",
    "expected": "results/boolean/order_two_symbolic_exclusion.json"
  },
  {
    "script": "verification/boolean/verify_order_three_metric.js",
    "expected": "results/boolean/order_three_metric.json"
  },
  {
    "script": "verification/boolean/verify_order_four_cyclic_metric.js",
    "expected": "results/boolean/order_four_cyclic_metric.json"
  },
  {
    "script": "verification/boolean/verify_order_four_local_upper.js",
    "expected": "results/boolean/order_four_local_upper.json"
  },
  {
    "script": "verification/boolean/verify_order_four_odd_local.js",
    "expected": "results/boolean/order_four_odd_local.json"
  },
  {
    "script": "verification/boolean/verify_order_four_even_exclusion.js",
    "expected": "results/boolean/order_four_even_exclusion.json"
  },
  {
    "script": "verification/boolean/verify_order_four_periodic_filter.js",
    "expected": "results/boolean/order_four_periodic_filter.json"
  },
  {
    "script": "verification/boolean/verify_order_four_sector_rank.js",
    "expected": "results/boolean/order_four_sector_rank.json"
  },
  {
    "script": "verification/boolean/verify_order_five_sector_metrics.js",
    "expected": "results/boolean/order_five_sector_metrics.json"
  },
  {
    "script": "verification/boolean/verify_order_five_locality_counterexamples.js",
    "expected": "results/boolean/order_five_locality_counterexamples.json"
  },
  {
    "script": "verification/boolean/verify_order_five_metrics_29_30.js",
    "expected": "results/boolean/order_five_metrics_29_30.json"
  },
  {
    "script": "verification/boolean/verify_modular_dilation.js",
    "expected": "results/boolean/modular_dilation.json"
  }
];
for(const [p,sha] of Object.entries(pins))assert.strictEqual(blob(read(p)),sha,"pinned source "+p);
const b=read(source);assert.strictEqual(blob(b),expectedNote,"annex version");
const text=b.toString("utf8");
const links=[...new Set([...text.matchAll(/\]\((FUSION_A[^)]+\.md)\)/g)].map(m=>"research/boolean/"+m[1]))].sort();
assert.deepStrictEqual(links,Object.keys(pins).filter(p=>p.startsWith("research/boolean/")).sort());
assert.strictEqual(links.length,14);
assert(/## 9\. Antériorité/.test(text));
const manifest=JSON.parse(read("ci/fep-replays.json"));
const certPins={
  "phase_modular_spectrum": "1d60d4743c1aeb37697d8d9e489c8811bce1d00c",
  "modular_word_length": "5dd4d21389993c7f857712faa5e94d3e95abb3b7",
  "maximal_local_word_length": "9e3526d766ecf1208b4bcb3ce3cc277771e5307a",
  "marked_subset_word_metrics": "e8e2cb897b45aa87afcf18fb6ea2953a2d6bacfb",
  "order_two_locality": "d7e780d92bee7694fc0b1ef6fbe1f4b87acb04ed",
  "order_two_symbolic_exclusion": "96d1e6ed6e9e06a5b538804431fbb0371cf5ea13",
  "order_three_metric": "c3e4f1bae17e059cb3d6af08b2302c46c945dcf7",
  "order_four_cyclic_metric": "2755b09f7f8d0d8a0cfc0999f41a3a515e4aa5b5",
  "order_four_local_upper": "c5d8d4d9b4e678f615127b62c3d7672590d2c90c",
  "order_four_odd_local": "a9f24da4b0b9c0e3436e80cef2e69eff6b297cc8",
  "order_four_even_exclusion": "baeb7893d10aefd14a488f449c50b49c43fa52dc",
  "order_four_periodic_filter": "453b32fdda463c13aa674aec4112d919d8a4db83",
  "order_four_sector_rank": "8413a571c21da1ce9d39e2289c899b18f917af7d",
  "order_five_sector_metrics": "d5e6e7cf93772f63f25e7df6a3c8f37edf3fe441",
  "order_five_locality_counterexamples": "abef954bf3f3eb63aa0873b939e7105f5d4c721c",
  "order_five_metrics_29_30": "31fb2633334edc4486112c0defa1d133f887c987",
  "modular_dilation": "6246d997ddbdd12b6f862bab709e1af679fbe679"
};
assert.strictEqual(Object.keys(certPins).length,replays.length);
for(const item of replays){
  assert(manifest.json_replays.some(x=>x.script===item.script&&x.expected===item.expected),"missing replay "+item.script);
  assert(read(item.script).length>0,"empty replay "+item.script);
  const raw=read(item.expected), name=path.basename(item.expected,".json");
  assert.strictEqual(blob(raw),certPins[name],"historical certificate pin "+item.expected);
  const c=JSON.parse(raw);
  assert.strictEqual(c.status,name==="phase_modular_spectrum"?"PASS_PHASE_MODULAR_SPECTRUM":"PASS_EXACT","historical certificate status "+item.expected);
}
console.log(JSON.stringify({status:"PASS_EXACT",kind:"editorial_provenance_only",sourcePins:Object.keys(pins).length,notes:links.length,historicalReplays:replays.length,certificatePins:Object.keys(certPins).length,annexBlob:expectedNote},null,2));
