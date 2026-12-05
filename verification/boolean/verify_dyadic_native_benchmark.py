#!/usr/bin/env python3
"""DYAD-27: reproducible native benchmark; timings are observations, not certificates."""
import json
import os
import pathlib
import platform
import shutil
import statistics
import subprocess
import tempfile
import time

ROOT = pathlib.Path(__file__).resolve().parents[2]
SOURCE = ROOT / "verification/boolean/verify_dyadic_native_event_constructor.rs"
REFERENCE = ROOT / "results/boolean/dyadic_native_event_reference.json"
WIDTH = ROOT / "results/boolean/dyadic_native_width_audit.json"
BOUNDARY = ROOT / "results/boolean/dyadic_boundary_parity.json"
SOURCE_BLOB = "798249dc3b1733879a8c17b1e2b77d4dccf15735"
WRAPPER = r'''
#[cfg(dyad_alloc)]
mod allocation_audit {
    use std::alloc::{GlobalAlloc, Layout, System};
    use std::sync::atomic::{AtomicBool, AtomicU64, Ordering::Relaxed};
    static ACTIVE: AtomicBool = AtomicBool::new(false);
    static ALLOC: AtomicU64 = AtomicU64::new(0);
    static ZEROED: AtomicU64 = AtomicU64::new(0);
    static REALLOC: AtomicU64 = AtomicU64::new(0);
    static DEALLOC: AtomicU64 = AtomicU64::new(0);
    static BYTES: AtomicU64 = AtomicU64::new(0);
    struct Audit;
    #[global_allocator]
    static ALLOCATOR: Audit = Audit;
    unsafe impl GlobalAlloc for Audit {
        unsafe fn alloc(&self, layout: Layout) -> *mut u8 {
            let ptr = unsafe { System.alloc(layout) };
            if !ptr.is_null() && ACTIVE.load(Relaxed) {
                ALLOC.fetch_add(1, Relaxed);
                BYTES.fetch_add(layout.size() as u64, Relaxed);
            }
            ptr
        }
        unsafe fn alloc_zeroed(&self, layout: Layout) -> *mut u8 {
            let ptr = unsafe { System.alloc_zeroed(layout) };
            if !ptr.is_null() && ACTIVE.load(Relaxed) {
                ZEROED.fetch_add(1, Relaxed);
                BYTES.fetch_add(layout.size() as u64, Relaxed);
            }
            ptr
        }
        unsafe fn realloc(&self, ptr: *mut u8, layout: Layout, size: usize) -> *mut u8 {
            let new = unsafe { System.realloc(ptr, layout, size) };
            if !new.is_null() && ACTIVE.load(Relaxed) {
                REALLOC.fetch_add(1, Relaxed);
                BYTES.fetch_add(size as u64, Relaxed);
            }
            new
        }
        unsafe fn dealloc(&self, ptr: *mut u8, layout: Layout) {
            if ACTIVE.load(Relaxed) { DEALLOC.fetch_add(1, Relaxed); }
            unsafe { System.dealloc(ptr, layout) }
        }
    }
    pub fn start() { ACTIVE.store(true, Relaxed); }
    pub fn finish() -> [u64; 5] {
        ACTIVE.store(false, Relaxed);
        [ALLOC.load(Relaxed), ZEROED.load(Relaxed), REALLOC.load(Relaxed),
         DEALLOC.load(Relaxed), BYTES.load(Relaxed)]
    }
}
fn main() {
    let args: Vec<String> = std::env::args().collect();
    if args.len() == 1 { reference_main(); return; }
    assert_eq!(args.len(), 3);
    let q: i32 = args[1].parse().unwrap();
    let c: i32 = args[2].parse().unwrap();
    #[cfg(dyad_alloc)]
    allocation_audit::start();
    let start = std::time::Instant::now();
    let (result, _, _, _, _) = case(q, c);
    let ns = start.elapsed().as_nanos();
    #[cfg(dyad_alloc)]
    let counts = allocation_audit::finish();
    #[cfg(not(dyad_alloc))]
    let counts = [0u64; 5];
    println!("{{\"case\":{},\"elapsed_ns\":{},\"instrumented\":{},\"alloc\":{},\"alloc_zeroed\":{},\"realloc\":{},\"dealloc\":{},\"requested_bytes\":{}}}",
             result, ns, cfg!(dyad_alloc), counts[0], counts[1], counts[2], counts[3], counts[4]);
}
'''

