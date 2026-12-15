"""Run the native allocation regression test on Linux x86_64."""
import csv
import io
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "research/reconstruction/graphes"


def check(output, lengths, divisors):
    expected = {(f"arms_{n}_{n // d}_{loop}", mode, policy)
                for n in lengths for d in divisors for loop in (0, 1)
                for mode in ("walk", "replay")
                for policy in ("Shared", "Expiring", "AdaptiveLease", "Guarded")}
    counts = {}
    for row in csv.DictReader(io.StringIO(output)):
        key = row["graph"], row["probe"], row["cache"]
        if key in counts or key not in expected:
            raise ValueError(f"duplicate or unexpected measurement {key}")
        counts[key] = int(row["reallocs"])
        if counts[key] < 0:
            raise ValueError(f"negative count {key}")
    if expected != counts.keys():
        raise ValueError(f"missing measurements {expected - counts.keys()}")
    for (graph, mode, policy), count in counts.items():
        if policy == "AdaptiveLease":
            baseline = counts[graph, mode, "Expiring"]
            if count > baseline:
                raise ValueError(f"{graph}/{mode}: {count} reallocations > {baseline}")


def main():
    with tempfile.TemporaryDirectory() as tmp:
        binary = Path(tmp) / "bench"
        subprocess.run(["rustc", "--edition=2021", "-O", "--cfg", "guarded",
                        "--cfg", "expiry", "--cfg", "adaptive", "--cfg", "heap",
                        SRC / "cache_bench.rs", "-o", binary], check=True, timeout=120)
        for option, lengths, divisors in [
            ("--sweep", [31, 63, 127, 255, 383, 641], [1, 3]),
            ("--validation", [32, 65, 96, 129, 256, 384, 513, 768], [1, 2, 5]),
        ]:
            output = subprocess.check_output([binary, option], text=True, timeout=180)
            check(output, lengths, divisors)
    print("PASS readmission: AdaptiveLease <= Expiring on 72 graphs x 2 modes (reallocations)")


if __name__ == "__main__":
    main()
