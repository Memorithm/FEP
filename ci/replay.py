#!/usr/bin/env python3
"""Replay FEP certificates. No network, dependencies, or permissive comparison."""
import json
import pathlib
import subprocess
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
NORMATIVE = {
    "docs/source/FEP_6.0_manuel.src.html": "ea0f39f7e582f126d4e7230a8c987fccc951596e",
    "docs/FEP_6.0_manuel_de_reference.pdf": "96ecbfb508a2c5fa8582f788381d9f355e6b5cc7",
}
def run(*args, limit=600):
    print("+", *args, flush=True)
    return subprocess.run(args, cwd=ROOT, timeout=limit, check=True,
                          text=True, stdout=subprocess.PIPE).stdout
def read(path):
    return json.loads((ROOT/path).read_text(encoding="utf-8"))
def require(ok, message):
    if not ok:
        raise SystemExit(message)
def canonical(obj):
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False, allow_nan=False)
def main():
    m = read("ci/fep-replays.json")
    require(m["schema"] == 2, "unsupported manifest")
    # FEP 6.0 release 1.0 is the immutable reference: its source and PDF must not change.
    # The rest of docs/ (cumulative niveau 1 manual) stays editable.
    require(set(m["normative_blobs"]) == set(NORMATIVE), "normative list changed")
    for path, blob in NORMATIVE.items():
        actual_blob = run("git", "hash-object", path).strip()
        require(actual_blob == m["normative_blobs"][path] == blob, f"normative file changed: {path}")
    entries = [e["script"] for e in m["json_replays"]] + m["python"] + [e["script"] for e in m["rust"]]
    require(len(entries)==len(set(entries)), "duplicate verifier")
    found = {str(p.relative_to(ROOT)) for area in m["verifier_areas"]
             for p in (ROOT/"verification"/area).iterdir() if p.suffix in (".js",".py",".rs")}
    require(found == set(entries), f"unregistered or missing verifier: {found ^ set(entries)}")
    for e in m["json_replays"]:
        expected = read(e["expected"])
        actual = json.loads(run("node", "--max-old-space-size=1536", e["script"]))
        require(actual.get("status", "").startswith("PASS_"), f"no PASS status: {e['script']}")
        require(canonical(actual) == canonical(expected), f"certificate mismatch: {e['script']}")
        print("PASS exact:", e["script"], flush=True)
    for path in m["python"]:
        out = run("python3", "-B", path)
        require("PASS" in out, f"no PASS marker: {path}")
        print(out.strip(), flush=True)
    with tempfile.TemporaryDirectory(prefix="fep-ci-") as tmp:
        for e in m["rust"]:
            binary = str(pathlib.Path(tmp)/"verify")
            run("rustc", "--edition=2021", "-O", e["script"], "-o", binary)
            actual = json.loads(run(binary))
            expected = read(e["reference"])["totals"]
            require(actual["status"] == "PASS_EXACT", "Rust status")
            for k in e["fields"]:
                require(actual[k] == expected[k], f"Rust/JS mismatch: {k}")
            print("PASS native:", e["script"], flush=True)
    print("FEP_REQUIRED_CI_PASS", flush=True)

if __name__ == "__main__":
    main()