def require(ok, message):
    if not ok:
        raise RuntimeError(message)

def command(args, timeout=90):
    return subprocess.run(args, cwd=ROOT, check=True, text=True,
                          stdout=subprocess.PIPE, timeout=timeout).stdout.strip()

def validate_case(actual, q, c, choices):
    n = 2*q+c
    require((actual["q"], actual["c"], actual["n"]) == (q,c,n), "parameters")
    require(actual["newChoices"] == actual["newFinalChoices"] == choices, "event count")
    profiles = [int(x) for x in actual["profiles"]]
    require(len(profiles) == len(set(profiles)) == actual["cardinality"], "unique profiles")
    require(profiles[0] == 0, "origin")
    require(all(0 <= x < (1 << n) and x.bit_count() in (0,q,2*q) for x in profiles), "layers")
    require(actual["seed"]+actual["coverAdded"]+actual["added"] == len(profiles), "cardinality accounting")
    # Independently check the pair cover on the emitted masks.
    omitted = [((1 << n)-1)^x for x in profiles if x.bit_count()==2*q]
    require(all(any((m & ((1<<i)|(1<<j))) == ((1<<i)|(1<<j)) for m in omitted)
                for i in range(n) for j in range(i+1,n)), "pair cover")
    require(0 <= actual["threeLevelInitial"] <= actual["initialCandidates"], "candidate accounting")

def run_one(binary, q, c, instrumented, tmp, deadline):
    remaining = deadline-time.monotonic()
    require(remaining > 0, "benchmark total time budget exhausted")
    stats = tmp / "time.txt"
    raw = command(["/usr/bin/time", "-f", "%U %S %M", "-o", str(stats),
                   str(binary), str(q), str(c)], timeout=min(90, remaining))
    result = json.loads(raw)
    user, system, rss = stats.read_text().split()
    require(result["instrumented"] == instrumented and result["elapsed_ns"] > 0, "measurement mode")
    require(int(rss) > 0 and float(user) >= 0 and float(system) >= 0, "measurement values")
    return result, {"elapsed_ns":result["elapsed_ns"],"user_s":float(user),
                    "system_s":float(system),"max_rss_kib":int(rss)}

