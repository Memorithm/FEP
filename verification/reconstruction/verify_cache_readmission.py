"""Run the native allocation and reconstruction regression test on Linux x86_64."""
import csv
import io
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "research/reconstruction/graphes"


METRICS = ("rebuilt", "reallocs", "requested_bytes", "peak_live_bytes")


def check(output, lengths, divisors, boundary=False, filtered=False):
    expected = {(f"arms_{n}_{n - d if boundary else n // d}_{loop}", mode, policy)
                for n in lengths for d in divisors for loop in (0, 1)
                for mode in ("walk", "replay")
                for policy in ("Shared", "Expiring", "AdaptiveLease", "Guarded")}
    counts = {}
    signature = {}
    for row in csv.DictReader(io.StringIO(output)):
        key = row["graph"], row["probe"], row["cache"]
        if key in counts or key not in expected:
            raise ValueError(f"duplicate or unexpected measurement {key}")
        attempts, short, root, checks, hits, extra = (
            int(row[field]) for field in ("secondary_lookups", "short_rejects",
                                         "root_rejects", "key_checks", "key_hits", "extension_checks"))
        if min(attempts, short, root, checks, hits, extra) < 0:
            raise ValueError(f"negative lookup count {key}")
        if not filtered and (short or root):
            raise ValueError(f"unexpected filter {key}")
        if attempts != short + root + checks or hits > checks or extra > 3 * hits:
            raise ValueError(f"inconsistent lookup counts {key}")
        signature[key] = tuple(int(row[field]) for field in (
            "steps", "allocs", *METRICS, "secondary_lookups", "key_hits", "extension_checks"))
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

    return signature

def main():
    with tempfile.TemporaryDirectory() as tmp:
        binaries = []
        for label, flags in [("default", []), ("filter", ["--cfg", "root_filter"])]:
            binary = Path(tmp) / label
            tests = Path(tmp) / (label + "-tests")
            compiler = ["rustc", "--edition=2021", "-O", "--cfg", "lookup_audit", *flags]
            subprocess.run([*compiler, "--cfg", "guarded", "--cfg", "expiry",
                            "--cfg", "adaptive", "--cfg", "heap",
                            SRC / "cache_bench.rs", "-o", binary], check=True, timeout=120)
            subprocess.run([*compiler, "--test", "-C", "overflow-checks=yes",
                            SRC / "probe.rs", "-o", tests], check=True, timeout=120)
            subprocess.run([tests], check=True, timeout=60)
            binaries.append(binary)
        for option, lengths, divisors in [
            ("--sweep", [31, 63, 127, 255, 383, 641], [1, 3]),
            ("--validation", [32, 65, 96, 129, 256, 384, 513, 768], [1, 2, 5]),
            ("--fork", [24, 49, 98, 197, 394], [1, 2, 3]),
            ("--returns", [23, 48, 79, 159, 257, 401, 511, 640], [1, 2, 4]),
            ("--boundary", [64, 101, 193, 320, 520], [1, 8, 15, 16, 31, 32]),
        ]:
            signatures = []
            for index, binary in enumerate(binaries):
                output = subprocess.check_output([binary, option], text=True, timeout=180)
                signatures.append(check(output, lengths, divisors,
                                        boundary=option == "--boundary", filtered=index == 1))
            for key, values in signatures[0].items():
                if signatures[1][key] != values:
                    raise ValueError(f"{option} filter changed outcome {key}")
    print("PASS readmission: 210 graphs x 2 modes x 4 metrics, filter on and off")


if __name__ == "__main__":
    main()
