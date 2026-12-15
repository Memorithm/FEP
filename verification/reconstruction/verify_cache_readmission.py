"""Run the native allocation and reconstruction regression test on Linux x86_64."""
import csv
import io
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "research/reconstruction/graphes"


METRICS = ("rebuilt", "reallocs", "requested_bytes", "peak_live_bytes")


PAUSES = ("pause_short", "pause_divergent", "resumed_miss", "resumed_hit", "window_lookups")
AUDIT = ROOT / "results/reconstruction/pause_audit.csv"


def audit_pauses(output, series, variant, reference):
    seen = set()
    for row in csv.DictReader(io.StringIO(output)):
        key = row["graph"], row["probe"], row["cache"]
        if key in seen:
            raise ValueError(f"duplicate pause row {key}")
        seen.add(key)
        counts = tuple(int(row[k]) for k in PAUSES)
        short, divergent, miss, hit, direct = counts
        checks, hits = int(row["key_checks"]), int(row["key_hits"])
        if (min(counts) < 0 or hit > hits or miss > checks - hits
                or direct > min(8 * miss, checks - miss - hit)
                or (variant == "paced" and direct)):
            raise ValueError(f"inconsistent pause counters {key}")
        if key[2] != "AdaptiveLease":
            if any(counts):
                raise ValueError(f"pause outside adaptive policy {key}")
            continue
        fixture = series, key[0]
        if (checks, hits, *counts) != reference[fixture]:
            raise ValueError(f"{variant} pause regression {series} {key}")
    expected = {(g, mode, policy) for group, g in reference if group == series
                for mode in ("walk", "replay")
                for policy in ("Shared", "Expiring", "AdaptiveLease", "Guarded")}
    if not expected or seen != expected:
        raise ValueError(f"pause fixture mismatch {series}")


def compare_shallow(baseline, candidate, series, gated=False):
    # The only permitted difference is the two extra audit columns.
    def indexed(output):
        rows = list(csv.DictReader(io.StringIO(output)))
        result = {(r["graph"], r["probe"], r["cache"]): r for r in rows}
        if len(result) != len(rows):
            raise ValueError(f"{series} duplicate shallow fixture")
        return result
    original = indexed(baseline)
    modified = indexed(candidate)
    if original.keys() != modified.keys():
        raise ValueError(f"{series} shallow fixtures changed")
    if series == "stars":
        expected = {(f"star{n}", mode, policy) for n in (63, 257, 1009, 2048, 4093)
                    for mode in ("walk", "replay")
                    for policy in ("Shared", "Expiring", "AdaptiveLease", "Guarded")}
        if original.keys() != expected:
            raise ValueError("missing star fixtures")
    for key, row in modified.items():
        one = int(row.pop("shallow_one"))
        two = int(row.pop("shallow_two"))
        if row != original[key] or min(one, two) < 0 or one + 2 * two > int(row["steps"]):
            raise ValueError(f"{series} shallow accounting mismatch {key}")
        if key[2] not in ("AdaptiveLease", "Expiring") and (one or two):
            raise ValueError(f"{series} unexpected shallow shortcut {key}")
        if series == "stars" and key[2] == "AdaptiveLease":
            if min(one, two) == 0 or int(row["secondary_lookups"]) != 0:
                raise ValueError(f"unexpected star coverage {key}")
        target = (7125, 51147) if gated else (7143, 51153)
        if key[0] == "star2048" and key[2] == "AdaptiveLease" and (one, two) != target:
            raise ValueError(f"short route coverage changed {key}")


def check(output, lengths, divisors, boundary=False, variant="default"):
    expected = {(f"arms_{n}_{n - d if boundary else n // d}_{loop}", mode, policy)
                for n in lengths for d in divisors for loop in (0, 1)
                for mode in ("walk", "replay")
                for policy in ("Shared", "Expiring", "AdaptiveLease", "Guarded")}
    counts = {}
    signature = {}
    rejected = {}
    field = "prefix_rejects" if variant in ("branch", "third") else "root_rejects"
    for row in csv.DictReader(io.StringIO(output)):
        key = row["graph"], row["probe"], row["cache"]
        if key in counts or key not in expected:
            raise ValueError(f"duplicate or unexpected measurement {key}")
        attempts, short, root, checks, hits, extra = (
            int(row[field]) for field in ("secondary_lookups", "short_rejects",
                                         field, "key_checks", "key_hits", "extension_checks"))
        if min(attempts, short, root, checks, hits, extra) < 0:
            raise ValueError(f"negative lookup count {key}")
        if variant in ("default", "paced", "window", "shallow", "gated") and (short or root):
            raise ValueError(f"unexpected filter {key}")
        if attempts != short + root + checks or hits > checks or extra > 3 * hits:
            raise ValueError(f"inconsistent lookup counts {key}")
        rejected[key] = (short, root)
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

    return signature, rejected


