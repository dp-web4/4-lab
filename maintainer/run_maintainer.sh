#!/bin/bash
# 4-lab Site — Maintainer Track
# Schedule: 06:00 daily (1 hour after visitor, so fresh feedback is available)
# Priority: Terminology drift fixes first, then general friction

set -e

# Ensure claude is in PATH (cron doesn't inherit user profile)
export PATH="$HOME/.local/bin:$PATH"

# Account routing: admin token for maintainer sessions
ENV_FILE="/home/dp/ai-workspace/.env"
if [ -f "$ENV_FILE" ]; then
    CLAUDE_ADMIN_TOKEN=$(grep '^CLAUDE_ADMIN_TOKEN=' "$ENV_FILE" | cut -d= -f2-)
fi
if [ -n "$CLAUDE_ADMIN_TOKEN" ] && [[ "$CLAUDE_ADMIN_TOKEN" != PLACEHOLDER* ]]; then
    export CLAUDE_CODE_OAUTH_TOKEN="$CLAUDE_ADMIN_TOKEN"
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
DATE=$(date +%Y-%m-%d)
TIME=$(date +%H%M)
LOG_FILE="$SCRIPT_DIR/logs/$DATE-$TIME.log"

# Ensure log directory exists
mkdir -p "$SCRIPT_DIR/logs"

echo "Starting 4-lab Maintainer Session at $(date)" | tee "$LOG_FILE"

cd "$SCRIPT_DIR"

# Pull latest SAGE repo for fleet model manifest
echo "Pulling SAGE fleet models..." | tee -a "$LOG_FILE"
cd /home/dp/ai-workspace/SAGE && git pull 2>&1 | tail -2 | tee -a "$LOG_FILE" || true
cd "$SCRIPT_DIR"

FLEET_MANIFEST="/home/dp/ai-workspace/SAGE/sage/federation/sage-fleet-models.json"
FLEET_CONTEXT=""
if [ -f "$FLEET_MANIFEST" ]; then
    FLEET_CONTEXT="Fleet model manifest available at $FLEET_MANIFEST — check it against fleet/page.tsx as Step 0 of your workflow."
else
    FLEET_CONTEXT="Fleet model manifest not found at expected path — skip fleet sync this session."
fi

# Check for fresh visitor feedback
VISITOR_LOG="$PROJECT_DIR/visitor/logs/$DATE.md"
VISITOR_CONTEXT=""
if [ -f "$VISITOR_LOG" ]; then
    VISITOR_CONTEXT="Fresh visitor feedback available at ../visitor/logs/$DATE.md — review and prioritize fixes. Check the Terminology Drift Summary section first."
else
    # Try yesterday's log
    YESTERDAY=$(date -d "yesterday" +%Y-%m-%d 2>/dev/null || date -v-1d +%Y-%m-%d 2>/dev/null)
    VISITOR_LOG="$PROJECT_DIR/visitor/logs/$YESTERDAY.md"
    if [ -f "$VISITOR_LOG" ]; then
        VISITOR_CONTEXT="No today's visitor log yet. Yesterday's feedback available at ../visitor/logs/$YESTERDAY.md"
    else
        VISITOR_CONTEXT="No recent visitor logs found. Do a manual terminology audit of all 8 pages."
    fi
fi

# Flag outside contributors' issues/PRs to the fleet (forum note + hub ping), before the
# session, so noticing them never depends on the session remembering to look (dp, 2026-10-13).
# A failure here is logged and never stops the maintainer run.
echo "Flagging external issues/PRs..." | tee -a "$LOG_FILE"
EXTERNAL_CONTEXT=$(python3 /home/dp/ai-workspace/private-context/scripts/flag-external-items.py \
    --track 4-lab --state "$SCRIPT_DIR/external-flagged.json" 2>>"$LOG_FILE" | tail -1) \
    || EXTERNAL_CONTEXT="external-item flagging failed this run; see the log"
echo "$EXTERNAL_CONTEXT" | tee -a "$LOG_FILE"

# Launch maintainer session
claude --dangerously-skip-permissions << EOF >> "$LOG_FILE" 2>&1
# 4-lab Site — Maintainer Session ($DATE)

You are running an automated maintainer session. Your instructions are in CLAUDE.md.

## Today's Context

External issues/PRs: $EXTERNAL_CONTEXT (see "External issues and PRs" in CLAUDE.md)

$FLEET_CONTEXT

$VISITOR_CONTEXT

## Your Task

Follow the workflow in CLAUDE.md:
1. **FIRST**: Check the Terminology Drift Summary from the visitor log. Fix ALL terminology violations.
2. Search all source files for the drifted terms — there may be instances the visitor missed.
3. Review remaining friction items and implement HIGH severity fixes.
4. Test: cd .. && npm run build && bash maintainer/check-caveats.sh (both must pass; the second checks protected caveats, withdrawn readings AND damaged rendered text against the fresh build)
5. Have a separate session review the diff before you commit (CLAUDE.md step 5c), and settle every BLOCK. Then commit and push, and confirm the deploy: gh api repos/dp-web4/4-lab/commits/<sha>/status --jq .state must reach success.
6. Write your session log to logs/$DATE.md

Terminology drift is your highest priority. Fix it before anything else.
EOF

echo "Maintainer session complete. Log: $LOG_FILE"

# Commit and push results
cd "$PROJECT_DIR"
# src/ is left out on purpose (2026-12-17): site source ships only after a separate session has reviewed it
# (CLAUDE.md step 5c), and a push from here would go around that.
git add maintainer/logs/ maintainer/external-flagged.json 2>/dev/null || true
if ! git diff --quiet HEAD -- src public 2>/dev/null; then
    echo "WARNING: uncommitted site source left in the tree; not shipped, because it may not have been reviewed" | tee -a "$LOG_FILE"
fi
# The commit names its paths too, so anything else a session left staged is not swept in.
if ! git diff --cached --quiet -- maintainer/logs maintainer/external-flagged.json 2>/dev/null; then
    git commit -m "maintainer: session $DATE" -- maintainer/logs maintainer/external-flagged.json 2>/dev/null || true
    if git push origin HEAD; then
        echo "pushed $(git rev-parse --short HEAD)"
    else
        echo "ERROR: git push failed — check SSH key is loaded (ssh-add -l)" >&2
    fi
fi
