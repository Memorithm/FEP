#!/usr/bin/env python3
"""Administrator-only bootstrap. Add a ruleset; never replace existing protections.
Run with an already authenticated gh CLI. No token is printed or stored."""
import json
import subprocess

REPO = "Memorithm/FEP"
ROOT = "repos/" + REPO
NAME = "FEP mandatory CI"
CONTEXT = "fep-required-ci"

def api(path, method="GET", body=None):
    cmd = ["gh", "api", "--method", method, path]
    if body is not None:
        cmd += ["--input", "-"]
    out = subprocess.run(cmd, input=None if body is None else json.dumps(body),
                         text=True, check=True, stdout=subprocess.PIPE).stdout
    return json.loads(out)

def require(condition, message):
    if not condition:
        raise SystemExit(message)

def valid_ci(rule, app):
    p = rule.get("parameters", {})
    return (rule["type"] == "required_status_checks"
            and p.get("strict_required_status_checks_policy") is True
            and any(c.get("context") == CONTEXT and c.get("integration_id") == app
                    for c in p.get("required_status_checks", [])))

def main():
    repo = api(ROOT)
    require(repo["full_name"] == REPO and repo["default_branch"] == "main",
            "Unexpected repository or default branch")
    # Verified 2026-12-03 via Memorithm/SML-GENIUS commits/main/check-runs:
    # app.id=15368, app.slug=github-actions, app.name=GitHub Actions.
    # Bind the required context to that application, not an arbitrary status publisher.
    app = 15368
    rules = [
        {"type": "deletion"}, {"type": "non_fast_forward"},
        {"type": "pull_request", "parameters": {
            "dismiss_stale_reviews_on_push": True,
            "require_code_owner_review": False,
            "require_last_push_approval": False,
            "required_approving_review_count": 0,
            "required_review_thread_resolution": True}},
        {"type": "required_status_checks", "parameters": {
            "strict_required_status_checks_policy": True,
            "do_not_enforce_on_create": False,
            "required_status_checks": [{"context": CONTEXT, "integration_id": app}]}}
    ]
    existing = [r for r in api(ROOT + "/rulesets?includes_parents=false&per_page=100")
                if r["name"] == NAME]
    require(len(existing) <= 1, "Duplicate ruleset name; stop")
    if existing:
        rid = existing[0]["id"]
    else:
        rid = api(ROOT + "/rulesets", "POST", {
            "name": NAME, "target": "branch", "enforcement": "active",
            "bypass_actors": [],
            "conditions": {"ref_name": {"include": ["refs/heads/main"], "exclude": []}},
            "rules": rules})["id"]
    saved = api(ROOT + "/rulesets/" + str(rid))
    require(saved.get("enforcement") == "active"
            and saved.get("bypass_actors") == []
            and saved.get("target") == "branch"
            and saved.get("conditions", {}).get("ref_name") ==
                {"include": ["refs/heads/main"], "exclude": []},
            "Ruleset not active, not exact, or bypass actors present")
    require({"deletion", "non_fast_forward", "pull_request"}.issubset(
                {r["type"] for r in saved["rules"]})
            and any(valid_ci(r, app) for r in saved["rules"]),
            "Mandatory CI absent from ruleset")
    effective = [r for r in api(ROOT + "/rules/branches/main?per_page=100")
                 if r.get("ruleset_id") == rid]
    require({"deletion", "non_fast_forward", "pull_request"}.issubset(
                {r["type"] for r in effective})
            and any(valid_ci(r, app) for r in effective),
            "Required rules not effective on main")
    print("FEP_REQUIRED_CI_ENFORCED", rid, flush=True)
    # This setting merely permits per-PR auto-merge. It never bypasses checks.
    api(ROOT, "PATCH", {"allow_auto_merge": True})
    require(api(ROOT).get("allow_auto_merge") is True, "Auto-merge not enabled")
    print("FEP_AUTO_MERGE_ALLOWED", flush=True)

if __name__ == "__main__":
    main()
