#!/usr/bin/env python3
"""Check a build spec YAML against the template rules. Usage: check_spec.py SPEC [STORIES_DIR]"""
import sys, csv, os, yaml

REQ = ["specVersion","profile","storyId","capabilityIds","title","status","requires","dependsOn",
       "devDocs","components","testData","steps","checks","knownPitfalls","openQuestions"]
SHARED = ["target","preflight","escalation","outsideWrites","runLog","commonDevDocs"]
TOOLS = {"mcp","cli","browser"}

def main(path, src=None):
    s = yaml.safe_load(open(path)); errs, warns = [], []
    for k in REQ:
        if k not in s: errs.append(f"missing key {k}")
    for k in SHARED:
        if k in s: errs.append(f"{k} belongs in the build profile, not the spec")
    prof = os.path.join(os.path.dirname(os.path.abspath(path)), s.get("profile","")) if s.get("profile") else None
    if prof and not os.path.exists(prof):
        prof = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(path))), s["profile"])
    pdocs = []
    if not prof or not os.path.exists(prof): errs.append("profile file not found")
    else:
        p = yaml.safe_load(open(prof))
        if p.get("outsideWrites") != "none": errs.append("profile outsideWrites must be none")
        if not p.get("preflight"): errs.append("profile preflight empty")
        pdocs = [{"sourceId": d.get("sourceId")} for d in p.get("commonDevDocs") or []]
    for c in s.get("components") or []:
        if c.get("tool") not in TOOLS: errs.append(f"{c.get('id')}: bad tool")
        if not c.get("apiName"): errs.append(f"{c.get('id')}: apiName empty (use TODO)")
    for st in s.get("steps") or []:
        if st.get("tool") not in TOOLS: errs.append(f"{st.get('id')}: bad tool")
        if not st.get("expect"): errs.append(f"{st.get('id')}: expect empty")
        if st.get("tool") == "browser" and not st.get("asUser"): errs.append(f"{st.get('id')}: browser step needs asUser")
    known = {}
    if src:
        known = {r["id"]: r["url"] for r in csv.DictReader(open(os.path.join(src,"sources.csv")))}
        for d in s.get("devDocs") or []:
            sid = d.get("sourceId")
            if sid not in known: errs.append(f"devDocs {sid} not in sources.csv")
        for c in s.get("components") or []:
            for sid in c.get("sourceIds") or []:
                if sid not in known: errs.append(f"{c.get('id')}: sourceId {sid} not in sources.csv (one id per list item)")
        if not any("developer.salesforce.com" in known.get(d.get("sourceId"),"") for d in (s.get("devDocs") or []) + pdocs):
            warns.append("no developer.salesforce.com source in devDocs")
    checked = set()
    for ch in s.get("checks") or []:
        checked.add(ch.get("acId"))
        if ch.get("tool") not in TOOLS: errs.append(f"{ch.get('acId')}: bad tool")
        if not ch.get("expect"): errs.append(f"{ch.get('acId')}: expect empty")
        if ch.get("tool") == "browser" and not ch.get("asUser"): errs.append(f"{ch.get('acId')}: browser check needs asUser")
    skipped = set()
    for acc in s.get("acceptance") or []:
        if acc.get("mode") == "skip":
            if not acc.get("acId"): errs.append("acceptance skip missing acId")
            if not str(acc.get("reason") or "").strip(): errs.append(f"{acc.get('acId')}: skip needs reason")
            skipped.add(acc.get("acId"))
        else:
            errs.append(f"{acc.get('acId')}: acceptance mode must be skip")
    ac_ids = None
    if src:
        acs = [r["id"] for r in csv.DictReader(open(os.path.join(src,"acceptance-criteria.csv"))) if r["storyId"] == s.get("storyId")]
        ac_ids = set(acs)
        for a in acs:
            if a not in checked and a not in skipped: errs.append(f"no check for {a}")
        for a in checked - set(acs): errs.append(f"check for unknown AC {a}")
        for a in skipped - set(acs): errs.append(f"skip for unknown AC {a}")
    else:
        ac_ids = {a for a in checked | skipped if a}

    quotes = s.get("sourceQuotes")
    if quotes is None:
        quotes = []
    elif not isinstance(quotes, list):
        errs.append("sourceQuotes must be a list")
        quotes = []
    quoted = set()
    for q in quotes:
        if not isinstance(q, dict):
            errs.append("sourceQuotes entry must be a mapping")
            continue
        aid = q.get("acId")
        quoted.add(aid)
        if not aid or aid not in ac_ids:
            errs.append(f"sourceQuotes {aid or '<empty>'}: unknown AC")
        sid = q.get("sourceId")
        if src and sid not in known:
            errs.append(f"sourceQuotes {aid}: sourceId {sid} not in sources.csv")
        if not str(q.get("section") or "").strip():
            errs.append(f"sourceQuotes {aid}: section empty")
        quote = str(q.get("quote") or "")
        if not quote.strip():
            errs.append(f"sourceQuotes {aid}: quote empty")
        if len(quote) > 300:
            errs.append(f"sourceQuotes {aid}: quote over 300 characters")
    story_id = str(s.get("storyId") or "")
    questions = [str(q) for q in (s.get("openQuestions") or [])]
    def names_gap(aid):
        for q in questions:
            low = q.lower()
            if aid in q:
                return True
            if story_id and story_id in q and ("quote" in low or "source" in low):
                return True
        return False
    for aid in sorted(a for a in checked if a):
        if aid not in quoted and not names_gap(aid):
            errs.append(f"no sourceQuotes for {aid} and no openQuestions gap line")
    text = open(path).read()
    todos = text.count("TODO")
    if todos and not s.get("openQuestions"): errs.append(f"{todos} TODO but openQuestions empty")
    for w in warns: print("WARN", w)
    for e in errs: print("ERROR", e)
    print(f"{path}: {len(errs)} errors, {len(warns)} warnings, {todos} TODO")
    return 1 if errs else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None))
