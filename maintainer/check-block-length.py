#!/usr/bin/env python3
"""The longest rendered blocks on each notebook page, with a ratchet on the long ones.

Added 2026-12-06 by the maintainer track, warn-only. The visitor track proposed it on 12-04, 12-05 and
12-06: /notebook/raising grew from about 164,000 to 190,000 characters between 12-01 and 12-06,
and one <li> of 18,338 characters took about 90% of one day's growth. The front has word budgets
(scripts/check-front-length.mjs). The notebook has no budget, and none is set here: the notebook
keeps every caveat.

Ratchet since 2026-12-08. Warn-only did not change behavior: raising grew from 188,111 to 194,957
characters between 12-06 and 12-08 with the warning printing every run, and that day's maintainer
session added ~840 characters to the 14,000-character Hub card before it noticed. So now:

- A block over LIMIT characters fails unless it is listed in block-ceilings.json.
- A listed block fails if it is longer than its ceiling.
- A listed block that has shrunk, or disappeared, is reported so its ceiling can be lowered or removed.

When it fails, split the block at its own seams (dated additions are natural paragraph breaks;
a ProjectCard description splits on " ¶ "). Do not shorten caveats to fit. Raising a ceiling is
allowed, but only by hand in block-ceilings.json, with a "why", in the same commit, so growth is a
decision someone wrote down rather than drift. `--record` adds missing entries and lowers existing
ceilings to the current length; it never raises one.

It reads the built HTML (.next/server/app/notebook/**/*.html; recursive since 2026-12-10, when
/notebook/raising was split into sub-pages and a flat glob would have stopped measuring them), so build first. A block is a <p>, <li>
or <td>; a <li> holding paragraphs is counted whole, and table cells per cell. Text rendered in a
<div> or <span> is not counted, so a quiet page here is not proof that it has no long block.
Exit 0 = ok, 1 = a block over its limit.
"""
import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BUILT = ROOT / ".next" / "server" / "app" / "notebook"
CEILINGS = pathlib.Path(__file__).resolve().parent / "block-ceilings.json"
LIMIT = 8000  # characters of rendered text in one block
TOP = 3  # blocks listed per page
FETCH = 40000  # characters one WebFetch read returns verbatim (measured 2026-11-09 and 12-10); a warning, not a fail

if not BUILT.is_dir():
    print("check-block-length: no build under .next/server/app/notebook; skipped")
    sys.exit(0)

record = "--record" in sys.argv
ceilings = json.loads(CEILINGS.read_text()) if CEILINGS.exists() else {}


def text_of(fragment):
    s = re.sub(r"<[^>]+>", "", fragment)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def key_of(page, bid, head):
    # An id is stable across edits; without one, the block's opening words stand in for it.
    return f"{page}#{bid}" if bid else f"{page}:{head[:50]}"


failed, seen = [], set()
total_over = 0
for page in sorted(BUILT.rglob("*.html")):
    name = page.relative_to(BUILT).with_suffix("").as_posix()  # "raising", "raising/ledger"
    s = page.read_text(errors="replace")
    m = re.search(r"<main\b.*?</main>", s, re.S)
    s = m.group(0) if m else s
    s = re.sub(r"<script\b.*?</script>", " ", s, flags=re.S)
    blocks = []
    for tag in ("p", "li", "td"):
        for b in re.finditer(rf"<{tag}\b[^>]*>(.*?)</{tag}>", s, re.S):
            t = text_of(b.group(1))
            idm = re.search(r'\bid="([^"]+)"', b.group(0)[: b.group(0).find(">") + 1])
            blocks.append((len(t), tag, idm.group(1) if idm else "", t[:70]))
    page_len = len(text_of(s))
    blocks.sort(reverse=True)
    over = [b for b in blocks if b[0] > LIMIT]
    total_over += len(over)
    print(f"{'WARN' if over else 'ok  '}  /notebook/{name:<20} {page_len:>7} chars, {len(over)} block(s) over {LIMIT}")
    if page_len > FETCH:
        print(f"        page warn: {page_len} chars is more than one ~{FETCH}-character fetch; a fetch-based reader"
              f" sees about the first {FETCH * 100 // page_len}%. Put the non-claims and lead in that window.")
    for n, tag, bid, head in over:
        k = key_of(name, bid, head)
        seen.add(k)
        entry = ceilings.get(k)
        if entry is None:
            if record:
                ceilings[k] = {"ceiling": n, "why": "recorded at ratchet start; split it, do not grow it"}
                status = "recorded"
            else:
                status = "FAIL new block over limit"
                failed.append(k)
        elif n > entry["ceiling"]:
            status = f"FAIL grew past ceiling {entry['ceiling']}"
            failed.append(k)
        else:
            if record and n < entry["ceiling"]:
                entry["ceiling"] = n
            status = f"within ceiling {entry['ceiling']}"
        print(f"        {n:>6}  <{tag}{' id=' + bid if bid else ''}>  {head[:60]}...  [{status}]")

stale = [k for k in ceilings if k not in seen]
for k in stale:
    print(f"  note  {k}: no longer over {LIMIT}; its ceiling entry can be removed")
    if record:
        del ceilings[k]
if record:
    CEILINGS.write_text(json.dumps(ceilings, indent=2, ensure_ascii=False) + "\n")
    print(f"check-block-length: recorded {len(ceilings)} ceiling(s) in {CEILINGS.name}")

if failed:
    print(f"check-block-length: FAIL, {len(failed)} block(s) over their limit. Split them at their seams;"
          f" raise a ceiling only by hand, with a why, in {CEILINGS.name}.")
    sys.exit(1)
print(f"check-block-length: {total_over} block(s) over {LIMIT}, all within recorded ceilings")
sys.exit(0)
