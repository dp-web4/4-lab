import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notebook: ARC-AGI-3 — Spring 2026 Research Record", description: "The spring 2026 ARC-AGI-3 benchmark research record: the official score, how it was run, and its caveats." };

export default function ArcAgi3History() {
  return (
    <section className="section">
      <p style={{ color: "var(--color-text-muted)", fontSize: "0.8125rem" }}>
        <Link href="/notebook/home" style={{ color: "var(--color-accent)" }}>Home</Link> / Historical research
      </p>

      <h1>ARC-AGI-3 - spring 2026 research record</h1>
      <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem", marginTop: "-0.5rem" }}>
        <strong>ARC-AGI-3</strong> = Abstraction and Reasoning Corpus for Artificial General
        Intelligence, third generation — an external interactive benchmark from ARC Prize in
        which an agent must infer each game&apos;s mechanics through play; no rules are given.{" "}
        <strong>SAGE</strong> = Situation-Aware Governance Engine, this lab&apos;s persistent-agent
        research environment (the 2025 cognition-kernel framing the April run was made under is
        now upstream&apos;s historical description; see /notebook/projects). Both terms, and the Web4 and SAGE terms on this page, are defined in the{" "}
        <Link href="/notebook/context#glossary" style={{ color: "var(--color-accent)" }}>glossary</Link>.
      </p>

      <div className="card" style={{ borderTop: "3px solid #a855f7", marginBottom: "1.5rem" }}>
        <h2>Status (read 2026-11-08)</h2>
        <p>
          This page preserves an important SAGE research milestone. It is <strong>not current competition
          positioning</strong> and should not be read as evidence that dp-web4 is near the top of the
          ARC-AGI-3 leaderboard today. Current competition-legal local-model work is well behind the leaders: SAGE&apos;s README says that
          continuation, &ldquo;the actual bet&rdquo;, &ldquo;scores 0.14 at best&rdquo; (the same frozen code draws
          0.04&ndash;0.14) &ldquo;against a public leaderboard now above 11&rdquo; (the README gives no unit for either figure and this page cannot supply one; SAGE #681, merged 2026-11-10, cites 70.24 for Tufa Labs&apos; November 2026 second-place Seal release, on a scale the README figure is not stated to share), and that the run recorded here
          &ldquo;did not prove the local/edge SAGE thesis&rdquo;. Read 2026-11-08; figures are upstream&apos;s, not
          re-derived here.
        </p>
      </div>

      <h2>What happened</h2>
      <p>
        In April 2026, a Phase-1 SAGE/ARC harness (Phase 1: the cloud-model run, frozen in the ARC-SAGE repository linked below; Phase 2 is the local-model follow-on) around Claude Opus 4.6 produced a published
        <strong> 94.85% official ARC Prize action score</strong> on the public interactive
        environments. The action score is efficiency-weighted — it credits solving a level in
        fewer actions — so it is not a solve rate. The yardstick is human: ARC Prize scores each level
        by the agent&apos;s action count against a human baseline (since 2026-04-14, three days before this
        run, the median first-time human player per level, with each level&apos;s credit capped at 1.15×), and
        says a 100% score means an agent beats every game as efficiently as humans. Until 2026-09-17 this page
        said ARC Prize publishes no baseline; its scoring methodology is one. That does not rescue the result
        from the caveats below: the engine-source affordance is the one that matters. The run completed 175 of 183 levels across <strong>23 of 25</strong>{" "}
        environments: a 92.0% environment-completion rate. Two environments were left unfinished
        (5 of 9 levels, and 6 of 10).
      </p>
      <p>
        The score is real and publicly verifiable. The affordances matter just as much as the number:
        the harness analyzed the games&apos; public engine source and built per-game world-model / solver
        cartridges. That is outside strict from-observation competition play, which is what &ldquo;competition-legal&rdquo; means on this page: an agent that learns each game only by playing it, without the engine source, as the ARC Prize competition requires, rather than a cloud model given engine-level context. The result therefore
        demonstrates what the model+harness could do with engine-level context and tooling, not blind
        generalization from observation.
      </p>

      <div className="grid-3" style={{ marginTop: "1rem" }}>
        <div className="stat-card">
          <div className="stat-value">94.85%</div>
          <div className="stat-label">Official ARC Prize action score (efficiency-weighted)</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">23/25</div>
          <div className="stat-label">Environments completed (92.0%) — 175/183 levels</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">2026-04-17</div>
          <div className="stat-label">Published milestone</div>
        </div>
      </div>

      <h2>Why it mattered</h2>
      <p>
        The lesson we took was methodological rather than positional: changing the structure around an
        unchanged model can materially change behavior. It is a lesson taken, not yet a result tested.
        No ablation has run the same model without the harness, so the harness&apos;s independent
        contribution is unknown (see{" "}
        <Link href="/notebook/context#evidence" style={{ color: "var(--color-accent)" }}>/context</Link>). Upstream now states a
        contrast that reads like one (recorded 2026-12-15): SAGE&apos;s foundation document of 2026-12-12 says that &ldquo;when given
        tools rather than strategies, a frontier model chose to write its own per-game solvers, going from 0.5% to
        94.85%&rdquo;. It gives no source for the 0.5%, does not say which model or conditions produced it, and does
        not mention the engine source. No run of the same model without the harness is on record, so this page&apos;s
        &ldquo;unknown&rdquo; stands. World models, persistent knowledge, explicit
        skills, prediction and verification became concrete engineering objects rather than prompt ideas.
      </p>
      <p>
        That work fed into the broader SAGE program. The current target is harder: persistent agents that
        can formulate hypotheses, run their own experiments, learn from outcomes, retain reusable
        procedures and act under explicit governance (the SAGE README&apos;s phrase; that README
        names Hestia as the layer that governs local agent authority).
      </p>

      <h2>Why it is no longer the headline</h2>
      <p>
        The field moved quickly. Stronger models and stronger competition harnesses now outperform this
        lab&apos;s competition-legal local-model work by a wide margin. Continuing to present the April score
        as a current proof point would create the wrong comparison and obscure the work that has actually
        advanced since then.
      </p>
      <p>
        The benchmark remains useful as a laboratory for perception, memory, experimentation, planning
        and learning. It is no longer the lab&apos;s primary credibility claim.
      </p>
      <p>
        It is also where one being now does its main work. Since 2026-09-15, legion-being has had a{" "}
        <code>game</code> verb: it names an ARC-AGI-3 game and up to eight probes (actions, clicks, small
        windows onto the grid), and its seat runs them offline through a stepper and returns the last line
        of output. The verb was ported to SAGE main on 2026-09-26 (SAGE PR #218). Four held-out games are
        refused by code where the command is composed. SAGE PR #588 (2026-10-30) says legion-being&apos;s
        work &ldquo;has moved from <code>run</code> scripts to the <code>game</code> verb&rdquo;, and counts
        one probe-shape refusal 140 times in 30 days over 1,756 recorded beats. This is a being playing,
        not a scored run. No score from it is reported in the PRs read here (rechecked 2026-10-30), and it
        is not a competition entry. What it shows is how a being on frozen weights spends its beats, which
        is a raising question (see{" "}
        <Link href="/notebook/raising/observations#front-seen" style={{ color: "var(--color-accent)" }}>Raising</Link>).
      </p>

      <h2>Artifacts</h2>
      <ul>
        <li><a href="https://arcprize.org/scorecards/c7dfb4f1-8642-4c9e-ab4d-152f5f8e33b4" target="_blank" rel="noopener noreferrer">Published ARC Prize scorecard</a></li>
        <li><a href="https://github.com/dp-web4/ARC-SAGE" target="_blank" rel="noopener noreferrer">Frozen ARC-SAGE Phase-1 repository</a></li>
        <li><a href="https://github.com/dp-web4/SAGE" target="_blank" rel="noopener noreferrer">Current public SAGE architecture</a></li>
        <li><a href="https://github.com/dp-web4/web4" target="_blank" rel="noopener noreferrer">Current Web4 ontology and packages</a></li>
      </ul>

      <p style={{ marginTop: "2rem", color: "var(--color-text-muted)", fontSize: "0.875rem" }}>
        The historical artifact stays public so the framing can evolve without rewriting the record.
      </p>
    </section>
  );
}
