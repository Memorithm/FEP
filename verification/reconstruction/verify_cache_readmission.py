"""Run the native allocation and reconstruction regression test on Linux x86_64."""
import csv
import io
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "research/reconstruction/graphes"


METRICS = ("rebuilt", "reallocs", "requested_bytes", "peak_live_bytes")


def check(output, lengths, divisors, boundary=False):
    expected = {(f"arms_{n}_{n - d if boundary else n // d}_{loop}", mode, policy)
                for n in lengths for d in divisors for loop in (0, 1)
                for mode in ("walk", "replay")
                for policy in ("Shared", "Expiring", "AdaptiveLease", "Guarded")}
    counts = {}
    for row in csv.DictReader(io.StringIO(output)):
        key = row["graph"], row["probe"], row["cache"]
        if key in counts or key not in expected:
            raise ValueError(f"duplicate or unexpected measurement {key}")
        counts[key] = tuple(int(row[field]) for field in METRICS)
        if min(counts[key]) < 0 or min(counts[key][-2:]) == 0:
            raise ValueError(f"invalid count {key}")
    if expected != counts.keys():
        raise ValueError(f"missing measurements {expected - counts.keys()}")
    for (graph, mode, policy), count in counts.items():
        if policy == "AdaptiveLease":
            baseline = counts[graph, mode, "Expiring"]
            for metric, actual, limit in zip(METRICS, count, baseline):
                if actual > limit:
                    raise ValueError(f"{graph}/{mode}: {metric} {actual} > {limit}")


def main():
    with tempfile.TemporaryDirectory() as tmp:
        binary = Path(tmp) / "bench"
        subprocess.run(["rustc", "--edition=2021", "-O", "--cfg", "guarded",
                        "--cfg", "expiry", "--cfg", "adaptive", "--cfg", "heap",
                        SRC / "cache_bench.rs", "-o", binary], check=True, timeout=120)
        subprocess.run(["rustc", "--edition=2021", "-O", "--test", "-C",
                        "overflow-checks=yes", SRC / "probe.rs", "-o", Path(tmp) / "tests"],
                       check=True, timeout=120)
        subprocess.run([Path(tmp) / "tests"], check=True, timeout=60)
        for option, lengths, divisors in [
            ("--sweep", [31, 63, 127, 255, 383, 641], [1, 3]),
            ("--validation", [32, 65, 96, 129, 256, 384, 513, 768], [1, 2, 5]),
            ("--returns", [23, 48, 79, 159, 257, 401, 511, 640], [1, 2, 4]),
            ("--boundary", [64, 101, 193, 320, 520], [1, 8, 15, 16, 31, 32]),
        ]:
            output = subprocess.check_output([binary, option], text=True, timeout=180)
            check(output, lengths, divisors, boundary=option == "--boundary")
    print("PASS readmission: AdaptiveLease <= Expiring on 180 graphs x 2 modes x 4 metrics")


if __name__ == "__main__":
    main()
