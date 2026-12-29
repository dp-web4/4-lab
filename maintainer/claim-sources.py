#!/usr/bin/env python3
"""Commits to the public files each headline claim rests on, since this track last read them.

  python3 maintainer/claim-sources.py                   list claims whose sources moved
  python3 maintainer/claim-sources.py --read arc-score  record that the claim's sources were read to their current commit

Why (2026-12-29): the ARC-AGI-3 page quoted a best later score of 0.14 for seven weeks while the lab's own public annex
listed 31.82, and it never mentioned that the April scorecard was a replay. cited-issues.py follows issues and PRs the
notebook cites; nothing followed files. The claims, repos and paths are in claim-sources.json.

Limits: it only watches paths somebody listed, so a new relevant repo is still invisible until it is added. It reads
origin/main after a fetch; a repo that cannot be fetched is reported, never treated as unchanged. Outside threads (such
as the ARC Prize pull request) are not watched. Record a read only after reading the changed files, and check the commit it prints:
another process may have fetched since your listing.
"""
import json, pathlib, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent.parent
STATE = ROOT / "maintainer" / "claim-sources.json"


def git(repo, *args, timeout=45):
    return subprocess.run(["git", "-C", str(ROOT.parent / repo), *args], capture_output=True, text=True, timeout=timeout)


def fetch(repo):
    try:
        p = git(repo, "fetch", "-q", "origin", "main")
        return repo, "" if p.returncode == 0 else (p.stderr.strip() or "fetch failed")[:160]
    except (subprocess.TimeoutExpired, OSError) as e:
        return repo, str(e)[:160]


def main():
    data = json.loads(STATE.read_text())
    claims = data["claims"]
    mark = sys.argv[2:] if sys.argv[1:2] == ["--read"] else []
    if sys.argv[1:] and not mark:
        sys.exit(__doc__)
    unknown = [m for m in mark if m not in claims]
    if unknown:
        sys.exit(f"unknown claim(s): {', '.join(unknown)}; known: {', '.join(claims)}")
    repos = sorted({s["repo"] for c in claims.values() for s in c["sources"]})
    with ThreadPoolExecutor(8) as pool:
        # --read does not fetch: it records what the last listing showed, not a commit that landed since
        errors = {r: "" for r in repos} if mark else dict(pool.map(fetch, repos))
    failed = moved = 0
    for name, claim in claims.items():
        for s in claim["sources"]:
            where = f"{s['repo']}: {', '.join(s['paths'])}"
            if errors[s["repo"]]:
                failed += 1
                print(f"NOT CHECKED  {name}  {where}  ({errors[s['repo']]})")
                continue
            missing = [p for p in s["paths"] if not git(s["repo"], "ls-tree", "origin/main", "--", p).stdout]
            if missing:
                moved += 1
                print(f"GONE  {name}  {s['repo']}: {', '.join(missing)} is not on main")
            if name in mark:
                if missing:
                    failed += 1  # fix the path in claim-sources.json first
                    continue
                s["read"] = git(s["repo"], "rev-parse", "origin/main").stdout.strip()
                print(f"{name}  {s['repo']} read to {s['read'][:9]}")
                continue
            if not s.get("read"):
                moved += 1
                print(f"NEVER READ  {name}  {where}")
                continue
            log = git(s["repo"], "log", "--format=%h %cs %s", f"{s['read']}..origin/main", "--", *s["paths"])
            if log.returncode:
                failed += 1
                print(f"NOT CHECKED  {name}  {where}  ({log.stderr.strip()[:160]})")
            elif log.stdout.strip():
                moved += 1
                print(f"MOVED  {name}  ({claim['page']})  {where}")
                print("".join(f"    {l[:150]}\n" for l in log.stdout.splitlines()[:8]), end="")
    if mark and not failed:
        STATE.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
        print(f"recorded: {', '.join(mark)}")
    print(f"claim-sources: {len(claims)} claims, {moved} source(s) to read, {failed} not checked")
    sys.exit(1 if failed else 0)


main()
