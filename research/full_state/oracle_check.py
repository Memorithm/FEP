#!/usr/bin/env python3
"""Compare the independent JS laboratory to the pre-existing Python oracle.
The erasure/forgetting checks are separate from that oracle, which lacks them."""
import importlib.util
import json
import sys
from pathlib import Path
src = Path(__file__).resolve().parents[2] / "verification" / "FEP_6.0_verification.py"
spec = importlib.util.spec_from_file_location("fep6", src)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
def state(x):
    return (*x[:4], tuple(x[4]))
count = 0
for row in json.load(sys.stdin):
    if row["op"] not in ("assemble", "echo"):
        continue
    p = m.P(**{k: row["p"][k] for k in ("L", "K", "S")})
    actual = getattr(m, row["op"])(state(row["a"]), state(row["b"]), p)
    if actual != state(row["out"]):
        raise SystemExit("ORACLE_MISMATCH " + repr(row))
    count += 1
if count == 0:
    raise SystemExit("NO_ORACLE_FIXTURES")
print(json.dumps({"oracle": "PASS", "cases": count}))
