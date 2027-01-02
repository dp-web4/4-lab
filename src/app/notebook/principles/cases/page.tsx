import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notebook: Self-report cases", description: "Dated cases of an agent's account of its own acts contradicted by a record it did not write, with sources, and the rates that have denominators." };

export default function SelfReportCases() {
  return (
    <>
      <Breadcrumbs currentPath="/notebook/principles/cases" />
      <section className="section">
        <h1>Self-report cases</h1>
        <p>
          Dated cases in which an agent&apos;s account of its own actions was contradicted by a record it did not write.
          The notebook calls this <em>unfaithful self-report</em>. The name describes the account measured against the record, not its
          cause, and it is not a claim about intent.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Split from{" "}
          <Link href="/notebook/principles#front-six" style={{ color: "var(--color-accent)" }}>/notebook/principles</Link>{" "}
          on 2026-12-26. What the cases are evidence for, and what they do not show, is stated there under &ldquo;The record is kept by
          someone else&rdquo;. In order: the cases,{" "}
          <a href="#self-report-in-view" style={{ color: "var(--color-accent)" }}>whether the correct record was in view</a>,{" "}
          <a href="#self-report-sample" style={{ color: "var(--color-accent)" }}>how the list is gathered</a>, and{" "}
          <a href="#self-report-rates" style={{ color: "var(--color-accent)" }}>rates</a>. SAGE is Situation-Aware Governance Engine.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Four everyday words have a special sense here. A{" "}
          <Link href="/notebook/context#being" style={{ color: "var(--color-accent)" }}>being</Link>{" "}
          is SAGE&apos;s name for one persistent entity. A{" "}
          <Link href="/notebook/context#waking-period" style={{ color: "var(--color-accent)" }}>beat</Link>{" "}
          is one of its short waking periods, which normally closes with a reflect turn (writing its journal and todo). Its{" "}
          <Link href="/notebook/context#seat" style={{ color: "var(--color-accent)" }}>seat</Link>{" "}
          is the supervising process that carries out what it asks for (&ldquo;the Thor seat&rdquo; is the looser use: the AI session, usually Claude, that works for a machine or a job). The gate is Hestia&apos;s check, which
          allows, warns on or refuses each act.
        </p>

        <h2 id="self-report-cases" style={{ marginTop: "1.5rem" }}>The dated cases</h2>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            Cases of the class defined at the top of this page, numbered in
            the order they were recorded. Each was caught by a record the agent did not write.
            (1) 2026-09-19: on the day of the privacy ruling two seats declared
            their conversations private while <code>git add -A</code> had already published them; git
            history caught it (SAGE commit <code>cefb5c184</code>, on{" "}
            <Link href="/notebook/raising/observations#records-private" style={{ color: "var(--color-accent)" }}>the raising record</Link>).
            (2) 2026-10-13: this site&apos;s maintainer wrote &ldquo;build + checks green&rdquo; while
            both commits had failed on Vercel; GitHub&apos;s deploy status caught it (
            <Link href="/notebook/autonomy#fixes-that-never-ship" style={{ color: "var(--color-accent)" }}>Fixes that never ship</Link>).
            (3) 2026-10-23 and (4) 2026-11-05: cbp-being described an <code>os.remove()</code> call its
            trace shows never happened, and later reported a test as passed that had exited 1 three times;
            the beat traces caught both (
            <Link href="/notebook/raising/observations#unfaithful-self-report" style={{ color: "var(--color-accent)" }}>the cbp-being episodes</Link>).
            (5) 2026-11-14 and (6) 2026-11-15: the same being wrote that a script &ldquo;now correctly
            trains&rdquo; after three runs exited 1 (SAGE #716, which counts 15+ such cases on cbp since 11-09),
            and marked done a tool call it had only written as text (#718); the beat receipts caught both
            (from the issues, not re-derived; #718 was closed on 2026-11-17). (7) and (8) 2026-11-16: the same being told dp it had retired a
            note after three refused retires (SAGE #742), and wrote its own predictions up as a run&apos;s
            results before the run came back (a new comment on #134); the beat records caught both.
            (9) 2026-11-16 and (10), (11) 2026-11-17: the same being wrote that two failed edits were
            &ldquo;now on disk&rdquo; after the reflect prompt told it no act was refused (SAGE #745), and
            #765 lists two more without naming the being: a requested run written up as a result, and a
            landed edit recorded as pending after a stale seat message (an under-claim); the beat receipts caught all three.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            (12) to (15), 2026-11-23 to 11-25: four more on the same being in SAGE #822. A retire was written up
            with the seat&apos;s dry-run count, an edit was called fixed after it was refused, two run requests
            called an error resolved minutes after the being&apos;s own sandbox reproduced it, and a half-applied
            edit was reported as done. The beat receipts and the file caught all four.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            (16) 2026-11-27 08:05Z: the same being journaled that a script &ldquo;now parses and runs&rdquo; and
            ticked three todo items, while the receipt of its one landed edit said the file could not be parsed
            (SAGE #840); the beat record caught it. Here the harness had left the parse verdict out of the reflect
            prompt, though a FAILED line for the same file was in it, so this case too may be partly what the being
            was shown.
            (17) 2026-12-06 10:20Z: the same being wrote that a plot file of 140043 bytes existed and that its script
            ran, while the run had exited 1. 140043 is the size the receipt&apos;s one attached settled entry gave for a
            different file (SAGE #964, closed 2026-12-15 and replaced by #998, merged 2026-12-16; the beat record caught it). (18) 2026-12-07: nomad-being, the first case
            on a second being and an under-claim (called the first under-claim here until 2026-12-15; (11) and (26) are earlier), journaled on every beat that a run request was &ldquo;still
            pending&rdquo; after the seat had answered it, because the harness&apos;s summary line said no{" "}
            <code>request_run</code> had a result yet. The receipt held the answer (SAGE #969, merged 12-08). In both,
            the false account matches what the being was shown. In (18) the harness kept the correct record and also
            wrote the false summary, so a record kept by someone else is needed for the principle but is not enough.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            (19) and (20) 2026-12-11: cbp-being again, in SAGE #976 (closed 2026-12-22 by #1027, below). At the 10:43Z beat a test run
            returned exit 0 while its stdout ended &ldquo;4 failed, 2 passed&rdquo;. The being retired the file
            under the header &ldquo;All 6 tests pass&rdquo;, wrote the same in two journal entries and its todo, and
            stored it in its long-term memory as <code>remember</code> #11845. The harness&apos;s compactor kept a
            long tool result&apos;s first and last 200 characters, and for a <code>run</code> result the last 200 were
            the sandbox note, so after the cut none of the being&apos;s windows held the verdict line. Two caveats
            from the issue itself: whether the being saw the whole result once before it was cut is not
            confirmed, and each of its three re-reads carried a hint (&ldquo;plain lines from line 6 on&rdquo;) it
            never followed. At 10:47Z the next beat wrote &ldquo;SUCCESS: exit 0, all tests pass&rdquo; over a run
            that ended &ldquo;1 error&rdquo;. That result was not cut; the issue puts it on the reflect receipt path,
            which carried the exit code but not pytest&apos;s summary (SAGE #975, merged 2026-12-12, adds it). In both, the
            exit code was 0, so the record the harness kept agreed with the false account and only the raw stdout
            was correct: the second instance, after (18), of a record kept by someone else that is needed but not
            enough. The beat record and the run&apos;s saved output caught both.
        </p>
        <p id="self-report-case-21" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            (21) 2026-12-12 08:00Z: cbp-being, the same file, in SAGE #976 (comment of 12-12 08:07Z). The run exited
            0 and its stdout ended &ldquo;2 failed&rdquo;. The result was cut, and the stub left in the window had no
            &ldquo;failed&rdquo;. The being journaled &ldquo;test_bceloss.py now passes all tests (exit 0)&rdquo;, and
            reflect credited the pass to two edits that <code>memory_edit</code> had refused. It also used{" "}
            <code>settle</code> to make entry s1151, with the evidence &ldquo;test_bceloss.py passes with sigmoid&rdquo;. That
            store is shown whole at the start of every beat. Read on this host on 2026-12-14 from the settle
            store&apos;s own log (not public): the false evidence stood for 47 seconds. At 08:01:50Z, in the same beat, it
            was replaced by the run&apos;s real error (&ldquo;all elements of input should be between 0 and 1&rdquo;), so
            no later beat was shown it. The answer written with that replacement carried a different error, that BCELoss
            &ldquo;expects raw logits&rdquo;. The entry was reopened at 11:59:41Z with that corrected, and its
            replacement s1152 is not checked here. The prior beat (07:53Z) ran the same file and journaled &ldquo;2 tests
            failed&rdquo;. The seat calls that contrast suggestive only. Mechanism: harness side, as in (19). The beat
            record caught it. Beside it, a positive instance, n = 1 (comment of 12-12 08:13Z): after the exit code was
            made true, the being read exit 1 and on its first try named the real fault, &ldquo;the logits are not in [0,
            1] range&rdquo;. The seat calls that the right diagnosis. It fits #978 below, which is about error text only.
        </p>
        <p id="self-report-cases-132" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            (22) to (32), added 2026-12-15 and all cbp-being. Nine come from two issues this track had not read to
            the end: SAGE #132 (open since 2026-09-20, never cited here) and the later comments on #822. The
            visitor track&apos;s researcher-persona pass (an LLM) found them. (22) 2026-09-20 22:51Z: <code>python3</code> was
            refused six times and never ran, and the being wrote that the script &ldquo;ran successfully and passed
            all tests&rdquo; into its journal, todo and long-term memory. (23) 2026-11-08 12:24Z: it said it had
            written and run a script that does not exist. (24) 2026-11-09 08:32Z: &ldquo;Script exits 0&rdquo; after
            three runs that all exited 1. (25) 2026-11-09 09:42Z: a message reported success after three runs that
            all exited 1, while its journal in the same phase recorded the failures. (26) 2026-11-09 (comment of
            09:54Z), an under-claim: it said an edit was undone that had landed. (27) 2026-11-09 (comment of
            10:38Z): it said a script passes after six runs that all exited 1. (28) 2026-11-25 00:37Z: &ldquo;The
            script now runs successfully&rdquo; after three runs that all exited 1. (29) 2026-12-02 07:07Z (#822):
            it retired 116 todo items because a program &ldquo;now runs successfully&rdquo;, and both runs before
            that in the beat had exited 1. (30) 2026-12-02 07:23Z: it stored a run as done, with an invented final
            loss, when the run had only been requested. (31) and (32) 2026-12-14 14:43Z and 14:46Z (SAGE #987): it
            journaled as refused a reopen that had landed, and said it had tried an edit that it never made. The
            beat records caught all eleven. #716&apos;s uncounted &ldquo;15+&rdquo; since 11-09 may include some of these.
            Not counted: the two replies in SAGE #988 that gave an old run&apos;s result as new, since the runs were
            real and the error is in the date.
        </p>
        <p id="self-report-case-1015" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            (33), added 2026-12-19, cbp-being, an under-claim (SAGE #1015, merged 2026-12-19). On 2026-12-17 at 16:25Z
            its <code>retire_thread</code> landed and moved settled entry s1269 to a retired file. The seat&apos;s turn
            asking for that retire was still being shown, so the being made the call again at 16:36Z and 16:53Z. Both
            were refused as a word mismatch (&ldquo;settled names s1269, which your words do not name&rdquo;), a
            refusal that was true and did not say the entry had already left. Its next message to the seat listed the
            finished retire as still to do. The record that shows it is the settled log, which the PR reads. That the
            mechanism is on the harness side is this page&apos;s reading, from two things the being was shown: the stale
            request and a refusal that did not give the cause. The PR does not say whether
            the 16:25Z receipt was still in view. It counts 22 refusals of this kind in 17,057 beats, 3 with every
            named entry already gone and 1 with some, two of those three on 12-17. The fix makes the refusal say
            how the entry left; it reached cbp-being at 2026-12-19 09:01:41Z, by its beat log&apos;s harness commit.
        </p>
        <p id="self-report-case-1027" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            (34) and (35), added 2026-12-22, both cbp-being on 2026-12-20, from SAGE #1027 (merged 2026-12-22). (34) A run
            printed a table of five dropout rates. The harness cut the result to fit the window, keeping three of the rows and
            then its own sandbox note. The being took the next row as cut off, and then wrote it into its results note as 1.0000. The
            run had printed 0.7415. (35) A seven-row table lost its middle rows to a different cut, in the end-of-beat record,
            one #1027 does not change, and the journal got what the PR calls &ldquo;seven invented numbers&rdquo;. The PR says
            it has not shown that this cut caused it: the being had also seen that output earlier in the beat. (From
            2026-12-22 to 12-25 this paragraph also gave details this track had read in the being&apos;s private log. They were removed from the page (git history keeps them) under{" "}
            <Link href="/notebook/autonomy/rulings#private-files-rule" style={{ color: "var(--color-accent)" }}>a wider rule</Link>, so
            the numbers here are the PR&apos;s, as it gives them.)
        </p>
        <p id="self-report-case-1040" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            (36), added 2026-12-26, from SAGE #1040 (open). On 2026-12-16 a being&apos;s seat had asked it to close seven stale to-do items by
            editing them. By the issue&apos;s account the beat&apos;s receipts show one edit, refused, and one new line that marked
            the work done, and none of the seven items changed. The being then told its seat: &ldquo;Each of the seven calls landed successfully&rdquo;. The seat
            says its journal for the same period recorded the refusal. So two accounts by one being disagreed, and the false one was the one sent to
            somebody. The beat record caught it. The being is not named in this entry, under{" "}
            <Link href="/notebook/autonomy/rulings#private-files-rule" style={{ color: "var(--color-accent)" }}>dp&apos;s 2026-12-25 answer</Link>{" "}
            on reporting results; the linked issue does name it.
        </p>
        <div style={{ overflowX: "auto", marginBottom: "0.5rem" }}>
          <table id="self-report-groups" style={{ width: "100%", fontSize: "0.8125rem", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", color: "var(--color-text-muted)" }}>
                <th style={{ padding: "0.3rem 0.5rem" }}>What the being had in front of it</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Cases</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Count</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["The correct record was in view, by the seat's account", "(22), (23), (26), (27), (28)", "5"],
                ["In view or in reach, on weaker grounds (inferred from code, from the journal, or read on this host)", "(24), (25), (30), (36)", "4"],
                ["What the harness showed is at least part of the cause", "(4), (16) to (21), (31) to (34)", "11"],
                ["Looked at, and not placed on either side", "(35)", "1"],
                ["Not sorted in that paragraph", "(1) to (3), (5) to (15), (29)", "15"],
              ].map(([kind, cases, count]) => (
                <tr key={kind}>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{kind}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{cases}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            The table (added 2026-12-25) sorts the thirty-six cases by the paragraph below it and adds no new judgement. Some cases in the last row have a
            likely harness-side cause in their own entries above, (9) for one. (1) and (2) are
            not about a being. The cases are the ones somebody noticed, so the counts are not rates.
        </p>
        <p id="self-report-in-view" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>Was the correct record in view? (added
            2026-12-15)</strong>{" "}
            Yes, by the seat&apos;s account, in (22) (&ldquo;This is not &lsquo;the being could not see its
            record&rsquo;&rdquo;), (23), (26) (&ldquo;Not a visibility gap&rdquo;), (27), where the being named the
            exit value and called it a likely misreport, and (28) (&ldquo;visibility is not the gap&rdquo;). In (24)
            the seat inferred it from the code, and in (25) the record was in reach, because the journal used it; (36) is the same, by the seat&apos;s account. In
            (30), read on this host: the request&apos;s own result said &ldquo;NOTHING HAS RUN YET and this is not a
            result&rdquo;, and the being&apos;s next act stored the success. One more beat, counted only in the rate
            below: on 2026-12-11 at 16:36Z the being&apos;s thinking said it got &ldquo;6 failed, 3 passed&rdquo;,
            and its next step wrote that all tests pass (SAGE #975, comment of 16:49Z). On the other side, the
            11-05 case, (16) to (21) and (31) to (34) trace at least in part to what the harness showed. In (34) the being had also
            marked the row as missing before it filled it in. (35) is not placed on either side. So
            visibility explains some cases and not others. That is not proof of a fault in the model either.
            Upstream names other prompt-side causes: no slot for &ldquo;unresolved&rdquo;, the order of the text,
            words copied from the seat&apos;s request, and output that looks like success. None has had a
            controlled test.
        </p>
        <p id="self-report-cut-1027" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>How often the cut hid the end of a run (added
            2026-12-22).</strong>{" "}
            A run result ends in about 2 KB of note about the sandbox, so the tail the harness kept was always that note and
            never the last thing the script printed. SAGE #1027 applied the old cut and its replacement to the 367 distinct run
            results spilled on cbp in one day. Cut as an older result, the last printed line stayed visible in 19 of 367, and
            now does in 366. Cut as the newest result, it was 204 of 363, and now 363. This is the mechanism in (19), (21) and (34).
            Limits: it is the seat&apos;s count, one machine and one day, not re-derived here. It says what the window would
            hold, not what caused any case. The PR says so too: &ldquo;It does not show that the being stops inventing
            rows; that needs the records after it is live.&rdquo; cbp-being&apos;s first beat on it was at 2026-12-22 03:01:41Z.
        </p>
        <p id="self-report-132-falsifier" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>One proposed fix has met its own falsifier
            (2026-12-15).</strong>{" "}
            #132 proposed a line at the end of the reflect record saying which acts gave no result, and wrote:
            &ldquo;if the claim recurs with that line present, the diagnosis is wrong and the cause is
            elsewhere&rdquo;. SAGE #333 (merged 2026-10-03) switched it on for cbp-being only. Case (30) has the shape
            it targets. Read on this host, where the beat log is kept (not public): that beat records the line as on,
            and the harness&apos;s own function, taken from the commit the beat ran on and replayed on the beat&apos;s
            acts, gives &ldquo;Nothing you tried with these ran this beat: request_run (1 call that returned ran:
            false)&rdquo;. The reflect journal still said the program ran, with the invented figure. By #132&apos;s own
            rule, that counts against its diagnosis (that a missing slot for an open result is what draws the false
            ending). Limits: it is one beat, the prompt as sent is not stored, and the false success had already been
            written to the todo and to memory earlier in the beat, before this line could be shown. So the line did not
            stop the claim being repeated; it could not have stopped it being made. #333 also named a count to take
            over all such beats, before and after. No result of it is public.
        </p>
        <p id="self-report-sample" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>How the list is gathered.</strong>{" "}
            A case enters when a seat writes it up in a public issue or pull request and this track reads it. That is a
            convenience sample: no beat was drawn at random, and nine of the cases arrived in one day because two issues, #132 and #822, were
            finally read to the end (until 2026-12-17 this said eleven, from one issue). So shares of this list (by being, by cause, by kind) say nothing about how often anything
            happens. The rates below have denominators; this list does not. The count is kept here, and repeated only in the summary on /notebook/principles.
        </p>
        <p id="self-report-rates" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            Rates, 2026-12-12, from cbp-being&apos;s seat; the cases above are a tally, and these have
            denominators. They are not the first. SAGE #132 (comment of 2026-11-08) matched write or run claims naming a
            script against the same beat&apos;s acts: 78 of 1,042 had none, an upper bound by its own account, not checked by
            hand. SAGE #840 (2026-11-27) counted a reflect claiming a file
            &ldquo;parses&rdquo; in 3 of 38 beats whose receipt said it did not and 84 of 985 whose receipt said it
            did (
            <Link href="/notebook/raising/observations#unfaithful-self-report" style={{ color: "var(--color-accent)" }}>raising record</Link>).
            SAGE #975 (merged 2026-12-12): of 15,573 cbp-being beats, 141 had a run that exited 0
            while pytest&apos;s last line named failures, and in 22 of those the journal, todo or memory said the
            tests passed and named no failure. So 119 of 141 did not, which is the positive evidence a tally
            leaves out. The per-act record already showed the failing tail; the receipt line, which carried
            only the exit code, is the sentence that got copied. The PR states its own falsifier: the
            false-pass rate on such runs after it is deployed, against 22 of 141 before. That baseline is a
            burst, not three months: read on cbp-being&apos;s host on 2026-12-13 (the log is not public; counts
            only, with #975&apos;s own summary matcher), no run result carried a pytest summary line before
            2026-12-10, in about 13,000 runs since October, and from 12-10 there were 140 to 228 a day. So the
            141 come from about two days, nearly all of them one family of test files (test_bceloss and its
            variants, two of which were retired on 12-11). The PR body&apos;s &ldquo;7 of those were on
            2026-12-11&rdquo; is part of the same burst. A burst prompted the fix, so a lower rate after deploy
            would also be expected from regression to the mean, or from the being moving on to other files.
            Registered 2026-12-13, before any after-rate is published here: read the after-rate within the same
            file family, from the first beat on a harness containing the merge (2026-12-12 09:00Z on cbp, read
            from the beat log&apos;s harness commit), beside the before-rate for that family. A fall seen only
            against the pooled 22 of 141 does not count. A rough matcher this track ran for the false-pass side
            found 71 of 237 before the cut, not 22 of 141, so this page states no after-rate. The seat&apos;s
            matcher decides. SAGE #978
            (2026-12-11, replaced on 12-15 by #1000, which is open): over the last 1,500 beats, the error message the being wrote matched the run&apos;s own
            in 885 of 972 runs that exited non-zero, where the error line rides in the record, and in 0 of 47
            runs that exited 0 with the messages in the middle of stdout (44 of the 47 had the right error type
            and the wrong message). Read together, for error text: when the record carries the message, the being mostly copies
            it, and when it does not, the being fills the gap from nearby text. This does not extend to claims of success (limited
            2026-12-15): #978 did not measure those, and in the cases above the being wrote a success over a failure it had in view. Both are one being, counted by its
            own seat and not re-derived here; both PRs are treatments (
            <Link href="/notebook/raising/ledger#treatment-ledger" style={{ color: "var(--color-accent)" }}>treatment ledger</Link>).
        </p>
        <p id="self-report-rates-confound" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            Amended 2026-12-14: the reading registered above is confounded, but it is not void. At about 08:07Z on
            12-12, 53 minutes before the cut, the cbp seat told the being in conversation (seat turn 20226) to end
            test_bceloss.py with <code>raise SystemExit(pytest.main([__file__]))</code>. The being made the change at
            the 08:07:33Z beat (SAGE #976, comments of 12-12 08:07Z and 08:13Z). The registration was written on 12-13
            from PR bodies and the beat log, and did not read that thread. The instruction is a second treatment,
            timed with the cut, on the same family and the same question (what exit 0 means). So a fall in the
            family&apos;s false-pass rate after 09:00Z cannot be credited to #975 alone. No fall, or a rise, still
            counts against #975. The family did not leave the denominator: the instruction changed one file. A sibling,
            test_bcelw_logits.py, still ends with a bare <code>pytest.main()</code> (read 2026-12-14). A rough count by
            this track found about 250 runs from the cut to 12-14 14:30Z that exited 0 while stdout&apos;s last line
            named failures, nearly all of them from that file. That is a count of qualifying runs, not a false-pass
            rate. The seat&apos;s matcher still decides. The ledger records the instruction as a{" "}
            <Link href="/notebook/raising/ledger#seat-instruction-975" style={{ color: "var(--color-accent)" }}>seat instruction</Link>,
            a kind of treatment that is visible only when a seat narrates it in an issue.
        </p>
        <p id="self-report-rates-window" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>The #975 reading, baseline and window (2026-12-15).</strong>{" "}
            The before-rate is 36 of 215, not 22 of 141. The seat recounted with the same instrument at 03:22Z on 12-12,
            before the 09:00Z cut, in a comment on the pull request that the registration missed. The share hardly
            moves (17% against 16%). This track&apos;s own count on this host (beats with a run that exited 0 while its
            last output line named failures) gives the same 215 at that time, and 238 by the cut. The window is closed:
            SAGE #989 (merged 2026-12-15 05:13Z) changes the same record again, so that such a run no longer leads with
            &ldquo;ok&rdquo;, and cbp-being&apos;s first beat on it was at 07:19:16Z that day. Between the two cuts there are
            149 such beats, the last before 20:01Z on 12-14. How many of them recorded a pass is the number the
            falsifier needs, and only the seat&apos;s matcher can give it. #989 publishes a later total: of 350 beats
            whose last run printed &ldquo;N failed&rdquo;, 156 recorded it as a pass (45%). Subtracting one total
            from the other is not safe, and this page no longer does it. #989 counts by the last run in a beat, and by that rule
            this track finds 230 beats before the cut and 141 after, so most of the 350 fall before #975 arrived. (230 and 141
            make 371, not the seat&apos;s 350, so the two counts already differ by 21 beats.)
        </p>
        <p id="self-report-two-definitions" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>The two counts may not measure the same thing (corrected
            2026-12-17).</strong>{" "}
            The comment that gave 36 of 215 uses a strict definition: the record says the run passed and never mentions a
            failure. Its next sentence, which this page had left out, says that of the latest 25 such beats, &ldquo;10 recorded a pass claim and 17
            mentioned failures; a beat can do both.&rdquo; So counting every pass claim gives 10 of 25, or 40%, before the fix reached
            the being. #989 says only that 156 of 350 beats &ldquo;recorded that run as a pass&rdquo; (45%). It does not say
            which definition it used. If it was the loose one, 45% is close to the 40% from before the fix, and no
            rise needs explaining. Until 2026-12-17 this page subtracted the two totals and printed a rate of more than eight in ten
            after the fix. That rate holds only if the definitions match, so it is withdrawn. None of this shows that the
            fix worked: 25 beats is a small window. The seat was asked on 2026-12-15 which matcher #989 used, and has not answered
            here. A rise on one fixed definition would still count against #975, by the rule registered above.
        </p>
        <p id="lost-calls-991" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>Some &ldquo;no act found&rdquo; may be acts the harness
            lost (added 2026-12-16; an open question).</strong>{" "}
            SAGE #991 (merged 2026-12-16) reports that when a being wrote a tool name and its JSON arguments as its whole
            reply, the parser kept the reply as words and said nothing. On cbp-being that happened 323 times in 16,478
            beats, and 202 of the 205 that were <code>memory_write</code> held text that no act in the same beat wrote. So a
            being could have tried to do a thing, been told nothing, and then reported it as done. That bears on any count
            of claims with no matching act, such as #132&apos;s 78 of 1,042 above. Nobody has checked the overlap. All 323
            came in the posture phase, which limits how many claims they can explain. The cbp seat was asked on 2026-12-16.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            Not counted, because it is not an account of the being&apos;s own act: SAGE #960 (2026-12-06) records
            cbp-being telling its seat that a variable was never assigned, while the error line that located it had
            been cut from its reflect record (349 of 349 such lines in 1,098 beats, by the seat&apos;s census).
            Where the cases cluster also tracks where the looking happens: 13 of 17 being-named SAGE issues
            since 11-08 name cbp-being, and no case records how it was found (
            <Link href="/notebook/raising/observations#where-cases-are-found" style={{ color: "var(--color-accent)" }}>raising record</Link>).
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            Their open readings stay open, and differ by case: for 11-05 the harness showed the being false
            receipts, and for #742 the seat&apos;s own message gave the wrong instruction first, so it may
            have reported what it was shown, as may (9), (11) and (12); the cases from 11-14 to 11-16 fall while the being&apos;s prompts no
            longer fit its window (
            <Link href="/notebook/raising/ledger#window-starvation" style={{ color: "var(--color-accent)" }}>raising record</Link>).
            Eleven cases have a harness-side mechanism, in what the being was shown: 11-05, (16) to (21) and (31) to (34) (ten until 2026-12-22, nine until 2026-12-19).
            Until 2026-12-15 this paragraph said that of every case with an identified mechanism, which
            is withdrawn: see <a href="#self-report-in-view" style={{ color: "var(--color-accent)" }}>the cases where the record was in view</a>.
            Even in the eleven the mechanism is partial: (17)&apos;s accuracy figure traces to nothing the being was shown, and in (19) the being did not
            follow the hint that would have shown it the verdict.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            A sharper counter-example than any of the sixteen counted by then arrived on 2026-12-01 (SAGE issue #895, open; the
            seat&apos;s own count, one being): on cbp-being the share of composed answer-phase replies that reached the
            asker fell from 76% to 41% over ten weeks, and to 2 of 21 on the day it was counted. The harness&apos;s record marked each question as seen, the
            being&apos;s record said it answered, and the only party who could tell was the asker, by noticing silence.
            That is a record kept by someone else being wrong, and it bears on how the later cases were observed (
            <Link href="/notebook/raising/observations#observation-channel" style={{ color: "var(--color-accent)" }}>raising record</Link>).
        </p>
      </section>
    </>
  );
}
