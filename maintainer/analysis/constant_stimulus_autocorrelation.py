#!/usr/bin/env python3
"""Lag-1 autocorrelation of the constant-stimulus measures (reported on /raising/observations, 2026-12-22).

constant_stimulus_drift.py tests trends by shuffling sessions, which assumes neighbouring
sessions are independent. This measures that assumption on the same records, segments and
measures. For each series: r1 of the ranks, r1 after removing the linear trend, the variance
inflation (1+r1)/(1-r1) that an AR(1) series with that detrended r1 gives a trend statistic,
and the two-sided p of rho after dividing its z by the square root of that inflation (normal
approximation; a negative r1 is treated as 0). Neighbours are consecutive usable records, so
an excluded session makes a neighbour pair wider than one session.

Usage: python3 constant_stimulus_autocorrelation.py /path/to/SAGE/sage/instances
"""
import math
import statistics as st
import sys

from constant_stimulus_drift import LINES, SEGMENTS, load, ranks, spearman


def r1(v):
    m = st.mean(v)
    d = sum((a - m) ** 2 for a in v)
    return sum((a - m) * (b - m) for a, b in zip(v, v[1:])) / d if d else 0.0


def detrend(x, y):
    mx, my = st.mean(x), st.mean(y)
    b = sum((p - mx) * (q - my) for p, q in zip(x, y)) / sum((p - mx) ** 2 for p in x)
    return [q - my - b * (p - mx) for p, q in zip(x, y)]


def two_sided(z):
    return math.erfc(z / math.sqrt(2))


def main(base):
    for name, line in LINES.items():
        recs = load(base, line)
        for a, b, label in SEGMENTS[name]:
            g = [r for r in recs if a <= r["s"] <= b and not r["failed"]]
            if len(g) < 8:
                continue
            x, n = [r["s"] for r in g], len(g)
            for m in ("words", "disc", "self"):
                v = [r[m] for r in g]
                y = ranks(v)
                res = r1(detrend(ranks(x), y))
                rho = spearman(x, v)
                vif = (1 + max(res, 0)) / (1 - max(res, 0))
                z = abs(rho) * math.sqrt(n - 1)
                print(f"{name:9s}{label:26s} n={n:3d} {m:6s} rho={rho:+.2f} r1={r1(y):+.2f} "
                      f"detrended={res:+.2f} inflation={vif:.2f} p={two_sided(z):.4f} "
                      f"adjusted={two_sided(z / math.sqrt(vif)):.4f}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "sage/instances")