def main():
    require(platform.system()=="Linux", "GNU time RSS units require Linux")
    require(shutil.which("rustc") is not None, "rustc unavailable")
    require(pathlib.Path("/usr/bin/time").is_file(), "GNU time unavailable")
    require(command(["git","hash-object",str(SOURCE)])==SOURCE_BLOB, "native source changed; requalify benchmark")
    source = SOURCE.read_text()
    require(source.count("fn main(){")==1, "native entry point changed")
    reference = json.loads(REFERENCE.read_text())["totals"]["cases"]
    width = json.loads(WIDTH.read_text())["boundary"]
    require(len(reference)==11 and len(width)==8, "fixture count")
    independent = json.loads(BOUNDARY.read_text())
    require(independent["status"]=="PASS_EXACT", "independent certificate status")
    require(independent["cases"][:11]==reference, "independent historical parity")
    boundary = independent["cases"][11:]
    require(len(boundary)==8 and independent["boundaryProfiles"]==3346, "boundary fixture count")
    require(all((a["q"],a["c"],a["n"],a["newChoices"]) ==
                (b["q"],b["c"],b["n"],b["configurations"])
                for a,b in zip(boundary,width)), "independent plan parity")
    targets = [(x["q"],x["c"],x["newChoices"],x,False) for x in reference]
    targets += [(x["q"],x["c"],x["newChoices"],x,True) for x in boundary]
    require(len({(q,c) for q,c,_,_,_ in targets})==19, "duplicate targets")
    deadline = time.monotonic()+480
    flags = ["--edition=2021","-O","-C","overflow-checks=yes"]
    metadata = {"commit":command(["git","rev-parse","HEAD"]),
                "source_blob":SOURCE_BLOB,"rustc":command(["rustc","-Vv"]),
                "platform":platform.platform(),"logical_cpus":os.cpu_count(),
                "flags":flags,"repeats_plain":3,"repeats_alloc":1,
                "timing_scope":"native case including seed, cover, filter, correction, final enumeration and JSON case serialization",
                "rss_scope":"whole process, GNU time max RSS KiB on Linux",
                "allocation_scope":"successful Rust global allocator calls within case; realloc requested size counted in full; not peak live bytes"}
    cpuinfo = pathlib.Path("/proc/cpuinfo")
    if cpuinfo.is_file():
        metadata["cpu_model"] = next((s.split(":",1)[1].strip()
           for s in cpuinfo.read_text().splitlines() if s.startswith("model name")), "unknown")
    print("DYAD27_ENV "+json.dumps(metadata,sort_keys=True),flush=True)
    total_reference_profiles=0
    boundary_profiles=0
    with tempfile.TemporaryDirectory(prefix="fep-dyad27-") as dirname:
        tmp=pathlib.Path(dirname)
        src=tmp/"bench.rs"
        src.write_text(source.replace("fn main(){","fn reference_main(){",1)+"\n"+WRAPPER)
        plain=tmp/"plain"; instrumented=tmp/"instrumented"
        command(["rustc",*flags,str(src),"-o",str(plain)])
        command(["rustc",*flags,"--cfg","dyad_alloc",str(src),"-o",str(instrumented)])
        for q,c,choices,expected,is_boundary in targets:
            samples=[]
            first=None
            for _ in range(3):
                result, measurement=run_one(plain,q,c,False,tmp,deadline)
                actual=result["case"]
                validate_case(actual,q,c,choices)
                require(all(result[x]==0 for x in ("alloc","alloc_zeroed","realloc","dealloc","requested_bytes")), "plain instrumentation")
                require(actual==expected, "Rust/JS ordered profile mismatch")
                if first is None: first=actual
                require(actual==first, "native repeat mismatch")
                samples.append(measurement)
            measured,_=run_one(instrumented,q,c,True,tmp,deadline)
            require(measured["case"]==first, "instrumentation changes output")
            allocation={x:measured[x] for x in ("alloc","alloc_zeroed","realloc","dealloc","requested_bytes")}
            require(all(isinstance(x,int) and x>=0 for x in allocation.values()), "allocation values")
            require(allocation["alloc"]+allocation["alloc_zeroed"]+allocation["realloc"]>0 and allocation["requested_bytes"]>0, "allocation scope empty")
            mode="independent_graph_JS_boundary_parity" if is_boundary else "independent_JS_profile_parity"
            if is_boundary: boundary_profiles+=first["cardinality"]
            else: total_reference_profiles+=first["cardinality"]
            print("DYAD27_CASE "+json.dumps({"q":q,"c":c,"n":2*q+c,"qualification":mode,
                  "profiles":first["cardinality"],"initial_candidates":first["initialCandidates"],
                  "choices":choices,"corrections":first["added"],"samples":samples,
                  "median_elapsed_ns":int(statistics.median(x["elapsed_ns"] for x in samples)),
                  "max_rss_kib":max(x["max_rss_kib"] for x in samples),
                  "allocation":allocation},sort_keys=True),flush=True)
    require(total_reference_profiles==1380 and boundary_profiles==3346, "reference and boundary profile totals")
    print("PASS_NATIVE_BENCHMARK "+json.dumps({"reference_cases":11,"boundary_cases":8,
          "reference_profiles":total_reference_profiles,"boundary_profiles":boundary_profiles,
          "plain_runs":57,"instrumented_runs":19},sort_keys=True),flush=True)

if __name__=="__main__":
    main()
