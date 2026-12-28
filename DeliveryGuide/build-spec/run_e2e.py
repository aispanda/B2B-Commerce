#!/usr/bin/env python3
"""Run an end to end journey script.
Dry run (no org needed): python3 run_e2e.py e2e/JRN-01.yaml --dry-run [path/to/data/source]
Checks the script, resolves every step's checks from the story specs, and writes
runs/<journeyId>/<runId>/results.yaml with every step NOT RUN. Live mode needs the sandbox and is not built yet."""
import sys, os, subprocess, datetime, yaml

def main(argv):
    if "--dry-run" not in argv:
        print("live mode needs the sandbox and is not built yet; use --dry-run")
        return 2
    args = [a for a in argv if a != "--dry-run"]
    path, src = args[0], (args[1] if len(args) > 1 else None)
    here = os.path.dirname(os.path.abspath(__file__))
    check = [sys.executable, os.path.join(here, "check_e2e.py"), path] + ([src] if src else [])
    rc = subprocess.call(check)
    if rc:
        print("dry run stopped: check_e2e.py reported errors")
        return rc
    d = yaml.safe_load(open(path))
    jid = d["journeyId"]
    now = datetime.datetime.now(datetime.timezone.utc)
    run_id = now.strftime("%Y%m%dT%H%M%SZ")
    try:
        sha = subprocess.check_output(["git", "rev-parse", "--short", "HEAD"], cwd=here, text=True).strip()
    except Exception:
        sha = ""
    steps = []
    todo = 0
    for g in d["steps"]:
        spec = yaml.safe_load(open(os.path.join(here, "build-specs", f"{g['storyId']}.yaml")))
        checks = []
        for c in spec.get("checks") or []:
            if c.get("acId") != g["acId"]:
                continue
            cmd = c.get("command") or ""
            if not cmd or "TODO" in str(cmd):
                todo += 1
            checks.append({"tool": c.get("tool"), "asUser": c.get("asUser"), "command": cmd,
                           "expect": c.get("expect"), "actual": None})
        steps.append({"stepNo": g["stepNo"], "storyId": g["storyId"], "acId": g["acId"],
                      "actor": g.get("actor"), "status": "NOT RUN", "durationSec": None,
                      "checks": checks, "carried": {k: None for k in g.get("carries") or []},
                      "evidence": g.get("evidence", ""), "error": None})
    out = {"resultsVersion": 0.1, "journeyId": jid, "runId": run_id, "mode": "dry-run",
           "org": "SANDBOX", "commit": sha, "startedAt": now.isoformat(), "endedAt": now.isoformat(),
           "result": "NOT RUN", "counts": {"pass": 0, "fail": 0, "skipped": 0, "notRun": len(steps)},
           "steps": steps}
    folder = os.path.join(here, "runs", jid, run_id)
    os.makedirs(folder, exist_ok=True)
    with open(os.path.join(folder, "results.yaml"), "w") as f:
        yaml.safe_dump(out, f, sort_keys=False)
    print(f"{jid}: {len(steps)} steps NOT RUN; {todo} checks still have a TODO or empty command")
    print("wrote", os.path.relpath(os.path.join(folder, "results.yaml"), os.getcwd()))
    return 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
