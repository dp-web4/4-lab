#!/usr/bin/env python3
"""The site's own case rules, checked on the rendered notebook.

Added 2026-12-18 by the maintainer track. The glossary rules that capitalized Hestia is the daemon and
lowercase hestia is only its trust component (or the repository, named as one), and that the software
is "Hub" while lowercase "hub" is the source directory or a common noun. Both rules broke in new text
again and again: 2026-10-26 (about 8 uses), 2026-11-18 ("hub daemon" in a neighbouring row the day the
clause was written) and 2026-12-18 (7 uses on the ledger, written by seats who never saw the glossary).
Every break was found by the visitor track reading the page. A rule enforced by hand broke three times,
so it is a test now, like the withdrawn readings.

It flags only the forms that are unambiguously the daemon or the software: lowercase hestia followed by
a possessive, a daemon verb or a daemon appositive ("hestia, a system unit ...", added 2026-12-19
after one survived the first version), and "hub daemon". It reads the built HTML, so build first. A hit inside a
quotation is excused: upstream quotations keep their own case (the glossary says so). Exit 0 = ok, 1 = a hit.
"""
import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BUILT = ROOT / ".next" / "server" / "app" / "notebook"

RULES = [
    ("hestia-daemon-lowercase",
     re.compile(r"(?<![A-Za-z0-9_./:#-])hestia(?:'s|\u2019s| (?:became|becomes|answers|answered|refuses|refused|"
                r"allows|allowed|denies|denied|judges|judged|gates|gated|runs|ran|starts|started|is running|"
                r"as a system unit)|, (?:a|the|now a) (?:system unit|daemon|service|unit))(?![A-Za-z])"),
     "capitalize: lowercase hestia is the trust component only; the daemon is Hestia (glossary, hestia row)"),
    ("hub-daemon-lowercase",
     re.compile(r"(?<![A-Za-z0-9_./:#-])hub daemon"),
     "write Hub daemon: the software is Hub; lowercase hub is the source directory or a common noun (glossary, HUB row)"),
]


# Hits that the rule itself allows, each with the reason. Keep this list short and reviewed.
EXEMPT = [
    ("hestia-daemon-lowercase", re.compile(r"hestia's own internal field name"),
     "the field belongs to the trust component (glossary hestia row: 'Its internal field name governance-response')"),
]


def rendered_text(path):
    raw = path.read_text(errors="replace")
    m = re.search(r"<main[\s\S]*?</main>", raw)
    raw = m.group(0) if m else raw
    raw = re.sub(r"<(script|style)[\s\S]*?</\1>", " ", raw)
    raw = re.sub(r"<[^>]+>", "", raw)
    return re.sub(r"\s+", " ", html.unescape(raw))


def inside_quote(text, pos):
    before = text[max(0, pos - 400):pos]
    return before.count("\u201c") > before.count("\u201d") or before.count("'") % 2 == 1 and "'" in before[-120:]


pages = sorted(p for p in BUILT.glob("**/*.html") if "_not-found" not in p.name) if BUILT.is_dir() else []
if not pages:
    print("check-case-rules: no build under .next/server/app/notebook; skipped")
    sys.exit(0)

hits = 0
for p in pages:
    route = "/notebook/" + str(p.relative_to(BUILT).with_suffix("")).replace("index", "").rstrip("/")
    text = rendered_text(p)
    for name, rx, fix in RULES:
        for m in rx.finditer(text):
            if inside_quote(text, m.start()):
                continue
            ctx = text[max(0, m.start() - 80):m.end() + 80]
            if any(r == name and ex.search(ctx) for r, ex, _ in EXEMPT):
                continue
            hits += 1
            print(f"FAIL {name} {route}: ...{text[max(0, m.start() - 70):m.end() + 50]}...\n     {fix}")

print(f"check-case-rules: {len(RULES)} rules on {len(pages)} rendered notebook pages, {hits} hit(s)")
sys.exit(1 if hits else 0)
