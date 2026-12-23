#!/usr/bin/env python3
"""Did the old daemon's prompt reach the model on the scripted lines? (2026-12-23)

The prompts were not saved, so this looks for their trace in the answers, on the records
constant_stimulus_drift.py uses:

  date     first and last record of each segment, against the 2026-06-07 daemon move
  vocab    presence answers using LCT, T3, MRH, ATP or a form of "witness"
  witness  the same for "witness" alone, which the old Python daemon's fixed text uses
  name     records where any answer uses the line's own name
  count    records where any answer gives a session number within 3 of the record's own

Read only the segments BEFORE the move. Zeros after it say nothing about delivery: the fluid
runner's prompt (run_session_identity_anchored_fluid.py) has none of these, so they would be
zero even if it arrived intact. That those later sessions got nothing from earlier ones is
read from that runner's code, not from these counts.

Usage: python3 history_delivery_check.py /path/to/SAGE/sage/instances
"""
import glob
import json
import re
import sys

from constant_stimulus_drift import FAILURE, LINES, SEGMENTS, load

VOCAB = re.compile(r"\b(?:LCT|T3|MRH|ATP|witness\w*)\b", re.I)
WITNESS = re.compile(r"\bwitness\w*\b", re.I)
NUMBER = re.compile(r"\b(\d{2,3})(?:st|nd|rd|th)?\s+(?:conversation|session)s?\b"
                    r"|\b(?:conversation|session)\s+(?:number\s+)?#?(\d{2,3})\b", re.I)


def main(base):
    for name, line in LINES.items():
        keep = {r["s"] for r in load(base, line) if not r["failed"]}
        raw = {}
        for f in glob.glob(f"{base}/{line}/sessions/session_*.json"):
            r = json.load(open(f))
            if r["session"] in keep:
                raw[r["session"]] = r
        for a, b, label in SEGMENTS[name]:
            g = [raw[s] for s in sorted(raw) if a <= s <= b]
            if len(g) < 8:
                continue
            vocab = witness = named = counted = 0
            for r in g:
                conv = r["conversation"]
                answers = [t.get("text", "") for t in conv if t.get("speaker") != "Claude"]
                for q, ans in zip(conv, conv[1:]):
                    if "what does presence mean" in q.get("text", "") and not FAILURE.match(ans["text"].strip()):
                        vocab += bool(VOCAB.search(ans["text"]))
                        witness += bool(WITNESS.search(ans["text"]))
                text = " ".join(answers)
                named += bool(re.search(rf"\b{name}\b", text, re.I))
                numbers = [int(x or y) for x, y in NUMBER.findall(text)]
                counted += any(abs(n - r["session"]) <= 3 for n in numbers)
            print(f"{name:9s}{label:26s} n={len(g):3d} {g[0]['start'][:10]} to {g[-1]['start'][:10]} "
                  f"| vocab {vocab:3d} | witness {witness:3d} | name {named:3d} | own count {counted:3d}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "sage/instances")
