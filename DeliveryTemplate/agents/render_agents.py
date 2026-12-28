#!/usr/bin/env python3
"""Write each role in roles.yaml as an agent file for each agentic IDE.

Usage: python3 DeliveryTemplate/agents/render_agents.py [--out DIR]
Writes DIR/mode-frontmatter/<id>.md (frontmatter: description, mode), DIR/name-frontmatter/<id>.md
(frontmatter: name, description) and DIR/AGENTS-roles.md (default DIR: agents/out).
Model names are never written; set them in local private config.
Frontmatter keys are kept minimal; check each tool's own docs before installing.
"""
import argparse, pathlib, sys
import yaml

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent


def body(r, shared):
    skills = "\n".join(f"- skills/{s}/SKILL.md" for s in r["skills"])
    lines = [
        f"# {r['title']} ({r['label']}, {r['level']})",
        "",
        f"Stages: {', '.join(r['stages'])}." + (" Start in a fresh session." if r.get("fresh") else ""),
        "",
        "Read first:",
        f"- {shared}",
        skills,
        "",
        "Tools: " + "; ".join(r["tools"]) + ".",
        "Inputs: " + "; ".join(r["inputs"]) + ".",
        "Outputs: " + "; ".join(r["outputs"]) + ".",
        "",
        "Never:",
        *[f"- {n}" for n in r["never"]],
        "",
    ]
    return "\n".join(lines)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(HERE / "out"))
    a = ap.parse_args()
    spec = yaml.safe_load((HERE / "roles.yaml").read_text(encoding="utf-8"))
    out = pathlib.Path(a.out)
    (out / "mode-frontmatter").mkdir(parents=True, exist_ok=True)
    (out / "name-frontmatter").mkdir(parents=True, exist_ok=True)
    combined = ["# Agent roles", "", "Generated from DeliveryTemplate/agents/roles.yaml. Do not edit by hand.", ""]
    for r in spec["roles"]:
        desc = f"{r['title']} for stages {', '.join(r['stages'])}. Uses {', '.join(r['skills'])}."
        b = body(r, spec["sharedRules"])
        (out / "mode-frontmatter" / f"{r['id']}.md").write_text(
            f"---\ndescription: {desc}\nmode: {r['mode']}\n---\n{b}", encoding="utf-8")
        (out / "name-frontmatter" / f"{r['id']}.md").write_text(
            f"---\nname: {r['id']}\ndescription: {desc}\n---\n{b}", encoding="utf-8")
        combined.append(b.replace("# ", "## ", 1))
    (out / "AGENTS-roles.md").write_text("\n".join(combined), encoding="utf-8")
    print(f"wrote {len(spec['roles'])} roles to {out}")


if __name__ == "__main__":
    sys.exit(main())
