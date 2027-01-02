#!/usr/bin/env python3
"""List open upstream issues and PRs the notebook cites that have moved since this track last read them.

  python3 maintainer/cited-issues.py              open + cited, updated after the recorded read (or never recorded)
  python3 maintainer/cited-issues.py --uncited    open SAGE issues the notebook never cites, and open Hestia issues
                                                  that mention a being (from 2027-01-02)
  python3 maintainer/cited-issues.py --stale      sentences that call an upstream item open when it is closed or merged
  python3 maintainer/cited-issues.py --read SAGE#132 web4#1060
                                                  record that these were read to the end, as of now

Why (2026-12-15): SAGE #132 was open for 86 days, held the cases against a conclusion on /notebook/principles,
and was never cited. #822 was cited and read only to 2026-11-25. "updatedAt" also moves for label or title edits.
Record a read only for a thread read to its last comment. The state file starts almost empty on purpose: an
issue with no entry has no recorded read.

--stale (2026-12-22): on that day the Hestia card and two other pages still called five closed items open. It
matches "#N (... open" and "#N, open" within 60 characters, so it over-reports dated history ("opened", "open on
12-04") and misses an "open" further away. Read each hit; it is a list to check, not a verdict.

Hestia in --uncited (2027-01-02): hestia #1826, a being's attempts to restart its own gate, was open for 26 days and
missing from the notebook. This list read SAGE only. Word match, issues only: a report that never says "being" is missed.
"""
import datetime, json, pathlib, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent.parent
STATE = ROOT / "maintainer" / "cited-issues-read.json"
REPOS = ("SAGE", "hestia", "web4")


def open_items(repo):
    items = {}
    for kind in ("issue", "pr"):
        p = subprocess.run(["gh", kind, "list", "-R", f"dp-web4/{repo}", "--state", "open", "--limit", "500",
                            "--json", "number,title,updatedAt" + (",body" if repo == "hestia" and kind == "issue" else "")], capture_output=True, text=True, check=True)
        for x in json.loads(p.stdout):
            about_being = bool(re.search(r"\b(?:a|the|one|each|every|same|this|SAGE) being\b|\bbeings\b|-being\b", x["title"] + " " + x.get("body", "")))
            items[x["number"]] = (kind, x["title"], x["updatedAt"], about_being)
    return items


def cited():
    text = " ".join(p.read_text() for p in (ROOT / "src/app/notebook").rglob("page.tsx"))
    named = {r: {int(n) for n in re.findall(rf"\b{r}(?: PR| issue| PRs)? #(\d+)", text, re.I)} for r in REPOS}
    bare = {int(n) for n in re.findall(r"#(\d{2,4})\b", text)}  # "#822" alone: match any repo, over-reports
    return named, bare


def closed_items(arg):
    repo, kind = arg
    p = subprocess.run(["gh", kind, "list", "-R", f"dp-web4/{repo}", "--state", "closed", "--limit", "3000",
                        "--json", "number,state,closedAt"], capture_output=True, text=True, check=True)
    return {(repo, x["number"]): (x["state"], x["closedAt"][:10]) for x in json.loads(p.stdout)}


def stale():
    closed = {}
    with ThreadPoolExecutor(6) as ex:
        for d in ex.map(closed_items, [(r, k) for r in REPOS for k in ("issue", "pr")]):
            closed.update(d)
    for p in sorted((ROOT / "src/app/notebook").rglob("page.tsx")):
        text = p.read_text()
        for m in re.finditer(r"#(\d{2,4})\b(?=[^#]{0,60}?\b(?:open|unmerged|pending)\b)", text):
            before = re.findall(r"\b(SAGE|hestia|web4)\b", text[max(0, m.start() - 200):m.start()], re.I)
            names = [r for r in REPOS if before and r.lower() == before[-1].lower()] or list(REPOS)
            for r in names:
                hit = closed.get((r, int(m.group(1))))
                if hit:
                    line = text.count("\n", 0, m.start()) + 1
                    ctx = " ".join(text[max(0, m.start() - 40):m.end() + 70].split())
                    print(f"{p.parent.name}:{line}  {r}#{m.group(1)} {hit[0]} {hit[1]}  ...{ctx}")


def main(argv):
    if argv == ["--stale"]:
        return stale()
    state = json.loads(STATE.read_text()) if STATE.exists() else {}
    if argv[:1] == ["--read"]:
        now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        for ref in argv[1:]:
            assert re.fullmatch(r"(SAGE|hestia|web4)#\d+", ref), ref
            state[ref] = now
        STATE.write_text(json.dumps(state, indent=1, sort_keys=True) + "\n")
        return
    named, bare = cited()
    with ThreadPoolExecutor(3) as ex:
        fetched = dict(zip(REPOS, ex.map(open_items, REPOS)))
    for repo in REPOS:
        items = fetched[repo]
        if argv == ["--uncited"]:
            if repo != "web4":
                for n in sorted(set(items) - named[repo] - (bare if repo == "SAGE" else set()), reverse=True):
                    if repo == "hestia" and not items[n][3]:
                        continue
                    print(f"uncited  {repo}#{n}  {items[n][0]}  {items[n][2][:10]}  {items[n][1][:110]}")
            continue
        hits = [n for n in items if n in named[repo] or (repo == "SAGE" and n in bare)]
        for n in sorted(hits, key=lambda n: items[n][2], reverse=True):
            seen = state.get(f"{repo}#{n}")
            if seen is None or items[n][2] > seen:
                print(f"{'moved' if seen else 'no read'}  {repo}#{n}  {items[n][0]}  updated {items[n][2][:16]}"
                      f"  read {seen[:16] if seen else '-'}  {items[n][1][:90]}")


if __name__ == "__main__":
    main(sys.argv[1:])
