#!/usr/bin/env python3
"""Rejoue les certificats de l'annexe circuits (hors manuel, hors CI requise)."""
import json, pathlib, subprocess
ROOT = pathlib.Path(__file__).resolve().parents[2]
PAIRS = {
 "verify_arithmetic_extension": "arithmetic_extension",
 "verify_optimized_arithmetic": "optimized_arithmetic",
 "countercheck_arithmetic_extension": "arithmetic_extension_countercheck",
 "verify_packed_echo": "packed_echo",
 "verify_packed_lattice": "packed_lattice",
 "countercheck_packed_lattice": "packed_lattice_countercheck",
 "verify_channel_routing": "channel_routing",
 "countercheck_transverse_maps": "transverse_maps",
 "verify_phase_retention": "phase_retention",
 "countercheck_phase_retention": "phase_retention_countercheck",
 "verify_phase_attractors": "phase_attractors",
 "verify_clocked_retention": "clocked_retention",
 "countercheck_clocked_retention": "clocked_retention_countercheck",
 "verify_feedback_retention": "feedback_retention",
 "countercheck_feedback_retention": "feedback_retention_countercheck",
 "verify_cross_coupling_basins": "cross_coupling_basins",
 "countercheck_cross_coupling_basins": "cross_coupling_basins_countercheck",
}
def canon(o): return json.dumps(o, sort_keys=True, separators=(",", ":"), ensure_ascii=False, allow_nan=False)
def main():
    found = {p.stem for p in (ROOT/"verification/annexe_circuits").glob("*.js")}
    assert found == set(PAIRS), f"vérificateur non enregistré : {found ^ set(PAIRS)}"
    for s, r in PAIRS.items():
        out = subprocess.run(["node", "--max-old-space-size=1536", f"verification/annexe_circuits/{s}.js"],
                             cwd=ROOT, check=True, text=True, stdout=subprocess.PIPE, timeout=900).stdout
        actual = json.loads(out)
        expected = json.loads((ROOT/f"results/annexe_circuits/{r}.json").read_text(encoding="utf-8"))
        assert actual.get("status", "").startswith("PASS_"), s
        assert canon(actual) == canon(expected), f"certificat différent : {s}"
        print("PASS exact:", s, flush=True)
    print("ANNEXE_CIRCUITS_PASS")
if __name__ == "__main__":
    main()
