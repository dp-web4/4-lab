#!/usr/bin/env python3
"""Did Legion's longer answers follow its SAGE checkout? (2026-12-25)

Legion's seat offered a checkout that drifted between 2026-06-12 and 07-01 as one candidate for
the rise in answer length (sessions 202-273). The held-back raising commits on origin/main were
rebased in two batches: 42 at 2026-06-24 01:01 and about 30 at 07-01 13:17 (author date against
committer date). So the checkout took in shared code once in the middle of the high stretch, just
after session 240. If old code caused the length, length should move there. This compares words
per session on each side of that point, with a shuffle test. The cut comes from git, not from
the lengths.

Usage: python3 legion_checkout_check.py /path/to/SAGE
"""
import collections
import datetime as dt
import random
import statistics as st
import subprocess
import sys

from constant_stimulus_drift import LINES, load

repo = sys.argv[1]
log = subprocess.run(
    ["git", "-C", repo, "log", "origin/main", "--since=2026-06-12T00:00:00Z",
     "--until=2026-07-02T00:00:00Z", "--format=%aI|%cI|%s"],
    capture_output=True, text=True, check=True).stdout.splitlines()
f = dt.datetime.fromisoformat
rows = [l.split("|", 2) for l in log if "[Legion-Raising]" in l]
held = collections.Counter(c[:16] for a, c, _ in rows if (f(c) - f(a)).total_seconds() > 1200)
print("held-back commits by rebase minute:", held.most_common(3))

name = next(n for n in LINES if n.lower().startswith("legion"))
g = [r for r in load(repo + "/sage/instances", LINES[name]) if 202 <= r["s"] <= 273 and not r["failed"]]
a = [r["words"] for r in g if r["s"] <= 240]
b = [r["words"] for r in g if r["s"] > 240]
d = st.mean(b) - st.mean(a)
rng, w, hits, N = random.Random(0), a + b, 0, 10000
for _ in range(N):
    rng.shuffle(w)
    hits += abs(st.mean(w[len(a):]) - st.mean(w[:len(a)])) >= abs(d)
se = (st.variance(a) / len(a) + st.variance(b) / len(b)) ** 0.5
print(f"words 202-240: {st.mean(a):.0f} (n={len(a)}); 241-273: {st.mean(b):.0f} (n={len(b)}); "
      f"difference {d:+.0f}, about 95% interval {d - 1.99 * se:+.0f} to {d + 1.99 * se:+.0f}, p={(hits + 1) / (N + 1):.3f}")