def main():
    with tempfile.TemporaryDirectory() as tmp:
        binaries = []
        variants = ("default", "root", "branch", "third")
        with AUDIT.open() as stream:
            rows = list(csv.DictReader(stream))
        reference = {(row["series"], row["graph"]): tuple(int(row[k]) for k in
                     ("key_checks", "key_hits", *PAUSES)) for row in rows}
        if len(reference) != len(rows) or len(reference) != 310:
            raise ValueError("incomplete or duplicate pause fixtures")
        saved = 0
        for label in (*variants, "paced", "window", "shallow", "gated"):
            flags = [] if label == "default" else ["--cfg", label + "_filter"]
            if label in ("paced", "window", "shallow", "gated"):
                flags = ["--cfg", "stride_backoff"]
                if label in ("window", "shallow", "gated"):
                    flags += ["--cfg", "direct_window"]
                if label in ("shallow", "gated"):
                    flags += ["--cfg", "shallow_cache"]
                if label == "gated":
                    flags += ["--cfg", "shallow_run"]
            binary = Path(tmp) / label
            tests = Path(tmp) / (label + "-tests")
            compiler = ["rustc", "--edition=2021", "-O", "--cfg", "lookup_audit", *flags]
            subprocess.run([*compiler, "--cfg", "guarded", "--cfg", "expiry",
                            "--cfg", "adaptive", "--cfg", "heap",
                            SRC / "cache_bench.rs", "-o", binary], check=True, timeout=120)
            subprocess.run([*compiler, "--test", "-C", "overflow-checks=yes",
                            SRC / "probe.rs", "-o", tests], check=True, timeout=120)
            subprocess.run([tests], check=True, timeout=60)
            if label in ("paced", "window", "shallow", "gated"):
                dev = subprocess.check_output([binary], text=True, timeout=180)
                audit_pauses(dev, "dev", label, reference)
                if label == "window":
                    window_dev = dev
                    window_stars = subprocess.check_output([binary, "--stars"], text=True, timeout=180)
                if label in ("shallow", "gated"):
                    compare_shallow(window_dev, dev, "dev", label == "gated")
                    stars = subprocess.check_output([binary, "--stars"], text=True, timeout=180)
                    compare_shallow(window_stars, stars, "stars", label == "gated")
            binaries.append(binary)
        for option, lengths, divisors in [
            ("--stride", [37, 83, 123, 241, 349, 517], [1, 2, 4]),
            ("--sweep", [31, 63, 127, 255, 383, 641], [1, 3]),
            ("--validation", [32, 65, 96, 129, 256, 384, 513, 768], [1, 2, 5]),
            ("--stem", [24, 49, 98, 197, 394], [1, 2, 3]),
            ("--deep", [24, 49, 98, 197, 394], [1, 2, 3]),
            ("--fork", [24, 49, 98, 197, 394], [1, 2, 3]),
            ("--returns", [23, 48, 79, 159, 257, 401, 511, 640], [1, 2, 4]),
            ("--boundary", [64, 101, 193, 320, 520], [1, 8, 15, 16, 31, 32]),
        ]:
            runs = {}
            for variant, binary in zip((*variants, "paced", "window", "shallow", "gated"), binaries, strict=True):
                output = subprocess.check_output([binary, option], text=True, timeout=180)
                if variant in ("paced", "window", "shallow", "gated"):
                    audit_pauses(output, option[2:], variant, reference)
                if variant == "window":
                    window_output = output
                if variant in ("shallow", "gated"):
                    compare_shallow(window_output, output, option, variant == "gated")
                runs[variant] = check(output, lengths, divisors,
                                      boundary=option == "--boundary", variant=variant)
            for key, values in runs["default"][0].items():
                paced = runs["paced"][0][key]
                if runs["window"][0][key] != paced:
                    raise ValueError(f"{option} window changed inactive fixture {key}")
                # All signature fields except attempts must remain identical.
                if paced[:-3] != values[:-3] or paced[-2:] != values[-2:]:
                    raise ValueError(f"{option} pacing changed reconstruction or hits {key}")
                delta = values[-3] - paced[-3]
                if delta < 0 or (key[2] != "AdaptiveLease" and delta):
                    raise ValueError(f"{option} invalid lookup delta {key}")
                if key[2] == "AdaptiveLease" and delta != sum(reference[option[2:], key[0]][2:4]):
                    raise ValueError(f"{option} unaccounted skipped probes {key}")
                if key[1] == "walk":
                    saved += delta
                previous = 0
                for variant in variants[1:]:
                    signature, rejected = runs[variant]
                    if signature[key] != values:
                        raise ValueError(f"{option} {variant} changed outcome {key}")
                    short, prefix = rejected[key]
                    if short != runs["root"][1][key][0] or prefix < previous:
                        raise ValueError(f"{option} {variant} inconsistent rejections {key}")
                    previous = prefix
            # Verify that these fixtures actually exercise both sides of the filter.
            if option in ("--fork", "--stem", "--deep"):
                misses = []
                for variant in variants[1:]:
                    sig, rejects = runs[variant]
                    misses.append(sum(v[-3] - sum(rejects[k]) - v[-2]
                                      for k, v in sig.items() if k[2] == "AdaptiveLease"))
                expected = {"--fork": [True, False, False],
                            "--stem": [True, True, False],
                            "--deep": [True, True, True]}
                if [x > 0 for x in misses] != expected[option]:
                    raise ValueError(f"{option} unexpected residual misses {misses}")
        if saved == 0:
            raise ValueError("pacing did not suppress any lookups")
    print(f"PASS readmission: 306 graphs x 2 modes x 4 metrics x 8 variants, {saved} avoided lookups")


if __name__ == "__main__":
    main()
