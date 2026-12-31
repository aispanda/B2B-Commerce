#!/usr/bin/env python3
"""Check a build spec YAML against the template rules. Usage: check_spec.py SPEC [STORIES_DIR]"""
import sys, csv, os, re, yaml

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
        known = {r["id"]: r["url"] for r in csv.DictReader(open(os.path.join(src,"docsources.csv")))}
        for d in s.get("devDocs") or []:
            sid = d.get("sourceId")
            if sid not in known: errs.append(f"devDocs {sid} not in docsources.csv")
        for c in s.get("components") or []:
            for sid in c.get("sourceIds") or []:
                if sid not in known: errs.append(f"{c.get('id')}: sourceId {sid} not in docsources.csv (one id per list item)")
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
            errs.append(f"sourceQuotes {aid}: sourceId {sid} not in docsources.csv")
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
    for w in warns: print(format_finding(path, "WARNING", w))
    for e in errs: print(format_finding(path, "ERROR", e))
    print(f"{path}: {len(errs)} errors, {len(warns)} warnings, {todos} TODO")
    return 1 if errs else 0

def classify_spec_finding(text):
    rules = [
        ("missing key ", "missing_key", "Add the required key to the spec.", None, None),
        ("belongs in the build profile", "shared_key_in_spec", "Remove shared keys from the spec and keep them in the build profile.", None, None),
        ("profile file not found", "missing_profile", "Point the profile field at an existing build profile.", "profile", None),
        ("profile outsideWrites must be none", "invalid_profile_outside_writes", "Set outsideWrites to none in the build profile.", "profile", None),
        ("profile preflight empty", "empty_profile_preflight", "Add a preflight note to the build profile.", "profile", None),
        ("bad tool", "invalid_tool", "Use tool mcp, cli or browser.", None, None),
        ("apiName empty", "empty_api_name", "Add the component apiName or TODO.", None, None),
        ("expect empty", "empty_expect", "Add the expected result.", None, None),
        ("needs asUser", "missing_browser_user", "Add asUser to the browser step or check.", None, None),
        ("not in docsources.csv", "unknown_source", "Add the source to docsources.csv or fix the id.", None, None),
        ("no developer.salesforce.com source in devDocs", "missing_developer_source", "Add a developer.salesforce.com source to devDocs.", "devDocs", None),
        ("missing acId", "missing_ac_id", "Add the missing acId.", "acceptance", None),
        ("skip needs reason", "empty_skip_reason", "Add a reason for the skipped AC.", None, None),
        ("acceptance mode must be skip", "invalid_acceptance_mode", "Use mode skip for the acceptance entry.", None, None),
        ("no check for ", "missing_check", "Add a check for this AC.", None, None),
        ("check for unknown AC", "unknown_ac", "Use an AC that belongs to this story.", None, None),
        ("skip for unknown AC", "unknown_ac", "Use an AC that belongs to this story.", None, None),
        ("sourceQuotes must be a list", "invalid_source_quotes", "Make sourceQuotes a list of mappings.", "sourceQuotes", None),
        ("sourceQuotes entry must be a mapping", "invalid_source_quote_entry", "Make each sourceQuotes entry a mapping.", "sourceQuotes", None),
        ("no sourceQuotes for ", "missing_source_quotes", "Add a verified source quote for this AC or an openQuestions gap line.", None, None),
        ("sourceQuotes ", "invalid_source_quote", "Fix the sourceQuotes entry.", None, None),
        ("TODO but openQuestions empty", "todo_without_gap", "Add an openQuestions line for the remaining TODO.", None, None),
    ]
    for needle, code, fix, fixed_target, _ in rules:
        if needle in text:
            target_id = fixed_target
            if needle == "missing key ":
                target_id = "key." + text[len("missing key "):].strip()
            elif needle == "belongs in the build profile":
                target_id = text.split(" ", 1)[0]
            elif needle == "no check for ":
                target_id = text[len("no check for "):].strip()
            elif needle in ("check for unknown AC", "skip for unknown AC"):
                target_id = text.split()[-1]
            elif needle == "no developer.salesforce.com source in devDocs":
                target_id = "devDocs"
            elif needle == "TODO but openQuestions empty":
                target_id = "openQuestions"
            elif ":" in text:
                prefix = text.split(":", 1)[0].strip()
                if re.match(r"^(sourceQuotes|[A-Z][A-Za-z0-9-]*|[A-Z]-[0-9]+)$", prefix) or " " in prefix and prefix.startswith("sourceQuotes"):
                    target_id = prefix.replace("sourceQuotes ", "sourceQuotes:") if prefix.startswith("sourceQuotes") else prefix
            message = text
            if needle == "no sourceQuotes for ":
                m = re.search(r"US-\d+-AC-\d+", text)
                if m:
                    target_id = m.group(0)
                message = "no verified source quote or openQuestions gap line"
            elif needle == "no check for ":
                message = "no check for this acceptance criterion"
            elif needle in ("check for unknown AC", "skip for unknown AC"):
                message = "unknown acceptance criterion"
            elif needle in ("missing key ", "belongs in the build profile", "bad tool", "apiName empty", "expect empty", "needs asUser", "not in docsources.csv", "skip needs reason", "acceptance mode must be skip", "missing acId"):
                if ": " in text and needle not in ("missing key ",):
                    message = text.split(": ", 1)[1]
            return code, fix, target_id, message
    return "spec_finding", "Correct the reported build spec field.", None, text

def format_finding(path, severity, text):
    code, fix, target_id, message = classify_spec_finding(text)
    target = f"{path}:{target_id}" if target_id else path
    return f"{severity} {code} {target}: {message} | fix: {fix}"

if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None))
