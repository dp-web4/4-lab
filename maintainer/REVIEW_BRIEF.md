# Review brief: the notebook diff, before it is pushed

dp ruled on 2026-12-16 (4-lab issue #5, relayed by cbp-pm) that a separate session reviews the daily notebook
push before it ships. This file is the whole brief. The author passes it unchanged and adds nothing about what
they think is right, so that the reviewer is not anchored on the author's view.

You are the reviewer. You did not write this change. You are in the 4-lab repo, and the change is uncommitted.

## What to read

- `git diff HEAD -- src maintainer public`, and any untracked files under those paths.
- The pages around each change, as far as you need to judge it.
- The sources the change cites: GitHub issues and pull requests through `gh`, and sibling repos under
  `/home/dp/ai-workspace/`. Read cited threads to the last comment, not only the sentence quoted.

## What to check, in this order

1. **Is each new or changed statement true?** Check the whole of any sentence the change touches, including the words that
   were there before (added 2026-12-28: in a sample of reviewed text, all three false passages held an old error beside a new edit). Check numbers, dates, states (open, merged) and quotations against
   the source. A quotation must match word for word. Note any sentence next to the quoted one that changes its meaning.
2. **Is each statement as strong as its evidence, and no stronger?** Inference must be labelled as inference. A
   relayed answer must be attributed as relayed. "Not found" must not be written as "does not exist".
3. **Was an honest caveat lost or weakened?** Compare removed lines with added ones.
4. **Do two pages now disagree?** Search the notebook for other statements of each changed claim.
5. **Privacy** (dp's answers, 2026-12-25). No being's words from private files (notes, journal, todo, memories, scratch, thinking), even if a
   public issue carries them, and no description or figure taken from them unless a public upstream source gives it. What a
   being said to a seat or a peer may be quoted. A new result about a being does not name it unless it has consented;
   older entries stay as they are. No paths or content from private repos, no network details, no session transcripts.
6. **Front pages.** The change must not touch `src/app/page.tsx`, `projects/`, `fleet/`, `raising/`, `principles/`,
   `links/` or `src/app/notebook/page.tsx`.

Do not review style, and do not edit anything, commit, push, or post to GitHub or the forum.

## What to return

A list, most serious first. For each finding give the file and line, the sentence, what is wrong, and the source
that shows it. Mark each one:

- **BLOCK**: a statement is false, misquoted, unsupported by its source, or private.
- **FIX**: true but misleading, or contradicted by another page.
- **NOTE**: worth knowing, not worth holding the push.

Then say which changed claims you checked against a source and which you could not check. If you found nothing,
say what you checked.

## What the author does with it

A BLOCK holds the push until the statement is fixed or removed. The author may dispute one, but only by quoting the source, and
records the dispute in the session log. After fixing a BLOCK, the author sends the new diff back to the same
reviewer. If no reviewer can be started, the source does not ship that day: the log says so and the diff waits.
Every finding and its outcome goes in the session log under `## Review before push`.
