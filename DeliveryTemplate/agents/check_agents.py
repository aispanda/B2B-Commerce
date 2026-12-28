#!/usr/bin/env python3
"""Check roles.yaml and skills/ against pipeline.yaml. Exit 1 on any FAIL.

Usage: uv run --with pyyaml python3 DeliveryTemplate/agents/check_agents.py
"""
import pathlib, re, sys
import yaml

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
FAILS = []
LEVELS = {"medium", "high", "frontier"}
LABEL = re.compile(r"^Agentic IDE [A-F]( (or|then) Agentic IDE [A-F]| or [A-F])?$")
_PARTS = (("g", "pt"), ("cl", "aude"), ("gem", "ini"), ("deep", "seek"), ("lla", "ma"), ("mis", "tral"), ("q", "wen"),
          ("son", "net"), ("op", "us"), ("hai", "ku"), ("as", "tra"), ("glim", "mer"), ("open", "code"))
BANNED = re.compile(r"\b(" + "|".join("".join(x) for x in _PARTS) + r")\b", re.I)


def fail(m):
    FAILS.append(m)
    print("FAIL:", m)


roles = yaml.safe_load((HERE / "roles.yaml").read_text(encoding="utf-8"))
pipe = yaml.safe_load((ROOT / "pipeline.yaml").read_text(encoding="utf-8"))
stage_ids = {s["id"] for s in pipe["stages"]}
skill_dir = ROOT / "skills"
skills = {p.parent.name: p for p in skill_dir.glob("*/SKILL.md")}

if not (ROOT / roles["sharedRules"]).is_file():
    fail(f"sharedRules {roles['sharedRules']} missing")

MODES = {"primary", "subagent"}
REVIEW_STAGES = {f"S{i}" for i in range(1, 11)}
LETTERS = re.compile(r"\b([A-F])\b")


def letters(label):
    return set(LETTERS.findall(str(label).replace("Agentic IDE", "")))


ids, covered, reviewed, used, by_id = set(), set(), set(), set(), {}
for r in roles["roles"]:
    rid = r.get("id")
    by_id[rid] = r
    for k in ("id", "title", "label", "level", "mode", "stages", "skills", "tools", "inputs", "outputs", "never"):
        if not r.get(k):
            fail(f"role {rid}: {k} empty")
    if rid in ids:
        fail(f"role {rid}: duplicate id")
    ids.add(rid)
    if not LABEL.match(str(r.get("label", ""))):
        fail(f"role {rid}: label must use Agentic IDE A to F")
    parts = str(r.get("level", "")).split(" then ")
    if not parts or any(x.strip() not in LEVELS for x in parts):
        fail(f"role {rid}: level must be medium, high or frontier (or 'x then y')")
    if r.get("mode") not in MODES:
        fail(f"role {rid}: mode must be primary or subagent")
    for s in r.get("stages", []):
        if s not in stage_ids:
            fail(f"role {rid}: stage {s} not in pipeline.yaml")
        if rid == "reviewer":
            reviewed.add(s)
        else:
            covered.add(s)
    for s in r.get("skills", []):
        used.add(s)
        if s not in skills:
            fail(f"role {rid}: skill {s} has no skills/{s}/SKILL.md")

for s in sorted(stage_ids - covered):
    fail(f"stage {s} has no executing role (reviewer does not count)")
for s in sorted(REVIEW_STAGES - reviewed):
    fail(f"stage {s} has no reviewer")

# Independence: who checks must not share a label with who made it.
PAIRS = [("unit-tester", "builder"), ("e2e-tester", "builder"), ("reviewer", "author"),
         ("reviewer", "spec-author"), ("unit-tester", "escalation"), ("e2e-tester", "escalation")]
for checker, maker in PAIRS:
    if checker in by_id and maker in by_id:
        shared = letters(by_id[checker]["label"]) & letters(by_id[maker]["label"])
        if shared:
            fail(f"{checker} shares label {sorted(shared)} with {maker}")
    else:
        fail(f"required roles {checker} and {maker} must both exist")
for rid in ("unit-tester", "e2e-tester"):
    if rid in by_id and not by_id[rid].get("fresh"):
        fail(f"role {rid}: fresh must be true")
# Fixed ownership from pipeline.yaml.
OWNER = {"S9": "spec-author", "S10": "spec-author", "S11": "orch"}
for s, rid in OWNER.items():
    if rid in by_id and s not in by_id[rid].get("stages", []):
        fail(f"stage {s} must list role {rid}")

for name, p in sorted(skills.items()):
    text = p.read_text(encoding="utf-8")
    m = re.match(r"^---\nname: (.+)\ndescription: (.+)\n---\n", text)
    if not m:
        fail(f"skills/{name}: frontmatter must be name then description")
    elif m.group(1).strip() != name:
        fail(f"skills/{name}: name {m.group(1)} does not match folder")
    if len(text) > 6000:
        fail(f"skills/{name}: over 6000 characters; keep skills small for medium models")
    if name not in used:
        fail(f"skills/{name}: not used by any role")

for p in list(skill_dir.rglob("*.md")) + [HERE / "roles.yaml"]:
    for i, line in enumerate(p.read_text(encoding="utf-8").splitlines(), 1):
        if BANNED.search(line):
            fail(f"{p.relative_to(ROOT)}:{i}: model or vendor assistant name")

print("RESULT:", "FAIL" if FAILS else "PASS", f"({len(skills)} skills, {len(ids)} roles)")
sys.exit(1 if FAILS else 0)
