#!/usr/bin/env python3
"""Check an end to end journey script against journey-steps.csv and the story build specs.
Usage: python3 check_e2e.py e2e/JRN-01.yaml [path/to/data/source]"""
import sys, csv, os, yaml

def main(path, src=None):
    here = os.path.dirname(os.path.abspath(__file__))
    src = src or os.path.join(here, "..", "data", "source")
    specs = os.path.join(here, "build-specs")
    errors, warnings = [], []
    d = yaml.safe_load(open(path))
    jid = d.get("journeyId")
    journeys = {r["id"]: r for r in csv.DictReader(open(os.path.join(src, "journeys.csv")))}
    if jid not in journeys:
        errors.append(f"journeyId {jid} not in journeys.csv")
    want = [r for r in csv.DictReader(open(os.path.join(src, "journey-steps.csv"))) if r["journeyId"] == jid]
    got = d.get("steps") or []
    if len(want) != len(got):
        errors.append(f"steps: {len(got)} in script, {len(want)} in journey-steps.csv")
    for w, g in zip(want, got):
        for k in ("stepNo", "storyId", "acId"):
            if str(g.get(k)) != w[k]:
                errors.append(f"step {w['stepNo']}: {k} is {g.get(k)}, journey-steps.csv has {w[k]}")
    users = {}
    for u in d.get("users") or []:
        sp = os.path.join(specs, f"{u['fromStory']}.yaml")
        if not os.path.exists(sp):
            errors.append(f"user {u['alias']}: no spec {u['fromStory']}")
            continue
        aliases = {x["alias"] for x in (yaml.safe_load(open(sp)).get("testData") or {}).get("users") or []}
        if u["alias"] not in aliases:
            errors.append(f"user {u['alias']} not in {u['fromStory']} testData.users")
        users[u["alias"]] = u
    built = set()
    setup_provides = (d.get("setup") or {}).get("provides") or []
    if not isinstance(setup_provides, list) or not all(isinstance(k, str) and k for k in setup_provides):
        errors.append("setup.provides must be a list of state key names")
        setup_provides = []
    carried = set(setup_provides)
    step_uses = [set(g.get("uses") or []) for g in got]
    for k in setup_provides:
        if not any(k in u for u in step_uses):
            warnings.append(f"setup.provides {k} is not used by any step")
    prereq = set(d.get("prerequisiteStories") or [])
    for i, g in enumerate(got):
        n, story, ac = g.get("stepNo"), g.get("storyId"), g.get("acId")
        sp = os.path.join(specs, f"{story}.yaml")
        if not os.path.exists(sp):
            errors.append(f"step {n}: no spec {story}")
            continue
        spec = yaml.safe_load(open(sp))
        checks = [c for c in spec.get("checks") or [] if c.get("acId") == ac]
        if not checks:
            errors.append(f"step {n}: {story} spec has no check for {ac}")
        actor = g.get("actor")
        if actor not in users:
            errors.append(f"step {n}: actor {actor} not in users")
        for c in checks:
            if c.get("asUser") and c["asUser"] not in users:
                errors.append(f"step {n}: check runs as {c['asUser']}, not in users")
        for k in g.get("uses") or []:
            if k not in carried:
                errors.append(f"step {n}: uses {k} that no earlier step carries or setup.provides lists")
        for k in g.get("carries") or []:
            if not any(k in u for u in step_uses[i + 1:]):
                warnings.append(f"step {n}: carries {k} that no later step uses")
        carried.update(g.get("carries") or [])
        for dep in spec.get("dependsOn") or []:
            if dep not in built and dep != story and dep not in prereq:
                warnings.append(f"step {n}: {story} depends on {dep}, not built earlier and not in prerequisiteStories")
        built.add(story)
        if not g.get("evidence"):
            warnings.append(f"step {n}: no evidence named")
    for p in prereq:
        if not os.path.exists(os.path.join(specs, f"{p}.yaml")):
            errors.append(f"prerequisiteStories: no spec {p}")
    for e in errors: print("ERROR:", e)
    for w in warnings: print("WARN:", w)
    print(f"{os.path.basename(path)}: {len(errors)} errors, {len(warnings)} warnings")
    return 1 if errors else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None))
