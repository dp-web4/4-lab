#!/usr/bin/env python3
"""The page sizes public/llms.txt states must match the built pages.

Added 2026-12-11. llms.txt tells fetch-based readers how long each notebook page is, because one fetch
returns about 40,000 characters verbatim and summarizes the rest. On 2026-12-11 the visitor track found
those figures stale: Autonomy had grown to 40,072 characters while llms.txt said it was "about 38,700,
under that cut", so its list of pages over the cut was one short, and three other figures were 3-10% low.
check-block-length.py had printed a page warning for Autonomy on the 12-10 build. Nobody read it.
A warning that prints every run is not read; a figure that ages silently is the same defect as a
caveat nobody tests. So this fails instead.

Two checks, against the built HTML (build first), measured the way check-block-length.py measures a page
(the text inside <main>):
1. Every "[Name](/notebook/...)" line that says "about N characters" must be within TOLERANCE of the
   built size. Re-measure and re-date the line when it fails.
2. The sentence naming the pages over the cut ("... pages (A, B, ...) exceed what some fetch tools
   return") must name exactly the notebook pages over FETCH characters.
Exit 0 = ok, 1 = a stated figure is stale.
"""
import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BUILT = ROOT / ".next" / "server" / "app"
LLMS = ROOT / "public" / "llms.txt"
TOLERANCE = 0.05  # "about" covers 5%
FETCH = 40000

if not (BUILT / "notebook").is_dir():
    print("check-llms-sizes: no build under .next/server/app/notebook; skipped")
    sys.exit(0)


def page_len(route):
    p = BUILT / (route.strip("/") + ".html")
    if not p.exists():
        return None
    s = p.read_text(errors="replace")
    m = re.search(r"<main\b.*?</main>", s, re.S)
    s = m.group(0) if m else s
    s = re.sub(r"<script\b.*?</script>", " ", s, flags=re.S)
    s = re.sub(r"<[^>]+>", "", s)
    return len(re.sub(r"\s+", " ", html.unescape(s)).strip())


text = LLMS.read_text()
names, fails = {}, []
for m in re.finditer(r"^- \[([^\]]+)\]\((/notebook[a-z0-9/-]*)\)(.*)$", text, re.M):
    name, route, rest = m.group(1), m.group(2), m.group(3)
    names[name] = route
    stated = re.search(r"about ([\d,]+) characters", rest)
    if not stated:
        continue
    n, built = int(stated.group(1).replace(",", "")), page_len(route)
    if built is None:
        fails.append(f"  {name}: {route} is not a built page")
        continue
    off = abs(built - n) / built
    status = "ok  " if off <= TOLERANCE else "FAIL"
    print(f"{status}  {name:<24} stated about {n:>7,}  built {built:>7,}  ({off:.0%} off)")
    if off > TOLERANCE:
        fails.append(f"  {name}: llms.txt says about {n:,} characters; the build has {built:,}. Re-measure and re-date.")

over = sorted(n for n, r in names.items() if (page_len(r) or 0) > FETCH)
m = re.search(r"pages \(([^)]+)\) exceed what some fetch tools return", text)
listed = sorted(x.strip() for x in m.group(1).split(",")) if m else []
if listed != over:
    fails.append(f"  the over-the-cut list names {listed}; pages over {FETCH:,} in the build are {over}")
else:
    print(f"ok    over-the-cut list matches the build: {', '.join(over)}")

if fails:
    print("check-llms-sizes: FAIL, llms.txt has stale size statements:")
    print("\n".join(fails))
    sys.exit(1)
print("check-llms-sizes: every stated size is within 5% of the build")
