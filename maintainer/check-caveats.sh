#!/usr/bin/env bash
# Protected-assertion check for 4-lab.io.
#
# WHY THIS EXISTS: on 2026-09-08 a single 437-line hand rewrite of the home page
# removed roughly eight caveats at once. Four consecutive maintainer sessions
# ran afterwards and none of them named the loss; it was found four days later
# by another machine reading the diff. A hedge going missing should be a failing
# check, not an archaeological discovery.
#
# Usage:  maintainer/check-caveats.sh          # from the repo root
# Exit 0 = every present-status caveat still matches. Exit 1 = one vanished.
# Outstanding debt (status=absent) is reported but does not fail the build, so
# this is adoptable today and ratchets rather than blocks.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 2
MANIFEST=maintainer/caveats.json
[ -r "$MANIFEST" ] || { echo "check-caveats: no $MANIFEST" >&2; exit 2; }

fail=0; ok=0; debt=0; retired=0; stale=0
while IFS=$'\t' read -r id page status pattern why; do
  [ -n "$id" ] || continue
  if [ ! -r "$page" ]; then
    printf 'GONE     %-34s page missing: %s\n' "$id" "$page"; fail=1; continue
  fi
  if grep -qE "$pattern" "$page"; then hit=yes; else hit=no; fi
  case "$status:$hit" in
    present:yes) ok=$((ok+1)) ;;
    present:no)  printf 'MISSING  %-34s %s\n         %s\n' "$id" "$page" "$why"; fail=1 ;;
    absent:no)   printf 'DEBT     %-34s %s\n' "$id" "$page"; debt=$((debt+1)) ;;
    absent:yes)  printf 'RESTORED %-34s %s  -> flip status to "present" in %s\n' "$id" "$page" "$MANIFEST"; stale=$((stale+1)) ;;
    retired:no)  retired=$((retired+1)) ;;
    retired:yes) printf 'REVIVED  %-34s %s  -> claim is back? re-check status\n' "$id" "$page"; stale=$((stale+1)) ;;
  esac
done < <(python3 -c '
import json,sys
d=json.load(open("maintainer/caveats.json"))
for c in d["caveats"]:
    print("\t".join([c["id"],c["page"],c["status"],c["pattern"],c.get("why","")]))
')

printf '\n%d protected assertions hold, %d outstanding debt, %d retired' "$ok" "$debt" "$retired"
[ "$stale" -gt 0 ] && printf ', %d manifest entries stale' "$stale"
echo
[ "$fail" -eq 0 ] || echo $'\nA caveat this site committed to is gone. Restore it, or remove the manifest entry\nWITH a forum post — 4-lab/CLAUDE.md: "preserve honest assessments, never weaken caveats".'

# The other checks read the build and write nothing, so they run at the same time (2026-12-29; they ran
# one after another before, which was the slow part). Output is printed in this order once all have finished.
out=$(mktemp -d) || exit 2
trap 'rm -rf "$out"' EXIT
start() { ( python3 "maintainer/$1.py" >"$out/$1" 2>&1; echo $? >"$out/$1.rc" ) & }
# report NAME: print the output; status = the check's own exit code (a check that left no code counts as failed)
report() { echo; cat "$out/$1"; return "$(cat "$out/$1.rc" 2>/dev/null || echo 1)"; }
for c in check-withdrawn check-render check-card-acronyms check-block-length check-anchors check-llms-sizes check-case-rules check-terms-defined; do
  start "$c"
done
wait

# The inverse check: readings the site withdrew must not be live on ANY page.
# Rendered HTML, so it needs a build; without one it reports and does not fail.
report check-withdrawn; wd=$?
[ "$wd" -eq 1 ] && fail=1
[ "$wd" -eq 1 ] && echo $'\nA withdrawn reading is live again. Fix the page, not the pattern — unless the hit is a\nwithdrawal note or negation, in which case widen "unless" and check --show-exempt.'

# Damaged text: entity fragments, unbalanced parens, words glued to inline tags.
# Added 2026-09-17 after a sed `&` spliced a matched clause back into the Web4 card.
report check-render; rd=$?
[ "$rd" -eq 1 ] && fail=1
[ "$rd" -eq 1 ] && echo $'\nRendered text is damaged. Edit with literal string replacement, not sed: in a sed\nreplacement, & is the whole match, so &apos; / &ldquo; splice the matched text back in.'
# nb-projects claims each card expands an acronym at its first use. Added 2026-11-06.
report check-card-acronyms || fail=1
# Notebook block length. Added 2026-12-06 warn-only; a ratchet since 2026-12-08 (block-ceilings.json):
# a block over 8000 characters that is unlisted, or longer than its ceiling, fails.
report check-block-length || fail=1
# Internal #anchor links must resolve. Added 2026-12-10 with the /notebook/raising split.
report check-anchors || fail=1
# The page sizes llms.txt states must match the build. Added 2026-12-11: the 40K page warning printed
# for Autonomy on 12-10 and llms.txt still said it was under the cut.
report check-llms-sizes || fail=1
# The glossary's case rules (Hestia/hestia, Hub/hub). Added 2026-12-18: broken in new text 10-26, 11-18, 12-18.
report check-case-rules || fail=1
# A page that leans on being, seat or SAGE must define them. Added 2027-01-01: page splits leave definitions behind.
report check-terms-defined || fail=1
exit $fail
