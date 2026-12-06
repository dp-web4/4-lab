#!/usr/bin/env python3
"""Warn-only: the longest rendered blocks on each notebook page.

Added 2026-12-06 by the maintainer track. The visitor track proposed it on 12-04, 12-05 and
12-06: /notebook/raising grew from about 164,000 to 190,000 characters between 12-01 and 12-06,
and one <li> of 18,338 characters took about 90% of one day's growth. The front has word budgets
(scripts/check-front-length.mjs). The notebook has none, and none is proposed here: the notebook
keeps every caveat. This check only makes growth visible, so that a block that keeps absorbing
dated additions is seen before it is the page.

It reads the built HTML (.next/server/app/notebook/*.html), so build first. It never fails the
build (exit 0). A block is a <p>, <li> or <td>; a <li> holding paragraphs is counted whole, and
table cells per cell. Text rendered in a <div> or <span> (some notebook cards) is not counted,
so a quiet page here is not proof that it has no long block.
"""
import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BUILT = ROOT / ".next" / "server" / "app" / "notebook"
WARN = 8000  # characters of rendered text in one block
TOP = 3  # blocks listed per page

if not BUILT.is_dir():
    print("check-block-length: no build under .next/server/app/notebook; skipped")
    sys.exit(0)


def text_of(fragment):
    s = re.sub(r"<[^>]+>", "", fragment)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


total_over = 0
for page in sorted(BUILT.glob("*.html")):
    s = page.read_text(errors="replace")
    m = re.search(r"<main\b.*?</main>", s, re.S)
    s = m.group(0) if m else s
    s = re.sub(r"<script\b.*?</script>", " ", s, flags=re.S)
    blocks = []
    for tag in ("p", "li", "td"):
        # innermost-first is not needed: a <li> holding <p>s is counted whole, which is what a reader scrolls
        for b in re.finditer(rf"<{tag}\b[^>]*>(.*?)</{tag}>", s, re.S):
            t = text_of(b.group(1))
            idm = re.search(r'\bid="([^"]+)"', b.group(0))
            blocks.append((len(t), tag, idm.group(1) if idm else "", t[:70]))
    page_len = len(text_of(s))
    blocks.sort(reverse=True)
    over = [b for b in blocks if b[0] > WARN]
    total_over += len(over)
    print(f"{'WARN' if over else 'ok  '}  /notebook/{page.stem:<10} {page_len:>7} chars, {len(over)} block(s) over {WARN}")
    for n, tag, bid, head in blocks[:TOP] if over else []:
        print(f"        {n:>6}  <{tag}{' id=' + bid if bid else ''}>  {head}...")
print(f"check-block-length: {total_over} block(s) over {WARN} characters (warn only)")
sys.exit(0)
