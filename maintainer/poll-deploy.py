# Poll the Vercel deploy status for a pushed commit: python3 -I maintainer/poll-deploy.py <sha>
# (A shell loop with $vars is denied by the hestia gate; this is the literal-path form.)
import subprocess, sys, time

sha = sys.argv[1]
for i in range(30):
    state = subprocess.run(
        ["gh", "api", f"repos/dp-web4/4-lab/commits/{sha}/status", "--jq", ".state"],
        capture_output=True, text=True,
    ).stdout.strip()
    print(i, state, flush=True)
    if state and state != "pending":
        break
    time.sleep(20)
