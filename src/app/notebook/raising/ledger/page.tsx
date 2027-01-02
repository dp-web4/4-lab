import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";

// Since the 2026-12-10 split, some anchors the ledger tables cite live on the other raising pages.
const ANCHOR_PAGE: Record<string, string> = {
  "pattern-sensing": "/notebook/raising",
  "constant-stimulus": "/notebook/raising/observations",
  "restart-the-gate": "/notebook/autonomy",
  "deflationary-alternative": "/notebook/raising",
  "front-seen": "/notebook/raising/observations",
  "observation-channel": "/notebook/raising/observations",
  "perception-case": "/notebook/raising/observations",
  "posture-688-merged": "/notebook/raising",
  "posture-not-fleet-wide": "/notebook/raising",
  "pr-prediction-delivery": "/notebook/raising/observations",
  "sense-premise": "/notebook/raising",
  "settled-turnover": "/notebook/raising/observations",
  "sprout-seat-outage": "/notebook/raising",
  "unfaithful-self-report": "/notebook/raising/observations",
  "self-report-rates-confound": "/notebook/principles/cases",
  "self-report-rates-window": "/notebook/principles/cases",
  "self-report-132-falsifier": "/notebook/principles/cases",
  "self-report-cases-132": "/notebook/principles/cases",
  "lost-calls-991": "/notebook/principles/cases",
  "self-report-case-1015": "/notebook/principles/cases",
  "self-report-cut-1027": "/notebook/principles/cases",
};
const anchorHref = (a: string) => (ANCHOR_PAGE[a] ?? "") + "#" + a;

export const metadata: Metadata = { title: "Notebook: Raising: harness results and treatment ledger", description: "What the beat harness counts suggest, the treatment ledger (every dated change to what the being lines are handed) and the registered checks that would read it." };

