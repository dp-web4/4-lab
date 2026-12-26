#!/usr/bin/env python3
"""Draw a random sample of notebook text that was pushed before review began.

Separate-session review of the notebook diff became binding on 2026-12-17. This draws passages whose
every source line was last changed before that date (git blame on a fixed commit), so no reviewer has
seen them as a diff. Unit: consecutive whole sentences inside one block, cut at about 500 characters.
Every unit has the same chance of being drawn.

Not covered: text edited on or after 2026-12-17 (including any long table row with one later edit), and
blocks under 200 characters. The sample therefore speaks for surviving, untouched text only.

Run from the repo root: python3 maintainer/analysis/unreviewed_text_sample.py <commit> <seed> <n>
"""
import html, random, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone

CUT = datetime(2026, 12, 17, tzinfo=timezone.utc).timestamp()
commit, seed, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])


def git(*a):
    return subprocess.run(["git", *a], capture_output=True, text=True, check=True).stdout


files = [f for f in git("ls-tree", "-r", "--name-only", commit, "src/app/notebook").split("\n")
         if f.endswith("page.tsx") and f != "src/app/notebook/page.tsx"]


def blame(f):
    out, t = [], 0
    for line in git("blame", "--line-porcelain", commit, "--", f).split("\n"):
        if line.startswith("author-time "):
            t = int(line.split()[1])
        elif line.startswith("\t"):
            out.append((t, line[1:]))
    return f, out


def plain(s):
    s = re.sub(r"\{\s*/\*.*?\*/\s*\}", " ", s, flags=re.S)
    s = re.sub(r'\{" "\}', " ", s)
    s = re.sub(r"<[^>]*>", "", s)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def units(f, lines):
    """A block is a run of lines between block tags; an array row on one line is its own block."""
    block, start = [], 1
    for i, (t, s) in enumerate(lines + [(0, "<p")], 1):
        if re.match(r'\s*(</?(p|li|ul|ol|div|h[1-4]|t[drh]|table|section)\b|\["|"|description=|\{\s*$)', s):
            text = plain(" ".join(x for _, x in block))
            if block and len(text) >= 200 and all(t < CUT for t, _ in block):
                cur = ""
                for sent in re.split(r"(?<=[.!?])\s+(?=[A-Z“\"'])", text):
                    cur = (cur + " " + sent).strip()
                    if len(cur) >= 500:
                        yield f, start, cur
                        cur = ""
                if len(cur) >= 200:
                    yield f, start, cur
            block, start = [], i
        block.append((t, s))


with ThreadPoolExecutor(4) as ex:
    pool = [u for f, l in ex.map(blame, files) for u in units(f, l)]
random.seed(seed)
print(f"# commit {commit}, seed {seed}: {n} of {len(pool)} passages\n")
for k, (f, line, text) in enumerate(random.sample(pool, n), 1):
    print(f"## {k}. {f}, block starting at line {line}\n\n{text}\n")
