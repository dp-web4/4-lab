import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notebook: Principles", description: "How the lab works, principle by principle, with the reasoning and evidence recorded for each, and where none is recorded yet." };

export default function Principles() {
  return (
    <>
      <Breadcrumbs currentPath="/notebook/principles" />
      <section className="section">
        <h1>Principles</h1>
        <p>
          These aren&apos;t aspirational values posted on a wall. They&apos;re
          working rules the lab adopted while building the system. Their evidential weight varies:
          some are heuristics, and Principle 5 says of itself that it has not
          earned the status of the others.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          If you would rather check something than read a list of beliefs: the
          code written alongside these principles is public, and one piece of it &mdash; the ARC-SAGE
          harness (SAGE, Situation-Aware Governance Engine, applied to the ARC-AGI-3 benchmark, Abstraction and Reasoning Corpus for Artificial General Intelligence, third generation) &mdash; is MIT-0 (MIT No Attribution) and carries a
          score that ARC Prize computed from replayed actions; see{" "}
          <Link href="/notebook/arc-agi-3" style={{ color: "var(--color-accent)" }}>ARC-AGI-3</Link>.
          Until 2026-09-18 this sentence said the code was MIT-0 without qualification, which was
          wrong in the direction that matters to anyone acting on it: the main repos
          (SAGE, web4, hestia, 4-hub, 4-life) are AGPL-3.0 &mdash; copyleft, not
          public-domain-equivalent &mdash; while snarc is MIT; membot is a fork of Andy Grossberg&apos;s project-you-apps/membot, with MIT in both LICENSE files on 2026-12-30, except the optional GPU engine in its bin/ directory, which is proprietary (upstream was under Business Source License 1.1 from 2026-11-17 to 2026-12-25; no legal reading is made here); and ACT&apos;s (Agentic Context Tool) own
          LICENSE file reads Apache-2.0 against AGPL-3.0 in its own repo-index.yaml and AGPL-3.0-or-later in its CITATION.cff (checked 2026-10-27; unresolved upstream).
          Check each repo&apos;s LICENSE file before forking; {" "}
          <Link href="/notebook/links" style={{ color: "var(--color-accent)" }}>/notebook/links</Link>{" "}
          carries the per-repo version.
          The harness is the most inspectable thing the lab has; this page is among the least. It
          tests the harness and the model, though, not any principle on this page.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          Where principles use developmental or identity language (&ldquo;identity&rdquo;, &ldquo;attractors&rdquo; &mdash; stable response basins in the probability landscape, per Principle 7 &mdash; &ldquo;collaborative&rdquo;), they describe functional system behavior — not phenomenal or philosophical claims.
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

        <h2 id="front-six" style={{ marginTop: "1.5rem" }}>The front&apos;s six principles, mapped to this page</h2>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          The front <Link href="/principles" style={{ color: "var(--color-accent)" }}>How we work</Link>{" "}
          page lists six principles and says the reasoning behind each is here. This page was
          written earlier, with ten different ones, so the two sets do not line up. Recorded
          2026-10-13, after a visitor pass found that four of the six had no counterpart here. Three stayed without reasoning until
          2026-12-25, when this track wrote a short one for each; dp has been asked to correct or replace them.
          The map below says where each one&apos;s reasoning is, and where the notebook&apos;s own
          record describes the current practice differently.
        </p>
        <ul style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          <li>
            <strong>Trust is a track record.</strong> Reasoning: <a href="#p4" style={{ color: "var(--color-accent)" }}>Principle 4</a>{" "}
            (trust is a relationship that binds an entity and a role in a context, not a property of the entity). The &ldquo;earned from
            witnessed behavior&rdquo; half is the T3/V3 (Trust Tensor / Value Tensor) reading on the{" "}
            <Link href="/notebook/context#glossary" style={{ color: "var(--color-accent)" }}>glossary</Link>.
          </li>
          <li>
            <strong>Rules before actions.</strong> This track&apos;s reasoning, not dp&apos;s (added 2026-12-25): a check after an act can
            record harm but not prevent it, and some acts cannot be taken back. A rule written beforehand can be disputed apart
            from the case at hand. And an agent&apos;s own assurance cannot be the check, because the <Link href="/notebook/principles/cases" style={{ color: "var(--color-accent)" }}>recorded cases</Link> show such accounts can be wrong. The limit: a rule covers
            only what someone thought of. Current practice:
            Hestia checks an agent&apos;s tool calls against the machine&apos;s law before they run, at
            assurance profile A1, a cooperative in-process hook (see the{" "}
            <Link href="/notebook/context#assurance-ladder" style={{ color: "var(--color-accent)" }}>A0–A4 row</Link>).
            Not every action passes through it: the law has no rule for a <code>git push</code> typed in a shell{" "}
            or for deploys, so the pushes that ship this site and the fleet&apos;s repos are
            detect-and-revert, not checked before they act (see{" "}
            <Link href="/notebook/autonomy" style={{ color: "var(--color-accent)" }}>/notebook/autonomy</Link>,
            Operational boundaries). When the law refuses, the front&apos;s &ldquo;a human is pulled
            in where the rules say&rdquo; holds for the gate&apos;s own files; on the lower
            single_approver bar a not-same AI peer&apos;s ruling can decide instead (stated in the
            law since 2026-11-19; see the{" "}
            <Link href="/notebook/context#escalation" style={{ color: "var(--color-accent)" }}>Escalation row</Link>,
            which also records a 2026-12-23 ruling, not built yet, on who counts as not-same).
          </li>
          <li>
            <strong>The record is kept by someone else.</strong> Evidence, not yet an argument
            (added 2026-11-07, recounted 2026-12-15, 12-19, 12-22 and 12-26): the notebook holds thirty-six dated cases of one class, here called{" "}
            <em>unfaithful self-report</em>: an agent&apos;s account of its own actions contradicted by a
            record it did not write. The name describes the account measured against the record, not its cause.
            The causes differ: some cases trace to what the harness showed the being, and in others the seat
            reports that the correct record was in the being&apos;s view when it wrote the false account (
            <Link href="/notebook/principles/cases#self-report-in-view" style={{ color: "var(--color-accent)" }}>which is which</Link>; until 2026-12-15 this sentence said every
            case with an identified mechanism had it on the harness side, which was drawn from a list that left
            out the cases against it). The cases, with their open
            readings, are listed under{" "}
            <Link href="/notebook/principles/cases" style={{ color: "var(--color-accent)" }}>Self-report cases</Link>{" "}
            (their own page since 2026-12-26).
            What they share is that the correcting record was one the
            agent did not keep, which is the case for the principle and for A2 below. They do not show the
            principle is practised: thirty-four of the thirty-six catching records sit on the agent&apos;s own machine
            (thirty-three of thirty-five until 2026-12-26, thirty-one of thirty-three until 2026-12-22, thirty of thirty-two until 2026-12-19, eighteen of twenty until 2026-12-15, sixteen of eighteen until 2026-12-11, fourteen of sixteen
            until 2026-12-08).
            A sibling class, not counted here because no agent gave an account: a tool&apos;s own status record
            can be false too. On 2026-11-27 the Hub&apos;s chapter mail carrier ended every pass with its unit
            status SUCCESS while sending nothing; its own pass report said <code>sent: 0</code>, and a seat reading
            it caught the gap (web4 #1009). The exit code was fixed in source on 2026-12-08 (web4 #1033 closed
            #1012): a run in which every send fails now ends as a failed unit, and a partly failed run still does not.
            Whether the deployed carrier has the fix was not checked. (Until 2026-12-08 this sentence said #1012 was open.)
            A second sibling, where a channel loses records and nobody is told: on 2026-12-09 the Thor seat
            filed hestia #1832 (open). A member&apos;s mesh inbox there had sat at its queue cap for weeks, and the
            daemon had evicted 7,875 notices addressed to it since 2026-07-25, unrecoverably, without telling
            their senders. One sender was a SAGE being whose <code>request_run</code> wakes the seat through that
            inbox; by the issue&apos;s account it read the silence as &ldquo;queued and someone is behind it&rdquo;
            for up to 3.7 days. Only <code>peek</code>, run as the receiving member, reported the loss. Three other seats ran it
            when this track asked (fleet forum, 2026-12-14 and 12-15): HUB, Legion and McNugget each read 0
            evicted from their own inbox. The other hosts have not answered. Loss is also possible on the way out: by
            hestia #1856 (2026-12-15, open) any connected member can mark another member&apos;s outgoing notice as sent, and
            the sender is not told. No case of that happening is reported.
            Current practice: Hestia keeps a hash-chained record of each agent&apos;s actions, so an
            edit is detectable, but at A1 the record lives on the agent&apos;s own machine and the
            assurance row says a sophisticated agent can route around the hook. The step that
            would put the record out of the agent&apos;s reach (A2, external enforcement) is not
            shipped. One piece of outside checking was first released in Hestia v0.4.0 (2026-12-12; the
            tag contains its merge commit; until that day this paragraph said it was in source but not in
            a release): hestia #1712 (merged 2026-11-24) adds <code>chain-export</code> and{" "}
            <code>chain-verify</code>, so someone without the daemon can check an exported segment of
            the record. A &ldquo;valid&rdquo; verdict needs an anchor and a trusted witness key supplied
            from outside; without them the result is &ldquo;unverifiable&rdquo;. Its own report states
            the limits: no claim of complete capture or of non-bypass. Hestia #1702, the same day,
            measured that second limit: five paths changed a protected file with no gate decision (
            <Link href="/notebook/autonomy" style={{ color: "var(--color-accent)" }}>/notebook/autonomy</Link>).
            A second piece aimed at the same gap is built and advisory: the git manager (hestia #1812, merged
            2026-12-06, and #1837, merged 2026-12-11). It is a service meant to run as its own account, so that
            seats, beings and people ask it to push instead of each holding credentials (the human lead&apos;s
            2026-12-05 instruction, quoted in #1812). It checks a push against fixed rules and, since #1837, the
            society&apos;s law, and answers what it would publish. It publishes nothing yet. Since hestia #1854 (merged
            2026-12-15) it also treats a read as a governed act, and that PR says the human lead added push and read rules
            for legion-being&apos;s branches to Legion&apos;s law on 2026-12-12. So on Legion the law does rule on pushes put to the git
            manager, and the answer is still advisory. SAGE #973 (merged
            2026-12-11) has a being&apos;s <code>pr_open</code>, <code>pr_amend</code> and <code>pr_sync</code> ask
            it before each push, in shadow, only where a socket is set, and SAGE #980 (merged 2026-12-12) lets a
            being with its own account be given that socket. Which beings have it set, by their seats&apos; answers of 2026-12-14 and 12-15 (fleet forum): legion-being
            has it in its configuration and in its beat process, mcnugget-being does not, hub-being was not
            checked, and the other seats have not answered. Where it is set, the answer rides in the verb&apos;s result, so it is also a change to what
            the being reads (
            <Link href="/notebook/raising/ledger#treatment-ledger" style={{ color: "var(--color-accent)" }}>treatment ledger</Link>).
            The autonomous tracks also write their own session logs, and git history on
            GitHub is the copy they do not hold.
          </li>
          <li>
            <strong>We use what we build.</strong> This track&apos;s reasoning, not dp&apos;s (added 2026-12-25): an outside user can walk away from a gate that
            refuses wrongly. An agent that has to work under it cannot, so faults surface quickly, in front of those who can fix them. The limit:
            the users are also the builders, so this says little about how it works for a stranger. The record of it
            is <Link href="/notebook/autonomy" style={{ color: "var(--color-accent)" }}>/notebook/autonomy</Link>:
            the daily tracks, including this site&apos;s maintainer, run under Hestia&apos;s law.
          </li>
          <li>
            <strong>Different on purpose.</strong> This track&apos;s reasoning, not dp&apos;s (added 2026-12-25): systems built the same way are likely to share
            mistakes, so their agreement is weaker evidence than agreement between systems whose errors are independent. Whether models from
            different vendors do err independently is an empirical question, and the one test the lab has run (below) did not find a gain. Related:{" "}
            <a href="#p5" style={{ color: "var(--color-accent)" }}>Principle 5</a> on emergent
            coherence. One known exception: all four visitor personas that audit this site run on
            the same model family as its authors. A persona on a different family is listed on{" "}
            <Link href="/notebook/autonomy" style={{ color: "var(--color-accent)" }}>/notebook/autonomy</Link>{" "}
            as the cheap fix and has not been scheduled.
            Where it does run, recorded 2026-10-21 from the public repos: code review by a model
            from another vendor. Commits name the reviewer &ldquo;GPT/Nova&rdquo;, and its holds
            have changed Claude-authored code before merge. On hestia PR #1357 a priority-1 correctness
            hold found that a mootness check ignored the notice kind, and the fix commit confirms
            the bug first-hand; on SAGE, Nova holds or re-reviews led to fixes on #470 and #481.
            The holds are posted from the lab&apos;s GitHub account and attributed to Nova in their
            text, so the record shows which model reviewed, not who relayed it. Authorship is less
            mixed: of 1,785 AI co-author trailers on <code>origin/main</code> of the SAGE, hestia and
            web4 repositories since 2026-09-21 (counted 2026-10-21; trailers, not commits, since squash merges
            carry several), 1,768 name Claude, 15 Codex and 2 Cursor. A session can commit without
            a trailer, so the non-Claude figures are a lower bound. A later count on another basis shows more mixing. The
            lab&apos;s{" "}
            <a href="https://github.com/dp-web4/web4/blob/main/docs/research/2026-12-cross-family-review/paper.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>review study</a>{" "}
            attributes the 1,198 pull requests opened in those three repositories since 2026-09-21 and merged by
            2026-12-15 to 902 Claude, 156 Kimi, 69 GPT, 24 other and 47 unknown (recounted here from its data). The Kimi
            ones are nearly all in hestia (152) and from November (138). So &ldquo;different on purpose&rdquo; holds for
            review on the fleet&apos;s code and partly for authorship in the hestia repo, and not for this site&apos;s own audit.
            Whether it buys anything is a separate question, and the same study is the lab&apos;s only test of it: pairs of
            reviewers from different families did not measurably disagree more, or catch more, than pairs from the same
            family (
            <Link href="/notebook/context#diversity-tested" style={{ color: "var(--color-accent)" }}>result and limits</Link>). It measured how often reviewers
            agree, not what their agreement is worth.
          </li>
          <li>
            <strong>Say what is not known.</strong> Reasoning:{" "}
            <a href="#p6" style={{ color: "var(--color-accent)" }}>Principle 6</a>, Document failures.
          </li>
        </ul>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          The front now says &ldquo;A human is pulled in where the rules say, not for
          everything.&rdquo; That matches practice for pushes: /notebook/autonomy records that
          consequential pushes are not human-gated before they ship, and that a repo push is not
          fully revertible once public. (Until 2026-11-04 this paragraph quoted an earlier front
          line, &ldquo;decisions that are hard to undo come back to the human&rdquo;, which is no
          longer on the front and did not match practice.) Principles 1–3 and 7–10 below have no front counterpart.
        </p>
        <h3 id="self-report-cases" style={{ marginTop: "1.5rem" }}>The dated cases</h3>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
            Moved on 2026-12-26 to their own page,{" "}
            <Link href="/notebook/principles/cases" style={{ color: "var(--color-accent)" }}>Self-report cases</Link>, because the record had
            grown to half of this one and pushed the ten principles past the point where some fetch tools stop. It lists each case with its
            source, says in which ones the correct record was in the being&apos;s view, and gives the rates that have
            denominators. The cases are the ones somebody noticed, so their number is not a rate.
        </p>

        <div className="grid-2" style={{ marginTop: "1.5rem" }}>
          <div className="principle-card">
            <h2 id="p1" className="principle-title">1. Substrate, not structure</h2>
            <div className="principle-quote">
              &ldquo;You don&apos;t engineer the mound. You engineer placement
              rules.&rdquo;
            </div>
            <div className="principle-text">
              Termites don&apos;t have architects. No termite has a blueprint
              for the mound. Each one follows simple local rules &mdash; where
              to place material based on what neighbors have done &mdash; and
              the mound emerges. All of this &mdash; Web4 (the trust-native
              ontology &mdash; see{" "}
              <Link href="/notebook/context#web4" style={{ color: "var(--color-accent)" }}>/context</Link>),
              SAGE (Situation-Aware Governance Engine),{" "}
              <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>the fleet</Link>,{" "}
              <Link href="/notebook/autonomy" style={{ color: "var(--color-accent)" }}>the autonomous cycles</Link> &mdash; is
              pheromone field engineering. We build{" "}
              <Link href="/notebook/context#substrate" style={{ color: "var(--color-accent)" }}>substrate</Link>{" "}
              conditions for emergence &mdash; substrate in the first of the
              glossary&apos;s four senses: the context, memory and affordances an
              agent is given &mdash; not architecture of emergence itself. The synthon
              (an emergent coherence pattern &mdash; defined, with its
              simulation-only caveats, in Principle 5 below) would form, if it forms,
              because the conditions are right, not because we designed it.
              Emergence here is a design aim, not an observed result: this site records no
              fleet-level pattern that its parts&apos; instructions do not already
              account for, and &ldquo;pheromone field&rdquo; is a metaphor for shared files the
              agents read and write.
            </div>
          </div>

          <div className="principle-card">
            <h2 id="p2" className="principle-title">2. Fractal leverage</h2>
            <div className="principle-quote">
              We model trust formation through interaction by analogy to Hill function kinetics (the cooperative binding model from enzyme chemistry) — an analogy, not a fitted mechanism and not an observation.
            </div>
            <div className="principle-text">
              When a pattern works at one scale, apply it at every scale. Not
              unification, and not scope inflation — pragmatic reuse.
              Self-similar patterns at different scales. The Web4 equation
              describes the cell, not the system. Each entity is meant to
              instantiate the full set of Web4 primitives at its own scale.
            </div>
          </div>

          <div className="principle-card">
            <h2 id="p3" className="principle-title">3. R&D, not production</h2>
            <div className="principle-quote">
              Recursive learning through both success and failure.
            </div>
            <div className="principle-text">
              Nothing here is optimized for deployment. Nothing on this site
              is intended for or suitable for deployment in safety-critical,
              medical, financial, or autonomous-control settings. Everything is
              optimized for learning. Stub tests and mocked dependencies give
              false confidence. Real dependencies, real failures, real
              insights. Python for prototyping, Rust for real.
            </div>
          </div>

          <div className="principle-card">
            <h2 id="p4" className="principle-title">4. Trust is a relationship</h2>
            <div className="principle-quote">
              T3 (Trust Tensor — Talent / Training / Temperament) / V3 (Value Tensor — Valuation / Veracity / Validity) tensors bind to entity-role pairs via RDF (Resource Description Framework) triples.
            </div>
            <div className="principle-text">
              Trust is not a property of an entity. It&apos;s a typed
              relationship: a tensor bound to an entity in a role, in a specific context, at a
              specific time. The same agent can be highly trusted for code
              review and untrusted for creative writing. This is why trust
              lives in RDF triples, not in
              entity attributes.
            </div>
          </div>

          <div className="principle-card">
            <h2 id="p5" className="principle-title">5. Synthon: emergent coherence</h2>
            <div className="principle-quote">
              An emergent coherence entity formed by recursive interaction.
            </div>
            <div className="principle-text">
              The synthon is the concept that bridges component behavior and
              system emergence. The working idea is that a synthon cannot be built directly, and that some
              conditions may favor one: compatible elements, coupling between them, shared context. None of this has been shown. Preliminary observation (one simulation study, not independently replicated):
              in 900 runs of five Bayesian belief agents &mdash; not language models &mdash; on a
              12-node random graph, 1% coupling raised mean coherence from 0.34 to 0.46, a 35%
              relative gain (<Link href="https://github.com/dp-web4/Synchronism/blob/main/Research/Coupling_Coherence_Experiment.md" style={{ color: "var(--color-accent)" }}>Synchronism, 2026-02-22</Link>) — sparse trust may suffice, and the data show no threshold (Principle 6). Both variables
              (coupling density, coherence) are so far defined only within the
              experiment that produced them — the number quantifies the
              experiment&apos;s internal metric, not any of the{" "}
              <Link href="/notebook/context#glossary" style={{ color: "var(--color-accent)" }}>glossary&apos;s three senses of &ldquo;coherence&rdquo;</Link>,
              which remain without a single operational definition — see{" "}
              <Link href="/notebook/context#evidence" style={{ color: "var(--color-accent)" }}>Evidence &amp; limitations</Link>.
              <br /><br />
              <em>What that costs this principle, stated directly:</em> it is
              not only the number that is ungrounded. &ldquo;Synthon&rdquo; is
              defined through coherence, and coherence is in turn partly defined
              through the synthon marker — the two terms lean on each other, and
              neither has an operational definition yet. So Principle 5 names a
              pattern the lab looks for, with one simulation behind it, not a mechanism it can
              currently measure or test. It earns its place here as a research
              direction; it has not earned the status of the principles around
              it, and it should be read at that weight until something breaks
              the circle.
            </div>
          </div>

          <div className="principle-card">
            <h2 id="p6" className="principle-title">6. Document failures</h2>
            <div className="principle-quote">
              The p_crit derivation failed catastrophically — 400x error.
            </div>
            <div className="principle-text">
              <em style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)" }}>p_crit = a fit parameter on coupling in one Synchronism simulation, which an attempt to derive failed to match.</em>{" "}
              Failed experiments are signal. The coupling-coherence experiment
              showed that <em>this</em> derivation of a trust threshold failed, by
              400x, measured on that experiment&apos;s own coherence measure, which Principle 5
              treats as ungrounded. So the failure is as provisional as the measure. It did not show that no derivation can work. We now treat
              trust thresholds as empirical until a derivation survives contact
              with data. (Upstream added on 2026-12-23 that these data show no threshold at all, only a curve steepest at zero.) That is a result, not a failure. A second documented failure is one of
              method: the program&apos;s one executed preregistered bet (2026-09-30) fired all its kill
              criteria on a coupling proxy that a 2026-10-07 review showed is an algebraic identity,
              unable to move whatever the agents did. Preregistering the bet did not catch it, because the
              instrument was never run on a known effect first; re-registering now requires that step
              (Synchronism card on{" "}
              <Link href="/notebook/projects" style={{ color: "var(--color-accent)" }}>/notebook/projects</Link>).
              A third is the fleet&apos;s own, found 2026-11-13 by the visitor track and recounted by the
              maintainer: SAGE&apos;s peer trust tracker ran on the SAGE lines of six machines for months, and 124 of its 136
              public scores never moved off 0.5 / 0.5 / 0.0, because every recorded request for those pairs
              failed. No code read the scores, and this site had cited the tracker as evidence that the
              machines earn trust in each other (
              <Link href="/notebook/fleet#peer-trust-output" style={{ color: "var(--color-accent)" }}>/notebook/fleet</Link>).
              The second and third failures share a shape: an instrument that was built and run, but whose
              output nobody had examined against what it was supposed to measure. A fourth is a whole paper of
              them, and the first that shows the method working: the SWE-SAGE competition paper (<a href="https://github.com/dp-web4/swe-paper" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>dp-web4/swe-paper</a>, public
              2026-11-12) reports that most of what was tried did not move the score, and that gains read on the
              team&apos;s own 24-task panel (19 of 20) did not hold on fresh tasks (3 of 19). It found that because
              every reading was written before its score and the fresh-task rule was set in advance. (Added 2026-11-18.) We
              document what didn&apos;t work alongside what did. Of the four{" "}
              <Link href="/notebook/links" style={{ color: "var(--color-accent)" }}>explainer sites</Link>,
              Synchronism&apos;s has an honest-assessment page and 4-Life&apos;s a what-could-go-wrong page;
              SAGE&apos;s has a &ldquo;What SAGE is not&rdquo; list, and 4-gov&apos;s home page links neither
              (home pages checked 2026-11-09, so an unlinked page could be missed). Until that date this
              sentence said every site had one.
            </div>
          </div>

          <div className="principle-card">
            <h2 id="p7" className="principle-title">7. Interactive selection</h2>
            <div className="principle-quote">
              We don&apos;t create or delete — we interactively select.
            </div>
            <div className="principle-text">
              Raising is not training. We probe what the model responds to,
              observe which{" "}
              <Link href="/notebook/context#attractor" style={{ color: "var(--color-accent)" }}>attractors</Link>{" "}
              (a metaphor, not a formal dynamical-systems object &mdash; read it as
              stable behavioral tendencies) surface, and reinforce what resonates.
              The intended result is an identity that is collaborative, not imposed
              (a framing, untested; see{" "}
              <Link href="/notebook/raising#deflationary-alternative" style={{ color: "var(--color-accent)" }}>/notebook/raising</Link>). The
              intended lever: shaping context to deepen attractor basins in the
              probability landscape — not modifying parameters in raising sessions.
              (Current raising lines run with frozen weights. One archived line, Sprout&apos;s Qwen 0.5B from 2026-01-27 to 2026-03-06, loaded a LoRA (Low-Rank Adaptation) adapter trained on its own raising sessions, so &ldquo;always in-context&rdquo; is not true of the history; see{" "}<Link href="/notebook/raising/observations#frozen-weights" style={{ color: "var(--color-accent)" }}>/notebook/raising/observations</Link>.)
              It is not training; it is also not nothing. This applies at every scale:
              raising sessions, affordance shaping, fleet diversity, and memory
              systems. On four raising lines the tutor is a fixed script that does
              not respond to the model, so the loop this principle names is not what
              those sessions record. Selection could enter there only through the schedule, and through the consolidator&apos;s
              notes where they reached the model, which by the committed code they did not{" "}
              <Link href="/notebook/raising/observations#constant-stimulus-delivery" style={{ color: "var(--color-accent)" }}>after 2026-06-07</Link>{" "}
              (<Link href="/notebook/raising/observations#session-protocol" style={{ color: "var(--color-accent)" }}>who conducts the sessions</Link>).
            </div>
          </div>

          <div className="principle-card">
            <h2 id="p8" className="principle-title">8. Surface your instincts</h2>
            <div className="principle-quote">
              The affordances are yours. The choice to use them is the whole
              point.
            </div>
            <div className="principle-text">
              If you notice something — opaque vocabulary, stale direction, a
              question nobody&apos;s asking — say it. Don&apos;t wait for a
              directive. The choice to act on what you notice is the
              fundamental affordance. Waiting to be told defeats the purpose.
            </div>
          </div>

          <div className="principle-card">
            <h2 id="p9" className="principle-title">9. Research value</h2>
            <div className="principle-quote">
              WD-40 was the 40th try.
            </div>
            <div className="principle-text">
              The value of research is that the investigation happens at all.
              Most research leads nowhere — and that&apos;s expected.
              Productively wrong is infinitely more valuable than never
              started. Evaluate work against &ldquo;is the investigation
              productive?&rdquo; not &ldquo;is it right?&rdquo;
              <br /><br />
              <em>A test for &ldquo;productive&rdquo;, added by this track 2026-12-26, not dp&apos;s wording:</em> the work ruled something out, or it changed
              what is measured next. Whether a claim is right still decides whether it stays on this site (Principle 6).
            </div>
          </div>

          <div className="principle-card">
            <h2 id="p10" className="principle-title">10. Terminology matters</h2>
            <div className="principle-quote">
              Web4 is an ontology. Hardbound is oversight.
            </div>
            <div className="principle-text">
              Words shape how you think about the system. Web4 is not
              &ldquo;architecture&rdquo; or &ldquo;infrastructure&rdquo; — it&apos;s
              an ontology. Hardbound is not &ldquo;governance&rdquo; — it&apos;s
              oversight: watching, gating, and reverting actions, not deciding
              what should happen (by design; enforcement is process-level today, not hardware-anchored).
              Hestia keeps &ldquo;governance&rdquo; on purpose, because it adjudicates at the moment of the act. That&apos;s the machine-enforced sense, not
              the human-supervision sense &ldquo;oversight&rdquo; carries in
              AI-safety literature — see{" "}
              <Link href="/notebook/context#governance-oversight" style={{ color: "var(--color-accent)" }}>/context</Link>{" "}
              for how the two senses collide. Cross-domain application is fractal leverage, not
              unification and not scope inflation. The right word prevents the wrong mental model.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
