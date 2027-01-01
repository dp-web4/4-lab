#!/usr/bin/env python3
"""A notebook page that leans on "being", "seat" or "SAGE" must say what they mean.

Added 2027-01-01, proposed by the visitor track. When a page is split the text moves and the definitions it
relied on stay behind: it happened in the December splits and again on 2026-12-31, when the Rulings page used
"being" 71 times and "seat" 28 times and defined neither. Reads the built HTML (build first), text inside <main>.

A page that uses a term at least MIN times must link that term's glossary row (being, seat) or carry the
expansion (SAGE). The glossary itself is exempt: it holds the rows. Exit 0 = ok, 1 = a term is undefined.
"""
import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BUILT = ROOT / ".next" / "server" / "app" / "notebook"
MIN = 5
TERMS = [
    ("being", r"\b[Bb]eings\b|\b(?:a|the|one|each|every|that|this)\s+being\b", 'href="/notebook/context#being"'),
    ("seat", r"\b[Ss]eats?\b", 'href="/notebook/context#seat"'),
    ("SAGE", r"(?<![-\w])SAGE(?![-\w])", "Situation-Aware Governance Engine"),
]

if not BUILT.is_dir():
    print("check-terms-defined: no build found, nothing checked")
    sys.exit(0)
bad = pages = 0
for f in sorted(BUILT.rglob("*.html")):
    name = str(f.relative_to(BUILT))[:-5]
    if name == "context":
        continue
    m = re.search(r"<main.*?</main>", f.read_text(), re.S)
    if not m:
        continue
    pages += 1
    body = html.unescape(m.group(0))
    text = html.unescape(re.sub(r"<[^>]+>", " ", m.group(0)))
    for term, pattern, needed in TERMS:
        n = len(re.findall(pattern, text))
        if n >= MIN and needed not in body:
            print(f'UNDEFINED  /notebook/{name}: "{term}" is used {n} times and the page has no {needed}')
            bad = 1
print(f"check-terms-defined: {pages} pages read, " + ("FAILED" if bad else "every leaned-on term is defined"))
sys.exit(bad)
