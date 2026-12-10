#!/usr/bin/env python3
"""Every internal link with a #fragment must land on an element with that id.

Added 2026-12-10, when /notebook/raising was split into three pages. A text rewrite moved 38 written
links to the right page, but the treatment-ledger tables build their links from data ("#" + anchor),
and 25 of those pointed at anchors that had moved to another page. A browser does not complain about a
missing fragment; it opens the top of the page. So this reads the built HTML (build first): for each
href="<path>#<id>" (or "#<id>") on a site page, the target page must exist and carry id="<id>".
External links are skipped. Exit 0 = all resolve, 1 = a broken anchor.
"""
import html
import pathlib
import re
import sys

BUILT = pathlib.Path(__file__).resolve().parent.parent / ".next" / "server" / "app"
if not BUILT.is_dir():
    print("check-anchors: no build under .next/server/app; skipped")
    sys.exit(0)

pages = {}
for p in BUILT.rglob("*.html"):
    if "_not-found" in p.name:
        continue
    route = "/" + p.relative_to(BUILT).with_suffix("").as_posix()
    pages["/" if route == "/index" else route] = p.read_text(errors="replace")
ids = {r: set(re.findall(r'\bid="([^"]+)"', s)) for r, s in pages.items()}

broken, n = [], 0
for route, s in sorted(pages.items()):
    for m in re.finditer(r'href="([^"]*)#([^"]+)"', s):
        path, frag = html.unescape(m.group(1)), html.unescape(m.group(2))
        if re.match(r"[a-z]+:", path):
            continue
        target = path.rstrip("/") or route
        n += 1
        if target not in ids:
            broken.append(f"  {route}: links to {target}#{frag}, and {target} is not a built page")
        elif frag not in ids[target]:
            broken.append(f"  {route}: links to {target}#{frag}, and {target} has no id=\"{frag}\"")
if broken:
    print(f"check-anchors: FAIL, {len(broken)} of {n} internal anchor links do not resolve:")
    print("\n".join(broken))
    sys.exit(1)
print(f"check-anchors: {n} internal anchor links across {len(pages)} pages, all resolve")