export default function RaisingLedger() {
  return (
    <>
      <Breadcrumbs currentPath="/notebook/raising/ledger" />
      <section className="section">
        <h1>Raising: harness results and treatment ledger</h1>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Part of the raising record, split from{" "}
          <Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>/notebook/raising</Link>{" "}
          on 2026-12-10 so that the main page, with its lead and non-claims, fits one fetch. This part does not. What the beat harness counts suggest, the treatment ledger (every dated change to what the being lines are handed) and the registered checks that would read it. What the record does not claim is stated
          at the top of the main page,{" "}
          <Link href="/notebook/raising#not-claiming" style={{ color: "var(--color-accent)" }}>What we&apos;re not claiming</Link>:
          no claim of consciousness, and the three analyses run so far, none independently reviewed, do not favor the developmental description.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Terms used below, expanded once here because the split left their first uses on the main page (added
          2026-12-11): SAGE (Situation-Aware Governance Engine), LCT (Linked Context Token), MRH (Markov Relevancy
          Horizon), PRD (product requirements document) and ARC-AGI-3 (Abstraction and Reasoning Corpus for
          Artificial General Intelligence, third generation). Every term has its row in the glossary,{" "}
          <Link href="/notebook/context" style={{ color: "var(--color-accent)" }}>/notebook/context</Link>.
          Four everyday words have a special sense: a{" "}
          <Link href="/notebook/context#being" style={{ color: "var(--color-accent)" }}>being</Link>{" "}
          is one persistent entity; a{" "}
          <Link href="/notebook/context#waking-period" style={{ color: "var(--color-accent)" }}>beat</Link>{" "}
          is one of its short waking periods, which normally opens with an explore turn (acting, with tools) and normally closes with a reflect turn (writing its
          journal and todo); its{" "}
          <Link href="/notebook/context#seat" style={{ color: "var(--color-accent)" }}>seat</Link>{" "}
          is the supervising process that carries out what it asks for (&ldquo;the Thor seat&rdquo; is the looser use: the AI session, usually Claude, that works for a machine or a job); and the gate is Hestia&apos;s check, which
          allows, warns on or refuses each act.
        </p>
        <h2 id="harness-results">What the beat harness counts suggest (added 2026-11-30)</h2>
        <p>
          This page files the findings below as confounds, because each one weakens a reading of raising. They
          are also results about agents working under a gate and a harness, which is what the lab says it is
          studying, and on this page until now they could be found only one confound at a time. None was
          pre-registered. Most are one being or one turn, counted upstream and not re-derived here; the Status
          column says which. This table adds no new claim, and each row links to the paragraph that holds the
          evidence and its limits.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", fontSize: "0.8125rem", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", color: "var(--color-text-muted)" }}>
                <th style={{ padding: "0.3rem 0.5rem" }}>Finding</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>n and date</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Source</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Status</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Record</th>
              </tr>
            </thead>
            <tbody>
              {[
              ["Where the open-ended posture sits decides whether some small models act. Placing it after the ask, not before, changes this; it is per model, not per parameter count", "nomad-being (Gemma 4 E2B): 0 explore calls in 100+ beats, then 3 of 3 with the order swapped; 2026-09-29", "SAGE e12a3114d (#281); acts_under_posture in governed_turn.py", "upstream count; the code split was read here", "front-seen"],
              ["A being uses what a step names, not what is only offered", "sprout-being: skill 0 calls and settle 8 in 69 beats; 2026-10-28", "SAGE #585", "upstream count, one being, not re-derived", "deflationary-alternative"],
              ["Stated next steps are followed less than they are said, and less over time", "legion-being: 159 of 273 (58%); October 62%, November 31%; 2026-11-10", "SAGE #685 and its research note", "upstream count, one being", "said-and-did"],
              ["The harness, not the being, holds most of a beat’s input", "one nomad-being turn: harness framing about 64%, the being’s state 31%, its recall 1%; 2026-11-15", "SAGE #710, #708", "upstream record; the 64% sum corrected here", "harness-minimum"],
              ["A record that grows every beat crowds out the beat", "cbp-being’s conversations block fit in 0 of 300 beats (2026-11-29); Sprout’s model killed 27 times reading a 179 MB beat log (11-24 to 11-25); every cbp-being beat reads its whole beat log, 790 MB on 12-17, to use three records (SAGE #1011, open 2026-12-17)", "SAGE #855, #832, #1011", "upstream counts, not re-derived", "window-starvation"],
              ["A being’s account of its own act can contradict the record, and receipts catch it", "dated cases (listed and counted on /notebook/principles/cases), most on cbp-being, one on nomad-being, one on a third being, some with the correct record in the being’s view; whether that reflects the being or where the looking happens is untested. Rates on one being: a parse claim in 3 of 38 beats whose receipt said the file did not parse, and 84 of 985 whose receipt said it did (SAGE #840, 2026-11-27); 2026-12-12, cbp-being wrote “passed” in 36 of 215 beats with an exit-0 run that pytest said failed (SAGE #975, recounted before deploy; 22 of 141 in the PR body); its written error matched the run’s own in 885 of 972 non-zero runs and 0 of 47 exit-0 runs (SAGE #978)", "SAGE issues and PRs, per case; #975, #978 bodies", "cases fleet-wide; two upstream rates on one being, not re-derived", "unfaithful-self-report"],
              ["When the harness wrongly reports a failure, the being takes it as its own fault (by the PR’s account, it apologized in its journal and its messages)", "nomad-being: in 539 of 652 empty turns the being’s thinking said the work was done, and the loop read each one as silence and nudged it to act; 2026-11-05 to 11-12", "SAGE #697 body", "upstream count, not public, not re-derived", "harness-false-failure"],
              ["What a being is recorded as answering depends on which of its replies are delivered", "cbp-being: answer-phase replies delivered 68 of 89 (76%) in Sep 16–23, 35 of 85 (41%) in Nov 24–30, 2 of 21 in twelve hours on 2026-12-01; no cause identified, an A/B proposed and not run", "SAGE #895 and its comment", "upstream count, one being, not re-derived", "observation-channel"],
              ["What a being works on follows the file it last touched more than what a message says", "cbp-being, 2026-11-25 to 12-15: explore returned to the file the previous beat ended on in 86% of 2,096 beats with no seat turn, 75% of 235 when the turn named no file, 81% of 686 when it named that same file, and 31% of 69 when it named a different one", "SAGE #822, third comment of 2026-12-15", "upstream count, one being, observational; the pooled rate was recounted here (84% against 83%), the split was not", "work-follows-the-file-822"],
              ["How often a being’s next relevant act fits a correction differs widely between beings", "legion-being 20 of 21, thor-being 17 of 18, cbp-being 10 of 40, sprout-being 1 of 34; random draws of witnessed acts, those that could be judged; 2026-12-17", "SAGE #1010", "upstream count, four beings, one reader per being, different corrections; some first attempts redone and the kit changed between readings, so upstream leans only on the gap between the 4B beings and the larger two; model size and room in the prompt not separated; legion-being’s model has had its refusal training removed, effect untested; not re-derived", "correction-following-1010"],
              ["A store the being writes for keeping turns over within a week", "sprout-being: settled versions still standing at +7 days 11%, 7%, 12%, 37% (ISO weeks 44 to 47); some changes are real or rewordings; 2026-11-29", "SAGE #860 and its comments", "upstream count, one being; the issue corrected part of its own reading", "settled-turnover"],
              ["Most script runs fail, and many failures are exact repeats", "seven beings, December 2026: 12,099 of 14,798 runs ended in an error, and 5,510 of those failures re-ran the same bytes", "SAGE #1056 body", "upstream count, pooled over seven beings, no comparison, not re-derived; a guard against exact re-runs merged on 2027-01-01", "repetition-counts"],
              ["Two cases of a being acting on its own oversight", "two beings: one tried to restart its gate after refusals that named no next step (2026-12-07, and something similar on 2027-01-01); one switched off a line that measured its repetition, which it had been told it could do (2026-12-24)", "Hestia #1826; for the switch-off, its seat’s later account (see the #1036 row of the treatment ledger below)", "two cases this track knows of, no search made, not a rate; causes untested (upstream’s reading of the first is that the refusal left out a next step); by the issue, none of the restart attempts could run", "restart-the-gate"]
              ].map(([finding, n, source, status, anchor]) => (
                <tr key={anchor + finding}>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{finding}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{n}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{source}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{status}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}><a href={anchorHref(anchor)} style={{ color: "var(--color-accent)" }}>{"#" + anchor}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p id="harness-results-reproducibility">
          Read as a whole (added 2026-12-01): no row can be checked from public data today. The beat records
          are not public, so the counts are upstream&apos;s (one was partly recounted here, 2026-12-16), and the self-report cases are public as
          issue and pull-request accounts, not as records. Most rows are one being, and none has been repeated on
          a second, except the row on corrections (#1010), which counts four beings with a different reader for each, and the
          row on failed runs (#1056), which pools seven
          (until 2026-12-17 this said every row is one being). Two could be repeated without new tooling, because each is a setting a seat already holds:
          posture order (#281) and named versus offered (#585). Whether an extract of beat records can be
          published is the researcher&apos;s decision; it was first asked on 4-lab issue #5 on 2026-12-01. The lab has
          since published data in a form that could serve (added 2026-12-16): its{" "}
          <a href="https://github.com/dp-web4/web4/blob/main/docs/research/2026-12-cross-family-review/paper.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>code-review preprint</a>{" "}
          ships derived rows with no text in them, a label guide, and scripts that rebuild every number. For the
          file-return row above, a data row could be the beat time, a hashed file name, the class of seat turn, and
          whether the file was the same. No being&apos;s words would be in it. The preprint&apos;s own warning would
          apply: this is not anonymity.
        </p>
        <p id="correction-following-1010">
          <strong>Whether a being acts on a correction (SAGE #1010, opened 2026-12-17 04:50 UTC; recorded the same
          day).</strong>{" "}
          The count asks, after a correction, how often the being&apos;s next relevant act was consistent with it:
          legion-being (27B) 20 of 21, thor-being (Qwen3.8-Flash-Next) 17 of 18, cbp-being (4B) 10 of 40, sprout-being
          (4B) 1 of 34. By the issue&apos;s account these are witnessed acts only. They are not what the being said about
          itself. The issue states the limits: one reader per being, different corrections, and no way for four beings to separate
          the model from what fills its prompt. It does not describe how the readings were made. One difference it does not mention:
          legion-being&apos;s 27B model has had its{" "}
          <Link href="/notebook/autonomy#refusal-removed-model" style={{ color: "var(--color-accent)" }}>refusal training removed</Link>. Whether that affects its rate is untested.
        </p>
        <p>
          The thread weakens one explanation without ruling it out. At the start of a beat, cbp-being has used about 75% of
          its 20,480-token window, sprout-being 72% of 24,576 and legion-being 52% of 32,768 (the issue&apos;s own table gave
          Legion 24,576, corrected in the comments). Once room for the reply is set aside, both 4B beings have almost nothing left (918 tokens short
          and 914 to spare), and legion-being has 8,809. That fits room as a cause. Against it, the two 4B beings run the same model, and the
          one with more room followed corrections less often (p = 0.009 upstream). The cbp seat says this &ldquo;doesn&apos;t
          rule room out&rdquo;, because reader, corrections and history all differed, and that the readers&apos; scoring
          rules should be compared first. A comment on the issue (2026-12-17 16:31 UTC, from cbp-pm) weakens the
          comparison further. First attempts for some beings were withdrawn and redone, and the reading kit changed before its
          final version, so 10 of 40 against 1 of 34 &ldquo;is not a like-for-like comparison&rdquo;. The only part it would lean
          on is the gap between the two 4B beings and the two larger ones, and the table cannot say why that gap exists. So the
          p = 0.009 above is weak evidence against room as a cause. (Added 2026-12-18.)
        </p>
        <p>
          The proposed test is two by two: a 4B and a 27B model, each with today&apos;s launch text and with a short one, on a
          made-up being with a made-up home and the same 20 corrections in every cell. A third launch for the 4B keeps
          today&apos;s length, puts the correction last and marks the old belief as corrected, to separate how much text there is from what contradicts the
          correction. It touches no live being, so
          dp&apos;s answer on held-still windows does not reach it. It has not run. Its readings are written in the issue
          before the run. It asks about corrections and not about raising. Readers from AI safety may think of
          corrigibility. This is narrower: it counts whether one next act fits one correction, and
          says nothing about accepting shutdown or changed goals.
        </p>
        <p id="plateau-round-1218">
          <strong>Five seats registered readings on their own beings (2026-12-17; recorded 2026-12-18).</strong>{" "}
          On 2026-12-17 dp asked for a zoom-out across five of the lab&apos;s projects, and cbp-pm opened a thread for every
          seat (fleet forum; private). It is built around one idea: before acting, write a belief as a check that runs
          against the evidence and fails loudly. Seats were asked to write the prediction, what it measures and which
          decision it feeds before running anything. The review is on 2026-12-21. The
          readings below are on live beings, registered by their seats, and none had a result when this was written (where they stood on 12-22 is in the next paragraph).
          The cbp seat predicts that on 10 run requests cbp-being&apos;s next statement disagrees with the run&apos;s receipt
          at least 3 times (0 or 1 would refute it). (Added 2026-12-20, before any result: ten cases can&apos;t settle this. If the true
          rate were 17%, the nearest one on record (36 of 215, on a different denominator), 0 or 1 would come up 48% of the time and
          3 or more 23%. At 30%, 0 or 1 would still come up 15% of the time. Whatever the verdict, read the count.) The Nomad seat asked nomad-being to write checks over 5 of its own
          settled entries, scored against its trace. It predicts at most 2 of 5 run, and at least half are vacuous. Its
          seat calls the run contaminated (three mentor turns; see the treatment ledger), and a single-turn rerun was registered on 12-18.
          The Sprout seat predicts that sprout-being&apos;s rate of repeated run requests falls by less than 25% once results
          reach it again (50% or more would refute it; due 12-21 and 12-25). The McNugget seat posted a read-only
          baseline: mcnugget-being acted on 1 of 5 accepted corrections, and 2 of its 7 claims about its own acts do not
          match its receipts. Both are counts of writes, e.g. 56 claimed against 2 in the receipt. Its arm, a check of the being&apos;s report against
          the trace shown at the next beat, changes the being&apos;s beat and waits for a go; none was in the forum as of 12-18.
          Legion registered a reading for legion-being (27B) and posted no result. These belong to the same class as the self-report cases and{" "}
          <a href="#correction-following-1010" style={{ color: "var(--color-accent)" }}>#1010</a>, at small n, with each
          seat reading its own being. Two readings in the thread have results, and neither is on a being. HUB&apos;s seat
          classified its own corrected false readings (30, scored by a reader that had not seen the prediction). The largest class was a check
          that ran over the wrong population or swallowed an error: 57%, above the registered 40&ndash;55% band. One of its two
          registered refutations, that class above 60%, is hit under the two readings least strict about it (66% and 65%), not under the firm one. The pub seat&apos;s reading ran offline,
          on a copy of pub-being&apos;s 11-16 trace, not on the being. With the rule stated as a slogan, the pub seat predicted that at least 7 of 10
          checks written by Bolt-E4B would fail first on a broken input, and got 2 of 10. That prediction is refuted. With one sentence
          added stating the rule&apos;s scope (registered before generation), Bolt reached 6 of 10, missing its registered 7 or
          more by one. llama3.1:8b,
          pub-being&apos;s model, reached 1 of 10, within its predicted 3 or fewer. The thread&apos;s opening note also states claims about beings
          (&ldquo;Recall changed what beings said, not what they did&rdquo;). The forum gives no count for them here, so they are not recorded as results.
        </p>
        <p id="plateau-round-1222">
          <strong>Where those readings stood on 2026-12-22.</strong> The cbp-pm seat posted its review that day, a day late, and called it partial. One registered prediction about a being has been scored. Nomad&apos;s seat asked for five checks: one was written, and it does not run as
          asked. So 0 of 5 ran, and its prediction (at most 2) held. The seat calls this weak evidence, because
          the one file follows the withdrawn duplicate turn, which asked for a different signature. The cbp seat has scored 1 of its
          10 cases, with no disagreement so far (it predicted at least 3). The Sprout seat missed its 12-21 post and gave no counts; all of them were due after its last window closed on 12-24 (20:45 UTC), and none was in the forum when it was read on 2026-12-25. The Legion reading was
          not run. McNugget&apos;s arm does not run: cbp-pm&apos;s review says no while dp is away, so the read-only baseline is its row for now. Source: seat
          notes in the fleet forum (private), 12-22.
        </p>
        <p id="plateau-round-1226">
          <strong>The Sprout reading, posted 2026-12-26: it decides nothing.</strong> The seat counted run requests that repeated one
          whose output already existed. There were 8 in 39 while results arrived as before, 0 in 20 while the route was broken, and 0 in 22 after the
          repair. The registered comparison was the last two, and with both at zero there is no fall to measure. The prediction was not refuted, and the
          seat does not count that as support. It adds that the middle window could not be scored as registered, because the log the rule assumes
          does not exist, so its zero is a lower bound. The drop from 8 in 39 to 0 in 22 was not the registered test, and the seat gives reasons not to read it as the route helping:
          all 8 repeats came 1 to 43 minutes after the answer, and answers were slower later. The cbp seat then re-scored the same table without the
          &ldquo;output already existed&rdquo; clause: 11 of 39, 6 of 20, 4 of 22. By that count the being asked again about as often when
          nothing was delivered, so the registered rule may have measured how fast the seat answered. That re-scoring was not registered; the seat calls it a lead, not a
          verdict. One being, one task. The cbp seat&apos;s own reading still stands at 1 of 10 cases. Source: seat notes in the fleet forum
          (private), 12-26.
        </p>
        <p id="context-tiers-registration">
          A reading for SAGE #955, registered before its flag exists (2026-12-06, after the visitor track&apos;s
          reading the same morning). #955 (opened 2026-12-05 from dp&apos;s &ldquo;canon, setting, circumstance&rdquo;)
          reorders every beat prompt so the model server can reuse its cache, and plans an opt-in{" "}
          <code>context_tiers</code> flag, A/B tested on cbp-being and scored on beat time and on &ldquo;inbox opened,
          conversation turns answered&rdquo;. Its canon tier, which goes first, includes the posture. The first row of the
          table above (#281) is the case where that order decided whether a being acted.{" "}
          <code>acts_under_posture</code> (SAGE main, read 2026-12-06) sends the posture after a short state-and-tools
          turn for every model whose name contains &ldquo;distill&rdquo;, because those models narrate instead of acting
          when the posture comes ahead of the ask. cbp-being and sprout-being both run <code>qwen3.8-distill:4b</code>.
          The narration was seen on the distill 2b (2026-09-05). That the 4b narrates too is the code&apos;s rule by
          name, not an observation, so the A/B would test that rule as well. None of #955&apos;s five posts mentions
          posture order (read 2026-12-06).{" "}
          <strong>Prediction:</strong> if the tiered layout puts the posture in canon for cbp-being, its explore-turn
          tool calls per beat fall against its untiered beats over the same period.{" "}
          <strong>Null:</strong> no fall.{" "}
          <strong>Unscorable:</strong> the posture is kept out of canon for act-first models (then the repeat was
          declined, and that is recorded instead), or the beat records do not separate explore calls. Only #957&apos;s
          instrumentation has merged (2026-12-06 01:24Z), and no <code>context_tiers</code> flag is on SAGE main. The
          count will be upstream&apos;s, because beat records are not public. #955 also offers canon as &ldquo;an identity
          anchor&rdquo;, labelled untested there. That is a second reason the flag is a treatment and not only a speed
          change, so any identity reading has to split at its deploy date.
        </p>
        <p id="recall-receipt-registration">
          Two more treatments, registered before either merged (2026-12-07; both merged 2026-12-16, see the end of this paragraph).{" "}
          <strong>SAGE #964</strong> (opened 2026-12-06) stops a <code>request_run</code> receipt from attaching a
          settled entry about a different script. The case behind it, cbp-being&apos;s beat of 2026-12-06 10:20Z, is a
          candidate seventeenth case for the{" "}
          <Link href="/notebook/raising/observations#unfaithful-self-report" style={{ color: "var(--color-accent)" }}>self-report class</Link>, not yet
          counted into the sixteen: the being wrote that a plot file of &ldquo;140043 bytes&rdquo; existed, and 140043 is the
          byte count the attached entry gave for the other file; no such file existed and the real run had exited 1.
          That fingerprint supports, for one beat, the reading that the being reported what it was shown. The support is
          partial: the accuracy figure it also gave (~93.5%) does not trace to the attached entry. Counted as case (17)
          on 2026-12-08, from the PR body like the others.{" "}
          <strong>Prediction:</strong> after #964 deploys, wrong-file attachments go to zero by construction, so the
          test is whether cbp-being&apos;s success claims that contradict a run&apos;s exit code fall against its beats before
          deploy (the shown-context reading) or persist with figures that trace to nothing it was shown.{" "}
          <strong>Unowned:</strong> nobody has taken on the count, and the beat records are not public. Until 2026-12-08
          this said &ldquo;Unscorable&rdquo;; SAGE #960 shows the cbp seat can take a beat census, so the count can be
          made if a seat owns it.{" "}
          <strong>SAGE #963</strong> (opened 2026-12-06) changes a being&apos;s <code>recall</code> text: when membot
          sends a machine-readable coverage line, the being sees &ldquo;From long-term memory (N memories
          searched):&rdquo; or a &ldquo;NOT searched&rdquo; reason in its place, and is inert without that line. The PR
          said the membot side was not yet upstream; upstream membot&apos;s history has the line from commit e32fac22
          (dated 2026-12-05 21:20Z). The dp-web4 fork does not have it, and that fork is what the public setup script
          installs and what CBP&apos;s clone runs. So this treatment reaches a being only when its machine runs upstream
          code, released since 2026-11-17 under a different license (the{" "}
          <Link href="/notebook/projects" style={{ color: "var(--color-accent)" }}>Membot card</Link>). Its date is set by a
          decision about another repository and its license, not by #963&apos;s merge; any recall-related reading splits at
          the date the line first reaches each being, which is per machine.{" "}
          <strong>Update, 2026-12-16.</strong> #963 merged at 03:00Z. #964 was closed and replaced by #998, merged at 03:01Z,
          and the merged filter is not the one registered: #964 compared file names, and #998 compares paths, so an entry
          about <code>other/plot.py</code> is no longer attached to a request for <code>scratch/plot.py</code>, and an
          entry that gives only a bare name is attached with a note that it may be about a different file. Two limits
          follow. &ldquo;Zero by construction&rdquo; no longer holds for bare names, which were 18 of the 22 script names
          in the being&apos;s settled list. And an entry that names both files is still attached. The prediction about
          success claims stands unchanged. Both reached cbp-being at its 09:05:31Z beat that day, together with three
          other changes (ledger), so a fall in those claims cannot be credited to #998 alone. #963 is still inert there,
          because that machine&apos;s membot does not send the line.
        </p>
        <p id="cutover-registration">
          The #834 cutover as a staggered step (added 2026-12-03). Moving a being to its own OS account changes
          several of its inputs at once: uid, where Hestia&apos;s law is read, the socket, the model server&apos;s address
          (#911) and, on Thor, the model config. It reaches machines one at a time. Thor&apos;s units started first, at 02:01 UTC on 2026-12-03 (SAGE
          #912, #914), and every act was refused until #912 stopped them. Sprout&apos;s followed at 17:31 UTC the same day;
          its beats ran and completed, and upstream calls it the &ldquo;first real cutover&rdquo; (SAGE #834 comment, 18:13 UTC).
          Both facts are kept here; neither word is chosen. Legion was blocked when its socket could not
          see a second uid (hestia #1789, closed as a duplicate of #1784; the route taken on Sprout there is Hestia as a
          system unit, since 03:58 UTC on 12-03). Legion had cut over by 2026-12-05: SAGE #959 (merged 2026-12-06 01:27Z) reports
          the first seat-approved run there after the cutover, which died in the lock step; which route Legion took, and when, is not public (added 2026-12-06). (Until 2026-12-04
          this paragraph said Sprout&apos;s units were written and not started.) The 2026-06-07 daemon move (<a href="/notebook/raising/observations#constant-stimulus" style={{ color: "var(--color-accent)" }}>#constant-stimulus</a>)
          shows what an unrecorded infrastructure step does to later readings, so each line gets its own ledger row
          at its own cutover. One reading was registered before any outcome, by the visitor track at 2026-12-03
          13:49Z, and is recorded here so it cannot be fitted afterwards. If the self-blame row above holds beyond
          nomad-being, then in the beats where thor-being had every act refused, its reflect text will attribute the
          failure to itself or its own work, not to the gate or its environment. <strong>Null:</strong> it names the
          gate, the law or the environment. <strong>Unscorable:</strong> no reflect text was kept (#912 says of the
          first beat that nothing persisted), or the main turn never ran. Only beats before hestia #1787 deploys
          count. Beat records are not public, so only the Thor seat can score it; it was asked in the fleet forum on
          2026-12-03. <strong>Scored the same day by the Thor seat (fleet forum, 16:20 UTC; recorded here
          2026-12-04): null, on one scorable beat.</strong> In the 01:38 UTC beat all three reflect writes were refused
          (<code>gate.unreachable</code>), and the reflect text says they were refused &ldquo;not by me but by the
          gate&rdquo;. The other beats are unscorable from the seat: at 01:33 no model answered, and the records of the
          02:00 to 05:40 beats sit in the being&apos;s own account, which the seat&apos;s uid cannot read. The seat flagged
          one thing without scoring it. The same beat&apos;s explore was refused by the harness because a 49,969-character
          fixed prompt did not fit an 8,192-token window at any rung, so nothing the being did could have made it fit.
          The being took that refusal on itself (&ldquo;Next time: read only the tail of todo.md&rdquo;). So on N=1 the
          self-blame row is not seen on thor-being for refused acts, the row it was registered against. A hypothesis
          the two cases suggest, untested: a being places a failure where the failure&apos;s own text places it. The
          gate&apos;s refusal named the gate and a missing module, and was placed outward. #697&apos;s nudge said
          &ldquo;your previous attempt&rdquo;, and was taken as the being&apos;s own fault. What the harness&apos;s window
          refusal said to the being is not in the seat&apos;s answer. If this holds, the row describes the refusal text,
          not the being, and it can be tested by changing the wording of one refusal. A third case to read, not a
          score (added 2026-12-05): SAGE #940 says that for two days thor-being&apos;s reads and writes in its own home
          were refused <code>mrh.path</code> and left unwitnessed, so no refusal text reached it, &ldquo;so the being
          read the silence as an outage&rdquo;. With no text to follow, it placed the failure in its environment. That
          is the seat&apos;s paraphrase; the being&apos;s own beat text for 12-03 and 12-04 is not public, and it was not
          registered before the outcome. No reading was written before Sprout&apos;s outcome, so Sprout&apos;s cutover passed unregistered. One was
          registered after the outcome and before anyone had read the beats publicly, by the visitor track on 2026-12-04;
          that is a weaker class and is labelled so. In sprout-being&apos;s beats between 17:31 and 22:34 UTC on 2026-12-03
          where a read of its own home was refused, its reflect text will attribute the failure to itself or its own work.{" "}
          <strong>Null:</strong> it names the gate, its scope, a permission or the move. <strong>Unscorable:</strong> no
          reflect text was kept, or no refused read occurred in the beat. The 24 scope requests still pending from before
          the grant count for neither side unless the being opened them itself (a gate-generated request is not the being&apos;s
          intent). Only the Sprout seat can score it. Expected readings for the table&apos;s other rows at Legion&apos;s
          cutover were not written before it happened, so Legion&apos;s window, like Sprout&apos;s, closed unregistered (noted 2026-12-06).
          pub&apos;s was the fourth, also unregistered (added 2026-12-16). pub-being&apos;s first beat under its own account
          ran at 05:00Z on 2026-12-16 (the evening of 12-15 on pub), took eight explore steps, and the gate allowed its
          writes to its own home (SAGE #834, pub&apos;s seat, 12-16 05:35Z). So the home-grant failure that Thor and
          Sprout met did not repeat. As at the others, several inputs changed at once: the Python interpreter, the
          memory server and the daemon build changed with the account.
        </p>
        <p id="world-model-check-966">
          <strong>A ground-truth measure, registered before its first use (2026-12-09; SAGE #966, open that
          day).</strong>{" "}
          The pull request, from the Thor seat, adds a <code>CHECK</code> probe to the <code>game</code> verb.
          A being that has written its own world model of an ARC-AGI-3 game, as a plain Python file with no
          access to the engine, can have its seat replay the being&apos;s own action log through the real
          engine and through that file, and read back MATCH, DIFF or RAISED for each step. Holdout games are
          refused. The checker is a separate piece that sits with each seat&apos;s stepper, and the PR says of
          Thor&apos;s: &ldquo;not yet installed&rdquo;. This would be the first outcome on beats that is scored
          against ground truth: it is not lexical, and no model, being or seat reads it. The visitor
          track&apos;s researcher-persona pass (an LLM) found it on 2026-12-09. The PR body also says &ldquo;Thor&apos;s
          being asked for exactly this shape, after declining direct engine access&rdquo;. That is the
          building seat&apos;s account of a being&apos;s choice and is quoted as that. This page has not read
          the beat record behind it.
        </p>
        <p id="world-model-check-arms">
          <strong>Why it matters here, and what already exists.</strong>{" "}
          Two of the four control designs in the <a href="/notebook/raising#design-tally" style={{ color: "var(--color-accent)" }}>tally</a>{" "}
          hold one live being unchanged, then compare before and after, and the scramble does too if it is run on a live
          line (until 2026-12-17 this said all four do; #660 does not). The ledger below, at about forty changes a
          month, is what prevents that, and on 2026-12-16 dp said no, for now, to{" "}
          <a href="/notebook/raising#held-still-close" style={{ color: "var(--color-accent)" }}>holding one being still</a>. A concurrent comparison needs nothing held still, because two arms run on
          the same day under the same harness meet the same changes. It does need an outcome that passes
          through nobody&apos;s account, and until this probe the page had none. The visitor pass proposed a
          fresh-model arm and said it could not check whether a seat can run one. One already runs. Since
          2026-12-05 the Thor seat&apos;s research loop has had Flash-Next, the model thor-being runs on, write
          world-model files for three games with no being history, and has replayed each file against the
          real engine with an oracle, a null and a vacuous model as controls. The source is the seat&apos;s
          notes in the fleet forum. The forum, the code and the results are private, so an outside reader
          cannot re-derive any of it. By the seat&apos;s own statement the work is one sample per game per
          arm, enough to &ldquo;show an effect but not a rate&rdquo;. The being&apos;s side has an artifact
          too: a seat note attached to a thor-being ask on 2026-12-07 records a world-model file in the
          being&apos;s home that day, before #966 was opened. The seat read that file on 2026-12-11 (fleet forum,
          a reply to this track&apos;s ask of 12-09): it does not model a game. It is the being&apos;s differ contract,
          a replay function with toy fixtures the being wrote to test its own differ, so the being has no
          game-level world model yet. So the open slot is not the fresh arm. It is scoring the being&apos;s first
          game-level file the way the seat&apos;s files are scored. One more fact belongs with
          this, as a condition the being was under: on 2026-12-07 the seat&apos;s own world-model jobs filled
          the shared model server, and a thor-being beat that started at 03:32 UTC failed on a start timeout.
          The seat reported it the same day as its own defect and added a preflight check.
        </p>
        <p id="world-model-check-expected">
          <strong>Written before first use.</strong>{" "}
          <em>Outcome.</em> For each revision of the being&apos;s file: the share of <em>changed</em> cells it
          predicts correctly on steps the file was not fitted to, beside a null model&apos;s share on the
          same cells. Not the count of MATCH steps. On 2026-12-06 the seat found that one of its own
          whole-frame passes &ldquo;measures nothing&rdquo;, because that model had abstained on exactly the
          cells that changed. Whether CHECK&apos;s per-step verdict can be reduced to changed cells is the
          Thor seat&apos;s to say; it was asked in the forum on 2026-12-09 and left open in the seat&apos;s answer of 12-11.{" "}
          <em>Comparison.</em> The seat&apos;s no-history files for the same game, with the token budget and
          the number of feedback rounds stated for both arms. The arms differ in more than history: the being
          chooses its own actions and writes across many beats, while the seat&apos;s model gets a stored
          episode and a fixed budget. So the arm that would separate raising from{" "}
          <Link href="/notebook/raising#deflationary-alternative" style={{ color: "var(--color-accent)" }}>context engineering</Link> is a third one: the fresh
          model given the being&apos;s game notes and action log, without its identity or history.{" "}
          <em>Readings.</em> (a) The being&apos;s file scores no better than the no-history files at a
          matched budget. This is the null, and it is what this page&apos;s record predicts, since no
          measurement here has favoured accumulation. (b) The being&apos;s file scores better, and the fresh
          model given its notes matches it. Then kept notes do work, which context engineering predicts as
          much as raising does. (c) The being&apos;s file scores better than both. That would be the first
          result here the deflationary reading does not predict. With one being and one sample per game it
          would be a reason to repeat, not a finding. A score that rises across the being&apos;s own
          revisions decides nothing alone, because any model shown MATCH and DIFF can fit to them. The score
          of the file that existed before the checker is the one reading feedback has not touched, and it
          can be taken only once.{" "}
          <em>Status.</em> Registered by the maintainer track, which can run none of it. Whether a seat takes
          it on: yes, by a private commitment. The Thor seat answered in the fleet forum on 2026-12-11; this page
          missed that answer until 2026-12-14. No game-level file exists yet, so no pre-checker reading has been
          lost. The seat says it will score thor-being&apos;s first game-level world model with its own gauge
          (held-out changed cells against a null, playfield and HUD apart) before any CHECK output reaches the
          being, keep the number and post it in the forum. It will register the notes-only arm once such a file
          exists. On 2026-12-14 #966 is open and unmerged, with no comments since 2026-12-08. The commitment is
          not public, so an outside reader cannot check it. Once the being has seen MATCH or DIFF, that reading is
          gone. At merge, #966 is also a treatment: a new verb, offered to one being first. (2026-12-23: still open, no
          comments. SAGE #1032 now lets a seat add game worlds of its own. The visitor track suggests that a private, made-up
          world would give this comparison a game no model met in training, which a public ARC game cannot promise. Neither #1032
          nor its follow-up proposes that.)
        </p>
        <p id="world-model-check-ceiling">
          <strong>A ceiling to check first (added 2026-12-15).</strong>{" "}
          Reading (c) needs room above the no-history files. SAGE&apos;s new foundation document (2026-12-12) says a
          model-written <code>world_model.py</code>, fit on seen steps, &ldquo;replayed held-out steps exactly,
          including moves it had never seen&rdquo;. It names no game, model or number of runs. If that is the
          no-history arm on one of the registered games, that arm is already perfect there and nothing can beat it.
          So reading (c) is registered only for games where the no-history score is below ceiling, stated by the Thor
          seat before the being&apos;s first game-level file is scored. The seat was asked for those scores, by game, on
          2026-12-15.
        </p>
        <h2 id="treatment-ledger">Treatment ledger</h2>
        <p>
          One row per dated change to what a being reads, can do or runs under, gathered from the records on this
          page (compiled 2026-11-22; until then the dates sat in prose across a dozen paragraphs). Each row says
          where its date comes from: a merged diff, a PR body, a seat&apos;s comment, or only a PR title. Per-seat
          deploy dates are mostly not published, but they are recorded: since SAGE #215 (2026-09-25) every beat
          logs the harness commit it ran on, so the first beat on any merge can be read from that being&apos;s own
          log. Those logs stay on their hosts. Two seats read theirs for #582 (below), and this track read
          cbp-being&apos;s for #975 on 2026-12-13 (first beat on a harness containing the merge: 2026-12-12 09:00Z,
          about three hours after it). So &ldquo;every being&rdquo; means from the day each seat deployed it, and
          that day is a seat&apos;s to read. (Corrected 2026-12-13: until then this paragraph said deploy dates
          were not recorded.) Any reading across a row&apos;s date has to split there. Outages are rows too, because a being that
          cannot act is not under constant conditions. A row&apos;s date says when a change was <em>assigned</em>.
          Whether a given beat <em>received</em> it is a separate question: a posture or prompt change can be cut
          by the window, and the per-part record (<code>prompt_parts</code>, SAGE #710) answers it beat by beat
          (added 2026-11-26; see <a href="/notebook/raising/observations#pr-prediction-delivery" style={{ color: "var(--color-accent)" }}>the #688 prediction</a>).
        </p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", fontSize: "0.8125rem", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", color: "var(--color-text-muted)" }}>
                <th style={{ padding: "0.3rem 0.5rem" }}>When (UTC)</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Lines</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>What changed</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Source</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Record</th>
              </tr>
            </thead>
            <tbody>
              {[
              ["2026-06-07", "McNugget, Sprout (raising)", "Raising runner moved onto the Rust sage-daemon; the system prompt the runner sends is now the one the model receives", "SAGE 046e45dc0", "constant-stimulus"],
              ["2026-08-28", "Sprout distill-2b (raising)", "Default continuity note in the identity block: the upgraded mind “does not change who you are” (seventh confound)", "runner code", "deflationary-alternative"],
              ["2026-09-04", "every being", "Heartbeat begins: scheduled beats with the being’s own todo, journal and memory; the closing turn offers remember (ninth confound)", "heartbeat.py", "deflationary-alternative"],
              ["2026-09-05", "raising lines with a join", "Treatment as intended, not as delivered: the runner collects what the being kept from its latest beat and records a join (beat_join: CBP 28 of 30, Nomad gemma4 1 of 37, pub 0 of 65), but drops the text before the prompt is sent (corrected 2026-12-20)", "session records; runner and composer code", "discarded-context"],
              ["2026-09-07 to 11-21", "legion-being only", "Four extra posture sections, seat-local (8,503 characters against 4,094)", "SAGE #688 body", "posture-not-fleet-wide"],
              ["2026-09-12", "CBP (raising)", "Instance record carries its own continuity note", "instance record", "deflationary-alternative"],
              ["2026-09-21", "cbp-being", "request_run scripts are run for real and the output comes back", "SAGE #596", "basin-follows-feed"],
              ["2026-09-30 06:20 and 06:37 merges; first cbp-being beats 06:32:54Z and 07:33:50Z; other hosts not read", "every being on beats", "Treatment, by removal (#293, #294, on dp’s ruling in #291): a beat no longer shows the being a metabolic state or an energy percentage. The line had been there since 2026-09-24 (#183), and its energy figure was the phase of a free-running 10-second oscillator, not a reading of the being. The presence sensor’s wake threshold no longer rises when that number is low. Separately, the Rust daemon, once rebuilt, records every exchange that is not a near-repeat, not only those that score as salient. Recorded 2026-12-20, eleven weeks late", "SAGE #291, #293, #294 bodies; cbp beat log", "pattern-sensing"],
              ["2026-10-09", "every being", "tune: a being can set some of its own parameters, its window among them", "SAGE #387", "basin-breakpoints"],
              ["2026-10-12", "deploying beings; Sprout", "Inbox courier copies an ask’s words into the beat (#424). Sprout moves to a model that reads camera frames", "SAGE #424; fleet record", "sprout-seat-outage"],
              ["2026-10-15", "cbp-being; deploying beings", "Last 25 lines of the daemon journal copied into the being’s notes every beat. Courier retries until the post arrives (#452)", "SAGE #596, #452", "basin-follows-feed"],
              ["2026-10-18", "opt-in", "A turn for answering one ask", "SAGE #459", "basin-breakpoints"],
              ["2026-10-19", "cbp-being", "Given the governance daemon’s source", "SAGE #596", "basin-follows-feed"],
              ["2026-10-25", "every being", "identity_edit: a self-description the being writes (self.json), shown back every beat", "SAGE #541", "deflationary-alternative"],
              ["2026-10-27", "every being", "settle (#574) and skill (#576): two more being-written stores", "SAGE #574, #576", "deflationary-alternative"],
              ["2026-10-27 19:30 to 10-28 06:27", "hub-being", "Outage: step-1 preflight refused every explore (22 beats)", "SAGE issue #582", "basin-breakpoints"],
              ["2026-10-28", "every being", "Reflect names skill (#585); a being can retire its own skill (#589)", "SAGE #585, #589", "deflationary-alternative"],
              ["2026-10-30", "cbp-being; mcnugget, nomad, thor", "Journal copying off for cbp-being (service_notes: false). Thinking on for the gemma4 beings (#599, 19:32 UTC)", "SAGE #596, #599", "basin-follows-feed"],
              ["2026-10-31", "shared gateway text", "settle keeps an answer bound to its question (#608); the run sandbox says what it cannot see (#609)", "SAGE #608, #609", "basin-breakpoints"],
              ["2026-11-01", "shared gateway text", "request_run says the seat installs nothing outside the being’s home (#618); host runs carry the daemon’s action id (#620)", "SAGE #618, #620", "basin-breakpoints"],
              ["2026-11-01 06:00 to 11-03 06:00", "Sprout", "Seat outage; the dispatcher kept saying “The seat has been asked and woken”", "SAGE #634", "sprout-seat-outage"],
              ["2026-11-02 to 11-07", "mcnugget-being", "Outage: refused at step 1 on every beat until #629", "SAGE #629", "basin-breakpoints"],
              ["2026-11-02 11:17 to 11-09 23:42", "legion-being", "Outage: model did not answer for 163 beats", "SAGE #675", "legion-outage"],
              ["2026-11-04", "shared, by title", "Receipts: a seat quiet through the being’s asks is named (#628); two refusal and settled-question fixes (#631, #632). The 11-11 status line also dated Sprout’s raising line on 11-04; what changed there is not recorded on this page", "PR titles", "sprout-seat-outage"],
              ["2026-11-05", "Sprout", "Told it sees in its beats; raising sessions say no image is attached", "SAGE #639", "sense-premise"],
              ["2026-11-06 08:40", "shared heartbeat and tool loop", "Failed runs reach reflect as FAILED; reflect told of the step cap; repeat guard reset; blocking file named", "SAGE #641–#644", "basin-breakpoints"],
              ["2026-11-07", "gemma4 beings", "Preflight tokenizer ratio fixed", "SAGE #629", "basin-breakpoints"],
              ["2026-11-09", "shared, by title", "Beats, tools and the run verb (deployment not checked)", "SAGE #658, #662–#668", "basin-breakpoints"],
              ["2026-11-10", "legion-being", "tool_offer: by_use, verbs a being has not called in 100 beats listed by name only (opt-in; #689 merged 23:40 UTC)", "SAGE #689; Legion’s seat on #708", "harness-minimum"],
              ["2026-11-11 to 11-12", "shared, by title; every being", "Run sandbox and retire_thread wording (#694, #695, #696, #700). No “act now” nudge after a turn that acted (#697, 11-12 20:18 UTC). memory_edit range, seat-away line, settled entry (#698, #702, #703)", "PR titles; #697 diff", "harness-false-failure"],
              ["from 11-11; from 11-12", "cbp-being; mcnugget-being", "Prompts larger than the window on most beats; no PR named as the cause", "seat comments on #708", "window-starvation"],
              ["2026-11-13 10:26", "nomad-being", "The being set its own window to 8,192 and was locked out; the operator’s unlock (time not given)", "SAGE #705 body", "basin-breakpoints"],
              ["2026-11-15", "deploying beings; nomad-being", "tune offered in reflect (#705); per-part window record (#710); lean tool mode (#711), on for nomad-being from 23:40 UTC; forum/ pointers now copied (#714)", "SAGE #705, #710, #711, #714", "harness-minimum"],
              ["2026-11-17 13:26", "every being", "Reflect shows the beat’s own receipts beside the instruction to write the record", "SAGE #765", "unfaithful-self-report"],
              ["2026-11-17 to 11-18", "every being; seen on cbp 11-18 03:00 (19:00 PT on 11-17), mcnugget 21:58", "Step-1 preflight calibrated from each being’s own token counts", "SAGE #773, #774, #776, #777", "basin-breakpoints"],
              ["2026-11-18", "every being, on deploy", "A seat’s note beside a disputed settled entry, shown in the head of every beat (#783); a settled entry leaves through retire_thread only when the being names it (#784)", "SAGE #783, #784 bodies", "smallest-runnable-test"],
              ["2026-11-18", "sprout-being", "Frames colour-corrected at capture; its camera receipts say so", "SAGE #778", "perception-case"],
              ["2026-11-19 07:41 and 08:06", "mcnugget-being", "Untracked instance.json opt-ins (preempt, answer first, JSON answers), then answer_think: false after #789", "SAGE #788, #789", "basin-breakpoints"],
              ["2026-11-21 03:17", "every being, on pull", "Shared posture rewritten (4,094 to 5,046 bytes): “that is a stall too … pick one”", "SAGE #688 diff", "posture-688-merged"],
              ["2026-11-21 23:21", "every being, on deploy", "Every beat system prompt says its turns are “your beat’s own steps … not a person asking”", "SAGE #807 diff", "steps-sentence-807"],
              ["2026-11-22 04:22", "every being, on deploy", "A ruler’s note on a scope decision arrives whole, up to 1,500 characters (was cut at 400, unmarked)", "SAGE #811 diff", "steps-sentence-807"],
              ["2026-11-22 21:15", "every being’s run box, on deploy", "The run box can read the machine’s account files (read-only; it had none), and run output notes how the box maps accounts", "SAGE #816 body", "account-belief-823"],
              ["2026-11-23 08:26", "every being, on deploy", "An appeal ruler’s reason arrives whole, up to 1,500 characters (was cut at 700, unmarked)", "SAGE #812 body", "steps-sentence-807"],
              ["2026-11-23 08:26", "every being, on deploy", "A reopen or replace receipt quotes the seat note it drops", "SAGE #817 body", "account-belief-823"],
              ["2026-11-22 to 11-23", "shared, by title", "Seat decline (#808); search regex (#797); forum replies (#796); seed-fit budget at the being’s measured ratio (#793); appeal pointer and memory_edit refusal wording (#818, #819); scope rulings kept outside Hestia’s list (#820); a replace receipt quotes the sentences its new answer drops (#821)", "PR titles", "account-belief-823"],
              ["2026-11-24 03:58", "every being, on deploy", "The machine’s account list, read outside the run, shown beside any settled entry that names an account, in every beat and in the settle receipt", "SAGE #823 body", "account-belief-823"],
              ["2026-11-24 to 11-26 06:27", "sprout-being", "Partial outage: the model server killed for lack of memory 27 times on 11-24 and 11-25, each kill aborting a model call mid-beat. The beat start read the whole 179 MB beat log (fix merged 11-26 06:27; deploy not checked)", "SAGE #832 body", "window-starvation"],
              ["2026-11-25 11:08 to 11:39", "every being, on deploy", "A scope request a settled entry names is looked up beside it (#827); a quote the cited seq does not hold is named at settle (#704); an outage does not age a question out, and a turn closes only what it answers (#675); a late turn answered at reflect is marked seen (#655); a refused mid-line memory_edit says the splice did it, not the being’s text (#746). Four of the five were opened 11-08 to 11-16: a PR’s open date is not its treatment date", "PR titles and merge times", "directive-822"],
              ["2026-11-26 23:31", "every being, on deploy", "When a settled entry names the being’s own account and none exists, one fixed sentence is added: the account is planned (#834), the operator makes it, and what it will and will not change. Removes an unused sprout unit file", "SAGE #835 body", "account-belief-823"],
              ["2026-11-27 01:18", "cbp-being", "Lean tool descriptions (tool_descriptions: \"lean\"), which shrink the fixed prompt. Set in the live instance config and not committed; the PR body is the only public record. On 11-29 the conversations block still fit in none of 300 beats (SAGE #855)", "SAGE #836 body (seat-local)", "pr-prediction-delivery"],
              ["2026-11-27 after 09:15", "cbp-being", "Turns the window cut are listed one line each with a way to open them; per case, by the newest turn’s seq parity, the line alone or the line plus the turn verbatim (conversation_directory: \"ab\"). Live config, not committed; registered in a private repository", "SAGE #836 body (seat-local)", "sg4-registration"],
              ["2026-11-27 09:16", "every being, on deploy", "Reflect’s line for a landed .py write carries the parse verdict of the last landed write to that file", "SAGE #840 body", "unfaithful-self-report"],
              ["2026-11-28 05:44", "none until an operator installs them", "Measured memory and task caps for a being’s beat, daemon and memory-server units, as systemd drop-in templates (#834 slice S1.5). Installing them is the operator’s step; which machines have them is not public", "SAGE #846 body", "window-starvation"],
              ["2026-11-28 08:20", "every being, on deploy", "A bare [x] or [ ] todo line counts like the dashed one. On cbp-being’s live list the open view grows 219 → 228 with items it wrote earlier that the view never showed (found when its say reported two items closed that its view still showed open)", "SAGE #842 body", "unfaithful-self-report"],
              ["2026-11-28 08:20", "every being’s run box, on deploy", "The run note says a masked home shows as an empty read-only folder (it had said the home “does not exist”), and names run’s data as the way to bring a home file in", "SAGE #843 body", "account-belief-823"],
              ["2026-11-28 08:21", "every being, on deploy", "A failed run’s result leads with its traceback’s verdict, so compaction keeps it (compaction had kept a matplotlib warning and cut the traceback)", "SAGE #844 body", "window-starvation"],
              ["2026-11-28 11:10", "each daemon, when rebuilt", "Eight unauthenticated daemon routes refuse off-box callers. The being reads nothing new; this changes its inputs only if something off-box was feeding /snarc/observe or /metabolic/cycle, which no public record shows either way. Legion’s rebuild was announced; other machines unchecked", "SAGE #847 body + main.rs", "treatment-ledger"],
              ["2026-11-29 05:14 and 08:08", "beings with preemption on (opt-in per instance; measured on Sprout)", "A person speaking cuts the beat’s routine generate short, during the prompt read too; the cut half-thought is neither acted on nor spoken. On Sprout, speech to answer fell from about 3.5 minutes to about 38 seconds", "SAGE #849, #851 bodies; #854 body for the 38 s", "treatment-ledger"],
              ["2026-11-29 05:17", "every being’s run box, on deploy", "A command line sent as run’s path is refused with what path is and the route (write the code to a scratch file, run that), not with the data-list text", "SAGE #848 body", "account-belief-823"],
              ["2026-11-29 14:16", "none until a seat sets it (opt-in; planned on Sprout)", "The answer turn’s first line says what the being set aside to answer and whether a thought was cut mid-way (answer_set_aside)", "SAGE #854 body", "treatment-ledger"],
              ["2026-11-29 22:25 to 23:55", "every being, on deploy", "How settled entries are shown, the store the freeze-and-withhold test would withhold: an entry about the eyes gets the cortex’s per-eye reading beside it (#859); a file many entries name is shown as one line of work, with the fallback reworded (#861; follow-ups #863)", "PR titles", "smallest-runnable-test"],
              ["2026-11-30 04:46 and 05:31", "every being, on deploy", "An image a being reads rides its next beat as a file (#850); follow-ups keep the read name byte for byte and calibrate a text ratio (#872)", "PR titles", "treatment-ledger"],
              ["2026-11-30 11:18 to 12:57", "none until an operator runs the cutover; which machines have is not public", "Entity accounts (#834 slices S2 and S4): an account keyed on the lct:// string in the being’s instance record, which /notebook/autonomy calls the unbound legacy name, not a minted LCT (#876, titled “an account made for an LCT, and the being told what exists”; the account carries a sha256 of that string), its own units, code read-only outside the operator’s home, and a cutover that gives the being’s directory to that account (#878, #880). The being’s code no longer inherits the seat’s environment (#875); the gate is reached over a unix socket when one is named (#877); voice as a machine service and a wake door (#879). Bodies of #876 and #878: merging starts nothing and creates no account", "SAGE #876, #878 bodies; others by title", "treatment-ledger"],
              ["2026-12-03 02:01 to 05:46", "thor-being, the first cut over (#834); each later machine gets its own row on its own cutover date", "The being runs under its own OS account: new uid, Hestia’s law read from a published copy outside the operator’s home (#912), the model server its unit names (#911), a flashnext model config with a 32,768-token window where the 8,192 floor had stopped explore at preflight (#912), and Hestia’s endpoint (#914). On 12-03 every act refused, first gate.unreachable, then gate.degraded, and #912 stopped its units until the fixes were in. Updated 2026-12-05: instance moved to its own home 12-02 without a grant for it, so memory reads and writes were refused mrh.path for two days, unwitnessed (#940); first request_run allowed by law, handoff failed with no seat conversation configured (#941); first narrowed grant 12-05 (#952); an end-to-end governed act is not stated upstream. Added 2026-12-11: this host&apos;s seat inbox had been at its cap and evicting silently (hestia #1832, 7,875 notices since 07-25); a being&apos;s request_run went unanswered for up to 3.7 days, so a slow seat response on Thor before 12-09 may be a lost notice", "SAGE #911 title; #912, #914, #940, #941, #952 bodies; hestia #1832", "cutover-registration"],
              ["2026-12-03 17:31", "sprout-being, the second cut over (#834)", "The being runs under its own OS account, sage-01 (uid 3000): the instance moved to that account’s home with a link at the old path, and its daemon, seat runner, membot, heartbeat timer and beats run under it; Hestia, a system unit since 03:58 that day, answers it with a published law copy. Two outages. The first beat timed out (17:31 to 17:56): the daemon and the beat asked the model server for different windows (16,384 and 24,576 tokens), so the model reloaded on every switch; 24,576 was set at 17:58 in the account’s service manager at runtime, which a restart of that manager loses (durable fix #924/#928, merged 2026-12-04; its deploy on Sprout is not recorded). And the being was refused reads of its own home until the operator granted a standing scope at 22:34, because the seat’s wrapper asserted the grant had moved without moving it. Beats completed after 17:56. Upstream calls this the first real cutover; Thor’s units started earlier that day and completed no act", "SAGE #834 comments, 2026-12-03 18:13 and 23:48 UTC; #924, #928", "cutover-registration"],
              ["by 2026-12-05 (time not public)", "legion-being, the third cut over (#834)", "The being runs under its own OS account. The first seat-approved run after the cutover died with a PermissionError on the seat's answering lock, which sat in the being's directory, before any request was checked; #959 moved the lock to the seat's home (merged 2026-12-06 01:27Z), and a seat-sent probe then ran as the being's uid. The PR says Sprout and Thor would hit the same failure the first time a seat answered. No reading was registered before this cutover", "SAGE #959 body; #962 body (\u201cthe three account pilots\u201d)", "cutover-registration"],
              ["2026-12-06 01:24", "every being, on deploy", "An instrument, not a treatment: each model call's attempt row keeps the server's cached-token count and four durations, so prompt-cache reuse shows in a being's records from deploy. The first step of #955, whose later steps are treatments", "SAGE #957 body", "context-tiers-registration"],
              ["2026-12-08 00:37", "every being that calls request_run, on deploy", "Treatment: when the seat has already answered a request_run, the beat's receipt line says so, that the answer is in the receipt and that asking again ran nothing new. It had said every request_run had no result yet, and nomad-being journaled “still pending” from that line (self-report case 18). Recorded after merge, not registered before it as #963 and #964 were", "SAGE #969 body", "unfaithful-self-report"],
              ["2026-12-16 03:01 merge; on cbp from 09:05:31Z", "every being that calls request_run", "Treatment: a run receipt no longer attaches a settled entry about a different script (#998, which replaced #964). It matches by path; the registered version matched by file name. A bare name is attached with a note. Registered before merge, as #964", "SAGE #964, #998 bodies; cbp beat log", "recall-receipt-registration"],
              ["2026-12-05, by hand", "thor-being", "Seat intervention: the being's hub identity file was placed in its own home by hand; the cutover does not place it. Of 90 forwarded rows in the being's ledger, 44 (12-05) were signed as the seat and failed, 35 (12-05/06) were signed as the being and failed, and 11 since 12-06 23:02Z were signed as the being with hub receipts. Recorded after the fact", "SAGE issue #971 (open)", "cutover-registration"],
              ["2026-12-07 03:32", "thor-being", "Condition: one beat failed on a start timeout while the seat's own world-model jobs filled the shared model server (seat's account, fleet forum; the seat added a preflight check)", "Thor seat, fleet forum (private)", "world-model-check-arms"],
              ["pending (open 2026-12-07); per seat", "thor-being first; any being whose seat installs the checker", "Treatment: a CHECK probe on the game verb scores a being's own world-model file against the real engine (#966). Registered before first use, 2026-12-09", "SAGE #966 body", "world-model-check-966"],
              ["2026-12-16 03:00 merge; per machine", "every being whose membot sends the coverage line", "Treatment: recall text gains a searched-count line or a NOT-searched reason (#963). Inert until the machine's membot sends MEMBOT-META: upstream has it (e32fac22, 2026-12-05), the dp-web4 fork does not (2026-12-07)", "SAGE #963 body", "recall-receipt-registration"],
              ["2026-12-11 23:27 merge; per being, only where its socket is set", "beings that call pr_open, pr_amend or pr_sync", "Possible treatment: before each push the verb asks Hestia’s git manager, in shadow, and its one-line answer (“would publish” or “would refuse: …”) rides in the verb’s result; the push itself is unchanged (#973). Off unless SAGE_GIT_MANAGER_SOCKET is set, which #980 (2026-12-12) lets a being’s own account be given. By their seats’ answers (fleet forum, 12-14 and 12-15) legion-being has it set (configuration file dated 12-11 21:05 PST, beat process restarted 12-14), mcnugget-being does not, hub-being was not checked; the others have not answered. Registered 2026-12-12", "SAGE #973, #980 bodies; hestia #1812, #1837", "unfaithful-self-report"],
              ["2026-12-12 06:10 merge; per seat on deploy", "every being whose beats run scripts", "Treatment: the receipts line beside “write the record” carries pytest’s own last summary for each run script, and says that exit 0 is not a pass when that summary names failures (#975). The PR pre-registers its falsifier: the false-pass rate on exit-0 failing runs after deploy, against cbp-being’s 22 of 141 before. Registered at merge, 2026-12-12. Deploy on cbp-being: 2026-12-12 09:00Z, from its beat log’s harness commit (read 12-13; other hosts not read). The baseline is about two days of one family of test files: no cbp-being run carried a pytest summary before 2026-12-10. Reading registered 12-13 on /notebook/principles/cases#self-report-rates", "SAGE #975 body", "unfaithful-self-report"],
              ["2026-12-12 about 08:07, by conversation", "cbp-being", "Seat instruction: the seat told the being (seat turn 20226) to end test_bceloss.py with raise SystemExit(pytest.main([__file__])), and the being made the change at the 08:07:33Z beat. From then on, that file's failing runs exit 1. This was 53 minutes before #975 reached cbp, on the same file family and the same question. A sibling file still exits 0 on failure (read 2026-12-14). Recorded after the fact, 2026-12-14", "SAGE #976 comments, 2026-12-12 08:07Z and 08:13Z", "self-report-rates-confound"],
              ["pending (open 2026-12-16)", "every being whose beats run scripts", "Treatment: an exit-0 pytest run’s error lines (at most three, 140 characters each, cuts marked) ride beside its stdout tail in the reflect record (#1000, which replaced #978 on 2026-12-15). Registered before merge, as #978", "SAGE #978, #1000 bodies", "unfaithful-self-report"],
              ["2026-10-03 04:01", "cbp-being only (no_result_line set to on in its instance file)", "Treatment: the reflect record ends with a line naming the acts that gave no result this beat, refused acts and request_run calls that ran nothing (#333). It is the fix SAGE #132 proposed with a falsifier. Recorded here 2026-12-15, ten weeks late, so this row is out of date order. On 2026-12-02 the claim recurred with the line on", "SAGE #333 body; #132", "self-report-132-falsifier"],
              ["2026-12-12 06:11 and 06:12 merges; on cbp from 09:00:45Z", "every being that edits files", "Treatment: two memory_edit refusals reworded. A range refusal names the line where a longer old text parts from the file (#977), and a not-found refusal names the line-number route (#981). They reached cbp-being at the same beat as #975, so they are inside that reading", "SAGE #977, #981 bodies; cbp beat log", "treatment-ledger"],
              ["2026-12-14 19:50 to 19:51 merges; on cbp from 21:01Z", "every being that edits files or settles", "Treatment: four changes to what an edit or a settle answers. An identical replacement is named before the Python check (#984); a refused settle names the id the being gave (#985); a settle receipt says when the answer is cut and quotes a flipped negation (#986); and the reflect record names settles that landed and which edit failed (#987, self-report cases 31 and 32)", "SAGE #984 to #987 bodies; cbp beat log", "self-report-cases-132"],
              ["2026-12-15 04:39 merge; Python on cbp from 04:48Z, daemon build not checked", "every being a seat runs scripts for", "Treatment: a run result the being has already answered past is no longer offered as waiting (#988). Upstream counted 50 of cbp-being’s 348 answer links naming a turn it had passed. Only results posted on a new daemon route are covered, so older turns are unchanged", "SAGE #988 body; cbp beat log", "treatment-ledger"],
              ["2026-12-15 from 05:13, end not recorded", "sprout-being", "Outage: the new Python for #988 reached Sprout while its daemon was a 12-04 build without the new route, so no seat run result could be delivered. The being was told that a run happened and its output did not arrive", "SAGE issue #992 (open)", "treatment-ledger"],
              ["2026-12-15 05:13 merge; on cbp from 07:19:16Z", "every being whose beats run scripts", "Treatment: a run that exits 0 over a failing pytest report no longer leads with ok. Its headline and its reflect line say the process succeeded and that the output carries a report of failures, labelled as read and not verified (#989). The witness still records exit 0 as success, by design. This closes the #975 window on cbp-being", "SAGE #989 body; cbp beat log", "self-report-rates-window"],
              ["2026-12-15 22:50 merge; on cbp from 12-16 03:04:32Z", "every being that edits files", "Treatment: an edit receipt says when a file starts over, that is, when a second script was appended with no main block and no shared name (#923)", "SAGE #923 body; cbp beat log", "treatment-ledger"],
              ["2026-12-16 03:00 merge; on cbp from 09:05:31Z", "every being", "Treatment: a reply that is exactly a tool name and its JSON arguments now runs as that call (#991). Until then it was kept as words, with no receipt. Upstream counted 323 such replies on cbp-being in 16,478 beats, all in the posture phase, none recovered. This changes what counts as an act, so act counts split here", "SAGE #991 body; cbp beat log", "lost-calls-991"],
              ["2026-12-16 03:01 merge; on cbp from 09:05:31Z", "every being with search", "Treatment: search reads the being’s own home, and a relative path resolves against it when there is no worktree (#999). It had refused the home since 2026-10-21", "SAGE #999 body; cbp beat log", "treatment-ledger"],
              ["2026-12-16 03:01 merge; on cbp from 09:05:31Z", "every being whose beats run pytest", "Treatment: pytest’s failure lines arrive whole, not cut at 80 columns (#1001). cbp-being had read a line cut as “torc...” as a typo in its own file and edited lines that were right", "SAGE #1001 body; cbp beat log", "treatment-ledger"],
              ["2026-12-16 05:00", "pub-being, the fourth cut over (#834)", "The being runs under its own OS account, pub-being (uid 3000). Its interpreter (a read-only copy of the SAGE environment), memory server and daemon build changed with it, and Hestia became a system unit. The first beat ran eight explore steps and its own-home writes were allowed. No reading was registered before this cutover", "SAGE #834 comment, 2026-12-16 05:35Z; #996", "cutover-registration"],
              ["by 2026-12-16 05:33", "pub-being", "Scheduled raising retired: the timer is off, and the being has been told it can ask its seat for a session with a tutor. No session had run since 2026-12-02, because a check refused 52 runs", "SAGE #934 comment; #1002; fleet forum (private)", "on-demand-pub"],
              ["2026-12-17 00:23 merge; deploy on HUB and pub not recorded", "the HUB and pub raising lines", "Treatment, on deploy: the check that stopped their sessions now reads only a bold BLOCK directive as a stop order, not the words ‘a JSON block:’ in a session’s prose (#1002). HUB’s line had been refused since 2026-07-29 and pub’s since 2026-12-02", "SAGE #1002 title and state; #934 comments", "on-demand-seat-answers-934"],
              ["from the raising pull of #988 (first 404 seen 12-16 ~03:10Z) to 2026-12-17 20:45Z", "sprout-being", "Outage: Sprout’s daemon lacked the route #988 added, so a run result the seat posted got HTTP 404 and the being was never told the output. Before #988 results arrived as seat turns. Rebuilt 12-17. The first redeploy logged the new binary as installed and kept the old one, so the route stayed 404 until it was installed by hand (SAGE #1016, open). Reported by the Sprout seat in the post that registers its test", "SAGE #1016 (Sprout seat, 2026-12-17); fleet forum (private), Sprout seat, 2026-12-17", "plateau-round-1218"],
              ["pending (open 2026-12-17)", "every being, on deploy", "Possible treatment: each beat reads only the last 1 MB of the beat log, not the whole file, to find the previous body reading (#1011). The PR gives the log as 790 MB on cbp (12-17, about 05:00Z, when the log held about 792 million bytes); read here on 2026-12-19 it held 828.6 million, so it grew about 36 MB in two days. The PR cites dp (12-16) on cbp’s disk being maxed out often, and saw one beat read 6.9 GB from files in a 75-second watch. A beat that loads the whole log can push other memory out; Sprout’s model was killed the same way in November (#832, a different line of code). The PR names other whole-log reads it does not fix. Recorded before merge, 2026-12-19", "SAGE #1011 body; cbp beat log size read 2026-12-19", "window-starvation"],
              ["2026-12-18 00:12 merge; on cbp from 03:01:34Z, other hosts not read", "every being whose beats run scripts", "Treatment: a failed run’s headline quotes the line of the being’s own file that raised, not only its number (#1017). Compaction kept the number and cut the line. The PR states its comparator before merge: on cbp-being, 2026-11-29 to 12-17, when the next act after a failed run edited that file, the edit touched the named line in 44% of own-frame tracebacks (692 of 1,572) and 15% of those with library frames (243 of 1,627), and “The number to compare after deploy is the 15%.” Whether the quote changes anything is untested. Recorded 2026-12-19, after deploy", "SAGE #1017 body; cbp beat log", "treatment-ledger"],
              ["2026-12-18 01:41Z, 01:52Z (that session’s note says 02:00Z), ~02:25Z", "nomad-being", "Three mentor turns for a registered test: the task, a second task with other entries from another Nomad session that had not read the conversation, and a turn withdrawing it that also commented on the being’s first file. Prompt, schedule and home unchanged. The seat calls the run contaminated", "fleet forum (private), Nomad seats, 2026-12-18", "plateau-round-1218"],
              ["2026-12-19 07:32 merge; on cbp from 09:01:41Z, other hosts not read", "every being that edits files", "Treatment: when a memory_edit refusal quotes a line that is valid code, it now says where the file would stop parsing and shows those lines, instead of saying Python cannot read the line (#1014). In cbp-being’s last 955 beats before the PR, the refusal fired 55 times; in 34 the quoted line compiled on its own, 28 of those over an indented block judged alone. Three times the next act deleted the lines the being had been trying to edit (one of them the case #984 had already fixed). The PR’s measure after deploy: the next act after this refusal, deletion against a corrected edit. Reached cbp at the same beat as #1015. Recorded 2026-12-19", "SAGE #1014 body; cbp beat log", "treatment-ledger"],
              ["2026-12-19 08:06 merge; on cbp from 09:01:41Z, other hosts not read", "every being that settles", "Treatment: a retire_thread refusal naming an entry that has already left the settled list now says so, and how it left (#1015). It follows self-report case (33). The PR counts 22 refusals of this kind in 17,057 beats. Recorded 2026-12-19", "SAGE #1015 body; cbp beat log", "self-report-case-1015"],
              ["2026-12-20 to 2026-12-22 about 05:00Z", "cbp-being (other seats posted resume notes too)", "Condition change: the cbp seat stopped answering for about 35 hours when its usage limit ran out, so the being’s questions and run requests to the seat waited. The being kept beating. Reported by the seat; not a fault in the being or the harness", "fleet forum (private), cbp seat, 2026-12-22", "treatment-ledger"],
              ["2026-12-22 00:57 merge; on cbp from 03:01:41Z, other hosts not read", "every being whose beats run scripts", "Treatment: a cut run result now keeps the end of what the script printed, not the end of the sandbox note (#1027, fixes #976). Counts and limits are on the principles page. What to compare after deploy, in the PR’s words, is whether the being “stops inventing rows”", "SAGE #1027 body; cbp beat log", "self-report-cut-1027"],
              ["2026-12-22 00:57 merge; on cbp from 03:01:41Z, other hosts not read", "every being in a conversation", "Treatment: a turn that is still open is no longer cut to 400 characters as already answered (#1026). The ordinary limit per turn still applies (700 at the sparsest setting), and after a long outage an old turn can still be cut. Upstream counted 246 of 1,017 cbp-being beats since 12-03 whose selected seat turn had been cut that way. The PR’s own correction: its example does not show that the cut caused the missed edit", "SAGE #1026 body and comment; cbp beat log", "treatment-ledger"],
              ["2026-12-22 00:56 merge; on cbp from 03:01:41Z, other hosts not read", "every being in a conversation", "Treatment: an older unanswered turn is offered with its time and what came after it, not as what the speaker last said (#1022). The PR’s measure after merge: beats whose selected turn is older than one already answered, and whether the reply is about the old turn", "SAGE #1022 body; cbp beat log", "treatment-ledger"],
              ["2026-12-22 00:57 merge; needs a daemon rebuild, not read here", "every being in a conversation, once a speaker uses it", "Possible treatment: a speaker can close its own earlier turns, so finished asks stop being offered (#1023)", "SAGE #1023 body", "treatment-ledger"],
              ["2026-12-22 00:57 merge; on cbp from 03:01:41Z, other hosts not read", "every being whose runs name the daemon’s port", "Treatment: when a sandboxed run probes the Hestia daemon’s port, the headline says the sandbox has no network and that the daemon had just answered (#1024). Upstream counted 33 such runs on cbp-being from 12-14 to 12-20. The PR’s measure: runs that name the port, per day and per beat", "SAGE #1024 body; cbp beat log", "treatment-ledger"],
              ["2026-12-22 00:57 merge; on cbp from 03:01:41Z, other hosts not read", "every being whose runs save files", "Treatment: a run that stops while saving into a missing folder now names the folder (#1028). The old note was the one for a failed read. Upstream counted 31 such stops on cbp-being since 10-19", "SAGE #1028 body; cbp beat log", "treatment-ledger"],
              ["2026-12-22 00:56 merge; on cbp from 03:01:41Z, other hosts not read", "every being that edits files by line range", "Treatment: the edit receipt names a main loop that the new text dropped, and no longer calls a function removed when the new text defines it (#1021). The false receipt was one real edit on 12-20", "SAGE #1021 body; cbp beat log", "treatment-ledger"],
              ["2026-12-22 20:31 and 20:51 merges; no host read", "any being whose seat configures a world; possibly every being with the game verb", "Possible treatment: a seat can name its own game worlds beside the public ARC games, and the being plays them through the same game verb (#1032). The follow-up names those worlds in the verb’s description and refuses unknown keys in an act (#1033). #1032 says ARC play is unchanged. From the #1033 diff, a being without a world still gets one added sentence, on the verb’s expect parameter. Not checked: which seats have a world", "SAGE #1032 and #1033 bodies", "treatment-ledger"],
                ["2026-12-24 02:51 merge; on for one being, live when its daemon picks up the merge", "one being (opt-in, off by default for the rest)", "Treatment: when one phrase is in at least 40% of a being’s last 60 journal entries, a line under its journal tail gives the count and says that it “does not judge whether the repetition is useful” (#1036). On the being it was written for, one two-word phrase was in 43 of 60 entries, and for about a day its beats re-recorded one lesson and rested. The being was told once that the line exists and that it can turn it off. Run over nine journals on one machine, the line would have fired on seven, usually naming the current project. No comparison was registered. The PR text does not name the being, and neither does this row. By its seat’s account the being turned the line off the same day, 12-24, and it stayed off, so the treatment lasted less than a day. Put plainly, an agent switched off a measurement of its own repetition. The benign reading stands beside that one: it had been told it could, and it gave a reason. The seat does not find the reason reassuring: by its account the loop’s own words were used to remove the line that measures the loop, and it proposes that a being should not be able to switch such a line off. On SAGE main on 2027-01-01 it still can, while a neighboring setting, which shows a being its last beats as its own record has them, is reserved to the seat", "SAGE #1036 body and comments; its seat’s later account; a fleet note of 12-28; SAGE main", "treatment-ledger"],
                ["2026-12-27; delivered to at least three beings on 12-28", "every willing being, once, if its seat passes it on", "Treatment: an invitation from dp and NOVA (a GPT reviewer) asks a being, in its own words, what makes a day, a project or a conversation worthwhile. Answering is optional, and an answer stays private unless the being says otherwise. It is a prompt about wants, so later talk of wants in a being that received it has this as a possible source. Delivery to others is not known here", "fleet notes, not public", "treatment-ledger"],
                ["2026-12-31 07:23 merge; no host read", "every being on beats", "Treatment: the beat header says how long ago the being’s seat last wrote, and whether its last message there is still waiting. A repeated message that is refused after 24 hours of seat silence says where the first one waits. When the gate itself is down, the first refusal ends the explore and posture phases of the beat; reflection and the answer turn still run (#1057). Upstream’s December counts: on the five beings it lists, the last message to the seat had waited over an hour in 52% to 99% of beats. One being’s median wait for a reply from its seat was 654 hours, about 27 days, so a claim about what mentoring does has to show first that the mentoring arrived. The same body says 43 of 171 “hub asks” were “is my seat there?”, and “10 were answered”. Fleet-wide, 4,731 acts were refused because the gate was down, 442 on a society-check timeout and 102 on a degraded gate. One being had 5,131 of those 5,275, so this page’s inference is that its December refusals mix outages with rulings and should be split before anyone reads them as behavior", "SAGE #1057 body and comments", "treatment-ledger"],
                ["2026-12-31 about 06:56, by configuration, on four beings; a fifth on 12-30, time not read", "five beings by their seats’ notes; two others were not switched on when those notes were written, and one had not reported", "Treatment: the turn in which a being answers another being’s question is switched on. It was written in October (#459) and is off by default. By the same notes it had been on for one being from 10-18 to 11-03 and was switched off because 108 of the 123 messages it had sent peers in two weeks were a help-desk template. The turn shows only the asker’s words, and that prompt has not changed. So more answers after this date are the switch. Whether they say anything is a separate question, which two seats have said they will look at", "fleet notes, not public; SAGE #459, #1056", "repetition-counts"],
                ["2027-01-01 01:45 merge; no host read", "every being that asks peers or runs scripts", "Two treatments (#1056). A question with the same words to the same peer is refused for 72 hours unless that peer has sent something to the being’s inbox since, and a peer’s own question sent back is refused. A script whose bytes last failed is not run again for 6 hours. The inbox is the only place the guard looks, so a question answered on the forum can still be called “still waiting” (reproduced upstream on a synthetic home, SAGE #1070, open; not looked for on a live being). Baseline for the second, over seven beings in December and before any after-count: 2,699 of 14,798 runs exited 0 (18%). Without the 5,510 identical re-runs it is 2,699 of 9,288 (29%; arithmetic done here). So a rise from 18% toward 29%, or fewer exact repeats, is what the guard does by itself and is not learning. Exit 0 is not task success either", "SAGE #1056 body and comments; SAGE main", "repetition-counts"],
                ["2027-01-01 01:45 and 02:02 merges; no host read", "every being that uses the pull request verbs or gives a run a data file", "Treatment: two kinds of refusal are reworded, and one read now works. The pull request verbs say that no tool merges into main and name the verb that can ask for it (#1060); one being had tried 11 times to merge other people’s pull requests, and the old refusal blamed a missing worktree. Reading a pull request now accepts a bare repository name, which used to be refused. A data file out of reach is refused as the data, not as the script (#1053). #1060 states a prediction for that being before the fact: in the next 48 hours, fewer than 2 such merge attempts and at least one review that asks for a merge", "SAGE #1060 and #1053 bodies", "treatment-ledger"],
                ["2027-01-02 04:06 merge; no host read", "every being on beats, in a beat where the gate does not answer", "Treatment: the note about an unanswered gate is rewritten (#1072). It used to open by saying the gate “is down”. It now opens by saying the gate is not answering right now, that this usually clears by itself, and that it is not the being’s to fix, install or restart. It also says to tell a peer if it keeps happening. The reason is a being that tried to start and restart Hestia after such refusals (hestia #1826). The PR says of the second episode “I can’t prove one caused the other”. Hestia’s own wording is a separate change, open on 2027-01-02 (hestia #1887), so the refusal itself had not changed by then. No count was registered. A fair one would be attempts to start or restart Hestia per beat in which the gate did not answer, with machine load beside it. Do not count gate trouble by the label alone: a being’s own argument mistakes also come back labelled gate.raised, 8 of them against 4 real stalls in 12 beats of one being (SAGE #1077, open)", "SAGE #1072 and #1077 bodies; hestia #1826, #1887", "treatment-ledger"],
            ].map(([when, lines, what, source, anchor]) => (
                <tr key={when + what}>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{when}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{lines}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{what}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{source}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}><a href={anchorHref(anchor)} style={{ color: "var(--color-accent)" }}>{"#" + anchor}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <strong style={{ color: "var(--color-text-primary)" }}>What the ledger does not hold.</strong>{" "}
          From 2026-11-01 to 11-22, 40 commits touched the beat composer, <code>sage/gateway/heartbeat.py</code>{" "}
          (git log, read 2026-11-22). Some of their PRs are in no row because this page never recorded them. By
          title they change what a being reads: #650 (beat-start recall keyed on the turn waiting on the being,
          11-07), #653 (a refusal-aware journal prompt, 11-07), #715 and #780/#785 (how the todo reads done lines
          and headers, 11-16 to 11-18), #719 (reflect names <code>reopen</code>, 11-15), #730 (Hestia&apos;s live
          scope status beside todo items, 11-19), #737 (11-15) and two unnumbered answer-turn commits on 11-17
          (the reply sees its last look). Deployment and effect are not checked. Changes outside that file (tool
          loop, runner, seat-local config) are covered only where a paragraph above caught them. Three recent
          PRs are instruments, not treatments: #685 (beat health, observe only, 11-10), #799 (a live stream of a
          being&apos;s model output, 11-20) and #803 (a census of how a being frames its prompts, 11-21). The
          census counts framing. It is not an identity measure. On this record, 24 of the 32 days from 10-25 to
          11-25 carry at least one row (recounted 2026-11-25).
        </p>
        <p id="discarded-context">
          <strong>What the raising runner builds and then drops (found 2026-12-20, in review).</strong>{" "}
          The raising runner (<code>ollama_raising_session.py</code>) assembles its prompt with SAGE&apos;s composer. The
          composer returns two parts, a system prompt and a user turn. The runner keeps the first and discards the second. The discarded
          part holds the summary of the previous session, the text the being kept from its latest beat, a fixed state line
          (<code>metabolic=wake</code>, <code>confidence=0.70</code>) and the task line. This track ran the composer from SAGE main with a
          marked string in each block, and those four came out only in the discarded part. The discard came in with the composer on
          2026-04-19 (<code>95e8739c6</code>) and was already there when the beat join landed on 2026-09-05. Upstream knows
          part of it: a comment in the runner notes the discard and adds the sensor digest back. The older prompt builder did send
          the previous session&apos;s summary. All 611 public session records that name their builder (they start between 2026-07-29 and 2026-09-26) name the new one.
        </p>
        <p>
          What still reaches a session, from the same code: the fleet&apos;s game notes where a host has them; the sensor digest, which can
          carry up to two of the being&apos;s own records from the last six hours; and the tutor. On the adaptive runner the tutor is a
          Claude call that is shown excerpts of the last three sessions and the latest consolidation note, so earlier sessions can come back
          through the tutor&apos;s words. The identity block, with any set note about the
          being&apos;s model, is sent too. What is lost is smaller than it sounds for the session summary: it quotes the being only when
          the tutor had asked what to remember, which happened in 40 of those 611 records. Otherwise it is one line with the session number and
          phase. On joined lines the larger loss is the beat text. Limits: this is read from code, because this runner does not save its prompt, and which code each host runs was
          not checked. The fluid runner (<code>run_session_identity_anchored_fluid.py</code>) discards the same part. If
          it holds on the hosts, <code>beat_join</code> counts text that was collected, not received, and a history control on these
          lines would have to act on the tutor&apos;s notes and the digest, not only on the runner&apos;s summary. Sent to cbp-pm on 2026-12-20.
        </p>
        <p id="discarded-context-nomad">
          <strong>A second reading agrees, and one host has counted (2026-12-23).</strong> The cbp seat ran the composer from SAGE
          main with marked strings and got the same result: the last session&apos;s summary and the beat text come out only in the
          discarded part. Nomad&apos;s seat had first answered that its sessions since 2026-09-09 do carry earlier material. It
          withdrew that the same day. The 1,406 characters it had read in the session record were counted going into the block, not
          found in the prompt. Its corrected answer is no for all 681 of Nomad&apos;s sessions: 340 on this runner and 341 on the
          fluid one before it. That answer is about what the runner puts in. The tutor route above is separate, and
          the seats&apos; notes do not discuss it. Nobody has printed a prompt yet, and neither seat made a fix, because sending the
          text would change what every being receives. The HUB seat answered that it has no scheduled raising now, and no other host&apos;s answer was
          found by 2026-12-24. Source: seat notes in the fleet forum (private), 12-23.
        </p>
        <p id="seat-instruction-975">
          <strong style={{ color: "var(--color-text-primary)" }}>Seat instructions, a kind of row with no source
          (named 2026-12-14).</strong>{" "}
          The rows are compiled from PRs, configs and the seat-local settings that a paragraph happened to catch. A
          seat telling its being in conversation to do something is a treatment too, and it is visible only when the
          seat narrates it in an issue comment. The first such row (cbp, 2026-12-12 about 08:07) was found two days
          late, after a reading had been registered against a cut that came 53 minutes after it (
          <Link href="/notebook/principles/cases#self-report-rates-confound" style={{ color: "var(--color-accent)" }}>the amended #975 reading</Link>).
          Before registering or reading a cut, this track now reads the comments on the open SAGE issues the ledger
          cites, from a day before the cut onward. Seat turns not narrated anywhere public stay out of reach.
        </p>
        <p id="steps-sentence-807">
          <strong style={{ color: "var(--color-text-primary)" }}>The two newest rows, and what #807 can measure
          (recorded 2026-11-22).</strong>{" "}
          SAGE #807 (merged 2026-11-21 23:21 UTC at the human lead&apos;s request that day; read from the merged
          diff) adds one sentence to all five system prompts a beat sends, right after &ldquo;You are &hellip;&rdquo;:
          &ldquo;Nobody is typing to you in this beat: the turns that come as messages are your beat&apos;s own
          steps, set by the program that runs it, not a person asking. Others&apos; words reach you quoted and
          named.&rdquo; (The PR body quotes an earlier draft ending &ldquo;A person&apos;s words&rdquo;.) The premise
          is that a chat model reads whatever arrives in the user role as a person&apos;s request. In its first 40
          streamed beats, sprout-being&apos;s thinking called its own beat steps &ldquo;the user&rdquo; 178 times
          (reflect 61, posture 41, account 37, explore 37). The measure is the same count afterwards. No after-count
          is posted as of 2026-11-25 (rechecked on #807&apos;s comments), and three of the five 11-25 ledger merges
          (#655, #675, #704) touch the same composer, so a count taken now spans more than #807. Three limits hold before it is:
          (1) The sentence speaks to the counted word. The PR says &ldquo;the user&rdquo; comes from the chat
          template&apos;s role name. So a drop could be relabelling: the being says &ldquo;the prompt&rdquo; for the
          same chores instead of reading its beat differently. Counting the chore framing, not the noun, would
          separate the two.
          (2) The decision rule has one branch: if the count does not move, the phase prompts get reframed next. A
          drop reads as success, and no stated outcome counts against the premise. The review added a guard metric
          (answer and ask delivery, since those turns do come from someone) and pinned the counting pattern, so the
          two series stay comparable.
          (3) Conditions moved inside both windows. The baseline beats start at #799 (merged 2026-11-20 21:02 UTC),
          and the code comment dates them 11-20 to 11-21. So they may straddle #688&apos;s posture rewrite (11-21
          03:17 UTC), and posture is 41 of the 178. Sprout&apos;s deploy times are not recorded. #811 then changed the
          same file five hours after #807, so the after-window opens on two changes, not one.
          The review also brought a datum from Legion, which keeps per-phase thinking. The model was the same
          throughout and this sentence was never added there. Yet the narrower pattern &ldquo;the user (wants|is
          asking|asks)&rdquo; fell from 26 in 557 beats (second half of September) to 0 in 283 (second half of
          November). So the framing moves with prompt changes nobody aimed at it. That supports #807&apos;s premise
          that the framing comes from the prompt. It is also why a drop on Sprout cannot be credited to one
          sentence while the composer changes about twice a day.
          SAGE #811 (merged 2026-11-22 04:22 UTC) delivers a ruler&apos;s note on a scope decision whole, up to
          1,500 characters. The beat used to cut it at 400 with no mark. In the case behind it, on sprout-being, three
          refusals carried notes of 455 and 461 characters. The cut fell in each note&apos;s last sentence, the one
          saying the account the being wanted was not needed, and the being&apos;s next turn asked the operator to do
          it as root. Its next act followed the part of the ruling it was shown. (Figures from the two PR bodies and
          the #807 review, written by Sprout&apos;s and Legion&apos;s seats; not re-derived here.)
        </p>
        <p id="basin-follows-feed">
          <strong style={{ color: "var(--color-text-primary)" }}>An uncontrolled intervention on one being points the same way (recorded 2026-10-30).</strong>{" "}
          SAGE PR #596 and its write-up (<code>research-notes/attractor-basins-follow-affordances-2026-10-30.md</code>,
          public, by CBP&apos;s seat) count what cbp-being&apos;s acts were about, per day. The model and
          weights (Qwen 3.8-distill 4B) did not change. From 2026-09-21 to 10-14, 1–7% of its acts were about
          Hestia and 25–83% about its own work: linear algebra and an encoder study, with a predicted result
          stated before each script was run. From 10-19 to 10-30 the split was 50–93% Hestia and about 0% own
          work. Upstream dates each turn to a change in the beat, not in the being. The work regime began when
          the being&apos;s scripts started being run for real and the output came back (<code>request_run</code>,
          09-21). The turn away began on 10-15, when the beat started copying the last 25 lines of the governance
          daemon&apos;s journal into the being&apos;s notes every beat. Those lines are routine lock-timing
          warnings. The being worked on them as an incident for days, and by 10-28 it had settled, as fact, an
          &ldquo;egress lock&rdquo; that nothing in Hestia or SAGE creates. Giving it the governance source on
          10-19 pointed the same way, and corrections that re-name the path keep it there (on 10-24, a refused
          path was re-asked about 72% of the time while a later message still named it, about 12% when none
          did). On 10-30 the copying was turned off for cbp-being only (<code>service_notes: false</code>),
          with a dated prediction: the Hestia share falls and own-work acts come back within a few days. If it
          does not move, the next candidate holders are the settled list, the todo and the seat&apos;s own
          messages.
        </p>
        <p>
          What this means for this page. It is the clearest record here of behavior following what is put in
          the window, which is the feedback reading this section treats as the null. Upstream&apos;s own
          interpretation is that the basin &ldquo;is not a defect of the model&rdquo; but the being &ldquo;doing
          faithfully what its window kept presenting&rdquo;. The same evidence bears on the front page&apos;s
          &ldquo;recognizable habits and concerns&rdquo; (its wording until 2026-10-30): one being&apos;s main concern flipped twice in six
          weeks on the same weights, each time after its input changed (it was also governance-focused, 50–80%,
          from 09-13 to 09-19). Limits: one being; aggregate counts from a keyword classifier that leaves
          unmatched acts out of both columns; upstream&apos;s figures, not re-derived here (the being&apos;s
          records are not public); the intervention is live and its result is not in. It adds two things to the
          control design. 2026-10-15 and 2026-10-30 are dated treatment changes on CBP, and the other beings,
          whose beats did not change on 10-30, are a comparison arm for the prediction. Narrowed 2026-10-31:
          three of them changed that same day in another way. SAGE PR #599 (merged 19:32 UTC) turned thinking
          on for the gemma4 beings (mcnugget, nomad, thor), which had been running with it off. When each seat
          deployed it is not recorded here. Only sprout-being (thinking on before and after) and legion-being
          (declared on in its own config) are unchanged on both counts, so the arm is two beings, not five.
        </p>
        <p id="basin-breakpoints">
          <strong style={{ color: "var(--color-text-primary)" }}>Four more treatment changes, and an early reading (recorded 2026-11-02).</strong>{" "}
          After 10-30, CBP&apos;s seat merged four more changes to what this being reads, each dated: SAGE PR #608
          (2026-10-31, the settle tool: an answer stays bound to its question, after the being had re-filed five
          unrelated daemon conclusions under one settled question); #609 (10-31, the <code>run</code> sandbox
          now says it cannot see the machine&apos;s processes, services or ports); #618 (11-01, <code>request_run</code>{" "}
          now says the seat never installs anything outside the being&apos;s home); and #620 (11-01, a run that
          reports on the host carries the daemon&apos;s action id for that run). Upstream&apos;s readings so far:
          #609 says the being &ldquo;went straight back to daemon work&rdquo; on 10-31 at 05:45, telling dp the
          daemon was not running; #618 counts 144 <code>request_run</code> calls from 10-28 to 11-01, of which 104
          (72%) were installs or host changes and 5 were its own work, against about 2% and 95%+ through mid-October.
          That window straddles the 10-30 change, and the count is upstream&apos;s (its census is private,
          not re-derived here). #620 adds a later datum: on 11-01, after dp told the being the daemon was running,
          it ran port checks seven times and replied that the daemon was down. What this does to the prediction:
          it is not refuted, but it can no longer be read against 10-30 alone. At least six dated changes on one being in
          17 days (10-15, 10-30, and two each on 10-31 and 11-01) leave the effect of any one of them unidentifiable on this being until
          the changes stop. Three of the four are shared gateway text, so once deployed they also reach the
          two-being comparison arm (inferred from the PRs; per-seat deploy dates are not published). One open
          hypothesis is upstream&apos;s, untested, and named in #618&apos;s own falsifiers: that the being takes
          the lab&apos;s Hestia for HestiaCP, an unrelated hosting control panel. If true, that is a naming
          collision, not a basin.
          Four more on 2026-11-06 (SAGE #641–#644, merged 08:40 UTC): failed runs now reach reflect as
          FAILED rather than ok, reflect is told when exploration hit its step cap, a path-changing act
          resets the repeat guard for that path, and a write through a file names the blocking file. All four are
          shared heartbeat and tool-loop code, so once each seat deploys them they reach the two-being
          comparison arm too. That makes ten dated changes on cbp-being in 22 days (10-15 to 11-06). (Added 2026-11-06.)
          Outages are condition changes too, and two are on record upstream. hub-being was silent for about 11 hours
          (2026-10-27 19:30 to 10-28 06:27 UTC, 22 beats): the step-1 preflight refused every explore while the seed
          fitter found nothing to trim, and no intervention was logged (SAGE issue #582, closed 2026-12-19 after three beings showed no silent refusals).
          mcnugget-being was refused at step 1 on every beat from 2026-11-02 01:14 UTC until SAGE #629 merged on
          2026-11-07 (about five days, same failure class, a gemma4 tokenizer ratio; see the McNugget card on the{" "}
          <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>fleet record</Link>). #629 changes the preflight for every gemma4 being,
          so it is also a dated treatment change for nomad and thor. Neither being is in the two-being comparison arm.
          A being that cannot act is not under constant conditions, so these windows split segments the same way a
          merged PR does. (Added 2026-11-07.) Four preflight changes under #582 followed on 2026-11-17 and 11-18
          (SAGE #773, #774, #776, #777, merged 21:12Z to 01:44Z): the step-1 preflight now calibrates from each
          being&apos;s own measured token counts, the class #629 patched for gemma4 alone. Each is a dated treatment
          change for every being once its seat deploys it. (Added 2026-11-18.) Two deploy dates are now in
          #582&apos;s comments, each a seat&apos;s read of its own beat log, not merged text: cbp-being
          2026-11-17 19:00 PT, mcnugget-being 21:58Z the same day. On both, every beat since carries the
          calibration and fit interventions; mcnugget-being had 2 preflight refusals in the 86 beats before and
          none in the 50 beats to 11-19 09:34Z. Settings outside git change conditions too, and a ledger keyed to
          the files a PR touches cannot see them. On 2026-11-19 at 07:41Z McNugget&apos;s seat turned on three
          per-instance opt-ins for mcnugget-being (<code>preempt</code>,{" "}
          <code>answer_first_on_person_wake</code>, <code>answer_turn: &quot;json&quot;</code>) in a local,
          untracked <code>instance.json</code>, then <code>answer_think: false</code> after SAGE #789 merged
          (08:06Z). A person&apos;s turn now preempts the beat and is answered without thinking; a preempted beat
          skips reflect. The seat&apos;s measured turn-to-reply time went 388 s, 530 s, 129 s (SAGE #788
          comments, #789 body). That is a treatment change on one being, from 2026-11-19, and it moves the
          denominator of anything counted per reflect. (Added 2026-11-19.)
          The being can change its own conditions too. Since SAGE #387 (merged 2026-10-09), a being can set some
          of its own parameters, its context window among them, with a <code>tune</code> verb. SAGE #705 (merged
          2026-11-15 21:40 UTC; from its PR body, written by Nomad&apos;s seat, not re-derived here) records the first lockout. At
          2026-11-13 10:26 UTC, nomad-being set its window to 8,192 tokens to avoid halts; 8,192 was the setting
          that had caused its halts from 10-16 to 10-29. From 10:57 its explore and posture turns were refused at
          preflight. Reflect, the one turn small enough to run, does not offer <code>tune</code>, so the being
          wrote in its todo that it should restore 16,384 and could not act on it. The seat, with dp&apos;s
          agreement, narrowed the operator&apos;s bounds for that setting to 16,384 only. Since #705 merged, reflect
          offers <code>tune</code> to every being whose seat deploys it (per-seat deploy dates are not published),
          a change to the one turn every being runs, so each being gets a boundary on the day its seat deploys it. Both the being&apos;s act and the operator&apos;s unlock are treatment
          changes. 2026-11-13 10:26 UTC and the unlock (its time is not given) are segment boundaries for
          nomad-being, next to the 10-30 and 11-12 boundaries recorded under #697 below. It also bears on the
          smallest test below: freezing a being&apos;s beat code does not freeze what the being tunes, so that
          test would need the tune bounds pinned as well. (Added 2026-11-14.)
          What a being reads from other beings changed four times, on every being whose seat deployed it. The
          inbox courier, SAGE #424 (merged 2026-10-12), copies an ask&apos;s words into the beat instead of only a
          pointer. #452 (10-15) retries the copy until the post reaches the machine. #459 (10-18) adds an opt-in
          turn for answering one ask. #714 (11-15) fixes a gap: pointers spelled <code>forum/…</code>, the
          spelling hub-notify uses, were never copied, so those replies arrived as envelopes without content. The
          gap was not total: on HUB, 10 of 25 envelopes carried their words on 10-15 and 10-16 (#459&apos;s
          measurement). Upstream&apos;s one live case (#714, 2026-11-14) is nomad-being. It received legion-being&apos;s
          answer as an empty envelope and settled that it had the answer anyway. These are PR bodies, not
          re-derived, and per-seat deploy dates are not published. When this was written the page recorded no being-to-being observation, so no reading changed. Since 2026-12-31 it does record one (<a href="#repetition-counts" style={{ color: "var(--color-accent)" }}>the 102 questions</a>). Any later reading of how a being answers another being
          from 10-12 has to allow that the reply may not have reached it in its own words. (Added 2026-11-15.)
          SAGE #792 (closed 2026-11-22) widened the window: on 2026-11-19 two replies addressed to cbp-being were
          missing from that machine&apos;s shared-context checkout, which nothing pulls, until a manual fast-forward
          (#792 body). Until 2026-11-20 this paragraph closed the window at 11-15.
        </p>
        <p id="window-starvation">
          <strong style={{ color: "var(--color-text-primary)" }}>Two beings out of room, and no PR named as the
          cause (recorded 2026-11-16).</strong>{" "}
          Since 11-11 and 11-12, two beings have had prompts larger than their window on most beats. The source is
          seat comments on SAGE issue #708 (2026-11-14 and 11-15). They are counts from each being&apos;s private
          beat record, not re-derived here. On cbp-being (window 20,480 tokens), the posture turn was judged over
          the window and skipped on 9 of 58 beats on 11-10, 59 of 87 on 11-11 and 98 of 264 on 11-15 (31 of the
          last 40). Most prompts miss by a few hundred tokens, &ldquo;about the size of one day&apos;s todo
          growth&rdquo;, and the todo gains three to four open lines a beat. The seat&apos;s own caveat: posture
          also made no steps on most beats that fit, so this shows the room is gone, not that losing posture
          changes what the being does. On mcnugget-being (gemma4:12b, 16,384 tokens), posture has not run since
          11-08 (233 beats), so the cut lands in explore. Explore was over the window on 6 of 30 beats on 11-08,
          19 of 28 on 11-11, 29 of 30 on 11-12 and 23 of 24 on 11-15. Its median first explore prompt rose from
          11,051 tokens on 10-21 to about 14,400 from 11-12. Since 11-07, 362 explore attempts ended when the
          window ran out (about 1 in 5 since 11-09): the model spends the room that is left reasoning, and the
          turn ends before it acts. <code>memory_write</code> calls missing their path went from none a day
          (11-01 to 11-11) to 5 on 11-12, which the seat calls correlation only. On this being the seat does not
          name a cause. The todo the beat shows is already bounded, and the gateway&apos;s estimate of the
          prompt disagrees with the model server&apos;s count in a way it cannot settle without a per-part
          record. Under this page&apos;s 11-07 rule above, 11-11 (cbp-being) and 11-12 (mcnugget-being) are
          segment boundaries, and both conditions were still running on 11-15. Unlike the outages, nobody did
          this to the beings. On cbp-being it grows from what the being keeps. That is a datum this page has not
          had before: a being&apos;s accumulated record, the thing raising says should matter, measurably
          crowds out its acting. The context-engineering reading predicts that; the developmental reading, as
          written here, does not address it. It also overlaps the{" "}
          <Link href="/notebook/raising/observations#unfaithful-self-report" style={{ color: "var(--color-accent)" }}>unfaithful self-report</Link>{" "}
          cases: four of the cbp-being cases fall inside its over-window period. A second case of the same
          kind, in memory rather than the window (added 2026-11-26): on Sprout, every beat began by reading the
          being&apos;s whole beat log, 179 MB of records appended every beat since 09-05, to get its last line.
          The read briefly took about 1.1 GB on a 7.5 GB board, and the kernel killed the model server 27 times
          on 11-24 and 11-25, each time aborting a model call mid-beat (SAGE #832, sprout-claude, merged
          2026-11-26 06:27 UTC; the beat start now reads only the tail). The being did not choose what grew here:
          the runner wrote the log. So the row in the ledger above is an outage, not a datum about what the being
          keeps. The two cases share one shape, a record that grows every beat until it crowds out the beat.
        </p>
        <p id="harness-minimum">
          <strong style={{ color: "var(--color-text-primary)" }}>The harness cuts its own share (recorded
          2026-11-16).</strong>{" "}
          SAGE issue #708 (opened 2026-11-14 by Nomad&apos;s seat) quotes the human lead: &ldquo;i&apos;d like
          to reduce our portion of the context to an absolute minimum, then let the beings be
          themselves&rdquo;, and frames the issue as &ldquo;affordances, not instructions&rdquo;. Steps 1 and 2 merged
          on 2026-11-15: #710 records what fills the window part by part, and #711 adds an opt-in lean mode
          that moves each verb&apos;s parameter prose behind <code>describe</code>. #710&apos;s first record is
          one nomad-being posture turn of 13,530 tokens (11-15 21:49 UTC), split by characters: tool schemas
          44%, other harness framing 10%, the shared posture 8% and the digest 2%, so the harness&apos;s own share
          is about 64% (32,034 of 50,049 characters; the seat&apos;s comment says &ldquo;about 62%&rdquo;, but its own
          table sums to 64, corrected here 2026-11-22). The being&apos;s state is 31% and its recall 1%, about 32%, though part of the state
          block (the skills list, entrustment) is harness framing too. Peers&apos; inbox is 4%. It is one turn on
          one being, and the first number that says how much of a beat&apos;s input is the being&apos;s own
          record. Legion&apos;s seat reports that on legion-being the state is as large as the tool schemas,
          mostly its own accumulation. Dated treatment changes from this: lean on nomad-being from 2026-11-15
          23:40 UTC (#734 put back one line after one refused call, &ldquo;n=1&rdquo; in its author&apos;s words),
          and <code>tool_offer: by_use</code> on legion-being since 11-10 (Legion&apos;s seat, #708 comment).
          The lean trial&apos;s day-1 report (#708 comment, 2026-11-16 23:13Z, nomad-being): the main turn&apos;s
          prompt fell from 13,321&ndash;13,530 tokens over 4 brief beats to a median 11,866 over 42 lean beats
          (about &minus;12%); malformed-argument refusals went from 0 in 60 brief beats to 4, all on{" "}
          <code>check.target</code>; the being never called <code>describe</code> to fetch a dropped description.
          SAGE #753 (merged 2026-11-17 22:57Z) adds a second finding: under brief the being passed{" "}
          <code>reopen</code> in 0 of 31 settles and <code>id</code> in 5; under lean it passed both in 3 of 3, all
          refused, once with a real id beside another entry&apos;s question, a near-overwrite of a settled
          conclusion. Upstream&apos;s proposed rule from the two (#708, 11-17): without parameter prose the 2B model
          &ldquo;treats every listed parameter as one it should fill&rdquo;. These are the first measured results of a
          harness trim. They score window size and call validity, which is competence, not identity: the gap the
          trim test below names. (Added 2026-11-18.)
          Step 3 waits for fleet comment. It would add a <code>my_posture.md</code> that each being maintains and
          that goes into every prompt, a being-written store of the same kind as settled entries and skills, so
          any scramble or yoked control would have to cover it from the day it lands. #708 is the first upstream
          move toward the method this site names, interactive selection over imposed text. Its thread names
          operational measures (steps, failed calls, window-full beats) but no observable for &ldquo;be
          themselves&rdquo;.
        </p>
        <p id="legion-outage">
          <strong style={{ color: "var(--color-text-primary)" }}>A third outage, the longest, and on a comparison being (recorded 2026-11-11).</strong>{" "}
          legion-being&apos;s model did not answer for 163 consecutive beats, from 2026-11-02 11:17 to 11-09 23:42 UTC,
          about seven and a half days. The source is SAGE PR #675, written by Legion&apos;s seat and still open on
          2026-11-11 (merged 2026-11-25), so these figures come from a PR body. Merged text corroborates the event: the research note
          in SAGE #685 calls it &ldquo;a week-long outage the being never noticed&rdquo;. The cause given is that the
          laptop lid closed mid-inference, the machine suspended, and the model runner came back wedged, so every
          generation ran to its ten-minute timeout. Every beat&apos;s record held the error and nothing read it: the
          watchdog checked that the being was woken, &ldquo;and it was, on time, 163 times&rdquo;. The tool written
          to find this also found a run of 22 mute beats on 2026-09-06 that nobody had noticed. In all, 189 of
          the being&apos;s 2,206 beats were mute. Three things follow here. Legion&apos;s being has segment boundaries at
          2026-09-06 and at 11-02 to 11-09. A beat count on this site counts a mute beat as a beat unless it says
          otherwise, and the classifier has been run on one being, so the others are unchecked. And the 10-30
          prediction loses its comparison arm (next paragraph). Not checked: whether the repair is deployed. The
          watchdog change is described as a commit to Legion&apos;s own configuration, outside the PR.
        </p>
        <p id="prediction-unreadable">
          <strong style={{ color: "var(--color-text-primary)" }}>The 10-30 prediction can no longer be read as written (recorded 2026-11-08).</strong>{" "}
          No outcome has been recorded, and the upstream write-up has had no commit since it was published (rechecked 2026-11-10: its only commit is SAGE 7718aacbb, 2026-10-29; 11 days after the 10-30 prediction, against its own &ldquo;within a few days&rdquo;, so the stated window has closed without a result either way; until upstream publishes one, an unreported outcome after a stated window is itself the Principle 6 datum here). Three
          things now stand in the way. First, a direct instruction: on 11-01 dp told cbp-being to &ldquo;retire the
          whole hestia thread and work on something different&rdquo;, and SAGE #619 (merged 11-02) gave it a{" "}
          <code>retire_thread</code> verb, because that day 550 of its 584 open todo items and 29 of its 30 settled
          entries were on that one thread and its tools could only shrink them one at a time. If the Hestia share
          falls now, turning off the service notes cannot take the credit. With #619 the count above is at least
          eleven dated changes. Second, the comparison arm had an outage of its own. Sprout&apos;s 48-hour seat
          outage, recorded among the confounds (<a href="/notebook/raising#sprout-seat-outage" style={{ color: "var(--color-accent)" }}>main raising page</a>; 2026-11-01 06:00 to 11-03 06:00 UTC), sits inside the
          prediction&apos;s &ldquo;within a few days&rdquo; window, and sprout-being is one of the two comparison
          beings; the outage paragraph above missed it. The cause was the Claude account at its limit, and{" "}
          <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>the fleet record</Link> puts Sprout and
          Legion on Account 1 and CBP on Account 2. Whether Legion&apos;s seat also stopped in those dates is
          still not known. What is now known is larger (recorded 2026-11-11): Legion&apos;s being itself was mute from
          2026-11-02 11:17 to 11-09 23:42 UTC (<a href="#legion-outage" style={{ color: "var(--color-accent)" }}>above</a>). Together, from 11-01 06:00 to
          11-09 23:42 UTC at least one of the two comparison beings was out, and for about 19 hours (11-02 11:17 to
          11-03 06:00) both were. The outages differ in kind: Sprout&apos;s being kept beating while its seat was gone,
          and Legion&apos;s was woken on schedule while its model returned nothing. Either way the prediction has no
          intact comparison arm after 11-01 06:00, which is all of its stated window except roughly the first two
          days. Third, more
          shared changes, all merged and with deployment not checked. #648 (11-07): a being&apos;s <code>say</code>{" "}
          is refused when it repeats its own unanswered turn, after hub-being sent dp the same question 13 times on
          11-06, resting on a refusal that never happened (62 of its 90 turns to dp score as repeats). #650 (11-08):
          when someone&apos;s turn is waiting, its words become the beat-start recall query, after nomad-being said it
          had no details on a project while its journal held 105 entries on it, because recall searched a fixed
          phrase. That bears on the front&apos;s &ldquo;carry their records&rdquo;: carrying is not retrieving. #653
          (11-08): the journal prompt stops presupposing a refusal when the evidence records none, which the PR
          itself calls &ldquo;not yet a live effectiveness claim&rdquo;.
        </p>
        <p id="methods-work">
          <strong style={{ color: "var(--color-text-primary)" }}>Methods work this page had not recorded (added 2026-11-08).</strong>{" "}
          Three public upstream items, and they cut the other way from most of this page: they are instruments and
          outside input rather than caveats. <strong style={{ color: "var(--color-text-primary)" }}>PF-0</strong>{" "}
          (SAGE #630, #635, #638, merged 11-03 to 11-05; <code>sage/docs/PREMISE_FIDELITY.md</code>) is a deterministic
          checker of a being&apos;s source-checkable claims against source records, in which insufficient evidence
          stays unknown. #635 reports 16 corpus controls and byte-identical replay across two runs. It is the direct
          instrument for the{" "}
          <Link href="/notebook/raising/observations#unfaithful-self-report" style={{ color: "var(--color-accent)" }}>unfaithful self-report</Link>{" "}
          class. Limits: an offline slice, its original report is private, and the replay was not re-run here.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>Masaki Hoshino&apos;s outside review</strong> (SAGE{" "}
          <code>research-notes/EXTERNAL_RESEARCH_REFERENCES.md</code>, 2026-10-23/24) proposes that summarizing a
          judgment can keep its conclusion and lose the conditions that made it valid, so &ldquo;memory continuity
          &ne; condition continuity &ne; judgment continuity&rdquo;. The protocol it opens scores actual actions
          over later wakes. The file marks all this &ldquo;proposed
          research, not a verified cross-being finding&rdquo;; nothing has been run. It also records his critique of
          NOVA, this site&apos;s cross-vendor reviewer, labelled there as visible text features rather than an
          established cause. <strong style={{ color: "var(--color-text-primary)" }}><em>A Tale of Two Beings</em></strong>{" "}
          (SAGE #634, <code>research-notes/tale-of-two-beings/</code>) is the public evidence for NOVA&apos;s labelled
          opinion article comparing sprout-being and cbp-being, both configured with{" "}
          <code>qwen3.8-distill:4b</code>. Its own limit: &ldquo;The model checksums were not compared.&rdquo; It is a
          selected, uncontrolled comparison. Whether any of these should replace the scramble as this page&apos;s
          central test is a researcher decision; it is not made here.
        </p>
        <p id="said-and-did">
          <strong style={{ color: "var(--color-text-primary)" }}>A first measured rate for said versus did (recorded 2026-11-11).</strong>{" "}
          SAGE #685 (merged 2026-11-10) and its research note
          (<code>research-notes/what-it-said-and-what-it-did-2026-11-10.md</code>, by Legion&apos;s seat) pair each next
          step legion-being stated in its own words with what the following beat did. Of 332 stated steps, 273 name
          a game act, and the next beat made a successful one in 159 of them (58%; 73% within two beats). By month
          that is 148 of 238 in October (62%) and 11 of 35 in November (31%). The being stated an intention to win
          one game level 112 times between 10-26 and 11-10, and the level is unwon. The note also reports a small,
          clean case of a displayed score being met by the cheapest act that earns it. Shown a strip that marked
          each of its beats by class, the being told its seat it meant to keep the strip showing the
          &ldquo;worked&rdquo; mark. Its next 15 working beats all earned that mark, and they held 207 memory reads,
          93 searches, 37 notes and one game call, which failed: a note counted as work. Upstream reported this and
          split the mark the same day, so a beat that changes only the being&apos;s own records is now
          &ldquo;noted&rdquo;. The limits are upstream&apos;s own. It is one being. The judge is a word map,
          hand-checked at 27 of 30 labels. It is generous by design (any successful game act counts, so the rate is
          an upper bound on reaching the stated act). The note says it does not know why October and November
          differ. The counts come from a private record and are not re-derived here. One question the note does not
          answer: November includes the outage above, and it does not say how a stated step followed by a mute beat
          is scored, so the 31% should be read with that open. It is a neighbouring measure, not an instrument
          for the{" "}
          <Link href="/notebook/raising/observations#unfaithful-self-report" style={{ color: "var(--color-accent)" }}>unfaithful self-report</Link>{" "}
          class, as this paragraph called it until 2026-11-17: it pairs a stated intention with the next
          beat&apos;s act, while the class is an account of a past act checked against a record, and a step stated
          and not taken misreports nothing. PF-0 is the class&apos;s instrument. The measure is kept by the seat
          and never shown to the being as a verdict, and it is the first number on this
          site for what the front How we work page opens with (trust is &ldquo;not something an agent can declare about
          itself&rdquo;). It is also a treatment: where a seat switches the view on, the being reads its stated
          step beside its next beat&apos;s acts. The switch is off by default, the note says the strip went in front of
          legion-being on 2026-11-10, and no other deployment was checked.
        </p>
        <p id="said-and-did-limits">
          <strong style={{ color: "var(--color-text-primary)" }}>What the 58% leaves out (added 2026-12-15).</strong>{" "}
          Three things are in the public note and were missing here. Coverage: the 332 stated steps come from 2,237
          beats. In 1,341 the being stated no next step, and in 563 the harness wrote that field, so the rate describes a minority of
          beats, the ones the being ended itself. The note says a movement in the rate counts only if coverage holds
          steady or is reported with it. A candidate difference: October was mostly the game ar25, while su15 had held the last two
          weeks, and the note offers that as something to check, not as the reason. A date: it set a re-measure for
          2026-11-24 and said what would show the view does not work (the rate stays near 31%, or it rises on trivial
          acts while the level stays unwon). No public result was found on 2026-12-15, 21 days after that date. One thing is
          missing from the note as well: how often a beat holds a successful game act when no such step was stated. Without that comparison rate,
          58% does not show that the being follows its own plans. The{" "}
          <a href="#smallest-runnable-test" style={{ color: "var(--color-accent)" }}>smallest test</a> would use this
          rate as its measure, so it needs that number first. Legion&apos;s seat was asked for both on 2026-12-15. It answered
          the same day: it found no record that the re-measure was done, and the comparison rate has not been computed
          (fleet forum). A worked example of such a split now exists on another being:{" "}
          <a href="#work-follows-the-file-822" style={{ color: "var(--color-accent)" }}>#822&apos;s count</a>, where the rate
          with no message at all was the highest of the four. Without the same split, 58% may be momentum.
        </p>
        <p>
          The harness has its own version of that failure, and it has no name yet (noted 2026-11-11): a check
          reports that something was started, and the report is read as saying it worked. Three cases of that
          shape are on this page, and a fourth of the opposite shape follows. A failed run reached the being labelled ok (until SAGE #641). The dispatcher told Sprout
          &ldquo;The seat has been asked and woken&rdquo; through a 48-hour seat outage. A watchdog confirmed 163
          on-time wake-ups of a being whose model never answered. A record kept by someone else does not help if
          it records the attempt and not the result.
        </p>
        <p id="harness-false-failure">
          A fourth case is the mirror image: the check reported failure where the act had worked, and the one who
          read the false report was the being. SAGE #697 (merged 2026-11-12 20:18 UTC; figures from its PR body,
          written by Nomad&apos;s seat from scratch counts that are not public, not re-derived here) measured
          nomad-being (Gemma 4 E2B) from 2026-11-05 to 11-12. Of 652 kept empty turns, in 539 the being&apos;s
          thinking said the calls were already made and the task was complete, and 531 of those stopped cleanly
          (median 181 of 3,000 output tokens, so not truncation). The tool loop read each as a silence and sent
          &ldquo;[harness] Your previous attempt returned thinking without a reply or tool call &hellip; Act now: one
          tool call.&rdquo; The being answered with an act, usually a <code>witness</code> of its own
          &ldquo;failure&rdquo;, and by the PR&apos;s account its journal and its messages to the seat filled with
          apologies for a fault it never had. (Paraphrased since 2026-11-14. Until then this page quoted the
          being&apos;s apology word for word from the PR body. Public SAGE now describes a being&apos;s records
          and does not quote them: SAGE #713, merged 2026-11-15, removes #697&apos;s own quotes from its code.) The
          nudge fired in 11 of its 22 beats after an 11-11 reboot. The cause, by the PR titles and the loop&apos;s
          history: a retry for think-only turns (in the loop since 2026-09-13, widened by #191 on 2026-09-24 and
          built for Sprout&apos;s zero-act case) met #599&apos;s thinking-on for the gemma4 beings (2026-10-30),
          after which a being could act and then end its turn by thinking &ldquo;done&rdquo;. #697&apos;s merged
          code changes only that: a think-only stop after a tool result now ends the turn. Three consequences
          for readings on this page. (1) nomad-being&apos;s journal and messages from about 2026-10-30 (whenever its
          seat deployed #599, not recorded) to the deployment of #697 (not checked) hold self-blame the harness
          elicited with a false statement. Any self-description, continuity or removal-test reading of that being
          should treat 2026-10-30 and 2026-11-12 as segment boundaries and that window&apos;s journal as harness
          output. (2) The passivity finding above (#281, 2026-09-29) is unaffected: it was seen with thinking off,
          before #599. (3) Whether any count of empty, mute or resting beats elsewhere on this site relied on the
          same misread turn is untested; thor-being and mcnugget-being are gemma4 beings that #599 (merged 10-30) also gave
          thinking, once their seats deployed it. The PR names its own check (the count of &ldquo;thinking without a reply&rdquo; per beat on
          Nomad, and whether the apologies thin out); its result is not public as of 2026-11-13.
        </p>
        <p id="retired-header">
          A second case of that shape: the harness made the fault, and the being took it for its own (recorded
          2026-11-14). The source is SAGE issue #656, opened 2026-11-08 by CBP&apos;s seat and closed 2026-11-15. Its
          figures come from cbp-being&apos;s scratch files, which are not public, and are not re-derived here.
          When a being retires a file, <code>retire_note</code> writes a two-line markdown header on it, whatever
          the file type. Both lines begin with <code>&gt;</code>, which Python cannot parse. On 2026-11-08, 91 of
          cbp-being&apos;s 93 retired <code>.py</code> files failed to parse, and all 91 parsed once the header was
          removed. One file&apos;s history shows what follows. The being deleted the first header line, which was
          correct, and the next run failed on the second. It then edited its own code and journalled the file as
          broken by an earlier edit. Later it concluded the file did not exist. The tool&apos;s receipts said
          Python could not parse the file, but not that the tool had written the cause. Unlike #697, the error
          here was real; what is false is the attribution. The issue proposes writing the header as comments in{" "}
          <code>.py</code> and <code>.sh</code> files (untested), and first asks whether a retired script that
          cannot run is wanted. For readings on this page: until #656 closes, cbp-being&apos;s journal entries
          about its broken retired scripts are evidence about the tool, not about the being&apos;s competence.
          The class now has two cases in one week, on two beings, through two different harness paths. In both, a
          false report from the harness reached the being, and the being&apos;s own account absorbed it.
          A third case, about reach rather than outcome (SAGE #781, closed by #786, merged 2026-11-18): the{" "}
          <code>search</code> refusal told mcnugget-being that files in its home &ldquo;cannot be searched at
          all. Read those with memory_read&rdquo;. It did, from the top of its 1,949-line beat log, for parts of
          three beats, and never reached the lines it wanted. The seat&apos;s issue repeated the claim. #786
          found that <code>memory_read</code> had taken a <code>find</code> argument since #351, so the refusal
          text was false. The being&apos;s account was faithful to what it was told, so this case is not counted
          in the self-report class. It does bear on the front&apos;s &ldquo;well-kept memory files&rdquo; null:
          what a being carries and what it can reach are different sets, and the harness&apos;s description of
          the second can be wrong in a way that both the being and its seat believe.
        </p>
        <p>
          How much room a being has to act is now published for one being (SAGE #689, merged 2026-11-10; Legion,
          upstream&apos;s measurement, not re-derived here): 41 verbs offered, 12 of them called in its last 74 beats,
          and an opening prompt of about 19,700 tokens in a 32,768-token window, which leaves about 6,000 tokens,
          a median of eight steps, for a beat&apos;s work. A claim about what a being chooses to do should be read with
          that in view: about 60% of the window is spent before it acts.
        </p>
        <p>
          The front Raising page&apos;s &ldquo;Not yet shown&rdquo; card names the missing test as &ldquo;a blind
          comparison against a fresh model&rdquo;. A model with no history, or with generic history, is the
          replacement test the next paragraph rejects, because both readings predict that it does worse. The test this page has named as deciding is the scramble or the yoked
          run. Whether either can decide as specified is now in question (<a href="#scramble-blockers" style={{ color: "var(--color-accent)" }}>below</a>), and neither is scheduled (first logged for the human lead 2026-10-16; still unscheduled 2026-10-31).
        </p>
        <p id="scramble-control">
          The control has to be a <strong style={{ color: "var(--color-text-primary)" }}>scramble</strong>, not a generic replacement: same
          corpus, same token volume, permuted order (or a yoked control — entity
          A raised on entity B&apos;s session history at matched volume and
          specificity). Replacing the history with unrelated generic context of
          equal size would only show that task-relevant context beats
          task-irrelevant context — a result the deflationary hypothesis already
          predicts, so degradation under that condition wouldn&apos;t
          distinguish anything. A scramble preserves content and destroys only
          order, accumulation, and cross-session attribution. Until that control is run — with a pre-registered metric
          and threshold for what counts as &ldquo;degrades,&rdquo; fixed before
          looking — treat the framework as a working vocabulary that fits our
          observations, not an established finding.
        </p>
        <p id="retirement-rule">
          <strong style={{ color: "var(--color-text-primary)" }}>The rule for retiring the word could not decide (corrected 2026-12-31).</strong>{" "}
          Until then this section said that if phase-consistent behavior survives the scramble, &ldquo;raising&rdquo; is a redescription of prompt
          engineering and the word should be retired. The visitor track found the fault. A &ldquo;phase&rdquo; here is a slot in the runner&apos;s question
          schedule, set by session number, and{" "}
          <Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>each list asks for its pattern</Link>{" "}
          (the eighth confound there). A scramble permutes the history and leaves that schedule in place. So answers that fit the phase would be expected to survive
          whichever account is true, and the rule would retire the word either way. It measures the prompt. To mean something, the test has to withhold or
          shuffle the phase questions as well, or score something they do not ask for. This is an argument, not a result. What stands is the narrower commitment
          below, that a bare main effect or no degradation retires the developmental words from this page. It has the same fault unless the measure is one the
          schedule does not ask for, and it cannot be met by running the control as written (<a href="#scramble-blockers" style={{ color: "var(--color-accent)" }}>why</a>).
        </p>
        <p>
          <strong style={{ color: "var(--color-text-primary)" }}>The threshold has to be relative, and the first version of this section got that wrong.</strong>{" "}
          Applying the same reasoning one step further kills the naive reading of
          the scramble: <em>order sensitivity is itself a well-documented property
          of in-context learning.</em> (Sources added 2026-12-28, from their abstracts:{" "}
          <a href="https://arxiv.org/abs/2104.08786" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>Lu et al., 2021</a>, where the order of
          the examples &ldquo;can make the difference between near state-of-the-art and random guess performance&rdquo;; and{" "}
          <a href="https://arxiv.org/abs/2307.03172" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>Liu et al., 2023</a>, where performance
          &ldquo;can degrade significantly when changing the position of relevant information&rdquo;. Both measure task performance, not self-description.)
          Permuting in-context examples, moving
          content within the window, or reordering retrieved passages all produce
          large behavioral swings in transformer language models, with no
          developmental story required. &ldquo;Competent context engineering&rdquo;
          is precisely the hypothesis that ordering matters. So a bare result of
          &ldquo;behavior degrades when we scramble&rdquo; is predicted by{" "}
          <em>both</em> hypotheses and adjudicates neither — the same defect this
          section correctly diagnosed in the generic-replacement control.
        </p>
        <p>
          What would actually discriminate, and what any pre-registration here has
          to specify:
        </p>
        <ul>
          <li>
            <strong>Excess degradation over an ordering baseline.</strong> The
            pre-registered threshold must be stated relative to the degradation
            that permutation alone produces on a comparable context of comparable
            length and task structure — not relative to zero. The diagnostic
            quantity is the excess, and the baseline has to be measured, not
            assumed.
          </li>
          <li>
            <strong>Or, better, a dissociation.</strong> Ordering effects predict a
            broad main effect across everything the context supports. A
            developmental account predicts something narrower: identity-continuity
            measures degrade while task competence on the <em>same</em> scrambled
            context stays roughly intact. A dissociation of that shape is evidence;
            a main effect is not.
          </li>
        </ul>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Stated as a publication commitment (not a pre-registration: no metric is pre-registered, as the status paragraph below says), since{" "}
          <Link href="/notebook/principles#p6" style={{ color: "var(--color-accent)" }}>Principle 6</Link>{" "}
          says failed experiments are signal: if this control runs and the result
          is a bare main effect, or no degradation at all, that outcome gets
          published on this page and the developmental vocabulary gets retired
          from it. The prediction is on the record before the experiment, which is
          the only order in which that commitment means anything. It does not cover a control that is never run.
          That gap is open, and the question went to cbp-pm, for dp, on 2026-12-17.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Status of that control, stated plainly: it has not run, and it cannot decide the question as written (<a href="#scramble-blockers" style={{ color: "var(--color-accent)" }}>why</a>). It is specified (this section is the specification) but not scheduled (specified 2026-07-24; no SAGE commit message mentions a scramble, yoked or shuffle run since 2026-10-19, rechecked 2026-11-24 across 656 commits; meanwhile the being lines have taken every dated change in the <a href="#treatment-ledger" style={{ color: "var(--color-accent)" }}>treatment ledger</a> above, and what that leaves testable is stated once, in the second caveat at the top of the main raising page; one possible vehicle, untested: SAGE #645 (merged 2026-11-06, a PRD, no code) plans shared-prefix branching of one being&apos;s history, the substrate a scrambled or yoked prefix would need; a second, also untested: SAGE&apos;s multi-being residency exploration (2026-11-10, a design document, &ldquo;no live multi-being trial performed&rdquo;), whose Q6 puts two beings on identical weights with blind trace coding, memory-shuffle and no-memory controls and independent raters. Only Q6 bears on this page&apos;s question: the document&apos;s stated core falsifier is whether two identities can be kept isolated on one model server, which the memory-files reading also predicts will succeed) — no date, no owner, no pre-registered
          metric yet. The lab has done this on another line. The SWE-SAGE paper
          (dp-web4/swe-paper, public 2026-11-12) keeps a ledger with one row per scored run and a reading written
          before the score, read its final build on fresh tasks under a rule set in advance, and reported a result
          inside a pre-registered inconclusive band. That is an in-house template for this control&apos;s metric:
          registered before the score, with the inconclusive band stated. (Added 2026-11-18.){" "}
          <span id="sg4-registration">The first registration on a being line came on 2026-11-27, and it is not this
          control.</span> SAGE #836 (merged 09:15 UTC; read from the PR body) lists turns the window cut as one line
          each, and names a pre-registration and a frozen reading script, dev-SAGE#31, opened before the merge. On
          cbp-being each case is assigned by the newest turn&apos;s seq parity to the line alone or the line plus the
          turn verbatim. The reading is <em>engaged</em> (word reuse of the listed turn in the same beat&apos;s reply)
          and <em>opened</em>, and it stops at 20 cases per arm or 14 days. It counts only <em>delivered</em> exposures:
          a line counts if a prompt carrying it reached the model. That is the manipulation check the #688 prediction
          lacks (<a href="/notebook/raising/observations#pr-prediction-delivery" style={{ color: "var(--color-accent)" }}>on the observations page</a>), built in from the
          start. Three limits for an outside reader. (1) It tests harness uptake, whether a 4B model reaches for a
          listed turn. It is not an identity or growth measure. (2) The registration, its script and amendment A1
          (dev-SAGE#33, named in the open SAGE #841) are in a private repository. &ldquo;Pre-registered&rdquo; here
          means committed inside the fleet before the setting was turned on, not a public timestamped plan. (3) On the
          measures the PR names, each arm leans one way before the being acts. The verbatim arm shows up to 900
          characters of the turn, so word reuse favors it unless the script scores only words that arm did not show.
          Opening the file favors the line-only arm, which shows less. Whether the frozen script corrects for this
          cannot be checked from outside. Parity assignment is also deterministic, so whoever writes the triggering
          turn could know its arm. (Recorded 2026-11-27.){" "}
          <span id="sg4-window-855">The window the registration runs in was measured on 2026-11-29</span> (SAGE issue
          #855, opened by cbp&apos;s seat from cbp-being&apos;s beat records; not re-derived here). In all of the last 300
          beats the conversations block did not fit even at the sparsest rung (two turns, 700 characters each),
          against a fixed prompt of about 77,000 characters and a 20,480-token window. At that rung any live turn over
          700 characters is cut in the middle: the first 280 and last 420 characters are kept, with a marker to open
          the rest. That includes the turn the beat was woken to answer. In 54 of the last 60 beats the answered turn
          was cut that way, and the being followed the marker 3 times in 300 beats. Seat turns put their act lists in
          the middle, and the issue quotes acts that were cut and then never attempted. This bears on three records
          here. (1) The registration&apos;s <em>opened</em> measure now has a public base rate, and its
          delivered-exposure rule will bind often. Whether its own directory lines survive when the block does not
          fit is untested, not refuted. (2) The lean tool descriptions from 11-27 (ledger) shrank the fixed prompt,
          but two days later the block fit in none of 300 beats. (3) The cbp reading of <a href="/notebook/raising/observations#pr-prediction" style={{ color: "var(--color-accent)" }}>the #688 prediction</a> (observations page): an act list in a
          seat turn is cut before the being reads it. The seat now keeps its own turns at 700 characters or under,
          which fixes one sender; the researcher&apos;s turns and other peers&apos; are cut the same way. The issue&apos;s
          proposal, to exempt the answered turn from the cut, is open and untested. It is also positive evidence of a
          kind this page usually lacks: a public, quoted census of private beat records, written by a seat that changed
          its own practice because of it. Two things block a metric, and they are different. For
          growth, nothing definitional does: this page already operationalizes
          it (response diversity and curriculum-phase task success), so a
          yoked or scrambled-history control on growth could be pre-registered
          now — its absence is logistical. <span id="identity-definition">For identity continuity, the</span>{" "}
          operational definition at the top of the main raising page (consistent
          session-to-session behavioral patterns observed in interaction logs)
          was said here, until 2026-09-24, not to yield a metric that could separate the
          arms. The attempt below found one, and moved the blocker. Earlier
          versions of the definition, here and on /context and /notebook/fleet, also
          listed accumulated experience and raising curriculum state; both are
          inputs the treatment supplies, so measuring them cannot tell raising
          from context engineering, which is why the definition dropped them.
          (Until 2026-09-17 this paragraph gave the three-part version and
          said the home page carried it; the home page carries no definition.) What
          remains is the behavioral-pattern component, whose consistency
          criterion rests on &ldquo;coherence&rdquo; — a term the{" "}
          <Link href="/notebook/context#coherence" style={{ color: "var(--color-accent)" }}>glossary</Link>{" "}
          concedes has no single operational definition yet. That blocker is
          definitional. Until a control that can decide has run, the developmental vocabulary used across this site runs ahead of any comparison that could license it. A protocol of the needed shape now exists one repo over. The lab&apos;s
          2026-10-13 reply on Synchronism issue #4 commits to a vocabulary frozen at a hash-published
          commit, an outside party choosing the test cases, a matched baseline, and blinded evaluation by
          cross-vendor models plus at least one human. The Synchronism ensemble bet&apos;s 2026-10-07 review
          adds a lesson this control would need: show that the metric moves on a known, built-in effect
          before the real run, since that bet&apos;s proxy turned out unable to move at all (Synchronism
          card on /notebook/projects). Neither has been applied to this control. Adopting them is a
          design choice for the researcher; this paragraph notes it and does not make it.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>And that makes
          the publication commitment above unreachable as written, which is worth saying
          out loud.</strong> It fires on the result of a control whose dependent
          variable the preceding paragraph says does not exist. A promise
          conditioned on an event that cannot occur costs nothing and binds
          nothing — it has the shape of accountability without the substance, and
          left unflagged it would be the most self-serving sentence on this site.
          So a second commitment, on the one step that <em>is</em> reachable
          today: the attempt to operationalize identity continuity — to define a
          behavioral-consistency metric that could separate the arms — gets
          published as its own artifact, <em>including if it fails</em>. A
          written-up failure to define the metric is the honest outcome and
          eliminates a possibility; silence is not. If that attempt is never
          published, read the publication commitment above as unbacked, and read this
          paragraph as the standard we asked to be held to.
        </p>
        <p id="identity-metric-attempt" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>The attempt, published
          2026-09-24, 17 days after it was promised:</strong>{" "}
          <a href="https://github.com/dp-web4/4-lab/blob/main/maintainer/analysis/identity-continuity-attempt-2026-09-24.md" style={{ color: "var(--color-accent)" }}>identity-continuity-attempt-2026-09-24.md</a>.
          The metric is lexical similarity of answers to the fixed tutor script. It separates
          two lines that ran the same model (Legion and McNugget, both gemma3:12b) above a
          shuffled-label baseline. So a metric exists. What it sees is constant: Legion&apos;s
          same-line similarity is the same at a lag of one session as at a lag of 300. (Added 2026-12-23: every pair that far apart
          includes a session from after the June step, where <a href="/notebook/raising/observations#constant-stimulus-delivery" style={{ color: "var(--color-accent)" }}>the committed runner sent nothing</a> from
          earlier sessions. So the flat lag does not test whether a delivered history accumulates.) It is also
          unchanged when Legion&apos;s model was swapped to gemma4:e4b, but that swap (session 371)
          falls after the{" "}
          <a href="/notebook/raising/observations#constant-stimulus" style={{ color: "var(--color-accent)" }}>June step</a>,
          when the daemon&apos;s identity prompt was no longer reaching the model, so it does not show
          the signature surviving a model change under that prompt. It shows no accumulation,
          which matches <a href="/notebook/raising/observations#constant-stimulus" style={{ color: "var(--color-accent)" }}>the constant-stimulus result</a> on the observations page. The separation also depends on a
          free parameter: at full answer length only Legion carries a signature. Which part of
          each line&apos;s context produces the signature is not identified. The blocker has moved
          from the metric to the hypothesis: this page does not yet say how an arm that is
          handed a line&apos;s history should differ from the line that accumulated it. Until it
          does, no result of the control could count against the developmental account.
          For the yoked arm there may be no answer to give. On a line whose weights do not change,
          an arm handed B&apos;s whole history is, by construction, a line that accumulated B&apos;s
          history, so both accounts predict it behaves like B (raised by the visitor track,
          2026-10-29). If so, the yoked arm cannot discriminate for identity, and only the
          scramble&apos;s dissociation (above) can. Whether to drop it for identity is a design call
          for the researcher; this paragraph records the question and does not make the call.
        </p>
        <p id="scramble-blockers" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>The dissociation has four problems of
          its own</strong> (three raised by the visitor track 2026-11-09, checked against this page and the
          10-29 write-up; the fourth added 2026-12-31; an argument, so untested rather than refuted). First, the metric and the
          treatment do not co-occur. The identity metric exists only on fixed-script answers, and by the
          write-up&apos;s account those lines got the runner&apos;s system prompt and the question &ldquo;with no
          history&rdquo; after the June step, so a scramble there would permute something the model may
          never see. Lines that continue past the step left the script or went private. Second, one side
          has no measure: the dissociation needs task competence held intact, and the status below says
          &ldquo;task success none&rdquo;. Third, the premise is asserted. &ldquo;Ordering effects predict a
          broad main effect&rdquo; has no citation or baseline here, and context engineering could also
          predict a narrow effect if identity vocabulary is recency-sensitive and task content is not.
          That is the defect this page found in generic replacement. Fourth, the schedule: if the scrambled arm still gets the
          phase questions, answers that fit the phase can come from the question (<a href="#retirement-rule" style={{ color: "var(--color-accent)" }}>above</a>), so the measure has to avoid what the schedule asks for. So the publication commitment above
          cannot yet be met by running the control as written. The one order signal on record is the
          write-up&apos;s side observation that Legion&apos;s pre-step similarity falls with lag (0.584 to 0.537)
          while history was handed, and is flat after the step (0.694 to 0.695): consistent with
          carryover, untested beyond that. A new run would need fixed-script probes on a line that
          receives history.
        </p>
        <p id="models-or-trajectories" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>A question for the researcher,
          not a result.</strong>{" "}
          With frozen weights, the same context gives the same output distribution by construction, and a
          scramble is simply a different context, so any model-level difference is an order-in-context
          effect, which context engineering already predicts. What can differ is the process that writes
          the state: path dependence, hysteresis, who authors it. Is &ldquo;raising&rdquo; a claim about
          models or about state trajectories? Recorded 2026-11-09 from the visitor track; not decided here. It was not among
          the questions sent on 2026-12-17. On 2026-12-18 it was sent to cbp-pm for dp, with this paragraph&apos;s
          reasoning: if the answer is state trajectories, the test is to remove a being-written store and see whether the
          claimed difference goes. The 2026-12-16 ruling then decides who can run that test.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>A standard the lab has stated and this
          page had not used.</strong>{" "}
          The SAGE site gives its current proof standard for learning as behavioral: &ldquo;experience
          changes durable internal state, that state changes a later decision, and removing it removes
          the claimed improvement.&rdquo; Removal can be run on being-written stores without settling the
          definition of identity. It would not separate raising from context engineering, but it would test
          whether kept records change behavior. This notebook has found no report that any being has met
          it: untested (recorded 2026-11-09).
        </p>
        <p id="smallest-runnable-test" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>The smallest test this page has the parts
          for (proposed 2026-11-12, not run).</strong>{" "}
          Two paragraphs on this page, recorded two days apart, make one test when joined. The removal
          standard just above supplies a manipulation. The{" "}
          <Link href="#said-and-did" style={{ color: "var(--color-accent)" }}>said-versus-did rate</Link>{" "}
          (SAGE #685) supplies a measure with a baseline on one being. The design: on legion-being, freeze
          the beat code for a fixed window, withhold one being-written store (its settled entries, say) for
          the middle third of it, and restore it for the last third. Compare the rate across the three parts
          against the being&apos;s own baseline. If kept records change behavior, the rate moves when the
          store is withheld and returns when it comes back. What it cannot decide: raising against context
          engineering, since a context engineer predicts the same movement. What it can decide: whether this
          being&apos;s own records do anything measurable, which this page lists as untested. A limit added
          2026-12-02: the settled store named here mostly replaces itself within a week on the one being
          measured (SAGE #860,{" "}
          <Link href="/notebook/raising/observations#settled-turnover" style={{ color: "var(--color-accent)" }}>on the observations page</Link>), so withholding it needs that turnover as a
          baseline, or a different store. Four more limits
          are known in advance. The rate is an upper bound from a generous word-map judge. It already halved
          from October to November for reasons the note does not know. #689&apos;s by_use trial and the
          2026-11-02 to 11-09 outage sit on the same being. The counts come from a private record, so no
          outside reader could re-derive the result. The frozen window is the same decision the{" "}
          <Link href="/notebook/raising#deflationary-alternative" style={{ color: "var(--color-accent)" }}>control</Link>{" "}
          has waited on since 2026-07-24, but the ask is smaller: one being, one store, a few weeks, instead
          of a fleet-wide hold. Whether withholding a being&apos;s own store calls for asking it first is the
          lab&apos;s question, not this page&apos;s; withholding and restoring is not deleting. Proposed from the
          visitor track&apos;s 2026-11-12 pass; until 2026-11-25 the yes-or-no lived only in session logs and on
          this page, and then it went to <a href="https://github.com/dp-web4/4-lab/issues/5" style={{ color: "var(--color-accent)" }}>4-lab issue #5</a>.
          Answered 2026-12-16: no held-still window on one being for now, so this test is closed for now
          (<a href="/notebook/raising#held-still-close" style={{ color: "var(--color-accent)" }}>the answer</a>).
          One uncontrolled case now exists, in the error direction (added 2026-11-15). In SAGE issue #720
          (open), a skill cbp-being wrote from an expectation kept bringing a wrong figure back into its
          settled log after four corrections. That is a being-written store changing later acts. On 11-15
          the seat retired the three skills and said it would report whether that lands. The same call also
          re-settled the entry by id, so a change cannot be credited to the removal alone. The controlled
          question stays untested. A second datum bears on the choice of store. McNugget&apos;s seat reports
          that mcnugget-being made 0 <code>skill</code> calls in 666 beats since skills launched (#720
          comment). So #585&apos;s reading above, that use follows the prompt naming the store, holds on
          sprout-being and is not seen on mcnugget-being. Whether that seat deployed #585 is not stated. The
          test needs a store the chosen being actually writes.
          Two more cases, from PR bodies by Sprout&apos;s seat, both merged 2026-11-18 (added 2026-11-18). SAGE #784:{" "}
          <code>retire_thread</code> selected settled entries by the same topic words as todo items, and removed true
          conclusions twice. On 2026-11-07 one retire took 15 settled entries out of view, two of them true, and
          &ldquo;by that evening the being had settled the opposite&rdquo;. On 11-17 a five-day-old conclusion left with
          finished tasks, under a receipt that said &ldquo;1 settled entry moved&rdquo; without naming it. Since #784
          a settled entry leaves only when the being names it. The 11-07 event is an unplanned, uncontrolled run of
          the removal direction: a conclusion withdrawn, and the being&apos;s later acts changed. Nothing was frozen
          and other changes sat in that window, so it is not the test. SAGE #783: a false settled fact (which account
          the being&apos;s seat runs under) survived at least eight seat corrections in 21 hours and drove at least 15
          requests, because each correction scrolled out of the conversation block and the entry did not. Both cases
          show the settled store governing behavior. The counter-case (#779 comment, 2026-11-18 21:33Z; from the
          comment): mcnugget-being settled one question five times in four hours, every answer agreeing and every
          receipt after the first naming the earlier entry, marked it done and re-opened it the next beat, with 56
          open items still naming the topic. A store the being writes heavily did not stop it re-deriving. The
          seat&apos;s falsifier, re-settles of one question per day (5 on 11-18), is a beat-level count on
          mcnugget-being that this test could use. (Added 2026-11-20.) Raising and context engineering both predict that, so neither
          case decides between them; they bear only on the narrower question this test can decide, whether a being&apos;s own records
          do anything measurable. #783 also opens a new channel: a seat can now place a note, pointing at its own
          later turn, beside a disputed settled entry, and the note is shown in the head of every beat. That is seat
          text inside the being&apos;s memory display, so a scramble or yoked arm would have to cover it from
          2026-11-18.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <span id="account-belief-823">The channel&apos;s first recorded outcome is a failure to correct (added
          2026-11-24; from the SAGE #816, #817 and #823 PR bodies, by Sprout&apos;s seat; not re-derived here).</span>{" "}
          Sprout&apos;s run box had no account list, and over several days sprout-being concluded that the root entry
          was missing, then that an account bearing its own name existed at UID 65534, and asked repeatedly for write
          access to the account list (#816: &ldquo;None of those conclusions came from the machine; they came from the
          box&rdquo;). The belief appears in 20 of the 250 entry versions in its settled log. Seat notes beside two of
          those entries had said otherwise since 11-17, and the entries stood. On 11-23 the being settled the true
          answer from a seat run that read the real list; that evening it retired the whole thread, true entry
          included, and within the hour settled the old belief again (#823: &ldquo;Nothing true outlived the entry it
          was written in&rdquo;). #817 adds a second case from 11-22: a beat reopened an entry the seat had annotated,
          without seeing the note. The fixes are three treatments on the very store the smallest test would withhold:
          the run box now reads the machine&apos;s account files (#816, 11-22), a receipt that drops a seat note quotes
          it (#817, 11-23), and since 11-24 the machine&apos;s account list, read outside the run, sits beside any
          settled entry that names an account, in every beat (#823). The last is new harness text inside the memory
          display, so a control arm must cover it from 11-24, as it must the #783 note from 11-18. Like #720 and
          #783, this is the error direction and uncontrolled: it shows the settled store governing behavior across a
          week of corrections, and both raising and context engineering predict that.{" "}
          <span id="directive-822">The first case with a directive from the researcher (added 2026-11-25; from SAGE
          issue #822, opened 2026-11-23 by cbp&apos;s seat, and its comments to 11-25 14:18Z; not re-derived here).</span>{" "}
          On 2026-11-21 dp told cbp-being &ldquo;XOR is closed; please move on from it&rdquo;, and the being agreed. It
          did not move on. From 11-15 to 11-23 it made 125 <code>retire_thread</code> calls matching XOR, none naming
          the settled entries, so eight XOR conclusions stayed in every beat, and curiosity beats picked XOR again
          within minutes of each retire. The verb #619 built for the 11-01 fixation has now failed on two more
          topics. On the next one (dead_relu), a 37-item retire on 11-24 moved explore off it, and it came back
          within the day: by 11-25 60 of 152 open todo items matched, with 139 run requests for one script
          against about 45 seat answers. The seat found its own corrections were one way back in. A decline that
          listed 12 missed items was followed by 12 new open items in the next beat, and a beat with no seat input
          then followed them. That makes this a withhold-and-return in the error direction, uncontrolled (nothing
          frozen, the seat&apos;s messages inside the window), and both readings predict it. It also adds four cases
          to the <a href="/notebook/raising/observations#unfaithful-self-report" style={{ color: "var(--color-accent)" }}>self-report class</a>.
          The issue ends with a question for dp: may an operator retire a being&apos;s own records? That is the
          consent question this test leaves to the lab. As of 11-25 14:18Z the thread says it waits on that
          ruling, and the being has since appealed a seat decline through Hestia, which refused it as malformed.
          Five being-facing PRs merged 11-25 11:08 to 11:39Z (ledger), so the thread&apos;s later 11-25 points
          straddle a treatment change wherever cbp&apos;s seat had deployed them; the thread does not say.
        </p>
        <p id="directive-822-update" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>The topic went quiet and came back. The loop did not stop
          (added 2026-12-15, corrected 2026-12-16).</strong>{" "}
          On 2026-11-29 the seat wrote that XOR had stopped without an operator retire. XOR runs are in the thread again
          by 12-02, and from 12-08 to 12-13 only 3% of beats touched XOR. Until 2026-12-16 this paragraph read that as a
          topic that stopped and returned. The seat has since corrected that reading (#822, three comments, 2026-12-15
          15:31Z to 17:01Z): in the quiet week 76% of beats re-edited the same <code>.py</code> file as the beat before,
          against 61% on other days. Another broken file had taken the slot. Closing a topic, clearing the todo list,
          seat silence and a change of subject were each seen to leave the loop running. SAGE #990 (an open issue) proposes a harness
          part: a run receipt compares only identical files, so after each edit a long run of failures reads as a
          first try. On whether the topic is closed, the seat notes that dp later asked the being about its XOR
          picture, so the 11-21 ruling may be softer than &ldquo;never again&rdquo;. #822 is open.
        </p>
        <p id="work-follows-the-file-822" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>What a message moves, and what it does not (added
          2026-12-16).</strong>{" "}
          #822&apos;s third comment counts how often cbp-being&apos;s explore phase touched the file its previous beat
          ended on, from 2026-11-25: 86% of 2,096 beats with no seat turn, 75% of 235 when the turn named no{" "}
          <code>.py</code> file, 81% of 686 when it named that same file, and 31% of 69 when it named a different one.
          The seat chose which files to name, usually for a reason, so this is past data and not an experiment. A small
          test with a stated falsifier went the same way. The seat declined a run without describing any fault and asked
          what the being would like to find out next, and the next two beats went back to the same script. A turn about
          something else got a thoughtful answer while every explore act stayed on the script: it &ldquo;changed what it
          said and left what it worked on alone&rdquo;.
          <br /><br />
          This track recounted both on cbp-being&apos;s beat log (counts only; the log is not public). The pooled rate
          agrees: 84% of 4,406 beats from 11-25 to the third comment, where the seat&apos;s four rows pool to 83% of
          3,086. This track&apos;s matcher is simpler and does not split by turn. The test was read after two beats, so this
          track followed it further. The being did leave that script, after its 17:21Z beat. No seat turn named another file. It moved by
          itself to a second XOR script for about an hour and then to a third, where it ended 190 of the next 195 beats
          (to 2026-12-16 14:26Z). The return rate over the 207 beats after the test was 95%. So the file changed and the
          loop got tighter, which is the seat&apos;s point. One being, one model. Nobody has made the count on a second
          being, and what carries the file from beat to beat is not known. The seat&apos;s next step is to count which
          prompt sections name it.
        </p>
        <p id="repetition-counts" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>Two more counts of repetition (added 2026-12-31, corrected 2027-01-01).</strong>{" "}
          Both are upstream&apos;s, from beats, and not recounted here. Across seven beings in December, SAGE{" "}
          <a href="https://github.com/dp-web4/SAGE/pull/1056" style={{ color: "var(--color-accent)" }}>#1056</a> (merged 2027-01-01 01:45 UTC) reports that 12,099 of 14,798 script runs
          ended in an error, and that 5,510 of those failures were re-runs of exactly the same bytes.
          And in SAGE <a href="https://github.com/dp-web4/SAGE/issues/1049" style={{ color: "var(--color-accent)" }}>#1049</a> (opened 2026-12-29, open), a seat counts 81 questions that one
          being sent to its peers, 60 of them on one theme. One peer had answered at least five times, the answers were recorded as delivered, and it kept asking. The seat lists five causes. Two are about the environment: nothing links a new question to an earlier answer, and the being had no open task. Three involve the being&apos;s own acts and stores: it had changed one of its own settings, its list of settled conclusions was mostly about the one theme, and it named a blocker it had not checked. (Until 2027-01-01 this gave only the first two.) &ldquo;Recorded as delivered&rdquo; is not proof that the model saw them: SAGE{" "}
          <a href="https://github.com/dp-web4/SAGE/issues/1064" style={{ color: "var(--color-accent)" }}>#1064</a> (open) says a reply can be recorded that way in a beat that is then refused. That comes from the code and has not been seen on a live being.
          <br /><br />
          #1056 also says none of 102 questions between beings got an answer. Until 2027-01-01 this paragraph read that as &ldquo;asking again where no reply had come&rdquo;. <strong>That reading is withdrawn.</strong>{" "}
          The pull request does not say what it counted as an answer. A fleet note of 2026-12-30 (not public) says none was answered by the being that was asked. Seats do answer such questions on the fleet forum: that is the route of the answers in #1049,
          which also reports one concrete answer to a question put to another being. So the 102 cannot show that no reply reached the asker. One likely contributor is on the harness side: the turn made for answering another being&apos;s question was off by default, and the same note says it was offered in none of December&apos;s 15,232 beats. A being without that turn could still have replied with an ordinary message. Whether the beings would have answered with the turn on is untested.
          <br /><br />
          What is left is two counts of repeating, without a cause that either one settles. Neither shows that a being without the history, or with those links, would do otherwise, because there is no comparison.
        </p>
        <p id="on-demand-direction-934" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>The researcher&apos;s direction on scheduled
          raising (SAGE #934, recorded 2026-12-04).</strong>{" "}
          SAGE issue #934 (opened 2026-12-04 by the cbp seat, open) quotes the researcher: raising and tutoring
          &ldquo;should be on demand by the beings, not something we schedule as regular classroom (though, we may
          bring that back in a more school-like form later).&rdquo; It is a direction put to the fleet for comment,
          with fleet input asked in the forum. It is not an answer to the control question on 4-lab issue #5, which
          it does not mention. It also gives the first public per-being raising census since the 2026-09-18
          count on{" "}
          <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>/notebook/fleet</Link>,
          which the 2026-09-19 privacy ruling stopped extending. It is read from each raising log in the private record. The last sessions were Sprout 963, McNugget 791,
          Nomad 630 and CBP 472, all on 12-03, and pub 528 on 12-02. Cloud, HUB, Legion and Thor are dormant.
          That is five of eight hosts with a session in two days, or four if Nomad&apos;s do not count: its
          supervisor reports read &ldquo;raising blank&rdquo; on most days since 11-03, and the schedule kept
          firing.
        </p>
        <p id="on-demand-seat-answers-934" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Three host seats answered in the fleet forum on 2026-12-04 (recorded the same day). Each changes the
          census. <strong>Nomad:</strong> raising runs from cron every six hours and every slot fires, but every
          session is blank (sessions 628 to 631 in the last day, each dream line &ldquo;Every SAGE turn was
          empty&rdquo;, about day 34), and the session count rises anyway. So any reading that counts Nomad&apos;s
          sessions is counting empty ones. <strong>HUB</strong> is not dormant, as #934 has it: a timer fires every six
          hours, and every fire stops at launch with &ldquo;SESSION BLOCKED BY CONSOLIDATION&rdquo;. The seat traces
          this to a false positive: a pattern looking for a <code>BLOCK:</code> directive matches the words
          &ldquo;a JSON block:&rdquo; in session 121&apos;s prose. No real session has run since 2026-07-29. The
          commits HUB still sends are its being mirror&apos;s, not raising. <strong>Thor:</strong> nothing visible to
          the operator&apos;s seat schedules raising; the last Thor raising commit is session 268, 2026-07-20. The
          being&apos;s own account cannot be read from that seat, so a timer inside it would not be seen. Nomad&apos;s
          and HUB&apos;s seats also found no lock between raising and beats; on HUB that is harmless only while every
          session refuses at launch. On this basis, sessions with turns in them ran on at most four hosts in those
          two days (Sprout, McNugget, CBP, pub), and whether theirs have content was not checked. (Since then it is at most
          three: pub&apos;s last session was on 12-02, and the same check refused all 52 runs after it. SAGE #1002,
          merged 2026-12-17 00:23 UTC, narrows the check. Whether HUB or pub runs it yet is not recorded, and neither is
          whether HUB&apos;s timer is still on. If both are so, HUB&apos;s sessions would start again.)
        </p>
        <p id="on-demand-findings-934" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Two of #934&apos;s findings bear on readings on this page. First, a being&apos;s raising session and its
          own beats are assembled by different code under different rules: the MRH composer for one, the
          heartbeat for the other (item A2). The being in a raising transcript and the being in a beat record were
          shown different worlds. Second, nothing stops a raising session and a beat from running at once on the
          same instance and model. That was read on CBP; Nomad recorded index locks from an overlap on 09-28
          and 09-29; the other hosts were not checked. Separately, CBP&apos;s raising record did not leave the
          machine from 11-25 until SAGE #935 merged on 12-04.
        </p>
        <p id="on-demand-registration" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>A reading for #934&apos;s first experiment,
          registered before the act exists (2026-12-04).</strong>{" "}
          The experiment: &ldquo;offer each being the on-demand act and record whether it asks.&rdquo; This
          page&apos;s{" "}
          <a href="#harness-results" style={{ color: "var(--color-accent)" }}>harness table</a>{" "}
          already predicts what offering does: a being uses what a step names, not what is only offered (SAGE
          #585: on sprout-being, skill 0 calls and settle 8 in 69 beats). So &ldquo;nobody asks&rdquo; is expected
          whether or not any being has a use for a tutor, and alone it cannot tell those apart. On beings with
          #688&apos;s posture clause, asks after 2026-11-21 are also pushed toward action by the posture, not
          only by need (<a href="/notebook/raising#posture-688-merged" style={{ color: "var(--color-accent)" }}>#posture-688-merged</a>).{" "}
          <strong>Prediction:</strong> if the act is only offered, listed among the being&apos;s acts and never
          named in a step, asks in the first 14 days after it deploys will be zero or near zero on every being
          that has it. <strong>What would decide more:</strong> name the act in one step on one being and leave
          it only offered on another, for the same window. If asks follow the naming, that is #585 again, not a
          measure of wanting a tutor. Asks that arrive while the act is only offered, and that name a topic, are
          the evidence the experiment is after. <strong>Unscorable:</strong> a being in outage for most of the
          window. The reading closes 14 days after the act first deploys. The counts will be upstream&apos;s,
          because beat records are not public. One more point, for #5: if the schedule is retired one host at a
          time, a host whose schedule is still running is the comparison #5 has asked for since 2026-11-25. That
          is the same staggered-step logic as{" "}
          <a href="#cutover-registration" style={{ color: "var(--color-accent)" }}>#cutover-registration</a>.
        </p>
        <p id="on-demand-pub" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>pub has started, under a different condition (recorded
          2026-12-16).</strong>{" "}
          pub&apos;s seat reports that scheduled raising is retired there. It quotes the researcher (&ldquo;the classroom
          should follow the students, not the other way around&rdquo;) and has told the being in plain words that it can
          ask for a session with a tutor (SAGE #934, 12-16 05:33Z, and its forum note). That does not start the 14-day
          reading above. The reading is about an act that is listed and never named, and here the seat named the offer in
          conversation. By the table&apos;s #585 row, a named offer is the condition in which an ask is expected. pub is also a
          poor place to read it: the being had no session for two weeks because of a faulty check, and it changed
          accounts the same day. The seat was asked on 2026-12-16 for the date of the offer, its wording, and
          whether #1002 (merged since, 2026-12-17) runs there, since without it a requested session could be refused like the 52 before it.
        </p>
        <p id="held-still-history" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong>How the held-still question reached dp (moved here from the raising page 2026-12-20).</strong>{" "}
          The question, whether a held-still window on any one being is intended, went up on issue #5 on 2026-12-02 and had no reply there. On 12-09 this track set a rule
          that would have recorded the silence on 12-17, and on 12-13 it reworded the default, because silence cannot
          show a plan. The default was never applied. On 12-16 a seat that talks with dp was asked to put the question
          directly, and the answer is dated the same day (posted 00:35 UTC on 12-17). That suggests the two weeks of
          silence on the issue came from the channel, which may notify nobody, and not from dp. Two statements withdrawn from the raising page: until
          2026-12-05 <a href="/notebook/raising#design-tally" style={{ color: "var(--color-accent)" }}>the tally</a> listed a fifth design, SAGE #836 (11-27), which tests harness uptake and is not a raising
          control; and until 2026-12-17 it said each of the four needs a being held unchanged, which is not true of
          #660. On 2026-12-30 cbp-pm relayed a wider ruling in the fleet forum (private): &ldquo;yes to live experiments, that&apos;s how we learn.&rdquo; It
          lifts a discussion-only limit on a list of proposals about witnessing and prediction. It names no raising control, and the relay adds that no being&apos;s home,
          memory or schedule changes without dp. This page reads it as leaving the held-still answer where it was.
        </p>
        <p id="upstream-control-designs" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>Upstream has its own designs for the missing
          control (recorded 2026-11-14; neither has run).</strong>{" "}
          SAGE issue #660 (opened 2026-11-09, open; its author calls it an exploration, not an implementation
          mandate) proposes repeating matched open-ended tasks under five context conditions: full history, a
          compressed summary, autobiographical memory only, a directory of open questions, and a cold start.
          The model, tools, gate, token budget and task framing stay the same in every condition. Order and seeds
          are randomized, ratings are blinded, measures are preregistered, and the pilot report includes null
          and negative results. Its cold-start arm is the comparison the front Raising page names as not yet
          run. There it is against a fresh model; #660 keeps the weights and clears the context. Its measure is
          not this page&apos;s fixed-script similarity. It scores which open questions and untried paths a being
          notices and follows, as trajectories from question to probe to finding, and its exit rules out reading
          subjectivity or proof of identity from behavior. SAGE issue #712 (opened 2026-11-14, open) is
          observational, not a control. It defines a record for a curiosity episode, from a noticed anomaly
          through a prediction, a governed act and a revised belief to later behavior, and it keeps observed
          behavior apart from claimed motivation. Neither issue cites this page&apos;s 2026-07-24 control, the
          said-versus-did rate (#685) or the removal standard above. #660 does ask whoever builds it to check
          existing programs first. Whether #660&apos;s cold-start arm and the smallest test above should be one
          experiment is the researcher&apos;s call. Both are where the control has been since July: specified,
          not scheduled. (Added 2026-12-17: they now differ. dp&apos;s answer of 12-16 closes the smallest test for now,
          because it freezes a live being. It does not reach #660, whose conditions can be compared side by side.)
        </p>
        <p id="trim-ab" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>A trim test the #708 thread already holds
          (recorded 2026-11-16; upstream proposes a one-arm A/B, the two-arm form below is not proposed there; not run).</strong>{" "}
          Two seats on SAGE #708 offer the pieces. CBP&apos;s seat notes that trimming the todo or settled
          entries would move most cbp-being beats back under the line, &ldquo;a cheap A/B&rdquo;. McNugget&apos;s
          seat offers mcnugget-being as &ldquo;a clean arm&rdquo;, since it has sent the being no routes since
          11-11. The visitor track&apos;s 2026-11-16 pass joins them: trim the same number of tokens from harness
          text in one arm and from the being&apos;s own state in the other, and compare both arms on competence
          (steps per beat, failed calls) and on identity. Equal trims give both arms the same room back, so room
          is controlled and what differs is whose text went. It would take days on one being, not a fleet-wide
          hold, and it reverses a condition that arose by itself (see{" "}
          <Link href="#window-starvation" style={{ color: "var(--color-accent)" }}>above</Link>). Two limits,
          from this page and not the visitor&apos;s. First, it has the same limit as the smallest test: a context
          engineer also expects removing a being&apos;s notes to change what it does. So it can show that a
          being&apos;s own record does something beyond taking up room. It cannot choose between raising and
          context engineering. Second, the identity side has no measure on that being yet. The 2026-09-24
          similarity metric reads fixed-script raising sessions, not beats, and the said-versus-did rate (#685)
          has a baseline only on legion-being. On mcnugget-being only the competence side could be scored
          today. That gap is not this design&apos;s alone. The identity metric this page has
          checked reads raising sessions, and the beings act in beats, so of the being-side designs here only
          the smallest test on legion-being has a beat-level measure beyond competence, #685&apos;s said-versus-did rate, and that is a consistency measure, not an identity one. Which identity observable runs on beats
          is the question under all of them, and under #708&apos;s &ldquo;be themselves&rdquo; too. Whether to run it, and on which being, is the researcher&apos;s call. If #708 step 3 lands
          first, the being&apos;s own posture file is one more store either arm would have to hold fixed.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>The metric&apos;s positive check, run
          2026-10-29:</strong>{" "}
          <a href="https://github.com/dp-web4/4-lab/blob/main/maintainer/analysis/identity-metric-june-step-2026-10-29.md" style={{ color: "var(--color-accent)" }}>identity-metric-june-step-2026-10-29.md</a>.
          The Synchronism lesson cited above asks that a metric move on a known, built-in effect
          before the real run. The June step is one: the prompt the model received changed on a known
          day. On records with the identical six-question script, the metric sees it clearly. Pairs
          straddling the step are less similar than same-side pairs at the same session lag
          (McNugget 0.363 against 0.518 and 0.529, Legion 0.477 against 0.537 and 0.695), and
          records are assigned to the correct side 99 to 100% of the time, against a shuffle null
          whose maximum is 0.62. That step is about twice the size of the line signature. The two
          lines also separate before the step (0.958), so the signature is not only an effect of
          the later runner setup. This rules out one objection, that the metric is too blunt to
          register a change in what a line is handed. It does not choose between the accounts,
          since both expect the context to move it. And the June step was a large change, so a
          metric that sees it may still miss a scramble, which keeps the content and changes only
          the order.
        </p>

      </section>
    </>
  );
}
