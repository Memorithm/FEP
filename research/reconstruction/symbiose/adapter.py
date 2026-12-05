"""Development-only interoperability probe against ITD-33.1. Input is FEP synthetic data."""
import csv
import hashlib
import json
import sys
from pathlib import Path
from itd_research.experiment_schema import SourceIdentity, SplitRole
from itd_research.trajectory_schema import TrajectoryDescriptorKind
from itd_research.tdi_trajectory_adapter import (
    TdiPolicyArm, TdiResearchStage, TdiStructuralDescriptorRecord,
    TdiTrajectoryPair, TdiTrajectoryStepRef,
)


def export(source, output):
    digest = hashlib.sha256(source.read_bytes()).hexdigest()
    origin = SourceIdentity("FEP synthetic Development", "symbiose-1", digest)
    definition = SourceIdentity("FEP Tamari edge-cut descriptor", "symbiose-1",
                                hashlib.sha256(Path(__file__).with_name("bench.rs").read_bytes()).hexdigest())
    with source.open() as stream:
        chosen = {(int(r["tree_count"]), r["arm"], r["path"]): r
                  for r in csv.DictReader(stream) if r["selected"] == "1"}
    for size, arm in sorted({(n, a) for n, a, _ in chosen}):
        for hidden in range(size):
            path = ""
            previous = None
            while (size, arm, path) in chosen:
                row = chosen[size, arm, path]
                # Expose only information available before the answer. Labels stay offline.
                payload = {k: row[k] for k in ("candidate_ranks", "query_code", "path")}
                members = set(map(int, payload["candidate_ranks"].split("|")))
                if hidden not in members:
                    raise ValueError("trajectory/rank mismatch")
                raw = json.dumps(payload, sort_keys=True).encode()
                step = TdiTrajectoryStepRef(f"fep-dev/{size}/{arm}/{hidden}", len(path),
                    SplitRole.DEVELOPMENT, TdiResearchStage.TDI_9_1_NON_FINAL,
                    TdiPolicyArm.C2_ADAPTIVE_STOPPING, origin, "FEP_SYNTHETIC_PROBE_V1",
                    hashlib.sha256(raw).hexdigest())
                record = TdiStructuralDescriptorRecord(step, TrajectoryDescriptorKind.HETEROGENEITY,
                    float(row["edges_cut"]), "Tamari edges", "Adjacent surviving pairs separated by this query", definition)
                if previous is not None:
                    TdiTrajectoryPair(previous, step)
                print(json.dumps(dict(id=step.trajectory_id, step=step.step, payload=payload,
                      sha256=step.payload_sha256, value=record.value, unit=record.unit,
                      source=origin.as_dict(), descriptor_source=definition.as_dict())), file=output)
                previous = step
                for answer in "12":
                    child = chosen.get((size, arm, path + answer))
                    if child and str(hidden) in child["candidate_ranks"].split("|"):
                        path += answer
                        break
                else:
                    break


if __name__ == "__main__":
    export(Path(sys.argv[1]), sys.stdout)
