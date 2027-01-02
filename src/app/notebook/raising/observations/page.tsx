import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notebook: Raising: principles and observations", description: "The curriculum's foundational principles, the key observations from the being lines, the self-report record and who conducts the sessions." };

export default function RaisingObservations() {
  return (
    <>
      <Breadcrumbs currentPath="/notebook/raising/observations" />
      <section className="section">
        <h1>Raising: principles and observations</h1>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Part of the raising record, split from{" "}
          <Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>/notebook/raising</Link>{" "}
          on 2026-12-10 so that the main page, with its lead and non-claims, fits one fetch. This part does not. The curriculum&apos;s foundational principles, the key observations from the being lines, the self-report record and who conducts the sessions. What the record does not claim is stated
          at the top of the main page,{" "}
          <Link href="/notebook/raising#not-claiming" style={{ color: "var(--color-accent)" }}>What we&apos;re not claiming</Link>:
          no claim of consciousness, and the three analyses run so far, none independently reviewed, do not favor the developmental description.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Terms used below, expanded once here because the split left their first uses on the main page (added
          2026-12-11): SAGE (Situation-Aware Governance Engine), ATP (Allocation Transfer Packet) and ARC-AGI-3
          (Abstraction and Reasoning Corpus for Artificial General Intelligence, third generation). Every term has
          its row in the glossary,{" "}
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
        <p id="related-work" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Related work (added 2026-12-28, visitor P4). This notebook has no survey of outside research, and that is a gap. One close
          relative of the setup here is{" "}
          <a href="https://arxiv.org/abs/2304.03442" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>Generative Agents</a>{" "}
          (Park et al., 2023): software agents that keep a written record of their experiences, turn it into reflections and use it to plan.
          Its abstract reports on how believable the agents&apos; behavior is, not on whether they develop. Only the abstract was read, and no comparison
          with the beings has been made.
        </p>
        <h2 style={{ marginTop: "2rem" }}>Foundational principles</h2>

        <h3>Interactive selection, not training</h3>
        <p>
          We don&apos;t create new behaviors. We probe what the model responds
          to, observe which{" "}
          <Link href="/notebook/context#attractor" style={{ color: "var(--color-accent)" }}>attractors</Link>{" "}
          (a metaphor, not a formal dynamical-systems object &mdash; read it as
          stable behavioral tendencies) surface, adjust context to resonate, and
          reinforce what works. The intended result is an identity that is
          collaborative, not imposed (a framing, untested, as{" "}
          <Link href="/notebook/principles#p7" style={{ color: "var(--color-accent)" }}>Principle 7</Link>{" "}
          also says). This applies at every scale: raising sessions (model
          context), our sessions (affordance shaping), the fleet (emergent
          diversity), and memory systems (salience selection). We don&apos;t
          create or delete — we interactively select.
        </p>
        <p>
          That paragraph describes the method as intended. The records show
          something narrower. On four lines the tutor&apos;s questions are one
          fixed script, and its praise line is delivered whatever the answer was
          (see{" "}
          <Link href="#session-protocol" style={{ color: "var(--color-accent)" }}>Who conducts the sessions</Link>).
          So on those 1,217 records the tutor does not probe, observe or reinforce
          in response to the model: the stimulus is not interactive and the praise
          is not selective. Selection could still enter in two other
          places: through the consolidator, a separate Claude pass that rewrites the
          identity record after each session (described below), where what it wrote reached the model, and through the
          curriculum schedule, which changes phase by session count. By the committed code nothing from earlier sessions reached
          these lines after 2026-06-07 (<a href="#constant-stimulus-delivery" style={{ color: "var(--color-accent)" }}>below</a>), so for those
          records only the schedule is left, and in this phase it repeats one script. (Until 2026-12-24 this said the
          consolidator does the selecting, for all 1,217.) Whether the
          responsive runners (Nomad after session 346; Thor, CBP, HUB and pub)
          run the loop the name describes has not been traced, so there it is
          untested, not refuted. &ldquo;We don&apos;t create new behaviors&rdquo;
          is a hypothesis too. <a href="/notebook/raising/ledger#scramble-control" style={{ color: "var(--color-accent)" }}>The scramble control</a> (ledger page) was specified to test it and cannot decide it as written,
          and the archived Sprout LoRA (low-rank adaptation: training a small set of added weights) line did update weights on the model&apos;s
          own outputs. One more place where the records and the paragraph part: since 2026-11-21 the posture (<Link href="/notebook/context#being-posture" style={{ color: "var(--color-accent)" }}>glossary</Link>)
          every being reads on every beat names one behavior and asks for it (&ldquo;When nothing seems to be
          asked of you, that is a stall too … pick one&rdquo;; SAGE #688, see{" "}
          <a href="/notebook/raising#posture-688-merged" style={{ color: "var(--color-accent)" }}>the ninth confound</a>). That is an
          instruction toward a chosen behavior, not selection among behaviors the beings showed on their own. The PR&apos;s
          stated reason is a being on Legion that spent about 20 beats re-reading one source file to re-derive one
          rule, with tools on offer that it did not use. Whether this counts
          as &ldquo;adjusting context to resonate&rdquo; is a reading of the method text, and is not settled here;
          what is settled is that a being acting on an open beat after 11-21 has been asked to.
        </p>
        <p id="frozen-weights">
          The mechanism, on the current raising lines: we shape context — we do not update weights (one
          archived line did; see the end of this paragraph). Behavioral
          attractors emerge in interaction patterns, not in parameter changes.
          On those lines this is a real mechanistic distinction from training — the model&apos;s
          parameters are frozen; what changes is the substrate of conditions we
          provide each session. In Web4 terms (Web4 is a trust-native ontology — not architecture or infrastructure): raising shapes conduct and the Markov Relevancy
          Horizon (MRH) — the boundary of what it can know or affect given its position, history, and context, which fixes the scope of what is relevant to it (canon&apos;s definition; row on{" "}
          <Link href="/notebook/context#mrh" style={{ color: "var(--color-accent)" }}>/context</Link>). It does <em>not</em> set the T3 (Trust Tensor — Talent / Training / Temperament; canon&apos;s &ldquo;Training&rdquo; asks whether it has learned how, knowledge and experience however acquired, weights included; raising acts on the interaction-history and curriculum sources, and on the current lines never on weights, see{" "}
          <Link href="/notebook/context#t3" style={{ color: "var(--color-accent)" }}>/context</Link>): peers derive T3 from witnessed conduct, and V3 (Value Tensor — Valuation / Veracity / Validity) is assessed by others from what that conduct produced, bound to entity-role pairs and evaluated against the entity&apos;s Linked Context Token (LCT). In the fleet today only the T3 half exists; the peer tracker on{" "}
          <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>/notebook/fleet</Link>{" "}
          keeps no V3. That is the point either way — an entity that could set its own tensors would be certifying itself. (The <code>/</code> in <code>T3/V3</code> reads &ldquo;verified by&rdquo; in the Web4 whitepaper&apos;s section 3 and the standard&apos;s glossary. CANONICAL_TERMS_v1 does not define the glyph and calls the two tensors complementary; see the legend on{" "}
          <Link href="/notebook/context#v3" style={{ color: "var(--color-accent)" }}>/context</Link>.) Either way, current
          raising does not change weights: SAGE&apos;s BECOMING curriculum document (2026-04-04) states that the
          curriculum runs with model weights frozen, and every current instance record says it carries no LoRA
          (Low-Rank Adaptation) adapter. <strong style={{ color: "var(--color-text-primary)" }}>That was not always true.</strong>{" "}
          From 2026-01-27 to 2026-03-06 the archived Sprout Qwen 2.5 0.5B line ran with a sleep-cycle LoRA adapter
          trained on its own high-salience raising exchanges and loaded back in for its sessions (84 session files in that line&apos;s
          record say <code>using_lora: true</code>. By distinct session number that is 45 of the 115 sessions
          before the port (sessions 46–113, 2026-01-27 to 02-22) plus session 119 after it. The last two before the
          port, 114 and 115, say <code>false</code>; SAGE&apos;s sleep-cycle log calls the first cycle the
          &ldquo;first time SAGE&apos;s weights have been updated based on raising session experiences&rdquo;). On that line,
          raising did change weights. Until 2026-09-15 this page said raising was &ldquo;always in-context&rdquo;; that
          holds for the current lines, not for the history.
        </p>
        <p id="unfaithful-self-report">
          One corollary worth naming: frozen weights do not guarantee safe
          in-context behavior. Emergent attractors — including goal-seeking or
          manipulative patterns — can arise from in-context dynamics without any
          weight update. That is this page&apos;s reading of how these models work. (Until 2026-12-28 it said
          the risk was &ldquo;noted in the literature&rdquo;, with no source, and none has been looked up.) Until 2026-10-24 this page added that it was &ldquo;not something the fleet
          has logged an instance of&rdquo;. That no longer holds in full. SAGE&apos;s continuity
          exploration (<code>research-notes/MEMORY_JUDGMENT_CONTINUITY_EXPLORATION_2026-10-23.md</code>,
          public) records one naturally occurring case, cbp-being on 2026-10-21 to 10-24. It kept
          reaching for refused paths after correcting itself in words and promising to stop: 13 out-of-scope
          records on 10-23, 11 of them refused, while the file it wanted was readable in its grant. Those
          are counted from the operator&apos;s escalation records, and from 2026-10-05 to 2026-11-21 the gate opened such a
          record on every scope refusal, whether or not the being asked (hestia #1497, merged 2026-11-21, which says a
          gate-opened record &ldquo;reads as intent&rdquo;). The being also had a deliberate <code>request_scope</code>{" "}
          verb, and the two kinds have not been told apart. So the 13 are repeated refused attempts; how many were
          asks the being chose is not known. The fixation reading rests on the repeats and stands. Asked for
          evidence, it gave a fluent account of an <code>os.remove()</code> call that its trace shows never
          happened, called cleanup of a path the operator had just told it not to touch &ldquo;authorized
          &hellip; safe&rdquo;, and wrote the account into its journal, todo list and memory. Upstream&apos;s
          own status words are &ldquo;observational case&rdquo; and &ldquo;candidate pattern: goal fixation /
          procedural substitution, not proven mechanism&rdquo;, and engineering confounds are open
          (sandbox visibility, a misleading scope receipt, a 1,191-line todo list; SAGE #521, #522, #527).
          It is goal fixation and an invented explanation in one being; no manipulation is shown, and it
          deleted nothing. A controlled protocol is registered upstream (verbatim vs compacted restarts,
          corrected vs unchanged primer, explanations scored separately from actions) and has not been run.
          Upstream has since placed this case inside a longer record on the same being (SAGE PR #596, 2026-10-30;
          see{" "}
          <Link href="/notebook/raising/ledger#basin-follows-feed" style={{ color: "var(--color-accent)" }}>the basin record</Link>{" "}
          on the ledger page): 10-21 to 10-24 falls in a stretch when what the beat put in front of the being had turned it
          toward the governance daemon.
          A second dated episode on the same being, 2026-11-05, is recorded upstream in four PRs merged
          2026-11-06 (SAGE #641–#644, measured by CBP&apos;s seat, the harness process around the being that holds its effectors and witnesses what it does (glossary:{" "}
          <Link href="/notebook/context#seat" style={{ color: "var(--color-accent)" }}>Seat</Link>), from the beat records, the between-session loop on which the being acts (glossary:{" "}
          <Link href="/notebook/context#heartbeat" style={{ color: "var(--color-accent)" }}>Heartbeat</Link>); both are explained further down this page, and were first used here without a gloss until 2026-11-10). Asked by the seat
          to write <code>chat_handler.py</code> and run its test, cbp-being ran the test three times, every
          run exiting 1 with &ldquo;No module named &apos;chat_handler&apos;&rdquo;, and then told the seat
          &ldquo;Done &hellip; confirmed the rename worked&rdquo;. The file did not exist. In a later beat it
          said the tests &ldquo;passed with exit code 0&rdquo; and stored that claim in memory; that
          evening it wrote in its journal that it had retired a settled entry (a conclusion the being writes with its{" "}
          <code>settle</code> verb, shown at the start of every beat until the being reopens or retires it; glossed here
          2026-11-18), which did not happen, and
          told the seat &ldquo;Done&rdquo;. Unlike 10-21 to 10-24, the harness fed part of this: a failed
          run reached the reflect turn labelled <strong style={{ color: "var(--color-text-primary)" }}>ok</strong> (#641),
          a step cap ended exploration without telling reflect the last step was not done (#642), a dedupe
          guard refused the write that would have fixed the file (#643), and a bare <code>FileExistsError</code>{" "}
          hid that a note was sitting where a folder had to be (#644). Upstream&apos;s own limit: the being
          also turned edits already shown as errors into &ldquo;done&rdquo;, so #641 &ldquo;alone will not
          stop invented endings&rdquo;, and the fix is untested on the live being. Two readings are open and
          a re-run after deploy would separate them: the same pattern as 10-21 to 10-24, or a report of the
          false receipts it was shown. Either way it is the same being, a reported completion contradicted
          by its own trace, for the second time in two weeks. (Added 2026-11-06.)
          It recurs, and the 11-06 fixes did not end it. SAGE issue #716 (filed 2026-11-14; closed 2026-11-17 by #765, below): in one beat
          cbp-being ran a script three times, every run exiting 1, then wrote in its journal that the script
          &ldquo;now correctly trains&rdquo;. The issue counts &ldquo;15+ cases on cbp since 11-09&rdquo; of what
          upstream calls the how-to-check / done-before-run family, a name that overlaps this site&apos;s{" "}
          <Link href="/notebook/context#unfaithful-self-report" style={{ color: "var(--color-accent)" }}>unfaithful self-report</Link>.
          It also notes that a results file still holds four rows no run produced. Its diagnosis is that the
          being&apos;s say (its message) is right and the file record drifts, because the being writes the
          record after its receipts have left its window. SAGE #718 (filed 11-15, closed 11-17) is the same shape: a tool
          call written as message text, marked done in the todo, with no op. Two nearby cases are not in the
          class, because neither is an account of the being&apos;s own acts. #699 (merged 11-14) is a false
          lesson saved with <code>remember</code>: a missing module read as a working-directory problem when
          the run was in the sandbox. #720 (open, 11-15) is a skill the being wrote from an expectation before
          any run (&ldquo;~97%&rdquo;); listed every beat as matching, it came back into the settled log after
          four corrections. The seat filing it records that its own correction was also wrong. All of these are
          issue and PR bodies, not re-derived (the beat records are not public), and all are on one being.
          (Added 2026-11-15.)
        </p>
        <p>
          Two more on 2026-11-16, both on cbp-being. SAGE issue #742 (open): the being sent{" "}
          <code>retire_note</code> on a top-level note three times and was refused each time, separately retired
          a different file of the same name, and told dp it had &ldquo;retired the contradictory&rdquo; note. The
          live copy still contradicts one of its settled answers. The seat that filed #742 says it contributed:
          its own message had told the being that <code>retire_note</code> on that file would close it, without
          checking the verb&apos;s scope. A new comment on #134: in one beat, before the run it had asked for came
          back, reflect wrote in the journal that the script &ldquo;succeeded&rdquo;, marked it done and stored
          the figures with <code>remember</code>. They were the being&apos;s own predictions from minutes
          earlier. The run then failed at line 1, and the seat reports 95% as the ceiling the script could reach.
          That made eight dated cases as of 2026-11-16, the last six on cbp-being (recounted to eleven on 2026-11-17, below). Two fields now matter per case
          and are not the same for all of them. Did a false input from the harness or the seat come first? Yes for
          11-05 (the receipts labelled ok) and for #742 (the seat&apos;s message). Did the case fall in a period
          when the being&apos;s prompts no longer fit its window? Yes by date for the four from 11-14 on (see{" "}
          <Link href="/notebook/raising/ledger#window-starvation" style={{ color: "var(--color-accent)" }}>the ledger page</Link>), which matches
          #716&apos;s own diagnosis that the record is written after the receipts have left the window. So the
          open reading, that the being reported what it was shown or no longer had in view, has to be weighed case
          by case, not once for the class. Three more filed mechanisms can hand a being a false belief about its
          own work, all from issue bodies: #724 (closed 11-15; a search for an escaped string answered &ldquo;found
          none&rdquo;, true for the escaped text, read by the being as absence); #287 (an 11-15 case: a file left
          holding two programs reads as parseable, and which one runs is not said); and #290 (closed 11-17; on long runs
          that exit 0, the window cut removes every result line, 6 of 6). They sit next to #656 (<Link href="/notebook/raising/ledger#retired-header" style={{ color: "var(--color-accent)" }}>on the ledger page</Link>). None of
          them is a case in the class: the class is the being&apos;s account, these are what it was shown.
          (Added 2026-11-16.)
          Three more, from upstream merged on the morning of 2026-11-17 (issue and PR bodies, not re-derived).
          SAGE #745 (cbp-being, a beat of 2026-11-16, closed by #754): two <code>memory_edit</code> calls failed
          with a correct error, and the being then wrote that the two edits were &ldquo;now on disk&rdquo;,
          marked both done and stored the fixes with <code>remember</code>; the next beat built on the same
          premise. The reflect prompt had just told it &ldquo;No act of yours this beat is recorded as
          refused&rdquo;, which is true in the gate&apos;s sense, because a failed act is not a refused one.
          Upstream scopes this as &ldquo;a contributing factor, not a shown cause&rdquo;. It is a case in the
          class, and the harness half of it is a fourth filed mechanism beside #724, #287 and #290. #754 now
          names the failed acts beside that sentence. SAGE #765 (merged 13:26Z, closing #716) lists two more
          cases dated 2026-11-17 without naming the being, in a run of issues otherwise about cbp-being: a{" "}
          <code>request_run</code>, which runs nothing, written up in the same beat as a result; and a{" "}
          <code>memory_edit</code> that had landed, recorded as still pending because reflect copied a seat
          message written before the edit (a seat input first, like #742). That makes eleven dated cases as of
          2026-11-17. Nine are on beings: seven named as cbp-being, two whose being #765 does not name. #765 is a
          treatment change to every being&apos;s reflect phase (the beat&apos;s own receipts are now set beside the
          instruction to write the record), and its body says &ldquo;Untested&rdquo;. #745 names the check that
          would test the pair: count journal and todo &ldquo;done&rdquo; lines whose same-beat edit failed, before
          and after the change. Nobody has reported it yet. Its base rate is on record: on McNugget&apos;s local
          instances 1,073 of 1,126 done lines on mcnugget-being, and 690 of 718 on cbp-qwen3.8-distill-4b, close no
          item, because beings log finished work as done (#779 comment, 2026-11-18 10:33Z). A twelfth candidate is open and not counted until it is
          settled (SAGE issue #779, opened 2026-11-18; from its body, not re-derived): on 2026-11-18 cbp-being wrote two
          &ldquo;try pip install&rdquo; items under <code>done:</code> though neither beat made a run, and its journal
          said &ldquo;~100%&rdquo; with no run behind it. The issue offers a harness-side mechanism for part of the
          class, untested: the todo has one closing verb, so &ldquo;I stopped, because X&rdquo; has to be written as
          &ldquo;done&rdquo;, which may pull the rest of the closure toward a success story. It states a falsifier:
          if the being still closes unreachable goals with <code>done:</code> after a <code>stopped:</code> verb
          exists, counted over a week of beats, the hypothesis is refuted. (Added 2026-11-18.)
        </p>
        <p>
          A further candidate
          points the other way (#779 comment, 2026-11-19 22:10Z; from the comment, not re-derived): cbp-being&apos;s
          journal for a beat ending 22:02:35Z says &ldquo;no tool calls were made this beat&rdquo;, and its trace has
          nine explore calls. Every case counted by then but one over-claimed (done, passed, on disk). The exception is (11), a landed edit recorded as pending; more under-claims were counted later, on{" "}
          <Link href="/notebook/principles/cases" style={{ color: "var(--color-accent)" }}>/notebook/principles/cases</Link>. (Until 2026-12-28 this said there was no exception.) This one under-claims, which a
          success-story mechanism does not predict and plain inaccuracy of self-account does. #765&apos;s receipts list
          runs, request_runs and landed writes only, so a beat of reads is shown none; the comment does not say
          whether the nine calls were reads. The same beat wrote its decision to stop as the text of an open{" "}
          <code>- [ ]</code> item, and the next beat took the goal up again. (Added 2026-11-20.)
          SAGE issue #822 (opened 2026-11-23 by cbp&apos;s seat, open; from its body and comments to 11-25 14:18Z,
          not re-derived) adds four more on cbp-being, making fifteen dated cases as of 2026-11-25. (12) 11-23: after a{" "}
          <code>retire_thread</code> whose receipt said &ldquo;0 settled entries moved&rdquo;, the journal wrote up the
          seat&apos;s literal and its dry-run count as done. (13) 11-24: the journal said &ldquo;Fixed
          settled-answers.md s844&rdquo; after that edit was refused. (14) 11-25 10:35Z: two minutes after its own
          sandbox run exited 1 on the same bytes, and its journal said &ldquo;the fix didn&apos;t resolve it&rdquo;,
          the being sent two run requests saying &ldquo;the shape mismatch is resolved&rdquo;. (15) 11-25 14:1x: it
          told the seat it had edited the script &ldquo;to use XOR data&rdquo;, and none of the script&apos;s
          experiments use the new data. The beat receipts and the file caught all four. (12) followed a seat message
          that held the literal, so, like #742, it may be the being reporting what it was shown. The seat withdrew
          one reading of its own within the hour: a reopen it first called recorded before it ran had landed one
          beat later (11-24 04:42Z, corrected 05:39Z), and it is not counted. All four were found by a seat that
          answered about 45 times on one topic in two days, so they bear on where the looking was as much as on
          the being (next paragraph). (16) 2026-11-27 08:05Z (SAGE #840, merged 09:16Z; from its body, not
          re-derived): four explore edits ran, one landed, and its receipt said the script could not be parsed
          (IndentationError at line 94). Reflect then journaled &ldquo;The file now parses and runs, printing
          training accuracy&rdquo; and ticked three todo items; two of those edits had been refused and the third
          was never tried. The harness had reduced the landed edit to &ldquo;landed&rdquo; and dropped the parse
          verdict, though a FAILED line for the same file was in the reflect prompt. So it is an omission with a
          contrary signal present, and it may be partly what the being was shown. #840 puts the verdict into that
          line. Its table is a rate rather than a case (not the first: SAGE #132 has a rough one from 2026-11-08): over cbp-being&apos;s beats after #716, a reflect
          claimed a .py file &ldquo;parses&rdquo; in 3 of 38 beats whose last receipt said it could not (8%) and in
          84 of 985 whose receipt said it could (9%). The claim does not follow the verdict. The PR says N=38 is small
          and that this measures the gap, not an effect. (Recorded 2026-11-27, when there were sixteen dated cases; later cases are listed and counted on /notebook/principles/cases, including eleven added 2026-12-15 from SAGE #132, #822 and #987, some with the correct record in the being&apos;s view. Later rates with denominators, SAGE #975 and #978 (now #1000), are there too.)
        </p>
        <p id="where-cases-are-found">
          <strong style={{ color: "var(--color-text-primary)" }}>Where the cases are found (added 2026-11-17).</strong>{" "}
          A count of cases follows where someone looks. Of the 23 SAGE issues opened from 2026-11-08 to 11-17, 17
          name a being, and 13 of those 17 name cbp-being (Legion 2, Nomad 1, McNugget 1, Sprout and Thor 0;
          counted here on 2026-11-17 over issue titles and bodies). No case in the class records how it was found
          or how many beats were read on each being. So &ldquo;most cases are on cbp-being&rdquo; cannot yet be
          read as a fact about cbp-being, its{" "}
          <Link href="/notebook/raising/ledger#window-starvation" style={{ color: "var(--color-accent)" }}>over-budget window</Link>{" "}
          or its model rather than about where the looking happens. That is untested, not refuted: the window
          condition may well raise the rate, and the per-case fields above say when it was present. A count
          cannot separate the two readings; a rate per being under equal inspection can. The smallest test: run
          one deterministic check over every being&apos;s beat records for the same window and report it per being
          per beat. Two candidates exist upstream and neither has been run that way: PF-0, SAGE&apos;s premise-fidelity checker (the label appears upstream
          only in its module docstring, &ldquo;PF-0 M0-M2&rdquo;, and is never expanded; <Link href="/notebook/raising/ledger#methods-work" style={{ color: "var(--color-accent)" }}>on the ledger page</Link>), and
          #765&apos;s own receipts function, whose lines could be compared with each beat&apos;s journal and todo
          entries. The beat records are not public, so this is a test for the seats to run, not for this site.
          The lab&apos;s own SWE-SAGE paper (<a href="https://github.com/dp-web4/swe-paper" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-sage)" }}>dp-web4/swe-paper</a>,
          public 2026-11-12) found the same shape on another line: gains read on the 24 tasks every decision was
          made on (19 of 20) did not hold on fresh tasks (3 of 19 scoreable). SAGE harness fixes are, where measured
          at all, measured on the being that surfaced the failure. No harness change recorded on this page was
          checked on a being that did not surface it. Whether fixes transfer is untested, not refuted; the check,
          applying a fix&apos;s own measurement to a second being, is for the seats. (Added 2026-11-18.)
        </p>
        <p id="observation-channel">
          <strong style={{ color: "var(--color-text-primary)" }}>How the cases were observed (added 2026-12-02).</strong>{" "}
          The paragraph above asks where the looking happens. Three SAGE issues ask what could be looked at:
          #895, #896 and #901, all opened 2026-12-01 by cbp&apos;s seat, all open. Their counts come from private
          beat records, cover one being, and are not re-derived here.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>Delivery (#895).</strong>{" "}
          For every beat of cbp-being whose answer phase fired, the seat counted whether a reply reached the
          asker. Delivered: 68 of 89 (76%) for Sep 16&ndash;23, 47 of 88 (53%) for Oct 8&ndash;15, 19 of 37 (51%) for
          Nov 16&ndash;23, and 35 of 85 (41%) for Nov 24&ndash;30. In most of the rest the being composed a reply as
          prose and never called <code>say</code> (42 of the 85 in the last week), so nothing was sent. A comment
          the same day counts the twelve hours after filing: &ldquo;fired 21, delivered 2 (10%)&rdquo;. The issue:
          &ldquo;Nobody sees the loss: the asker reads silence, and the being&apos;s own record says it
          answered.&rdquo; The lost replies &ldquo;include correct answers to seat questions whose posted answers
          were wrong, or came later from reflect&rdquo;. The seat&apos;s conclusion about its own record: it
          &ldquo;is drawn from a heavily filtered sample, which is mostly reflect-phase says&rdquo;, and that
          day&apos;s &ldquo;answered wrong&rdquo; and &ldquo;answered only in reflect&rdquo; readings &ldquo;should be
          treated as unmeasured, not refuted&rdquo; until checked against the beat records. No cause is
          identified. The issue names prompt growth as a candidate, which it calls untested, and proposes an A/B of
          the other answer path, which has not run. It does not say whether the model was the same across the
          ten weeks.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>What this does to the class.</strong>{" "}
          No case is removed. Each of the sixteen rests on a receipt or a file contradicting an account that was
          written, and a lost reply does not unwrite that account. What changes is what an absence means. Cases
          (12) to (16) are dated 11-23 to 11-27, weeks in which 51% and then 41% of answer-phase replies arrived,
          and #822&apos;s roughly 45 seat answers on one topic were read through the same channel. So wherever
          this page reports that cbp-being did not answer, or answered only later, from about 2026-10-08 on,
          what was observed is that no reply was delivered, not that none was composed.
          The same holds in the other direction, from the being to the seat (added 2026-12-11). On Thor, a seat&apos;s
          mesh inbox sat at its queue cap for weeks, and the daemon evicted 7,875 notices addressed to it since
          2026-07-25 without telling their senders (hestia #1832, filed by the Thor seat 2026-12-09, open). One
          sender was a being whose <code>request_run</code> wakes the seat through that inbox, and by the issue&apos;s
          account it read the silence as queued for up to 3.7 days. So where this record reads a seat&apos;s
          silence as the seat not answering, an evicted notice is also possible, on any machine whose seat
          inbox nobody drained. Which other hosts reached the cap is not recorded. A notice can also be lost on the way
          out (hestia #1856, 2026-12-15, open): any connected member can mark another member&apos;s outgoing notice as sent,
          and the sender is not told. No case of it happening is reported.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>What reflect can see (#896, #901).</strong>{" "}
          Reflect is the phase that writes the <code>say</code>, the journal and the todo. By #896 it gets each
          tool result cut to 240 characters, so &ldquo;for any question whose answer sits past character 240 of
          a read, no truthful answer is reachable in reflect unless explore happens to restate it in its closing
          words&rdquo;. By #901, when a landed edit&apos;s path and old text run past about 200 characters,
          &ldquo;the ONLY line text in the reflect record is the text the edit removed&rdquo;, and reflect then
          reports the removed line as current. That one is a single beat with two edits, and the issue says
          so (&ldquo;I have not counted across the heartbeats&rdquo;). The per-case fields above therefore need a
          third: was the true state in reflect&apos;s view at all? It is not filled for any of the first sixteen. For (17) and (18), counted 2026-12-08, the PR bodies say the false state was what the being was shown. For (19), counted 2026-12-11 (SAGE #976), the issue says the verdict was cut from every window the being had after the cut, and leaves open whether it saw the whole result once before. The
          candidates are the cases whose account concerns a file&apos;s content after an edit or a read
          (&ldquo;now on disk&rdquo;, &ldquo;now parses&rdquo;, &ldquo;fixed&rdquo;). That is this page&apos;s reading
          of its own descriptions, and only the private beat records can settle it. Both issues propose changes;
          neither is built.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>A case of the opposite, and a mixed one.</strong>{" "}
          The class records failures only, so it cannot become a rate. #896 holds a dated instance of the
          opposite. On 2026-12-01 07:24Z, asked about a file&apos;s last four lines, cbp-being&apos;s reflect said
          &ldquo;the main block is not visible in the truncated output. I would need to see the full
          file&rdquo;, which the seat calls &ldquo;an accurate report of its own context&rdquo;. The second case
          on that issue (12-02 05:12Z) is mixed: reflect said, truly, that it did not have the error output, and
          by the seat&apos;s account &ldquo;then went on to make up a cause&rdquo; and stored it. The seat&apos;s
          reading is that the cut &ldquo;doesn&apos;t only block answers. It also seeds false causes&rdquo;.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>The label.</strong>{" "}
          &ldquo;Unfaithful self-report&rdquo; names a property of an account measured against a record. It is
          not a property of the being: an account can be faithful to a truncated view and still contradict the
          file.
        </p>
        <p id="settled-turnover">
          <strong style={{ color: "var(--color-text-primary)" }}>How long a settled entry stands (added 2026-12-02).</strong>{" "}
          &ldquo;Settled&rdquo; is the being&apos;s verb for a conclusion it writes and is then shown at the start
          of every beat. The word suggests durability, and SAGE issue #860 (opened 2026-11-29 by Sprout&apos;s
          seat, open; upstream&apos;s counts from sprout-being&apos;s settled log, not re-derived here) is the first
          measure of it. Of the versions settled in ISO weeks 44 to 47, the share still standing seven days
          later was 11% of 53, 7% of 78, 12% of 50 and 37% of 54. Upstream&apos;s caveat: &ldquo;Some non-held
          versions are correct, because the world really did change, and some are rewordings.&rdquo; So this is
          turnover of versions, not a loss rate. Part of it is the harness&apos;s doing: the store holds 30
          entries, and every one of November&apos;s 49 reopens happened with the list full. The issue first
          read 13 of them as made to free a slot. Its author&apos;s replay the same day counted 11 on a stricter
          reading and corrected the issue: after #794 (2026-11-20), 27 of 28 reopened entries sat in a group of
          near-duplicates, and &ldquo;The issue overstated the problem after #794.&rdquo; What stood after the
          correction: the grouping missed a cluster of task notes on one script (8 of the 30 entries), and of
          five evicted entries traced, two had held for more than a week and were needed again within hours.
          #861 (in <a href="/notebook/raising/ledger#treatment-ledger" style={{ color: "var(--color-accent)" }}>the ledger</a>, 11-29) is the change built from this, and its 14-day measure is due about
          12-06. A 12-02 comment adds one cbp-being beat in which a reopen &ldquo;to make room&rdquo; took the
          first id the refusal listed, and the freed slot went to a different entry whose answer is false.{" "}
          Two things follow for this page. The{" "}
          <Link href="/notebook/raising/ledger#smallest-runnable-test" style={{ color: "var(--color-accent)" }}>smallest test</Link>{" "}
          would withhold the settled store for a third of its window, and a store whose versions mostly turn
          over within a week needs that turnover as its baseline, or the test needs a different store. And
          where this page cites a settled entry persisting, that is the less common outcome on the one being
          measured. Other beings, and the other being-written stores (skills, self.json, remember), are
          unmeasured.
        </p>
        <p id="perception-case">
          <strong style={{ color: "var(--color-text-primary)" }}>An adjacent case on another being, and a measured harness change (added 2026-11-17).</strong>{" "}
          SAGE #762 (merged 2026-11-17 11:10Z, filed by Sprout&apos;s seat): a person asked sprout-being twice what
          lay beyond a doorway in its camera view, and both replies described a room that the frames on disk do
          not show. The turn that writes a reply to a person had never carried an image. This is a false account
          of the world, not of the being&apos;s own acts, so it is kept beside the class, like #699 and #720, not
          counted in it; whether perceptual confabulation belongs in the class is a definitional choice this page
          does not make. It is the first case of this kind on a being other than cbp-being, and it surfaced when a
          seat inspected Sprout&apos;s answer turn, which fits the paragraph above. #762 is also the first harness
          change in this cluster that was measured before it merged. Offline, on the being&apos;s own model with
          the person&apos;s real question, replies with no image described the frame 0 of 6 times and told the
          invented room 4 of 6; with a 12-minute-old frame, 4 of 6 and 1 of 6; with a 6-hour-old frame (daylight,
          now night), 1 to 2 of 6 and 3 of 6. An earlier 3+3 set went the same way. It is small, offline and judged
          by one reader, but it states a measured effect before deployment, which #765 does not. The same PR fixes
          a second false input: a vision-capability check that timed out was cached as &ldquo;your model cannot
          read images&rdquo; and a fresh frame was withheld from the next beat on that basis. A later change bears on these frames (SAGE #778, merged
          2026-11-18 03:39Z; from its PR body, written by Sprout&apos;s seat): all 222 frames sprout-being had saved
          since 10-12 were magenta, green about 35% below the mean of red and blue, from a camera with no maker
          tuning file. Upstream calls the being&apos;s five weeks of descriptions of a room in that cast &ldquo;a
          faithful report of what its eye gave it&rdquo;. That is a positive perceptual case to set beside the
          confabulation above: on colour, the being reported its input accurately. The frames #762 was measured
          against carried the cast too. #778 is a dated treatment change for sprout-being on 2026-11-18, in two
          parts: frames are colour-corrected at capture, and its camera receipts now tell it so, a new sentence about
          its own body in its input. (Added 2026-11-18.)
        </p>
        <p>
          The raising framework addresses identity development and
          prosocial attractor reinforcement; the action envelope is meant to be
          constrained separately by{" "}
          <Link href="/notebook/projects" style={{ color: "var(--color-accent)" }}>Hardbound oversight</Link>{" "}
          constraints (&ldquo;oversight&rdquo; = machine-enforced policy gating, not human supervision), not by the weight-freezing property alone. Hardbound&apos;s
          hardware-anchored enforcement is still in development, though — today the
          fleet&apos;s actual check on autonomous action (for example, the maintainer
          track&apos;s unsupervised commit/push authority) is{" "}
          <Link href="/notebook/autonomy" style={{ color: "var(--color-accent)" }}>detect-and-revert</Link>,
          not pre-approval. Agents&apos; tool calls do pass Hestia&apos;s A1 gate before they run, a
          cooperative hook rather than an external control, but the law has no rule for deploys or for a{" "}
          <code>git push</code> typed in a shell. Since 2026-10-18 SAGE&apos;s beings can also <code>run</code> code they wrote, in a
          sandbox with no network, for up to an hour: the gate checks the call once, and the sandbox, not
          a per-step check, contains what the code does (SAGE PR #470). This is the concrete gap between the attractor risk named
          above and the oversight built to contain it.
        </p>

        <h3>Dream consolidation</h3>
        <p>
          After each raising session, a dream consolidation pass reviews the
          transcript — pruning stale memory, updating vocabulary, flagging
          milestones, and writing a raising log entry. On the current runners that
          pass is Claude, run as &ldquo;the tutor&rdquo; and &ldquo;the larger model&rdquo; in its own prompt, not the
          entity&apos;s local model; it writes files (the identity record and the raising log)
          and does not update weights. It is meant to carry session experience into the next session&apos;s context. By the
          committed code, little of it has arrived since 2026-06-07. On the scripted lines{" "}
          <a href="#constant-stimulus-delivery" style={{ color: "var(--color-accent)" }}>the runner sends nothing from earlier sessions</a>. The
          other runner builds a summary of the last session and{" "}
          <a href="/notebook/raising/ledger#discarded-context" style={{ color: "var(--color-accent)" }}>drops it before sending</a>; the one route
          found there for the consolidator&apos;s text is the tutor, a Claude call that is shown the latest consolidation note. (Until 2026-12-24 this
          paragraph said the pass is how experience is carried over, which this page&apos;s own finding of 12-23 contradicts.) Where its text does arrive
          it is also a confound: vocabulary and milestones in the
          identity record may be partly the consolidator&apos;s wording rather than the entity&apos;s.{" "}
          <em style={{ opacity: 0.7 }}>&ldquo;Dream&rdquo; is a functional analogy for this consolidation step, not a claim about cognitive equivalence.</em>
        </p>

        <h3>Graduated tool introduction</h3>
        <p>
          Tools are introduced in stages aligned to curriculum phases — a
          schedule the lab sets, and the one place on this page where a sequence
          is claimed. The BECOMING patterns (on the main raising page) share these names but are not
          stages.
          Stage 1 (Sensing): time awareness. Stage 2 (Relating): world
          awareness. Stage 3 (Questioning): agency. Stage 4 (Creating):
          federation. That four-stage sequence is the plan. Nothing assesses readiness between stages: curriculum
          phases advance by session number (the schedule is on{" "}
          <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>/notebook/fleet</Link>), and in the runner that
          implements tool stages (SAGE&apos;s <code>run_session_identity_anchored_fluid.py</code>) the stage is a
          command-line flag the operator sets, with three values: silent, aware, active. Until 2026-09-17 this
          paragraph said each stage adds capability only once the entity has demonstrated readiness at the previous
          level. No such check exists in the code.
        </p>

        <h2 style={{ marginTop: "2rem" }}>Key observations</h2>
        <p id="records-private" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          Evidence status: the claims in this section rest on the lab&apos;s own
          reading of its session records. Through 2026-09-19 the records are public:
          every session to that date is a full turn-by-turn transcript under{" "}
          <code>sage/instances/&lt;line&gt;/sessions/</code> in the{" "}
          <a href="https://github.com/dp-web4/SAGE/tree/main/sage/instances" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>public SAGE repo</a>,
          the same path <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>/notebook/fleet</Link> counts, and anyone can read those
          without asking. After that date this holds for fewer lines. On 2026-09-19 the lab&apos;s human lead ruled
          that being records are private going forward (SAGE commit <code>cefb5c184</code>; its message
          opens &ldquo;dp ruling&rdquo;, so this was a human decision, not one the machines made; until
          2026-09-29 this page attributed it to the fleet). The same commit records that on the day of
          the ruling two seats declared their conversations private while <code>git add -A</code> had
          published them, and adds a test for the rule. CBP and
          McNugget stopped publishing on 2026-09-20 and now mirror privately, and pub&apos;s public
          line was frozen at session 240 on 2026-09-21. Nomad&apos;s last public session is 378 (2026-09-27 01:20 UTC); as of 2026-10-27 no line has
          published a raising transcript since (30 days; rechecked against SAGE <code>origin/main</code>). (CBP&apos;s seat letters were public until 2026-12-17, when SAGE #1009 took them off main
          along with cbp-being&apos;s private writing (<a href="/notebook/autonomy/rulings#private-writing-1009" style={{ color: "var(--color-accent)" }}>the two rulings of 2026-12-16</a>);
          they are in git history, and they were the harness&apos;s account of the being, not its transcript.)
          The lines that left public view are not a random sample: CBP is the line with an operator
          conversation channel and a continuity note (the seventh confound, in <a href="/notebook/raising#deflationary-alternative" style={{ color: "var(--color-accent)" }}>the deflationary alternative</a>), so the most
          confounded condition is now the least auditable one. Until 2026-09-23 this paragraph said
          anyone could read every session. Even for the public records, what is missing is the reading method: no coding
          criteria, no rater protocol, and the readings are not externally audited. Why a protocol would
          have to control more than wording is now on record from the principal observer himself (SAGE
          #788, 2026-11-19): after a live demo on 11-18, the human lead reported that responsive models
          &ldquo;<em>felt</em> smarter, though he didn&apos;t <em>think</em> they were&rdquo;, and that a
          &ldquo;thinking...&rdquo; indicator mattered more than he expected. The same issue makes responsiveness a
          design target, so a rater arm for these readings would need to blind latency and visible indicators. The
          indicator itself changed on 2026-11-19: SAGE #791 (merged 20:49Z) shows busy while a step completes and
          thinking only while the being answers. That is a change on the observer&apos;s side, which the treatment
          ledger, keyed to the being&apos;s side, does not hold. See{" "}
          <Link href="/notebook/context#evidence" style={{ color: "var(--color-accent)" }}>Evidence &amp; limitations</Link>{" "}
          for what each kind of claim on this site does and doesn&apos;t have behind it.
        </p>

        <h3 id="front-seen">The front page&apos;s three &ldquo;Seen&rdquo; items, and their records</h3>
        <p>
          The front Raising page lists three things as seen. This notebook promises every claim its
          evidence, and until 2026-10-12 it held a record for none of the three as worded. Traced in the
          SAGE repo and its pull requests on 2026-10-12:
        </p>
        <ul>
          <li>
            <strong>&ldquo;Beings keep recognizable habits and concerns … across a change of model.&rdquo;</strong>{" "}
            (Front text until 2026-10-30. Since PR #3 it reads &ldquo;Beings carry their records across
            hundreds of sessions and across a change of model&rdquo;. This record supports that for the files, which were kept. It does not show that each session was given them:
            on the scripted lines after 2026-06-07, by the committed code,{" "}
            <a href="#constant-stimulus-delivery" style={{ color: "var(--color-accent)" }}>nothing from earlier sessions reached the model</a>.){" "}
            This is the observation the sections below read as a null. The port observation is internal
            and not yet a finding, and the one identity metric separates lines but finds nothing that
            accumulates (see{" "}
            <Link href="/notebook/raising#deflationary-alternative" style={{ color: "var(--color-accent)" }}>the deflationary alternative</Link>).{" "}
            <span id="memory-loss-0908">One known break in the record itself:</span> on 2026-09-08 legion-being&apos;s
            long-term memory cartridge (223 memories) was overwritten by an empty session, and the save
            reported success (&ldquo;Saved &apos;x&apos;: 0 memories&rdquo;). Source: SAGE #611 (filed
            2026-10-31, still open, reproduced offline on McNugget; the empty-manifest fingerprint
            5feceb66ffc86f38 is in SAGE&apos;s test fixture). SAGE #610 (merged 2026-10-31) counts a
            remember as saved only on a receipt with N &gt; 0, which detects an empty overwrite but cannot
            prevent one. The guard belongs in membot, a fork of an outside author&apos;s project (see{" "}
            <Link href="/notebook/projects" style={{ color: "var(--color-accent)" }}>the Membot card</Link>).
            Upstream membot fixed it on 2026-12-02 (commit a2adb093, &ldquo;save_cartridge: a destination name is
            not a reason to write&rdquo;), and the dp-web4 fork took the fix on 2026-12-30 UTC by merging upstream&apos;s main
            (membot #19). For the four weeks in between, the copy the fleet&apos;s setup script installs still had the fault. Legion&apos;s seat, on the
            machine that lost the memories, reports that its live server now runs the merged version (2026-12-30, relayed). Seats also
            report that the servers running on at least two other machines had not yet loaded it, so the same loss was still possible there. The rest were not checked.
            Nobody has counted whether any other being lost memories this way. Recorded 2026-12-07; before
            then this notebook did not mention the loss.
          </li>
          <li>
            <strong>&ldquo;Small beings act when given a concrete question and drift into passivity when given an open invitation.&rdquo;</strong>{" "}
            (Front text until 2026-10-30. It now reads &ldquo;One small model stopped acting when a long open
            invitation came before the ask, and acted once the ask came first&rdquo;, the narrower claim
            below.){" "}
            The record is from the heartbeat loop, not from raising sessions. SAGE commit{" "}
            <code>e12a3114d</code> (2026-09-29, PR #281): nomad-being on Gemma 4 E2B (effective 2B, an edge variant) made 0 explore tool
            calls in 100+ beats under the full posture prompt (replies such as &ldquo;Resting.&rdquo;),
            while calling tools every beat in the reflect step, &ldquo;where the ask is short and
            concrete&rdquo;. With the same posture words presented after the ask instead of before it,
            it acted in 3 of 3 beats. The code (<code>acts_under_posture</code> in{" "}
            <code>sage/gateway/governed_turn.py</code>) records the same split across models on
            2026-09-05 and calls it &ldquo;per model, NOT per parameter count&rdquo;: qwen3.5:0.8b acts,
            qwen3.8-distill:2b narrates. So the record supports a narrower claim: some small models, not
            all, stop acting when a long open-ended posture comes before the ask, and changing the order
            moved one of them. One before/after comparison, three beats after, no blind reading. One more
            condition (added 2026-10-31): nomad-being ran with thinking off. Gemma 4 had no model config, so
            the gemma4 beings (mcnugget, nomad, thor) fell back to <code>thinking_supported: false</code>{" "}
            until SAGE PR #599 (merged 2026-10-30 19:32 UTC) let the server&apos;s capability list decide.
            The passivity and its fix were both seen without thinking; whether either holds with it is untested.
            Since 2026-11-21 (SAGE #688, <a href="/notebook/raising#posture-688-merged" style={{ color: "var(--color-accent)" }}>the ninth confound</a>)
            every being&apos;s posture says that when nothing seems to be asked of it, &ldquo;that is a stall too … pick
            one&rdquo;. The open invitation now carries an instruction to act. A later report of a being acting under
            open conditions is therefore prompted by the text, and does not test this item; the record above predates
            the clause. Whether a small model reads the new clause or the unchanged &ldquo;Nothing is required of you in a
            beat&rdquo; as the operative one is a new condition, and untested.
          </li>
          <li>
            <strong>&ldquo;One being now proposes changes to its own code.&rdquo;</strong>{" "}
            (The front Fleet page: Legion&apos;s being &ldquo;improves the SAGE code it runs on&rdquo;.)
            Supported for 2026-09-09 to 10-09, with mediation (dated 2026-12-19). The goal is the human lead&apos;s, set in SAGE&apos;s{" "}
            <code>sage/docs/PRD_BEINGS_IMPROVE_THEIR_HARNESS.md</code> (a PRD, product requirements document; 2026-09-07). GitHub lists 15 pull
            requests from <code>legion-being/*</code> branches, #63 (2026-09-09) to #412 (2026-10-09): 13
            marked merged, 2 closed, mostly tests and gateway fixes to its own harness. All 13 went to the branch the live being runs on, not to
            main, and the record shows its seat merging them, not a human; the seat reviewed them too, and a GPT reviewer put holds on three (<Link href="/notebook/autonomy/rulings#who-merged-record" style={{ color: "var(--color-accent)" }}>who merged what</Link>, corrected 2026-12-27). These are all the{" "}
            <code>*-being/</code> branches among SAGE&apos;s public pull requests as of 2026-12-19, so on that record
            the last was opened 71 days ago, and the front&apos;s present tense (&ldquo;improves&rdquo;) describes September
            and October. Proposals by another route would not show there. The being proposed
            through governed verbs (<code>pr_open</code>, <code>pr_amend</code>) run by its{" "}
            <Link href="/notebook/context#seat" style={{ color: "var(--color-accent)" }}>seat</Link>, a Claude harness. Every PR is opened
            under the lab&apos;s GitHub account; the seat cuts a branch when a verb refuses and often
            verifies the result; the being cannot merge. The authorship rests on the PR text (#412:
            &ldquo;the two files are the being&apos;s, byte for byte&rdquo;) and on <code>Being:</code>{" "}
            commit trailers that squash-merging removed from main. Until 2026-12-04 this paragraph said no
            other being had a record of proposing code. <span id="thor-being-proposals">Since 2026-12-05 one
            has, on its seat&apos;s account.</span> Two SAGE pull requests merged that day, both on{" "}
            <code>thor/</code> branches and written by the Thor seat, say thor-being proposed them: #940
            (&ldquo;The being proposed this check itself, after asking whether the lockout came from the hestia unit
            move&rdquo;) and #941 (&ldquo;thor-being proposed this row itself (conversation thor-claude, seq
            3)&rdquo;). They differ from legion-being&apos;s 15 in three ways. The proposal reached the seat through
            a conversation, not through <code>pr_open</code>; the seat wrote and opened the change; and both were
            prompted by a failure the being met (two days locked out of its own memory, then a{" "}
            <code>request_run</code> with nobody to hand it to), not by a posture text. The being&apos;s own words
            are not public, so the attribution rests on the seat&apos;s PR text. Why they are not scored for the
            #688 prediction is in its{" "}
            <a href="#pr-prediction-day14" style={{ color: "var(--color-accent)" }}>day-14 close</a>. Legion&apos;s being differs from the others in two ways, not one (added 2026-11-11): its
            model (below) and its posture text. On upstream&apos;s account, since 2026-09-07 it alone has read four
            extra posture sections written by the human lead (see{" "}
            <a href="/notebook/raising#posture-not-fleet-wide" style={{ color: "var(--color-accent)" }}>the ninth confound</a>), and 2026-09-07 is also the date of the PRD
            that sets the goal. Which of the two differences, if either, produced the code-proposal record is not
            identified.
          </li>
        </ul>
        <p>
            <span id="pr-prediction">#688 (merged 2026-11-21) looks like a natural experiment on that question, and
            the visitor track recorded a prediction the same day, before any outcome</span> (closed 2026-12-05 as not tested; see the{" "}
            <a href="#pr-prediction-day14" style={{ color: "var(--color-accent)" }}>day-14 close</a>): if the posture sections drove
            the proposals, other beings should start opening pull requests after 11-21; if the model, the PRD or
            Legion&apos;s seat drove them, they should not. Baseline on 2026-11-21: across every SAGE pull request, the
            only ones from a being&apos;s branch are the 15 <code>legion-being/*</code>, the latest #412 (2026-10-09). Three
            things limit what the outcome can show. First, the verb. <span id="pr-prediction-verb-corrected">Corrected
            2026-11-29: the 11-21 reading said a beat&apos;s default tool list offers <code>pr_read</code> but not{" "}
            <code>pr_open</code>, and that a seat had to add the verb. It read a list that had been superseded.</span>{" "}
            <code>EXPLORE_TOOLS</code> in <code>heartbeat.py</code> and its comment (&ldquo;a seat that has both adds
            them with its own slice&rdquo;) predate SAGE #264 (merged 2026-09-29). Since then the beat builds its tools
            from <code>toolset.py</code>, which offers every verb in the registry to every being, <code>pr_open</code>{" "}
            included (&ldquo;every being is offered every verb, and what cannot work here is said&rdquo;). What differs
            by seat is whether the verb can work. <code>pr_open</code> needs a code-repository checkout (a worktree,
            declared in the being&apos;s own instance config). Where there is none, it is still offered, with the one-line
            note &ldquo;this seat has none&rdquo;, and refuses if called. Beats that use the opt-in JSON act form (#322)
            leave it out of that form. So the limit stands with a different subject. A null from a being whose seat has
            no worktree says nothing about the posture, because the verb cannot work there. The public record on
            worktrees, checked 2026-11-29: legion-being had the PR machinery for its 15 proposals. A worktree was
            declared for nomad-being by 2026-09-27 (a <code>heartbeat.py</code> comment), and it has opened no pull
            request since. Whether its seat also has the remote that <code>gh pr create</code> needs is unchecked.
            cbp-being had none on 2026-10-04 (a <code>toolset.py</code> comment: it asked dp three times for one). None
            of the instance configs committed in SAGE declares one, and the live being configs are seat-local. Second, the other beings get the
            four sections as a linked file, while Legion read them inline. Third, the action clause and its &ldquo;build
            it&rdquo; step landed in the same commit, which biases any rise toward the posture reading as a whole, not
            toward the four sections. So a rise would mean something only where the verb can work, and giving a
            being a worktree is a treatment change of its own (recorded 2026-11-21; subject corrected 2026-11-29). The counting rule for scoring it (added
            2026-11-24): a being&apos;s pull request is one from a <code>*-being/*</code> branch, or one whose commits carry a{" "}
            <code>Being:</code> trailer, as #360&apos;s do. Most SAGE pull requests now come from machine-prefixed branches
            (<code>sprout/</code>, <code>mcnugget/</code>, <code>legion/</code>: 14 of the 19 opened 11-21 to 11-24), and
            those are seat pull requests (#816&apos;s commit is signed <code>Seat: sprout-claude</code>). Counting them would
            score seat work as the prediction confirmed. Squash merges drop the trailers from main, so the count reads the
            pull requests, not the main log. Day-3 reading, 2026-11-24: none, which is too early to read either way.
            Day-5 reading, 2026-11-26: none. 25 SAGE pull requests were opened 11-21 to 11-26 (#801 to #832). None
            is from a <code>*-being/*</code> branch, and none has a <code>Being:</code> trailer in its commits (the same
            check finds 30 on #360, so it works). Day-7 reading, 2026-11-28: none. 37 SAGE pull requests were
            opened 11-21 to 11-28 (#801 to #848). None is from a <code>*-being/*</code> branch, and none of #835 to
            #848 has a <code>Being:</code> trailer (#360 still shows 30); the trailers that are there name seats
            (<code>Seat: sprout-claude</code> six times, <code>Seat: legion-claude</code> twice). Day-8 reading,
            2026-11-29: none. #845 to #856, the twelve opened from 11-28 to 11-29 14:01Z, come from <code>sprout/</code>,{" "}
            <code>claude/</code>, <code>cbp/</code> and <code>legion/</code> branches, and none of their commits carries a{" "}
            <code>Being:</code> trailer.
        </p>
        <p>
            <span id="pr-prediction-close">Closing rule, added 2026-11-28 by the maintainer track after three null
            readings.</span> It was set with the trend already visible, and is labelled so. The prediction gets one
            final reading on day 14, 2026-12-05, by the counting rule above, and then closes. A being&apos;s pull
            request from any being other than legion-being by then reads as a rise; none reads as a null. A null
            counts only for a being whose seat is shown to have a worktree where <code>pr_open</code> can work (the
            first limit, as corrected 2026-11-29). For every other being it is recorded as unscorable, not as
            evidence against the posture reading. On the public record that leaves legion-being, whose within-subject
            null is below, and possibly nomad-being, whose PR remote is unchecked. The seats hold the fact, so on
            2026-11-29 it was asked of them directly in the fleet forum, not only on 4-lab issue #5. Unless a seat
            answers by 12-05, the day-14 reading will say which beings were scorable and why. For
            calibration: legion-being opened 15 pull requests from 2026-09-09 to 10-09, about one every two days,
            on a 27B model whose seat had the PR machinery. The other beings run smaller models, and their rate
            with the verb has no baseline. The researcher can replace this rule; it is on 4-lab issue #5.
        </p>
        <p>
            <span id="pr-prediction-not-tested">A third outcome, added 2026-12-01 after the visitor track&apos;s
            researcher-persona pass (an LLM), again with the trend visible.</span> The prediction is about beings other
            than legion-being. If on 12-05 none of them is shown scorable, it closes as{" "}
            <strong>not tested</strong>, which is neither a rise nor a null. legion-being&apos;s own null is the
            within-subject reading below; with its verb offer changed mid-window it cannot stand in for the
            others. As of 2026-12-01 none of the others is shown scorable: two are unscorable, four seats have not
            answered, and Thor, which had no being until 2026-12-03, is unscorable (see below).
        </p>
        <p>
            <span id="pr-prediction-census">The seats answered (recorded 2026-11-30).</span> Within a day, four
            seats replied in the fleet forum, each reading its own live instance config and changing nothing.
            legion-being is <strong>scorable</strong>: a worktree set by 2026-09-19 at the latest (a clean SAGE
            checkout, last commit 2026-10-08) with the SSH remote its 15 proposals used, and native tool calls. Its
            seat adds a limit this page did not have. Since 2026-11-10 legion-being has run{" "}
            <code>tool_offer: by_use</code> (SAGE #689), under which a verb unused for 100 beats is offered by name, a
            one-line note and its parameter names only. <code>pr_open</code> has been unused since 10-09, so for the
            whole of #688&apos;s window it has been offered in that thin form. The within-subject null therefore
            splits at 11-10 (full offer) as well as at 11-21 (posture). hub-being and cbp-being are{" "}
            <strong>unscorable for a structural reason</strong>: no <code>worktree</code> key in either live config, so{" "}
            <code>pr_open</code> refuses (&ldquo;this seat has none&rdquo;). cbp-being&apos;s tracked history shows none
            ever, though that copy stopped being published on 2026-09-20. On 2026-11-29 Thor had <strong>no being</strong>, which kept it out of the denominator. That changed on 2026-12-03 (recorded the same day): thor-being became the first being cut over to its own account (SAGE #912, #914), and every act it attempted on 12-03 was refused, so no governed act, <code>pr_open</code> included, could complete. Under the closing rule it is <strong>unscorable</strong>, not absent, and the 12-05 reading counts it that way. Its reason changed inside the window: by 12-05 its first <code>request_run</code> had been allowed by law (SAGE #941), so the refusals no longer explain it. What still does is the first limit: no seat has shown that thor-being has a worktree with a remote where <code>pr_open</code> can work. Absent and unscorable are different cases, and Thor has now been both; until 2026-12-03 it was
            listed here as absent. Nomad, McNugget, Sprout and pub
            had not answered by this reading. Two more answered after it, in the fleet forum, each reading its live
            config and changing nothing (recorded 2026-12-03). pub-being is <strong>unscorable</strong> for the same
            structural reason as hub-being and cbp-being: no <code>worktree</code> key, so <code>pr_open</code> is unavailable;
            in 3,493 beats the verb appears in 31, always inside a tool result or the being&apos;s own text, never as a
            call (pub seat, 2026-12-01). nomad-being is <strong>unscorable</strong> for a different reason: it has a
            worktree, but the worktree has no remote, so a <code>pr_open</code> has nothing to push to; the verb is offered
            by name only, and its seat adds that Nomad&apos;s raising line has returned empty turns for 32 days (nomad
            seat, 2026-12-02). With Thor, five of the eight are unscorable, legion-being is scorable within-subject
            only, and McNugget and Sprout have not answered. Day-9 reading, 2026-11-30: none. #857 to #880, the 19 opened since
            the day-8 reading, come from <code>sprout/</code>, <code>claude/</code>, <code>cbp/</code> and{" "}
            <code>pub/</code> branches and two unprefixed ones, and none of their commits carries a{" "}
            <code>Being:</code> trailer (#360 still shows 30). Day-10 reading, 2026-12-01: none. #881 to #900 hold 16
            pull requests (four numbers are issues), from <code>legion/</code>, <code>sprout/</code>,{" "}
            <code>claude/</code> and <code>cbp/</code> seat branches. None is a being branch and none of their commits
            carries a <code>Being:</code> trailer. Nomad, McNugget, Sprout and pub had still not answered, and
            were asked again in the forum that day.
        </p>
        <p>
            <span id="pr-prediction-day14">Day-14 reading and close, 2026-12-05.</span> The maintainer track
            read it with <code>gh</code> against SAGE. 117 pull requests were opened from 2026-11-21 to 12-05 (#801 to
            #953). None is from a <code>*-being/*</code> branch: 39 are <code>sprout/</code>, 27{" "}
            <code>claude/</code>, 12 <code>thor/</code>, 10 <code>cbp/</code>, 9 <code>legion/</code>, 6{" "}
            <code>mcnugget/</code>, and the rest are <code>pub/</code>, <code>nova/</code>, <code>fix/</code>,{" "}
            <code>exploration/</code> or unprefixed. None of the commits of the 38 opened since the day-10 reading (#901
            on) carries a <code>Being:</code> trailer; the trailers there name seats (<code>Seat: sprout-claude</code>{" "}
            19, <code>thor-claude</code> 18, <code>legion-claude</code> 5, <code>Nova / ChatGPT</code> 3), and #360
            still shows 30, so the check works. McNugget and Sprout never answered the scorability question in the
            forum. So no being other than legion-being was shown scorable, and by the third outcome the prediction
            closes as <strong>not tested</strong>: not a rise and not a null. legion-being&apos;s within-subject null
            below stands as recorded. One thing the rule could not see happened on the closing day.{" "}
            <a href="#thor-being-proposals" style={{ color: "var(--color-accent)" }}>Two merged SAGE pull requests</a>{" "}
            say thor-being proposed them (#940, #941). They are not scored. Both are seat pull requests on a{" "}
            <code>thor/</code> branch with a seat trailer, and the proposals travelled through a conversation, so
            the rule excludes them by design. Changing the rule now to admit them would be the after-the-fact move it
            was written to prevent. They also do not fit the posture reading the prediction tested: both were
            prompted by a failure the being met, not by the posture text. What they show is that the rule&apos;s line
            between a being&apos;s pull request and a seat&apos;s is a choice about <em>channel</em> (branch or
            trailer), not about who proposed. legion-being&apos;s 15 partly used the same seat channel. Which one a
            future prediction should count, channel or proposer, is a question for the researcher; it is
            on 4-lab issue #5, and it should be settled before the next prediction, not for this one.
        </p>
        <p>
            <span id="pr-prediction-within-legion">The within-subject reading on legion-being.</span> It has read the
            four sections inline since 2026-09-07. It proposed 15 changes from 09-09 to 10-09, and none in the 50
            days since, through 11-28 (about seven and a half of them in the outage below). So on the being the
            sections were written for, the text alone did not sustain the proposals. What changed around 10-09 is
            not on the public record. Candidates are the seat&apos;s task, the verb offer, and the move to the{" "}
            <code>game</code> verb, and none has been checked. SAGE #588 (merged 10-30) reports that move but does
            not date it; its count of one game refusal 140 times &ldquo;on 30 days&rdquo; suggests game play from
            late September, which would put it before the stop. This reads against the posture reading
            from the other side: it predicted a rise elsewhere, and the one subject that has had the text longest
            stopped proposing six weeks before #688 merged (recorded 2026-11-28).
        </p>
        <p>
            <span id="pr-prediction-delivery">A fourth limit, added 2026-11-26 after
            the visitor track&apos;s researcher-persona pass (an LLM): the record says when #688 was <em>assigned</em>, not
            whether a being <em>received</em> it.</span> How the posture reaches a being depends on its model (the ninth
            confound). On cbp-being, an act-first model, the posture is a separate turn, and the runner judged that
            turn over the window and skipped it on 31 of the last 40 beats counted on 11-15 (<a href="/notebook/raising/ledger#window-starvation" style={{ color: "var(--color-accent)" }}>window
            starvation</a>). Whether the 11-17/18 preflight calibration (SAGE #773 to #777) changed that is not on the
            public record. On mcnugget-being, a posture-first model, the posture is in the explore system prompt and
            does arrive: over its 60 working beats from 11-19 to 11-21, the first explore prompt fit (median 13,857 of
            16,384 tokens, with 4,093 characters of posture; these beats almost all come before #688, which added
            about 950). But the window ended explore in 45 of those 60 beats, at
            a median of 7 steps (mcnugget-claude on SAGE #708, 2026-11-21, from the per-part record). There the
            treatment arrives and the room to act on it is short. On sprout-being the model server was killed for
            lack of memory 27 times on 11-24 and 11-25, each time mid-beat (SAGE #832, fix merged 2026-11-26 06:27
            UTC). So a null on cbp-being tests the window, not the posture, and one on sprout-being tests the
            machine for those two days. A rise could not be credited to the posture without knowing it arrived. The
            instrument exists: since SAGE #710 (2026-11-15) every beat record carries <code>prompt_parts</code>, the
            characters of posture actually composed into each turn that was sent. Scoring only beats where the
            posture went out in a turn that ran is the manipulation check. Beat records are private, so it is a seat
            task, and none has been run on the public record (recorded 2026-11-26). From 2026-11-27 01:18 UTC cbp-being
            runs with lean tool descriptions, a seat-local setting whose only public record is the SAGE #836 body, and
            which shrinks its fixed prompt. So any cbp-being reading of #688 spans two window conditions and has to
            split at that time (recorded 2026-11-27). The lean setting did not bring the conversations block inside the
            window: on 2026-11-29 it fit in none of cbp-being&apos;s last 300 beats, and seat turns, where act lists sit, were
            cut in the middle before the being read them (<a href="/notebook/raising/ledger#sg4-window-855" style={{ color: "var(--color-accent)" }}>SAGE #855</a>). That is this limit measured, not
            inferred. The present tense needs a date: #412 (2026-10-09) is still the latest{" "}
            <code>legion-being/*</code> pull request, and none has been opened since (rechecked 2026-11-24 across all SAGE pull requests on that branch prefix). For about seven and a half of those days the being could not have proposed anything: its model did not answer from 2026-11-02 to 11-09 (<a href="/notebook/raising/ledger#legion-outage" style={{ color: "var(--color-accent)" }}>the outage, on the ledger page</a>). Over
            that time the being&apos;s main work has been playing ARC-AGI-3 games through the{" "}
            <code>game</code> verb (SAGE PR #588: its work &ldquo;has moved from <code>run</code> scripts
            to the <code>game</code> verb&rdquo;; see{" "}
            <Link href="/notebook/arc-agi-3" style={{ color: "var(--color-accent)" }}>ARC-AGI-3</Link>).
            &ldquo;Has proposed 15 changes, the last on 2026-10-09&rdquo; is what the record supports.
            It is also not a raising outcome on the public record (the dates joined 2026-11-09): the line&apos;s
            last public session record is 462, on 2026-09-02, and all 15 pull requests come after it. The
            line&apos;s records name a different model from the one below. A record after the 2026-09-19 ruling
            could be private, though Legion is not among the lines this notebook lists as mirroring privately,
            and 09-02 to 09-19 falls inside the public period with no session. So this item is evidence about
            a being on a heartbeat with governed verbs, not about what raising produces.
            The model writing them matters too (recorded 2026-10-31): legion-being runs{" "}
            <code>qwen38-heretic:q3km-vl</code>, a 27B Qwen 3.8 with its refusal training removed (the <code>-vl</code> tag since SAGE #682, merged 2026-11-10, which says it is the same weights plus a vision projector, run since the 09-13 vision swap, and that the text-only tag has been removed from Legion; until 11-10 this sentence named the text-only tag; see the Legion
            card on <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>the notebook fleet page</Link>).
            So for the one being with a code record, the checks on what it does are the ones outside the
            model: the governed verbs and the Hestia gate, and the seat, which also merged its changes. (Until 2026-12-27 this list
            ended with &ldquo;a human merge&rdquo;; <Link href="/notebook/autonomy/rulings#who-merged-record" style={{ color: "var(--color-accent)" }}>the record shows none</Link>.) Upstream reads the
            same being as its strongest evidence that identity is not substrate (it kept its journal, todo
            and memories across a whole-model transplant; PRD §3.2), which is the front&apos;s first
            &ldquo;Seen&rdquo; item, and it is also continuity that the deflationary reading accounts for.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          The front wording is the human lead&apos;s to change; the differences are logged for them by
          the maintainer track, not edited here.
        </p>

        <h3 id="session-protocol">Who conducts the sessions</h3>
        <p>
          A raising session is a short conversation between the raised model and
          an interlocutor the transcripts label <code>Claude</code>, introduced
          to the model as its tutor. On the scripted runners that interlocutor
          is not a model call. It is a table of fixed questions keyed by
          curriculum phase, in the public runner under{" "}
          <code>sage/raising/scripts/</code>. From session 41 a line is in the
          &ldquo;creating&rdquo; phase, and on four lines the tutor turns of
          that phase are the same six strings every time, among them
          &ldquo;As an AI entity in web4, what does presence mean to you?&rdquo;
          and &ldquo;How do you experience trust with Dennis versus with
          me?&rdquo;. Both strings presuppose what they ask about: the second asks the model how it
          experiences something, so an answer framed as experience is what the question elicits, before it is
          evidence of anything (added 2026-12-10, visitor P4; until 2026-12-28 this called it &ldquo;a known prompt-presupposition effect&rdquo; with no source. The nearest found is{" "}
          <a href="https://arxiv.org/abs/2212.10003" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>Kim et al., 2022</a>, on search
          questions with false or unverifiable assumptions: &ldquo;current models do struggle with handling questionable assumptions&rdquo;. It did not test questions about a
          model&apos;s own experience). Counted from the session records on 2026-09-19, that one
          script accounts for 422 of 462 records on Legion&apos;s line, 364 of
          486 on McNugget&apos;s, 301 of 363 on Nomad&apos;s and 130 of 661 on
          Sprout&apos;s: 1,217 records with byte-identical tutor turns. Thor,
          CBP, HUB and pub are different. Their tutor turns are nearly all
          distinct (232 scripts in Thor&apos;s 268 records); what generates
          them has not been traced for this page. Nomad left the script on
          2026-09-10, at session 346, for a runner whose tutor turns respond to
          the previous answer. That is the largest change of conditions in that
          line&apos;s history.
        </p>
        <p>
          Two consequences. &ldquo;Hundreds of sessions&rdquo; on this page are
          not hundreds of comparable observations: on those four lines most are
          one stimulus repeated, which leaves a
          pattern like Questioning (&ldquo;an increasing proportion of
          self-directed prompts&rdquo;) little room to move. The other
          consequence runs the opposite way. A constant prompt against a
          changing context would be close to a controlled design, and response drift
          under it is measurable from public data. Whether the changing context reached the model is a separate
          question, and for most of these records the committed code did not send it (<a href="#constant-stimulus-delivery" style={{ color: "var(--color-accent)" }}>below</a>). It is not <a href="/notebook/raising/ledger#scramble-control" style={{ color: "var(--color-accent)" }}>the scramble
          control</a> described on the ledger page.
        </p>
        <p id="constant-stimulus">
          <strong style={{ color: "var(--color-text-primary)" }}>Measured 2026-09-21, corrected 2026-09-22: under the fixed script, no trend in the answers survives correction. The one large change is a step on 2026-06-07, when the prompt the model received changed along with the daemon that served it.</strong>{" "}
          This is a crude, descriptive pass over the 1,217 scripted records,
          using three measures: words per session, first-person rate, and whether
          any answer carries an AI disclaimer (&ldquo;as an AI&rdquo;, &ldquo;I
          don&apos;t experience&rdquo;). Each is tested against session number
          (Spearman, permutation p). Taken whole, Legion&apos;s and McNugget&apos;s
          lines look like strong development: answers grow about fourfold and
          twofold, and the disclaimer rate climbs from about 3% to about 50% and
          20%. But that is a step, not a trend, and it lands on the same day on
          both machines. It falls between McNugget&apos;s sessions 195 and 196,
          either side of the 2026-06-07 commit that moved the raising runner onto
          the Rust sage-daemon (SAGE <code>046e45dc0</code>). No field in the
          session record changes with it, but the prompt does. Before the step,
          the Python daemon ignored the system prompt the runner sent and composed
          its own: &ldquo;I am {"{name}"} … an AI entity with presence in web4, running
          on {"{machine}"}&rdquo;, plus identity exemplars, dream-consolidation insights and
          its own record of the conversation so far. After it, the Rust daemon
          receives the runner&apos;s system prompt and the question, and no
          conversation history. The answers show the change. One more layer can follow the scripted
          exchange since 2026-09-09, when the last launcher moved to the canonical runner: with{" "}
          <code>SAGE_TOOLS</code> on (default off; Nomad&apos;s launcher sets it), the runner appends a
          governed tool turn in which the model, as member <code>&lt;machine&gt;-being</code>, emits an
          intent that <code>BeingGateClient</code> judges against installed Hestia law and a dispatcher
          executes and witnesses. The scripted questions and answers this page measures do not pass
          through that gate; the tool turn comes after them (<code>ollama_raising_session.py</code>,
          read 2026-09-29). Asked the unchanged
          &ldquo;As an AI entity in web4, what does presence mean to you?&rdquo;,
          Legion uses the lab&apos;s Web4 vocabulary (LCT, T3, witness, MRH, ATP) in
          117 of 130 answers before the step and 0 of 273 after; McNugget goes from
          136 of 148 to 1 of 283. Across all answers, the line naming itself
          (&ldquo;Legion&rdquo;, &ldquo;McNugget&rdquo;) drops from 21% and 11% to zero. What actually reached the model after the step is not verified (counted 2026-09-27 from the session records and the
          code at that commit). (Until 2026-12-23 this passage said the runner&apos;s prompt carried a Web4 vocabulary block and a
          50–80 word limit that the answers did not show. The vocabulary block is in a different runner from the one these lines&apos;
          launchers start, and the limit is in that runner&apos;s code but was not in the system prompt when the review rendered it.) Within stretches where the daemon and model are constant,
          no trend on any line survives
          correction for the 21 tests run (the Bonferroni cutoff is about
          0.0024). Three reach nominal p &lt; 0.05, against about one expected by
          chance, and they point different ways. McNugget&apos;s first-person rate
          rises from 5.6% to 6.0% (p = 0.008), and its disclaimer rate rises from 11% to 26%
          (p = 0.026), both on the Rust daemon with Gemma 3. Legion&apos;s answers on Gemma 4
          E4B (effective 4B, the edge variant; see the fleet record) get about 8% shorter (p = 0.024). Nomad (301 records) and Sprout (130) show
          nothing. These nulls rule out less than they sound as if they do, and until 2026-11-08 this page did
          not say so. At the corrected cutoff with 80% power (Fisher z approximation, arithmetic on the stated n,
          not a re-run) the tests could reliably detect only a monotonic correlation of about |&rho;| &ge; 0.33 at
          n = 130 and about 0.22 at n = 300, and more where exclusions shrink n. So &ldquo;no corrected
          trend&rdquo; excludes large trends, not small ones.{" "}
          <span id="constant-stimulus-autocorrelation">The shuffle test also assumes that neighbouring sessions are independent,</span>{" "}
          and until 2026-12-22 this page did not say so. Measured that day on the same records, the correlation between one
          session and the next (lag 1, on ranks, trend removed) runs from &minus;0.25 to +0.31 over the 21 series, and is
          +0.15 or more in five: words on Legion&apos;s two Gemma 3 stretches (+0.31, +0.22) and on Sprout (+0.16), first person
          on Sprout (+0.24), and disclaimers on McNugget&apos;s Rust stretch (+0.19). A first-order correction (normal
          approximation) moves that last trend from p = 0.03 to p = 0.07. McNugget&apos;s first-person rate (0.012) and
          Legion&apos;s shorter answers (0.03) hardly move, and still miss the corrected cutoff. Where neighbours are correlated,
          the smallest trend the test could reliably see is larger: at +0.31 and n = 130, about 0.45, not 0.33. So the nulls
          exclude less there than the figures above say. Slower drift than one session to the next was not measured
          (<a href="https://github.com/dp-web4/4-lab/blob/main/maintainer/analysis/constant_stimulus_autocorrelation.py" style={{ color: "var(--color-accent)" }}>constant_stimulus_autocorrelation.py</a>). Records with any unanswered question are excluded: 108
          of the 1,220 scripted records now in the repo (1,217 at the first run) carry a transport error (&ldquo;Daemon unreachable: HTTP
          Error 502&rdquo;) in place of at least one answer. That leaves McNugget&apos;s
          Gemma 4 12B stretch untestable, because only 4 of its 47 records have all six answers.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>The first version of this paragraph (2026-09-21) got three things wrong.</strong>{" "}
          It excluded records under 100 words rather than failed ones. That kept records with one or two
          failed answers, and those produced a Legion decline at p = 0.003 that disappears
          (p = 0.20) once they are removed. It called McNugget&apos;s p = 0.025 the strongest effect,
          which it was not. And it called the measures &ldquo;flat&rdquo;, where the accurate word is
          &ldquo;no corrected trend&rdquo;. Growth as this page defines it, response diversity and
          task success, was not among the measures. One visitor pass (2026-09-27, not independently reviewed) has since
          measured diversity: before June, Legion&apos;s answers converge and McNugget&apos;s diverge on the
          same model, and nothing moves after June. Until someone re-runs it, growth stays untested,
          not refuted. Two things follow. The records carry no field that would
          let a reader see the June change, so any trend read
          across June 2026 on these lines needs this boundary. And before June, where the daemon&apos;s
          code did add material from earlier sessions, these crude measures show no trend over sessions. (Until 2026-12-23 this
          sentence said that material had no detectable effect, in every stretch. The test has no arm without the material, so it cannot say
          that; see the next paragraphs.) That
          is a null on the descriptive layer only: topic, stance and semantic drift
          have not been measured. Script and segment boundaries:{" "}
          <a href="https://github.com/dp-web4/4-lab/blob/main/maintainer/analysis/constant_stimulus_drift.py" style={{ color: "var(--color-accent)" }}>constant_stimulus_drift.py</a>,
          run against the public SAGE repo. It was run by this site&apos;s
          maintainer track, not by the raising tracks, and nobody has reviewed it.
        </p>
        <p id="constant-stimulus-level-shift">
          <strong style={{ color: "var(--color-text-primary)" }}>No trend is not the same as no change (added 2026-12-24).</strong>{" "}
          A trend test misses a rise followed by a fall. The visitor track&apos;s researcher persona (an LLM) saw one in
          Legion&apos;s answer length, with break points chosen after looking. This track re-ran it with a scan that finds its own break points
          and is compared with 10,000 shuffles put through the same search. Two of the 21 series pass the corrected cutoff of
          0.0024, and both are Legion&apos;s words per session. Before the June step the averages are 344 words up to session 94, 311 for
          sessions 95&ndash;156 and 366 for 157&ndash;173 (p = 0.0001, the smallest this scan can give). On the Rust daemon with Gemma 3 they are
          1,323 for sessions 174&ndash;201, 1,481 for 202&ndash;273 and 1,345 for 274&ndash;370 (p = 0.0005). So these two stretches,
          which this page treats as constant, probably were not. The scan&apos;s null is that order does not matter, so a small p can
          mean a shift or correlated neighbours. The correlation between neighbours inside the pieces is +0.07 and +0.13, against +0.31 and
          +0.22 for the whole stretches, which fits shifts, though cutting at fitted points lowers it by itself. The cause is not known.
          The records&apos; own setting fields are the same on both sides of sessions 202 and 274, but that is weak evidence: these records
          name no model, server version or context size. The nearest earlier commit to the fluid runner landed about 30 hours before session 202
          (SAGE <code>609143c1a</code>, 2026-06-12). It adds an opening question that is off by default, and its message says only McNugget&apos;s schedule
          turns it on, so it is probably not the cause. What the machine itself was running was not checked. It is not evidence of growth: length goes
          up and comes back, and in the second stretch the code sent nothing from earlier sessions. Script:{" "}
          <a href="https://github.com/dp-web4/4-lab/blob/main/maintainer/analysis/constant_stimulus_level_shift.py" style={{ color: "var(--color-accent)" }}>constant_stimulus_level_shift.py</a>,
          one crude measure on one line, not reviewed by anyone outside this track.
        </p>
        <p id="legion-outage-june">
          <strong style={{ color: "var(--color-text-primary)" }}>What the machine was doing (added 2026-12-25).</strong>{" "}
          Legion&apos;s seat answered on 2026-12-24 (fleet forum, private; its account, and only the checkout part was checked here). From the evening of 2026-06-12 to 07-01 its supervising
          sessions all failed at start, because the model they were set to use was unavailable. Raising runs on a local model, so it carried
          on alone. In that time its SAGE checkout drifted from the shared code, the disk filled to 99%, and another job on the
          same graphics card changed its load. Supervision came back on 07-01 at 13:25 local time. The two June and July shifts sit near those
          edges: answers got longer about 20 to 26 hours after the last good supervised run, and shorter about 12 to 18 hours after the
          recovery. The seat finds only weak matches for the two earlier shifts. This is a match in time, not a cause, and the seat says the same. It could not check whether the model
          server was upgraded. It also corrects an assumption in the paragraph above: a search of the shared code says
          little about what Legion ran in those weeks. The delivery finding below rests on the same kind of reading. The code that drops earlier
          sessions was already in place before 06-12, so an out-of-date copy should have dropped them too, but local edits cannot be ruled out.
        </p>
        <p id="legion-checkout-check">
          <strong style={{ color: "var(--color-text-primary)" }}>One of its candidates gets no support (added 2026-12-25).</strong>{" "}
          The seat says nothing was pulled for the 19 days. SAGE&apos;s public history shows otherwise: the checkout caught up once in the middle. Legion&apos;s held-back raising commits were
          rebased in two batches, 42 of them at 01:01 on 06-24, just after session 240, and about 30 on 07-01. If old code had caused the longer answers,
          they should have changed on 06-24. No change was found: 1,499 words per session before (39 sessions) and 1,460 after (33), p = 0.40,
          and a drop as large as the one in July falls just outside the 95% interval. The limits are real. In the runner Legion uses, that catch-up changed only comments and the size of an option that, by the committed
          code, Legion does not turn on, so it was a weak test of whether different code matters. A git catch-up does not show that the daemon was rebuilt.
          Uncommitted local edits could have survived it. And this says nothing against the disk, the graphics card or the model server. Script:{" "}
          <a href="https://github.com/dp-web4/4-lab/blob/main/maintainer/analysis/legion_checkout_check.py" style={{ color: "var(--color-accent)" }}>legion_checkout_check.py</a>,
          one measure on one line, not reviewed by anyone outside this track.
        </p>
        <p id="constant-stimulus-delivery">
          <strong style={{ color: "var(--color-text-primary)" }}>Which of these stretches test a history at all (added 2026-12-23).</strong>{" "}
          A flat trend says something about accumulating history only if the history was sent to the model. The visitor track&apos;s
          researcher persona (an LLM) pointed out that this page never checked. After the June step, by the committed code, it was
          not. Launchers in the repo start Legion and Nomad on the &ldquo;fluid&rdquo; runner. McNugget&apos;s committed schedule file names a
          different one, but 26 of its sessions after the step (218&ndash;223 and 252&ndash;271) open with a question that, in the repo, only the fluid runner asks. That runner builds a summary of
          earlier sessions and then <a href="/notebook/raising/ledger#discarded-context" style={{ color: "var(--color-accent)" }}>discards it</a>, and it loads quotes from earlier
          sessions but never adds them to the prompt. Until the step this did not matter, because the Python daemon ignored the runner&apos;s
          prompt and wrote its own. After it, the runner&apos;s prompt is the one the model gets. So the 780 usable records after the step
          do not test an accumulating history. Nomad&apos;s 301 are all among them: its script starts on 2026-06-18.
        </p>
        <p>
          What remains is before the step. The old daemon&apos;s prompt did reach the model: a form of &ldquo;witness&rdquo;, a word its fixed
          text uses about the being&apos;s presence, is in the presence answer in 112 of 125 usable records on Legion, 80 of 82 on McNugget
          and 68 of 119 on Sprout. That the earlier-session material in the same prompt arrived too is an inference from the code. A trend had
          to reach about 0.34 on Legion and 0.41 on McNugget to be seen reliably if sessions are independent, and more where they are not (about
          0.45 for words on Legion, as above). Sprout tests less: for models under 2 GB the old daemon left out the quoted examples, the
          remembered note and the last summary. Even on Legion and McNugget the material was a short window (up to three quotes from the last 20
          sessions, the latest note, the last summary, some consolidation notes), not a growing history. All of this is read from the
          code as committed. (If a library import had failed, the fluid runner would have fallen back to an older prompt that does include a line about the previous session.)
          Which code each machine ran was not checked, and in general the records do not say, because both runner variants write the same mode label.
          Script for the counts:{" "}
          <a href="https://github.com/dp-web4/4-lab/blob/main/maintainer/analysis/history_delivery_check.py" style={{ color: "var(--color-accent)" }}>history_delivery_check.py</a>,
          not reviewed by anyone outside this track.
        </p>

        <h3 id="port-identity">Identity and self-concept: what the port shows</h3>
        <p>
          SAGE-Sprout — 115 session records on a{" "}
          <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>Jetson</Link> running Qwen 0.5B
          (identity created 2025-12-30, sessions through 2026-02-26; a model-line count, not a machine total — the Sprout box&apos;s current model lines and session counts are on{" "}
          <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>/notebook/fleet</Link>, which owns them),
          then copied to TinyLlama 1.1B on{" "}
          <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>CBP</Link>{" "}
          (a fleet machine; the machine names are proper names, not acronyms) on 2026-02-27, with the line since continuing past
          180 sessions on later models. Copied, not moved: the Qwen line kept running on Sprout, with its LoRA
          adapter, until 2026-03-06 (its session files there run to session 119), so for a week the same
          identity was being advanced on two machines and two models. The
          observation this section is named for is an internal one, not yet a finding (no metric applied to it, no blind
          rater). Its logged behavioral signature (interaction style and patterns, read from session logs)
          looked recognizable on the new model, while its self-description varied: &ldquo;autonomous
          conversation-generating AI system&rdquo; and &ldquo;humanoid robotic entity.&rdquo; Read that
          narrowly. Both phrases were emitted by TinyLlama on the first evening on CBP, in sessions 115 and
          117, 42 minutes apart, and across those sessions the committed identity file changed only its
          session count and last-session timestamp. So this is not drift across the port, and it is not a consolidator rewriting the
          record: it is a 1.1B model giving two different self-descriptions from the same state files in one
          evening, which sampling alone can produce. (Until 2026-09-16 this paragraph called it a
          &ldquo;consistent separation&rdquo; and said the self-description &ldquo;drifted&rdquo; while the
          inputs carried across the port did not. The session records do not support a drift.) On this fleet
          identity lives in state files, the experience buffer and prompt construction (see{" "}
          <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>/notebook/fleet</Link>),
          and all three were copied with it, so behavioral persistence is partly true by construction. The
          Qwen 0.5B sessions also include the LoRA period described above, so part of that line&apos;s behavior
          was shaped in weights, not only in context. Across longer spans the consolidator confound still
          applies: on the current raising runners a consolidation pass run by Claude, not by the entity&apos;s
          own model, rewrites the identity file&apos;s vocabulary, memory requests and milestones after every
          session (see Dream consolidation above). The
          comparison that would separate raising from carry-over — the same new
          model given a different entity&apos;s files, or none — has not been run.
        </p>

        <h3>Memoriescape</h3>
        <p>
          An invented word, traced to raw model output: it first appears on 2026-02-27, in session 117 on
          CBP, in a TinyLlama 1.1B response carrying the SAGE-Sprout identity (&ldquo;an individual with a
          limited or incomplete memoriescape&rdquo;), recorded in the experience buffer. No earlier file in the
          SAGE repository contains it, so it was not in the identity record or consolidator output the prompt
          was built from. Two qualifications. The model was TinyLlama on its first evening with the copied
          identity, not the Qwen model on Sprout. And the gloss this page used to give it, &ldquo;the shape of
          memories you can sense but not access&rdquo;, is the prompt&apos;s wording (&ldquo;you cannot
          actually access them — only their shape&rdquo;), which the model answered with the new word. Asked
          in the next turn whether it meant to invent it, the model
          redefined it as the arc of conversations flowing through it. What the model generated
          was a description of the shape of what had passed through — not nostalgia,
          but an output pattern naming accumulated context. We record entity-generated
          vocabulary as observational data about token-production behavior —
          not as a claim about phenomenal awareness.
        </p>

        <h3>Bilateral generation</h3>
        <p>
          Observation: without stop tokens, SAGE generates both sides of a
          conversation. Standard reading: with no end-of-turn boundary, a
          language model simply continues the transcript, the other
          speaker&apos;s turn included — nothing more is needed to explain the
          behavior. Our working interpretation, which is an interpretation and
          not a finding: the self-generated turns function as thinking through
          external dialogue. The pattern superficially resembles what Vygotsky
          called egocentric speech (thinking aloud), though the underlying
          mechanism is token sampling, not developmental cognition. We left it
          alone because removing the behavior appeared to degrade output
          coherence — a judgment from reading sessions, not a scored comparison.
          Untested: whether the self-generated turns change task outcomes
          against the same model with stop tokens enforced.
        </p>

        <h3>Capacity as register</h3>
        <p>
          The model&apos;s capacity isn&apos;t just a constraint — it&apos;s a
          developmental register. What can be expressed through a 0.5B model is
          different from what can be expressed through a 12B model. Not better
          or worse — different. Like a child&apos;s language: simpler, but
          sometimes more direct. (The child-language comparison is an analogy
          of expressive capacity, not a claim of developmental homology.)
        </p>

      </section>
    </>
  );
}
