#!/usr/bin/env python3
"""Draw a random sample of notebook text that a separate session reviewed before it was pushed.

Companion to unreviewed_text_sample.py. Review of the notebook diff became binding on 2026-12-17, so the
population is every sentence on the notebook pages at <commit> that is on no notebook page at <base>, the
last commit pushed without review. Compared by sentence text and not by git blame, because a glossary row is
one source line and a single edit would mark the whole row as new. Moved text is therefore left out; a
sentence with any small edit counts as new, because the reviewer saw it as a changed line.

Unit, as in the older draw: consecutive new sentences inside one block, cut at about 500 characters, at
least 200. Every unit has the same chance of being drawn.

Run from the repo root: python3 maintainer/analysis/reviewed_text_sample.py <base> <commit> <seed> <n>
"""
import html, random, re, subprocess, sys

base, commit, seed, n = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])


def git(*a):
    return subprocess.run(["git", *a], capture_output=True, text=True, check=True).stdout


def files(c):
    return [f for f in git("ls-tree", "-r", "--name-only", c, "src/app/notebook").split("\n")
            if f.endswith("page.tsx") and f != "src/app/notebook/page.tsx"]


def plain(s):
    s = re.sub(r"\{\s*/\*.*?\*/\s*\}", " ", s, flags=re.S)
    s = re.sub(r'\{" "\}', " ", s)
    s = re.sub(r"<[^>]*>", "", s)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def blocks(c, f):
    """Yield (first line, [sentences]) for each block, with the older script's block and sentence rules."""
    block, start = [], 1
    for i, s in enumerate(git("show", f"{c}:{f}").split("\n") + ["<p"], 1):
        if re.match(r'\s*(</?(p|li|ul|ol|div|h[1-4]|t[drh]|table|section)\b|\["|"|description=|\{\s*$)', s):
            text = plain(" ".join(block))
            if text:
                yield start, re.split(r"(?<=[.!?])\s+(?=[A-Z“\"'])", text)
            block, start = [], i
        block.append(s)


old = {s for f in files(base) for _, ss in blocks(base, f) for s in ss}
pool = []
for f in files(commit):
    for start, ss in blocks(commit, f):
        cur = ""
        for s in ss + [None]:
            if s is not None and s not in old:
                cur = (cur + " " + s).strip()
                if len(cur) < 500:
                    continue
            if len(cur) >= 200:
                pool.append((f, start, cur))
            cur = ""
random.seed(seed)
print(f"# base {base}, commit {commit}, seed {seed}: {n} of {len(pool)} passages\n")
for k, (f, line, text) in enumerate(random.sample(pool, n), 1):
    print(f"## {k}. {f}, block starting at line {line}\n\n{text}\n")
