#!/usr/bin/env python3
"""Every internal link with a #fragment must land on an element with that id.

Added 2026-12-10, when /notebook/raising was split into three pages. A text rewrite moved 38 written
links to the right page, but the treatment-ledger tables build their links from data ("#" + anchor),
and 25 of those pointed at anchors that had moved to another page. A browser does not complain about a
missing fragment; it opens the top of the page. So this reads the built HTML (build first): for each
href="<path>#<id>" (or "#<id>") on a site page, the target page must exist and carry id="<id>".
External links are skipped. Exit 0 = all resolve, 1 = a broken anchor.

Since 2026-12-11 it also reads pointers written as text. The visitor track found about a dozen prose
pointers ("see /notebook/raising") citing sections the 12-10 split had moved to a sub-page: every
hyperlinked anchor had moved correctly, and no checker read the prose. Glossary rows are plain strings,
so they cannot hold a link; they now point with "/notebook/<page>#<id>" in the text, and any such
path-with-fragment in a page's rendered text is checked the same way. A bare "/notebook/raising" with no
fragment is still unchecked: a page-level pointer says nothing about which section it cites.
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
def visible_text(page):
    page = re.sub(r"<script\b.*?</script>|<style\b.*?</style>", " ", page, flags=re.S)
    return html.unescape(re.sub(r"<[^>]+>", " ", page))


t = 0
for route, s in sorted(pages.items()):
    for m in re.finditer(r"(?<![\w/.:])(/notebook(?:/[a-z0-9-]+)*)#([a-z0-9][a-z0-9-]*)", visible_text(s)):
        target, frag = m.group(1), m.group(2)
        t += 1
        if target not in ids:
            broken.append(f"  {route}: text points to {target}#{frag}, and {target} is not a built page")
        elif frag not in ids[target]:
            broken.append(f"  {route}: text points to {target}#{frag}, and {target} has no id=\"{frag}\"")
if broken:
    print(f"check-anchors: FAIL, {len(broken)} of {n} linked and {t} text anchors do not resolve:")
    print("\n".join(broken))
    sys.exit(1)
print(f"check-anchors: {n} internal anchor links and {t} text anchor pointers across {len(pages)} pages, all resolve")
