#!/usr/bin/env python3
"""List open upstream issues and PRs the notebook cites that have moved since this track last read them.

  python3 maintainer/cited-issues.py              open + cited, updated after the recorded read (or never recorded)
  python3 maintainer/cited-issues.py --uncited    open SAGE issues the notebook never cites
  python3 maintainer/cited-issues.py --read SAGE#132 web4#1060
                                                  record that these were read to the end, as of now

Why (2026-12-15): SAGE #132 was open for 86 days, held the cases against a conclusion on /notebook/principles,
and was never cited. #822 was cited and read only to 2026-11-25. "updatedAt" also moves for label or title edits.
Record a read only for a thread read to its last comment. The state file starts almost empty on purpose: an
issue with no entry has no recorded read.
"""
import datetime, json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
STATE = ROOT / "maintainer" / "cited-issues-read.json"
REPOS = ("SAGE", "hestia", "web4")


def open_items(repo):
    items = {}
    for kind in ("issue", "pr"):
        p = subprocess.run(["gh", kind, "list", "-R", f"dp-web4/{repo}", "--state", "open", "--limit", "500",
                            "--json", "number,title,updatedAt"], capture_output=True, text=True, check=True)
        for x in json.loads(p.stdout):
            items[x["number"]] = (kind, x["title"], x["updatedAt"])
    return items


def cited():
    text = " ".join(p.read_text() for p in (ROOT / "src/app/notebook").rglob("page.tsx"))
    named = {r: {int(n) for n in re.findall(rf"\b{r}(?: PR| issue| PRs)? #(\d+)", text, re.I)} for r in REPOS}
    bare = {int(n) for n in re.findall(r"#(\d{2,4})\b", text)}  # "#822" alone: match any repo, over-reports
    return named, bare


def main(argv):
    state = json.loads(STATE.read_text()) if STATE.exists() else {}
    if argv[:1] == ["--read"]:
        now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        for ref in argv[1:]:
            assert re.fullmatch(r"(SAGE|hestia|web4)#\d+", ref), ref
            state[ref] = now
        STATE.write_text(json.dumps(state, indent=1, sort_keys=True) + "\n")
        return
    named, bare = cited()
    for repo in REPOS:
        items = open_items(repo)
        if argv == ["--uncited"]:
            if repo == "SAGE":
                for n in sorted(set(items) - named[repo] - bare, reverse=True):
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
