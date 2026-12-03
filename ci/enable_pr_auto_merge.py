#!/usr/bin/env python3
"""Enable auto-merge only for a trusted, explicitly ready PR after checking enforcement."""
import argparse
import subprocess
from configure_required_ci import ROOT, REPO, NAME, api, require, valid_ci

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("pr", type=int)
    args = parser.parse_args()
    require(args.pr > 0, "Invalid PR number")
    repo = api(ROOT)
    require(repo.get("allow_auto_merge") is True, "Repository auto-merge is not enabled")
    require(repo.get("allow_merge_commit") is True, "Merge commits are disabled")
    rs = [r for r in api(ROOT + "/rulesets?includes_parents=false&per_page=100")
          if r["name"] == NAME]
    require(len(rs) == 1, "Mandatory ruleset missing or ambiguous")
    rid = rs[0]["id"]
    saved = api(ROOT + "/rulesets/" + str(rid))
    require(saved.get("enforcement") == "active" and saved.get("bypass_actors") == [],
            "Mandatory ruleset inactive or bypass not empty")
    effective = [r for r in api(ROOT + "/rules/branches/main?per_page=100")
                 if r.get("ruleset_id") == rid]
    require(any(valid_ci(r, 15368) for r in effective)
            and {"pull_request","deletion","non_fast_forward"}.issubset({r["type"] for r in effective}),
            "Mandatory CI not effective on main")
    pr = api(ROOT + "/pulls/" + str(args.pr))
    require(pr["state"] == "open" and not pr["draft"] and pr["base"]["ref"] == "main",
            "PR is not open and ready for main")
    require(pr["user"]["login"] == "CHECKUPAUTO" and
            (pr["head"].get("repo") or {}).get("full_name") == REPO,
            "External or untrusted PR: manual review required")
    subprocess.run(["gh", "pr", "merge", str(args.pr), "-R", REPO,
                    "--auto", "--merge", "--match-head-commit", pr["head"]["sha"]],
                   check=True)
    print("FEP_AUTO_MERGE_REQUEST_ACCEPTED", args.pr, flush=True)

if __name__ == "__main__":
    main()
