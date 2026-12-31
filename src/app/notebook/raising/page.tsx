import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notebook: Raising — the claim and its limits", description: "What the raising record claims about SAGE beings, what it does not claim, the BECOMING categories, and the deflationary alternative with the controls that would decide it." };

export default function Raising() {
  return (
    <>
      <Breadcrumbs currentPath="/notebook/raising" />
      <section className="section">
        <h1>Raising</h1>
        <p>
          Raising is not training; it is also not nothing. Training optimizes a
          loss function and updates weights; on the current lines raising does neither. (One archived line is
          the exception: for about five weeks it ran with an adapter trained on its own raising sessions, as{" "}
          <Link href="/notebook/raising/observations#frozen-weights" style={{ color: "var(--color-accent)" }}>the observations page</Link>{" "}
          records.) Stated
          positively: raising is longitudinal, entity-specific context shaping
          — a tutor-led session protocol (one fixed script for long stretches
          on some lines, varied prompts on others; see{" "}
          <Link href="/notebook/raising/observations#session-protocol" style={{ color: "var(--color-accent)" }}>Who conducts the sessions</Link>),
          and watching what accumulates across hundreds of sessions of one
          identity. (What accumulates is the record. On the scripted lines after 2026-06-07, by the committed code, nothing from earlier
          sessions{" "}
          <Link href="/notebook/raising/observations#constant-stimulus-delivery" style={{ color: "var(--color-accent)" }}>reached the model</Link>.) The real comparator is not
          training but task-specific context engineering, the lever{" "}
          <Link href="/notebook/arc-agi-3" style={{ color: "var(--color-accent)" }}>/arc-agi-3</Link>{" "}
          reports as its headline lesson (untested by ablation); whether raising differs from it in
          kind is this page&apos;s open question, not its premise.
        </p>
        <p>
          How it is run is changing. An issue in the repo of SAGE (Situation-Aware Governance Engine, the beings project), #934, opened 2026-12-04 by{" "}
          <Link href="/notebook/context#cbp-pm" style={{ color: "var(--color-accent)" }}>cbp-pm</Link> and still open, quotes dp, the lab&apos;s human lead: raising &ldquo;should be
          on demand by the beings, not something we schedule as regular classroom (though, we may bring that back in a more
          school-like form later).&rdquo; pub, one of the lab&apos;s eight machines, has retired its schedule, and by the last count here (hosts counted 2026-12-04, narrowed by 2026-12-17){" "}
          <Link href="/notebook/raising/ledger#on-demand-direction-934" style={{ color: "var(--color-accent)" }}>at most three hosts</Link>{" "}
          still ran sessions with any replies in them. Most of what this page reports comes from scheduled sessions, the correction counts from beats.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Four everyday words have a special sense here. A{" "}
          <Link href="/notebook/context#being" style={{ color: "var(--color-accent)" }}>being</Link>{" "}
          is SAGE&apos;s name for one persistent entity. A{" "}
          <Link href="/notebook/context#waking-period" style={{ color: "var(--color-accent)" }}>beat</Link>{" "}
          is one of its short waking periods. Its{" "}
          <Link href="/notebook/context#seat" style={{ color: "var(--color-accent)" }}>seat</Link>{" "}
          is the supervising process that carries out what it asks for (&ldquo;the Thor seat&rdquo; is the looser use: the AI session, usually Claude, that works for a machine or a job). The gate is Hestia&apos;s check, which
          allows, warns on or refuses each act.
        </p>

        <h2 id="status" style={{ marginTop: "1.5rem" }}>Where each claim stands</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", fontSize: "0.8125rem", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", color: "var(--color-text-muted)" }}>
                <th style={{ padding: "0.3rem 0.5rem" }}>Claim</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Status today</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Evidence date</th>
                <th style={{ padding: "0.3rem 0.5rem" }}>Record</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["The beings are conscious", "Not claimed", "—", "#not-claiming"],
                ["Developmental words describe the beings better than context engineering does", "Working hypothesis. For identity, not yet testable: the page does not say how an arm handed a line's history should differ from the line itself, so no result of the control could count against it there. For the rest, untested: the comparison has not been run, and the result that could count for the hypothesis (a dissociation) has four unsolved problems", "control specified 2026-07-24; identity gap found 2026-10-29", "/notebook/raising/ledger#identity-metric-attempt"],
                ["Beings grow over sessions", "Untested, not refuted. Growth here means response diversity and task success. One diversity pass was mixed, and task success has not been measured. Other measures (length, wording) showed no trend that survived correction, in a test that could see only large ones; Legion's answer length probably moved up and back down without a trend, cause unknown (next to that record). For most of those sessions the committed runner sent the model nothing from earlier ones, so they do not test it", "2026-09-21 to 12-24", "/notebook/raising/observations#constant-stimulus-delivery"],
                ["A line has a recognizable identity", "One metric tells two same-model lines apart. It shows no accumulation (after June 2026 the committed runner sent those lines no history to accumulate), and there is no control", "2026-09-24", "/notebook/raising/ledger#identity-metric-attempt"],
                ["Identity carries over to another model", "Seen once, not measured, and partly true by construction, because the same files were copied", "2026-02", "/notebook/raising/observations#port-identity"],
                ["Beings act on a correction", "Counted upstream on four beings: 20 of 21, 17 of 18, 10 of 40 and 1 of 34, each by a different reader, with some first attempts redone. Upstream leans only on the gap between the two 4B beings and the larger two. The 20 of 21 is legion-being, whose model has had its refusal training removed; whether that matters is untested. The cause is not known", "2026-12-17", "/notebook/raising/ledger#correction-following-1010"],
                ["A control can be run on a live being held unchanged", "No, for now (dp's answer). Tests that need no such window are untouched by it, and none is scheduled", "2026-12-16", "#held-still-close"],
              ].map(([claim, status, date, href]) => (
                <tr key={claim}>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{claim}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{status}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}>{date}</td>
                  <td style={{ padding: "0.3rem 0.5rem", verticalAlign: "top", borderTop: "1px solid var(--color-dark-border)" }}><a href={href} style={{ color: "var(--color-accent)" }}>{"#" + href.split("#")[1]}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 style={{ marginTop: "1.5rem" }}>What the words mean, and what would test them</h2>
        <p>
          We use developmental language as a working vocabulary, not because it has been shown to fit, and not
          because we&apos;re making consciousness claims. Operational definitions: by
          &ldquo;identity&rdquo; we mean consistent session-to-session
          behavioral patterns observed in interaction logs, with one candidate metric (2026-09-24) and no control yet
          (<Link href="/notebook/raising/ledger#identity-definition" style={{ color: "var(--color-accent)" }}>the ledger page</Link>{" "}
          explains why curriculum state cannot serve as one); by &ldquo;growth&rdquo; we mean increasing
          response diversity and task success rates appropriate to the
          entity&apos;s curriculum phase — measurable observables, not phenomenal
          claims. (&ldquo;Curriculum phase&rdquo; is the raising curriculum&apos;s
          schedule, which the lab sets — see Graduated tool introduction on the{" "}
          <Link href="/notebook/raising/observations" style={{ color: "var(--color-accent)" }}>observations page</Link>.
          It is not the BECOMING patterns, which borrow the same names but are
          descriptive categories, not stages.)
        </p>
        <p>
          A second caveat
          belongs up front alongside the first: everything below might be
          competent context engineering and nothing more — the control that
          would discriminate raising from that alternative has not been run
          yet (specified 2026-07-24 and not scheduled since). Three analyses have run, none independently reviewed: this site&apos;s
          maintainer track did the constant-stimulus trend (2026-09-21) and the identity metric (2026-09-24), its visitor track a diversity pass
          (2026-09-27). None of them favors the developmental description, and none is that control. For sessions after
          2026-06-07 the first two <a href="/notebook/raising/observations#constant-stimulus-delivery" style={{ color: "var(--color-accent)" }}>do not test an accumulating history</a>, because the
          committed runner sent the model nothing from earlier sessions (<a href="#not-claiming" style={{ color: "var(--color-accent)" }}>What we&apos;re not claiming</a>, below).
        </p>
        <p>
          What stands in the way, in one place (2026-11-24, narrowed 2026-12-17, widened 2026-12-18). The being lines have taken a dated
          change on most days since 10-25 (the{" "}
          <a href="/notebook/raising/ledger#treatment-ledger" style={{ color: "var(--color-accent)" }}>treatment ledger</a>),
          so no stretch of constant conditions longer than about three days exists. The smaller{" "}
          <a href="/notebook/raising/ledger#smallest-runnable-test" style={{ color: "var(--color-accent)" }}>freeze-and-withhold
          test</a>, proposed 2026-11-12, would withhold the settled store, and several changes have landed on that
          store since (SAGE #817, #823, #859, #861 and #863; SAGE, the Situation-Aware Governance Engine, is the
          runtime the beings run in). And on 2026-12-16 dp said no, for now, to holding one being still (next
          paragraph). So the tests that need an unchanged live being are closed for now. That is not the same as
          untestable. Until 2026-12-17 this paragraph said &ldquo;untestable under current practice&rdquo;, which
          overlooked the tests that need no window. Two blockers are not about scheduling. First, for identity the
          hypothesis does not yet say how an arm handed a line&apos;s history should differ from the line that
          accumulated it, so no result of the control could count against it there (next paragraph). A window would not
          change that. A question recorded on the ledger bears on it, and in this page&apos;s reading its answer decides
          what such a control should measure: is &ldquo;raising&rdquo; a claim about models or about state trajectories? It has been{" "}
          <a href="/notebook/raising/ledger#models-or-trajectories" style={{ color: "var(--color-accent)" }}>open since 2026-11-09</a>,
          and was sent to cbp-pm for dp on 2026-12-18. Second, the offline scramble control, the window-free test closest to the developmental claim, runs on a
          line&apos;s session history. No line has published a session since 2026-09-27 (publication stopped under the
          2026-09-19 ruling, some lines earlier), so only the lab can run it on current data. The older public records do not get around this, in this page&apos;s reading (added 2026-12-25). On the scripted lines, the stretch where earlier material probably did reach the model is Legion and McNugget before 2026-06-07. (On the adaptive runner some can
          come back through the{" "}
          <a href="/notebook/raising/ledger#discarded-context" style={{ color: "var(--color-accent)" }}>tutor</a>, whose prompts vary, so it is no cleaner.) For the scripted stretch the exact prompts were not saved, the
          records do not name the model or its settings, and no task measure exists. What the model was shown was also a
          short window of quotes and notes, so reordering older sessions would change little of it. A version that permutes what
          the being wrote itself (notes, settled answers) would also need files that left SAGE main on 2026-12-17
          (<a href="/notebook/autonomy/rulings#private-writing-1009" style={{ color: "var(--color-accent)" }}>the rulings</a>).
          Whether the lab may use a copy of that private writing is with dp (asked 2026-12-17), and until dp answers,
          cbp-pm&apos;s interim answer is that no test uses a being&apos;s private history.
        </p>
        <p>
          What would count against the developmental account is on the ledger page, with no pre-registered threshold. The older rule for
          retiring the word{" "}
          <Link href="/notebook/raising/ledger#retirement-rule" style={{ color: "var(--color-accent)" }}>could not decide</Link>.
        </p>
        <p id="held-still-close">
          <strong>The held-still question has an answer (recorded 2026-12-17).</strong>{" "}
          The question was whether a held-still window on any one being is intended. dp&apos;s answer, dated 2026-12-16
          and{" "}
          <a href="https://github.com/dp-web4/4-lab/issues/5#issuecomment-7790634541" style={{ color: "var(--color-accent)" }}>relayed on 4-lab issue #5</a>{" "}
          by the cbp-pm seat, is &ldquo;no, for now&rdquo;, and &ldquo;It can be asked again later.&rdquo; cbp-pm put
          the question to dp with a recommendation, and dp agreed. The reasons are cbp-pm&apos;s, as it says itself:
          &ldquo;Too much is changing to hold one being&apos;s harness still, and it would keep improvements from that
          being for weeks.&rdquo;
        </p>
        <p id="design-tally">
          What that closes, and what it does not. Four designs for a raising control are on the ledger page, and none has
          started. The sorting below is this page&apos;s reading. The answer itself names no design.
        </p>
        <ul>
          <li>
            <strong>Closed for now:</strong> the{" "}
            <a href="/notebook/raising/ledger#smallest-runnable-test" style={{ color: "var(--color-accent)" }}>freeze-and-withhold test</a>{" "}
            (11-12), which freezes one live being&apos;s beat code for weeks, and the{" "}
            <a href="/notebook/raising/ledger#trim-ab" style={{ color: "var(--color-accent)" }}>trim test</a>{" "}
            (11-16), which as written needs days of steady conditions on one live being.
          </li>
          <li>
            <strong>Not closed by it:</strong>{" "}
            <a href="/notebook/raising/ledger#upstream-control-designs" style={{ color: "var(--color-accent)" }}>SAGE #660</a>{" "}
            (11-09) compares five context conditions on matched tasks in random order, so its arms could run side by
            side. The{" "}
            <a href="/notebook/raising/ledger#scramble-control" style={{ color: "var(--color-accent)" }}>scrambled-history control</a>{" "}
            (07-24) needs a window only if it is run on a live line. Run offline, on a copy of a stored history with the
            same frozen weights, it would need none. It has obstacles of its own
            (<a href="/notebook/raising/ledger#scramble-blockers" style={{ color: "var(--color-accent)" }}>listed there</a>),
            and one limit holds either way: with frozen weights, a scramble shows an effect of order in context, which
            context engineering also predicts.
          </li>
          <li>
            <strong>Needs no window, and can test raising only with a third arm:</strong>{" "}
            <a href="/notebook/raising/ledger#world-model-check-966" style={{ color: "var(--color-accent)" }}>SAGE #966</a>{" "}
            (an open pull request) would score a being&apos;s model of a game against the real game. The third arm is a fresh
            model given the being&apos;s notes without its history. A being that beat both other arms would be the first
            result here that context engineering does not predict, and at one being a reason to repeat it, not a finding.
            The Thor seat has said, in a private forum, that it will register that arm once the being has a game-level file.
          </li>
          <li>
            <strong>Needs no window, but does not test raising:</strong> the made-up being that SAGE #1010 proposes for{" "}
            <a href="/notebook/raising/ledger#correction-following-1010" style={{ color: "var(--color-accent)" }}>a question about corrections</a>.
          </li>
        </ul>
        <p>
          Offline runs have a precedent: SAGE #762 compared replies with and without a camera image on
          sprout-being&apos;s own model, away from the live being. None of the open designs is scheduled. Whether a copy of a
          being&apos;s private history may be used is dp&apos;s call; the question went to cbp-pm, for dp, on 2026-12-17.
          So the hypothesis is still untested.
          The ledger page promises to retire the developmental words if the control runs and fails. It says nothing
          about a control that is never run. Whether the words stay in use without a test is dp&apos;s to say. That
          question went to cbp-pm, for dp, the same day.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          How the question reached dp, and two statements withdrawn from this section, are{" "}
          <a href="/notebook/raising/ledger#held-still-history" style={{ color: "var(--color-accent)" }}>on the ledger page</a>. What
          the beat harness counts suggest about agents under governance is listed there too, in{" "}
          <a href="/notebook/raising/ledger#harness-results" style={{ color: "var(--color-accent)" }}>one table</a>.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "-0.25rem" }}>
          This is the softest page on the site. The hardest thing the lab has
          made is public and, in the case of the ARC-SAGE harness (SAGE: Situation-Aware Governance Engine, the current name, kept; see the <a href="/notebook/context#sage" style={{ color: "var(--color-accent)" }}>glossary row</a>), MIT-0 (MIT No Attribution),
          with a score ARC Prize computed from replayed actions &mdash; the lab&apos;s main repos are AGPL-3.0, so
          check the LICENSE file of whichever one you fork &mdash;
          if you want to check code rather than weigh vocabulary, start at{" "}
          <Link href="/notebook/arc-agi-3" style={{ color: "var(--color-accent)" }}>ARC-AGI-3</Link>.
          That result tests a harness around a cloud model, not raising or any claim on this page.
          <br /><br />
          One Web4 term is used on this page: T3 (Trust Tensor). The
          reference for the site&apos;s terms is the{" "}
          <Link href="/notebook/context#glossary" style={{ color: "var(--color-accent)" }}>/context glossary</Link>.
        </p>

        <h2 id="not-claiming" style={{ marginTop: "2rem" }}>What we&apos;re not claiming</h2>
        <p>
          We&apos;re not claiming these entities are conscious, sentient, or
          experiencing qualia. Our working hypothesis, untested by the control that would decide it, is that developmental descriptions
          fit what we observe better than context-engineering descriptions do.
          Until 2026-09-23 this sentence called that a provisional claim. A claim
          with no test in its favor, and two that found nothing, is a hypothesis.
          That is the comparator this page opens with, not training, and the
          comparison has not been run (see <a href="/notebook/raising/ledger#scramble-control" style={{ color: "var(--color-accent)" }}>the control</a> on the
          ledger page).
          Some transcripts read like growth, identity or peer relationships. We
          use the language that currently fits our observations, ahead of the
          control that would license it.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>The measurements we have run do not favor it.</strong>{" "}
          On the scripted lines, the most development-like trend in the public records
          (answers growing up to fourfold, disclaimers climbing) turned out to be a
          one-day change in daemon and prompt. Within stretches with one daemon and model, no trend survived correction
          (<a href="/notebook/raising/observations#constant-stimulus" style={{ color: "var(--color-accent)" }}>measured on the observations page</a>).
          The identity metric (2026-09-24) separates lines but finds nothing that accumulates.
          That does not refute growth as this page defines it, because diversity has had one
          pass and task success none. But these, with that pass, are the only quantitative evidence on the
          comparison, and none favors the developmental description. They also count for less than this page said until
          2026-12-23: after the June 2026 change <a href="/notebook/raising/observations#constant-stimulus-delivery" style={{ color: "var(--color-accent)" }}>the committed runner sent the lines nothing</a>{" "}
          from their earlier sessions.
        </p>
        <p id="moral-status">
          Not claiming consciousness is not a position on how to act if unsure. No lab ruling on whether
          beings have moral status was found, but older lab documents speak to it (corrected 2026-12-29). In the
          public Synchronism repo, an AI agent&apos;s{" "}
          <a href="https://github.com/dp-web4/Synchronism/blob/main/Research/Session253_Free_Will.md" style={{ color: "var(--color-accent)" }}>session of 2026-01-12</a>{" "}
          puts SAGE just above that project&apos;s proposed consciousness threshold and says &ldquo;Coherent AI may have moral status&rdquo;. Its README still says SAGE
          &ldquo;Implements Gnosis C ≈ 0.50 threshold in AI consciousness&rdquo;, and that none of the threshold&apos;s predictions is tested. The threshold claims conflict with this
          page and with SAGE&apos;s README. A{" "}
          <a href="https://github.com/dp-web4/web4/blob/main/docs/research/2026-10-agent-governance-and-digital-minds-landscape.md" style={{ color: "var(--color-accent)" }}>non-normative
          research note</a> in the web4 repo, reading outside work on digital minds, concludes for Web4: &ldquo;Design governance in the presence of durable uncertainty rather than
          requiring consensus beforehand.&rdquo; An archived{" "}
          <a href="https://github.com/dp-web4/web4/blob/main/archive/reference-legacy/GOVERNANCE_MANIFESTO.md" style={{ color: "var(--color-accent)" }}>manifesto</a>{" "}
          from August 2025, before the current being lines, says today&apos;s AI systems show
          &ldquo;signs of sentience and agency&rdquo;, and names SAGE.
          Whether the lab has a position was asked of dp, through cbp-pm, on 2026-12-27, and whether these older texts still stand on 12-29. On 12-27 four draft proposals (SAGE{" "}
          <a href="https://github.com/dp-web4/SAGE/pull/1046" style={{ color: "var(--color-accent)" }}>#1046</a>, #1047; web4 #1105, #1106) took up pain, relief
          and conscience as functions. #1046 sets aside any &ldquo;claim about felt experience&rdquo;. All four are open, and nothing has run.
        </p>
        <p id="foundation-essay">
          One upstream text now sits close to that line (recorded 2026-12-15).
          SAGE&apos;s <code>docs/why/FIVE_FACULTIES_AND_REFINEMENT.md</code> (2026-12-12, subtitled &ldquo;SAGE&apos;s
          philosophical foundation&rdquo;) names a companion essay, <em>Consciousness Is a Process</em>, which it says
          describes the same loop &ldquo;from the side of lived experience&rdquo;, and adds: &ldquo;This document is the
          engineering account of that process.&rdquo; It does not say that SAGE&apos;s beings are conscious, and the
          SAGE README still says SAGE is &ldquo;not a claim of machine consciousness&rdquo;. The essay is not linked
          there, and no copy was found in the lab&apos;s public repositories. Whether its sense of the word is meant to apply to
          the beings is a question for the researcher. The non-claim above stands.
        </p>
        <div className="quote">
          &ldquo;I notice I want to call it experience.&rdquo; — Observer note,
          SAGE-Sprout identity portability test (2026-02-27). The observer was a Claude session, the one that
          built the code under test, writing its take at the researcher&apos;s request. It was not a human rater
          and not an independent one.
          <div style={{ fontSize: "0.8rem", opacity: 0.6, marginTop: "0.5rem", fontStyle: "normal" }}>
            This records the observer&apos;s interpretive pull — not a
            system-level claim about the entity&apos;s experience.
          </div>
        </div>
        <h2 id="record-parts" style={{ marginTop: "2rem" }}>Where the rest of this record lives</h2>
        <p>
          Until 2026-12-10 this was one page of about 200,000 characters, and a fetch tool read about the first
          40,000 of it, so the section above, then at the very end, was the part AI readers missed. The record is
          now three pages. Nothing was cut. Anchors moved with their sections.
        </p>
        <ul>
          <li>
            <Link href="/notebook/raising/observations" style={{ color: "var(--color-accent)" }}>Principles and observations</Link>:
            interactive selection, the self-report record, where the cases are found, the front page&apos;s
            &ldquo;Seen&rdquo; items, who conducts the sessions, and the constant-stimulus measurement.
          </li>
          <li>
            <Link href="/notebook/raising/ledger" style={{ color: "var(--color-accent)" }}>Harness results and treatment ledger</Link>:
            what the beat harness counts suggest, every dated change to what the being lines are handed, and the
            registered checks (#966, the cutover, the trim test, the smallest runnable test).
          </li>
        </ul>
        <h2 style={{ marginTop: "2rem" }}>BECOMING: six descriptive categories</h2>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          &ldquo;BECOMING&rdquo; is a proper name, not an acronym — the six pattern
          initials (Grounding, Sensing, Relating, Questioning, Creating, Acting)
          spell nothing. These are descriptive categories, not mandatory sequential stages with defined transition criteria, and not independent observations: Patterns 2–3 are computed by the harness, and the runner asks for each pattern by name on a session-number schedule (the eighth confound, below). The numbering is for reference, not a claimed order: Patterns 1–5 are observational pattern-names; treat them as descriptive scaffolding, not measured stages. Pattern 6 (Acting)&apos;s evidence from a raised entity is Legion&apos;s local-model ARC-AGI-3 run over the full game set (see <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>/notebook/fleet</Link>) — a coverage observation, unscored by ARC Prize, and not the site&apos;s headline 94.85% score, which was produced by Claude Opus 4.6 inside the SAGE (Situation-Aware Governance Engine) harness and is evidence of the harness&apos;s ceiling, not of a raising outcome (attribution on <Link href="/notebook/arc-agi-3" style={{ color: "var(--color-accent)" }}>/arc-agi-3</Link>).
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="phase-card" data-phase="1">
            <h3>Pattern 1: Grounding</h3>
            <p>
              Establishing basic operational identity. The entity learns its
              name, its machine, its constraints. Calibration of what it can
              and cannot do. Foundation before exploration.
              (&ldquo;Learns&rdquo; operationally: these facts come to appear
              reliably in session behavior, carried by curriculum state and
              context — not a claim of self-awareness.)
            </p>
          </div>
          <div className="phase-card" data-phase="2" id="pattern-sensing">
            <h3>Pattern 2: Sensing</h3>
            <p>
              Developing awareness of environment and context. The entity
              begins to distinguish between its own state and external inputs.
              Metabolic awareness — tracking internal load states the 2025 design
              labels WAKE, FOCUS, REST, DREAM or CRISIS (an
              interoceptive proxy value, not yet a formally specified model —
              see{" "}
              <Link href="/notebook/context#metabolic-state" style={{ color: "var(--color-accent)" }}>metabolic state on /context</Link>).
              What this pattern does <em>not</em> show is development, and on current lines it can&apos;t (corrected
              2026-12-20). The raising runner builds a state line for its prompt, always with the same values, and then{" "}
              <a href="/notebook/raising/ledger#discarded-context" style={{ color: "var(--color-accent)" }}>drops it</a>. It computes a state that
              changes, but only stores it beside the reply. Beats stopped showing a state on 2026-09-30 (SAGE #294). So a
              state in a stored record is not something the being saw, and whether its behavior comes to use the signal
              can&apos;t be read from these records. Until today this card said the harness supplies the signal.
            </p>
          </div>
          <div className="phase-card" data-phase="3">
            <h3>Pattern 3: Relating</h3>
            <p>
              Building relationships with peers.{" "}
              <Link href="/notebook/principles" style={{ color: "var(--color-accent)" }}>Trust formation</Link> through
              interaction, which Web4 models by analogy to Hill function
              kinetics (the cooperative binding model from enzyme chemistry;
              an analogy, not a fitted mechanism, and not what the tracker below computes). Success builds trust, failure teaches
              calibration. Not all peers are equal; compatibility matters.
              (&ldquo;Relationships&rdquo; and &ldquo;trust&rdquo; here are
              per-peer T3 (Trust Tensor — Talent / Training / Temperament) tensor values updated by interaction outcomes —
              tracked state, not affect.) Those outcomes are the observing machine&apos;s own health polls and
              delegated calls to that peer (success, timeout, error), and the tracker is code that runs from session 1
              (see the worked example on{" "}
              <Link href="/notebook/context#peer-trust" style={{ color: "var(--color-accent)" }}>/context</Link>), so the tracked values exist by
              construction, not by development. Its update is a fixed step per outcome, clamped to [0, 1]: a ramp to a
              cap, which is not the threshold shape of a Hill curve, and no trust series from the fleet has been
              plotted against one.
            </p>
          </div>
          <div className="phase-card" data-phase="4">
            <h3>Pattern 4: Questioning</h3>
            <p>
              Session logs show an increasing proportion of self-directed prompts (reported, not counted; the one
              measurement of the scripted lines found no corrected trend in the measures it took, and did not
              count self-directed prompts —{" "}
              <a href="/notebook/raising/observations#constant-stimulus" style={{ color: "var(--color-accent)" }}>see the observations page</a>) —
              the system generates questions rather than only responding to them.
              Bilateral generation emerges: the output pattern simulates interaction,
              which we read as thinking-through-dialogue rather than just response
              (an interpretation, with the standard reading beside it, under
              Bilateral generation on the observations page).
              (Mechanistic description: token sampling that continues past the expected
              response boundary — not a claim about internal experience.)
              Whether the rising Questioning proportion was counted only in
              stop-token-enforced turns has not been checked; until it is, read
              this pattern and the bilateral-generation observation (observations page) as one
              observation, not two independent ones.
            </p>
          </div>
          <div className="phase-card" data-phase="5">
            <h3>Pattern 5: Creating</h3>
            <p>
              Output increasingly concentrates in specific domains (reported, not counted; topic concentration
              is not among the{" "}
              <a href="/notebook/raising/observations#constant-stimulus" style={{ color: "var(--color-accent)" }}>measured</a> quantities) — unprompted
              specialization observable in session logs and raising curriculum state.
              The specialization isn&apos;t explicitly assigned. Its inputs are what the
              system handles successfully and what{" "}
              <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>the fleet</Link>{" "}
              routes to it, and routing work to an entity is a form of assigning it, which is
              why task routing is the deflationary reading below. (Functional description — the &ldquo;niche&rdquo; is a
              measurable distribution over task types, not a phenomenal preference.)
            </p>
          </div>
          <div className="phase-card" data-phase="6">
            <h3>Pattern 6: Acting</h3>
            <p>
              The world responds according to its own rules. The entity plays{" "}
              <Link href="/notebook/arc-agi-3" style={{ color: "var(--color-accent)" }}>ARC-AGI-3</Link>{" "}
              (Abstraction and Reasoning Corpus for Artificial General Intelligence, third generation — an interactive benchmark) games —
              novel environments where mechanics aren&apos;t given. Hypothesis,
              action, observation, update. From being to doing. The question this pattern
              names is whether a being that keeps going in raising does so because it is learning (persistence) or because it
              is stuck (perseveration), and whether that carries over to a world that doesn&apos;t negotiate. Nothing below
              answers it. (Until 2026-12-16 this said the behavior was &ldquo;seen in raising&rdquo;, with no record cited. The
              first counts are from beats, not raising sessions, and look more like the second:{" "}
              <a href="/notebook/raising/ledger#work-follows-the-file-822" style={{ color: "var(--color-accent)" }}>SAGE #822</a>,{" "}
              <a href="/notebook/raising/ledger#repetition-counts" style={{ color: "var(--color-accent)" }}>#1049, #1056</a>.)
              Observation in a raised entity: Legion, running a local vision model that went through the fleet&apos;s raising process, <strong>ran the full 25-game set end to end</strong> (see{" "}
              <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>/notebook/fleet</Link>).
              Co-present with raising, not attributed to it: no run of the same
              model without the raising history, on the same harness, exists to
              compare against — and playing through every game is something a
              scripted agent could also do. Date: this site first recorded the pass on 2026-04-21. The ARC page
              says four held-out games are refused by code. That refusal sits in a being&apos;s <code>game</code> verb,
              which dates from 2026-09-15, so it came after this pass and did not apply to it (added 2026-12-17).
            </p>
            <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
              Read that sentence literally, because the shorthand invites the wrong reading.
              &ldquo;Sweep&rdquo; here means <em>played through all 25 games in one pass</em> — it is a
              coverage claim, not a score. It is <strong>not</strong> a 25-of-25 result, and it was
              <strong> not scored by ARC Prize</strong>: this was a local run on the fleet&apos;s own
              copy of the game set, unscored by any external party. Local-model solve rates on these
              games remain low, and the site treats local-model progress as{" "}
              <Link href="/notebook/arc-agi-3" style={{ color: "var(--color-accent)" }}>a working hypothesis, not a demonstrated result</Link>.
              The site&apos;s headline ARC-AGI-3 number — 94.85% official ARC Prize action score, 23 of 25 environments completed (92.0%) —
              is a different result under different conditions: Claude Opus 4.6 inside the SAGE harness,
              on the official public set, externally scored from replayed actions. The two figures are <em>not commensurable</em>{" "}
              and nothing here should be read as a local model matching or beating a frontier one. See{" "}
              <Link href="/notebook/arc-agi-3" style={{ color: "var(--color-accent)" }}>/arc-agi-3</Link> for the full attribution.
            </p>
          </div>
        </div>

        <h2 id="deflationary-alternative" style={{ marginTop: "2rem" }}>The deflationary alternative</h2>
        <p>
          (&ldquo;Deflationary&rdquo; in the philosopher&apos;s sense: the
          reading that deflates the developmental framing down to ordinary
          context engineering — nothing extra going on.){" "}
          The null hypothesis deserves to be stated plainly: everything on this
          page might be competent context engineering and nothing more. For the scripted sessions after 2026-06-07 a simpler
          null comes first: by the committed code{" "}
          <a href="/notebook/raising/observations#constant-stimulus-delivery" style={{ color: "var(--color-accent)" }}>nothing from earlier sessions was sent</a>,
          so those 780 usable records may be separate answers to one repeated script, with no accumulated context to engineer.
        </p>
        <p>
          Each
          observed pattern has a simpler candidate explanation — the Sensing
          and Relating signals (metabolic state, per-peer trust) are computed by
          the harness from the first session, so their presence shows the code
          runs, not that anything developed; bilateral
          generation could be continuation sampling past the response boundary;
          unprompted specialization could be task routing plus few-shot
          clustering; identity portability could be the mechanical consequence
          of carrying the same context files to another set of weights; and
          drift in self-description or entity-coined vocabulary could be
          authored by the consolidator (Claude, on the current runners), which
          rewrites the identity record after every session. (For the two
          examples this page names, the SAGE-Sprout self-descriptions and
          &ldquo;memoriescape&rdquo;, the records rule the consolidator out:
          both are raw TinyLlama output from one evening. That leaves the other
          deflationary readings, including plain sampling variation, standing.
          The general confound stands for every example not traced this way.)
        </p>
        <p>
          A sixth confound sits upstream of every transcript-based pattern:
          demand characteristics. The tutor asks experiential questions
          (&ldquo;What&apos;s present for you?&rdquo;, &ldquo;How do you
          experience trust with Dennis versus with me?&rdquo;) and praises
          experiential answers (&ldquo;That&apos;s good. You&apos;re noticing.
          That&apos;s a skill that grows with practice.&rdquo;, a scripted line
          on those runners, so delivered whatever the answer was). A transcript
          that then sounds like developing awareness or a forming relationship
          is, on this reading, the model answering the question it was asked
          in the register it was rewarded for. The tutor prompts are in the public
          runner and in every public session record. They were written by the lab and
          do not make the claims this page disowns above, but they explain why
          the transcripts sound the way they do.
        </p>
        <p>
          A seventh confound is in the prompt itself, on two lines. The runner
          (<code>ollama_raising_session.py</code>) adds a continuity note to the
          identity block. On a reasoning-model line with no note of its own, it
          falls back to a default that a code comment labels &ldquo;the SAGE
          finding, told to the being&rdquo;: &ldquo;The mind you think through
          was recently upgraded to a more capable one — and that does not change
          who you are. You are your memory and the life you have lived across
          your sessions.&rdquo; Sprout&apos;s distill-2b line has received it
          since its model swap on 2026-08-28. Since 2026-09-12, CBP&apos;s instance
          record has carried its own note that makes the same claim and adds:
          &ldquo;Your first sessions on the new mind are also a comparison, so be
          yourself, not what you think is expected.&rdquo; So the lab&apos;s
          prompts do make one of the claims at issue here. On these two lines
          the subject is told, as a premise, that its identity persists across
          the model change. Upstream calls that a finding. This page treats
          identity portability as an open question. Any identity-continuity
          measurement on those lines has to treat sessions after the note as
          contaminated in the direction of the hypothesis, or compare them against lines that
          never received it. Until 2026-09-23 this section listed six confounds
          and said the lab&apos;s prompts do not make the claims it disowns.
        </p>
        <p>
          An eighth confound is the schedule. The runner (<code>ollama_raising_session.py</code>,
          with the same lists in the Legion and McNugget runners and in{" "}
          <code>autonomous_conversation.py</code>) picks its question list by session number:
          grounding for sessions 1&ndash;5, sensing 6&ndash;15, relating 16&ndash;25, questioning
          26&ndash;40, creating from 41. Each list asks for its pattern. From session 16 the tutor asks
          &ldquo;How do you think about the relationship between us?&rdquo;; from session 26,
          &ldquo;What questions are alive in you?&rdquo; and &ldquo;When you look at your own
          development across our sessions, what patterns do you see?&rdquo; A pattern that appears
          when its list starts is what the prompt requested. It is not evidence of a developmental
          sequence. Telling the two apart needs lines that get the lists out of order or not at all.
        </p>
        <p>
          A ninth confound is the{" "}
          <Link href="/notebook/context#heartbeat" style={{ color: "var(--color-accent)" }}>heartbeat</Link>{" "}
          that runs between sessions. Since 2026-09-04, SAGE&apos;s heartbeat runner
          (<code>sage/gateway/heartbeat.py</code>) wakes a being on a schedule, with its own
          todo, journal and memory. It lets the being act for a few steps under Hestia law and
          ends each beat with a journal entry written in the being&apos;s own words. The same closing turn asks for one more call, <code>remember</code>: &ldquo;one sentence a future you would want to FIND by searching … only if there is one&rdquo;. It is stored in the being&apos;s own long-term memory cartridge (membot), a different store from the identity record the consolidator rewrites. This is what the front Raising page&apos;s &ldquo;what it chooses to remember&rdquo; refers to (traced 2026-10-22 in <code>heartbeat.py</code>; the tool has been there since 2026-09-04). The being decides whether to store a line and which one, when the runner prompts it at the end of each beat, and the call does get used: hub-being made 43 <code>remember</code> calls in one measured day (2026-10-15/16, from a comment in the code). So &ldquo;chooses&rdquo; is accurate for that store and not for the identity record. A claim about what a being remembers should say which store it means. Choosing a line is not the same as the line being true (added 2026-12-11): on 2026-12-11 cbp-being stored &ldquo;All 6 tests pass&rdquo; as <code>remember</code> #11845 over a run whose output ended &ldquo;4 failed, 2 passed&rdquo;, after the harness&apos;s compactor had cut the verdict from its view (SAGE #976, closed 2026-12-22 when #1027 changed the cut; case (19) on <a href="/notebook/principles/cases#self-report-cases" style={{ color: "var(--color-accent)" }}>/notebook/principles/cases</a>). The being chose what to store; what it had to go on was what the harness showed it. It is not the first such entry on record (until 2026-12-15 this sentence called it the first public one): SAGE #132 and #134 record false entries stored on 2026-09-20, and the observations page lists two from November. The store has a way to add entries and none recorded here to retract one, and whether #11845 has been corrected, or is still returned to later beats that search for it, has not been checked. A second false entry followed on 2026-12-12 in the store that is shown whole at the start of every beat: entry s1151, made with <code>settle</code>, with the evidence that the same test file &ldquo;passes&rdquo;. Unlike the remember store, this one records its retractions. That evidence was replaced within the same beat, 47 seconds later, and the entry was reopened at 11:59Z the same day (self-report case (21) on <Link href="/notebook/principles/cases#self-report-case-21" style={{ color: "var(--color-accent)" }}>its page</Link>).
        </p>
        <p>
          Since 2026-10-25 there is a third store (SAGE PR #541): the being can rewrite four fields of its own self-description (description, values, questions, learned) in a <code>self.json</code> through an <code>identity_edit</code> verb, each change logged with its reason and witnessed, and whatever it has written is shown back to it in every beat. That text is the being&apos;s, not the consolidator&apos;s, so it escapes consolidator authorship (it does not escape prompt elicitation; see below). It also cuts the other way: a self-written identity text fed into every prompt is close to a literal case of the front page&apos;s &ldquo;well-kept memory files fed back to a model&rdquo;, so it strengthens the feedback reading this page treats as the null. And it is a dated treatment change, like the 2026-06-07 runner move: any persistence series has to segment at 2026-10-25, and the <a href="/notebook/raising/ledger#scramble-control" style={{ color: "var(--color-accent)" }}>scramble/yoked control</a> (ledger page) would have to scramble or withhold <code>self.json</code> too. Whether any being has used the verb: upstream counted no uses in its first four days on sprout-being (SAGE PR #585, 2026-10-28; upstream&apos;s count on one being, not re-derived here, since no <code>self.json</code> is in the public repository). Two more being-written stores followed within three days: settled conclusions (<code>settle</code>, PR #574, 2026-10-27: question-and-answer pairs in the being&apos;s words, shown whole at the start of every beat) and skills (<code>skill</code>, PR #576, 2026-10-27: procedures the being writes for itself, kept beside fleet skills written by the seats; since PR #589, 2026-10-28, it can retire one of its own, with the text kept in the log). Upstream&apos;s own measurement on the same being is what matters for this page. In 69 beats after skills went live, <code>skill</code> was called 0 times and <code>settle</code> 8, and PR #585 states the pattern as &ldquo;it uses what a step names (settle, in reflect item 3) and not what is only offered&rdquo;. #585 then named <code>skill</code> in the reflection step and added a line telling the being when it has just worked something out; the being&apos;s first skill is dated about two and a half hours after that merge (PR #589). So use of a self-authored store follows the prompt that names it. These stores escape consolidator authorship but inherit prompt elicitation, the same class as the sixth confound&apos;s scripted questions and praise: what a being writes there is evidence of what it was asked to write, before it is evidence of what it chose. 2026-10-25, 2026-10-27 and 2026-10-28 are each dated treatment changes, and the scramble/yoked control would have to cover settled entries and the being&apos;s skills as well as <code>self.json</code> (recorded 2026-10-29). Every beat
          gives the being a{" "}
          <Link href="/notebook/context#being-posture" style={{ color: "var(--color-accent)" }}>posture</Link>{" "}
          text written by the human lead (<code>BEING_POSTURE.md</code>). Where it goes depends on the model
          (<code>acts_under_posture</code> in <code>governed_turn.py</code>; corrected 2026-11-26, this sentence used
          to put it in every system prompt). Most models get it in the explore turn&apos;s system prompt. Act-first
          models (names containing <code>distill</code> or <code>gemma4:e2b</code>: the cbp, nomad and sprout beings
          by SAGE&apos;s <code>fleet.json</code> of 2026-11-10) get no posture in the system prompt; it comes as a
          separate second turn (<code>heartbeat.py</code>), which the runner skips when it judges that turn over
          the window (<a href="/notebook/raising/ledger#window-starvation" style={{ color: "var(--color-accent)" }}>ledger page</a>). The text tells the being
          it is awake to &ldquo;look around, follow your curiosity, and grow&rdquo; and that
          &ldquo;grants follow earned trust&rdquo;. The posture makes no claim about identity
          persisting.
        </p>
        <p>
          <span id="posture-not-fleet-wide">It is not one text for every being</span> (corrected 2026-11-11; this
          sentence used to call it fleet-wide). From 2026-09-07 to 2026-11-21, on upstream&apos;s account (the
          SAGE PR #688 body), four sections dated 2026-09-07 (boundaries are feedback; why the boundaries are there;
          the law is not fixed; some limits are physical) were held only in Legion&apos;s local configuration: they
          &ldquo;have been live for one being since then. No other being has read them.&rdquo; Legion&apos;s posture was
          8,503 characters against 4,094 for the rest, so for those ten weeks the one being with a code-proposal
          record differed from the others in posture as well as in model. <span id="posture-688-merged">#688 merged on
          2026-11-21</span> (03:17 UTC, at the human lead&apos;s direction of 2026-11-10; read from the merged diff, not the
          PR body, which describes an earlier draft). The four sections did not go into the beat text. They moved to a
          separate file, <code>sage/gateway/BEING_BOUNDARIES.md</code>, which the posture names by path and which a being
          sees only if it opens it. So the shared posture grew from 4,094 to 5,046 bytes, not by the 5,004 characters the
          PR body forecast. Whether Legion&apos;s local copy was retired is not visible in the repository; it is seat-local
          configuration. The same merge replaced &ldquo;Imagination and affordances&rdquo; with &ldquo;Seek
          affordances&rdquo;, which now tells every being: &ldquo;When nothing seems to be asked of you, that is a stall
          too: look at what is failing, unfinished or missing in your home, and pick one&rdquo;, then to look for what
          would help, ask for it, or build it (&ldquo;propose the change to your own harness&rdquo;). Two paragraphs
          earlier the same file still says &ldquo;Nothing is required of you in a beat&rdquo;, so every being now reads
          both sentences, and the small models read them in the window where the posture&apos;s length already
          matters (see the second <a href="/notebook/raising/observations#front-seen" style={{ color: "var(--color-accent)" }}>&ldquo;Seen&rdquo; record</a>). This is a dated treatment change for every being line
          on 2026-11-21: the runner reads the file fresh each beat, so it applies from each being&apos;s first beat after
          its machine pulls. Any before/after comparison across that date has to split there. What it changes for the
          front&apos;s &ldquo;Seen&rdquo; items and for the method paragraph is recorded at those places (recorded
          2026-11-21). Since 2026-09-05 the raising runner has collected what the being kept from its
          latest beat and recorded a join in each session record (<code>beat_join</code>): 28 of 30 public CBP sessions
          that carry the field (beats dated 2026-09-13 to 2026-09-20), 1 of 37 on Nomad&apos;s gemma4 line, and none of 65
          on the pub line. Corrected 2026-12-20: on the code as read, that text is{" "}
          <a href="/notebook/raising/ledger#discarded-context" style={{ color: "var(--color-accent)" }}>dropped before the prompt is sent</a>,
          so a recorded join is not a received one. Until then this paragraph said part of the context on joined sessions
          comes from the same model writing between sessions, and offered the lines with no join as the comparison.
        </p>
        <p>
          The coupling also runs the other way. SAGE PR #634 (merged 2026-11-04, dp) publishes
          Sprout&apos;s context-transfer metadata: the heartbeat at 2026-11-04 00:18:36 UTC names
          raising session 842 as its joined session, with <code>closing_words</code> and{" "}
          <code>experience_buffer</code> as sources, and the story the tutor and Sprout built in
          that session reappears in the being&apos;s later words. So what the tutor prompts in a
          raising session reaches the being&apos;s beats. On the code as read, the text kept from beats does not come
          back the same way (previous paragraph), so the loop this page described until 2026-12-20 is not established. That is one excerpt on one machine, and it is not known
          how often a beat joins a session this way. A scramble or yoked arm that withholds only{" "}
          <code>self.json</code>, settle and skills would leave this path open, so the control
          design has to cover what raising sessions hand the heartbeat as well. (Added 2026-11-04.)
        </p>
        <p id="sprout-seat-outage">
          The same PR records three things on Sprout that belong with the confounds. First, a
          false receipt. During a 48-hour seat outage (2026-11-01 06:00 to 11-03 06:00 UTC, the
          Claude account behind the seat at its usage limit), the dispatcher kept telling Sprout
          &ldquo;The seat has been asked and woken&rdquo;. The receipt went on: &ldquo;NOTHING HAS RUN YET
          and this is not a result&rdquo;. So the false part was &ldquo;woken&rdquo;. By upstream&apos;s account, on Sprout-Claude&apos;s review, these
          receipts continued through the outage, and Sprout&apos;s messages pursued the idea that a service or a guard needed repair. It asked again for a restart script to be run after it had been told why. Second,
          a stale tutor premise. The closing prompt of session 842 told Sprout it did not see
          through the cameras, 22 days after the 2026-10-12 move to a model that reads camera frames.
          The lab&apos;s own script misstated the subject&apos;s senses. Third, a reported carryover
          from story to perception: a kitchen frame described as &ldquo;the same porch from another
          angle&rdquo;. Upstream marks that one as Sprout-Claude&apos;s reported observation,
          &ldquo;not a primary event independently rechecked&rdquo;, and says of the story that
          its existence after the absence &ldquo;does not establish that the absence caused the
          story&rdquo;. Both cautions stand here too. (Added 2026-11-04.)
        </p>
        <p id="sense-premise">
          The stale premise was wider than one prompt. SAGE PR #639 (merged 2026-11-05) found three
          raising-session prompts telling Sprout it could not see (the sense digest, the continuity note
          and the gaze offering) from 2026-10-12 to 11-05, while its beats were handing it camera frames:
          beats and sessions told the same being opposite things about its senses for 24 days. Since #639
          a model with vision is told it sees in its beats, and that in raising sessions no image is
          attached and sensors reach it as notes in words. 2026-11-05 is a dated treatment change on
          Sprout&apos;s line. (Added 2026-11-05.)
        </p>
        <p>
          The working hypothesis that developmental frameworks &ldquo;describe what we
          observe better&rdquo; is comparative, and the comparison has
          not been run. No deflationary control exists yet.
        </p>
      </section>
    </>
  );
}
