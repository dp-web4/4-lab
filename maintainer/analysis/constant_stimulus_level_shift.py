#!/usr/bin/env python3
"""Level shifts inside the "constant" stretches of the scripted raising lines (2026-12-24).

constant_stimulus_drift.py looks for a steady trend (Spearman). That cannot see a rise followed
by a fall. The visitor track's researcher persona (an LLM) reported one on Legion's answer
length and chose the break points after looking. This scan does not choose them: for each
series it takes the largest cumulative departure of the ranks from their mean (CUSUM range,
which peaks for a single step and for a rise-and-fall), and compares it with the same quantity
over shuffled orders. The null is "order does not matter", so a small p means a shift OR
correlated neighbours; it does not say which. Break points printed are where the cumulative sum
has its two extremes, i.e. the block that departs most from the rest. Also prints the lag-1
correlation of the ranks inside the three pieces those breaks make, which is near zero if the
shifts account for the correlation.

Usage: python3 constant_stimulus_level_shift.py /path/to/SAGE/sage/instances
"""
import random
import statistics as st
import sys

from constant_stimulus_drift import LINES, SEGMENTS, load, ranks

N = 10000


def cusum(v):
    """(range, index of the first extreme, index of the second): pieces are [0,i), [i,j), [j,n)."""
    m, s, lo, hi, ilo, ihi = st.mean(v), 0.0, 0.0, 0.0, 0, 0
    for i, a in enumerate(v, 1):
        s += a - m
        if s < lo:
            lo, ilo = s, i
        if s > hi:
            hi, ihi = s, i
    return hi - lo, min(ilo, ihi), max(ilo, ihi)


def pooled_r1(pieces):
    num = den = 0.0
    for p in pieces:
        if len(p) < 3:
            continue
        m = st.mean(p)
        num += sum((a - m) * (b - m) for a, b in zip(p, p[1:]))
        den += sum((a - m) ** 2 for a in p)
    return num / den if den else 0.0


def main(base):
    for name, line in LINES.items():
        recs = load(base, line)
        for a, b, label in SEGMENTS[name]:
            g = [r for r in recs if a <= r["s"] <= b and not r["failed"]]
            if len(g) < 8:
                continue
            for m in ("words", "disc", "self"):
                v = [r[m] for r in g]
                y = ranks(v)
                r0, i, j = cusum(y)
                rng, w, hits = random.Random(0), list(y), 0
                for _ in range(N):
                    rng.shuffle(w)
                    hits += cusum(w)[0] >= r0 - 1e-9
                cuts = [v[:i], v[i:j], v[j:]]
                means = " / ".join(f"{st.mean(c):.3g} (n={len(c)})" for c in cuts if c)
                at = ", ".join(str(g[k]["s"]) for k in (i, j) if 0 < k < len(g))
                print(f"{name:9s}{label:26s} n={len(g):3d} {m:6s} p={(hits + 1) / (N + 1):.4f} "
                      f"breaks at {at}: {means} | r1 within pieces "
                      f"{pooled_r1([y[:i], y[i:j], y[j:]]):+.2f}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "sage/instances")
