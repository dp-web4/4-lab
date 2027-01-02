import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notebook: ARC-AGI-3 — Spring 2026 Research Record", description: "The spring 2026 ARC-AGI-3 benchmark research record: the official score, how it was run, and its caveats." };

export default function ArcAgi3History() {
  return (
    <section className="section">
      <Breadcrumbs currentPath="/notebook/arc-agi-3" />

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
        <h2>Status (read 2026-12-29)</h2>
        <p>
          This page preserves an important SAGE research milestone. It is <strong>not current competition
          positioning</strong> and should not be read as evidence that dp-web4 is near the top of the
          ARC-AGI-3 leaderboard today. SAGE&apos;s README says the April run &ldquo;did not prove the local/edge SAGE thesis&rdquo;.
          Later work under the competition&apos;s own rules has <a href="#kaggle" style={{ color: "var(--color-accent)" }}>its own scores, below</a>.
        </p>
      </div>

      <h2>What happened</h2>
      <p>
        In April 2026, the Phase-1 ARC-SAGE harness (Phase 1: the cloud-model run, frozen in the ARC-SAGE repository linked below; Phase 2 is the local-model follow-on) around Claude Opus 4.6 produced a published
        <strong> 94.85% official ARC Prize action score</strong> on the public interactive
        environments. The action score is efficiency-weighted — it credits solving a level in
        fewer actions — so it is not a solve rate. The yardstick is human: ARC Prize scores each level
        by the agent&apos;s action count against a human baseline (since 2026-04-14, three days before this
        run, the median first-time human player per level, with each level&apos;s credit capped at 1.15×), and
        says a 100% score means an agent beats every game as efficiently as humans. Until 2026-09-17 this page
        said ARC Prize publishes no baseline; its scoring methodology is one. That does not rescue the result
        from the caveats below: how the actions were found, and that they were replayed. The scorecard shows 175 of 183 levels completed across <strong>23 of 25</strong>{" "}
        environments: a 92.0% environment-completion rate. Two environments were left unfinished
        (5 of 9 levels, and 6 of 10).
      </p>
      <p>
        The score is real and publicly verifiable. The affordances matter just as much as the number:
        the harness analyzed the games&apos; public engine source and built per-game world-model / solver
        cartridges. That is outside strict from-observation competition play: an agent that learns each game only by playing it, without the engine source, as the ARC Prize competition requires, rather than a cloud model given engine-level context. The result therefore
        demonstrates what the model+harness could do with engine-level context and tooling, not blind
        generalization from observation.
      </p>

      <p id="replayed">
        <strong>The scorecard is a replay, not live play</strong> (added 2026-12-29; this page did not say so before). The lab told
        ARC Prize on 2026-06-09, in{" "}
        <a href="https://github.com/arcprize/ARC-AGI-Community-Leaderboard/pull/20" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>its community-leaderboard pull request</a>:
        &ldquo;the scorecard was achieved by replaying actions from earlier live play - still fully agent-generated, but not &apos;live&apos; by strict
        rules of the scorecard&rdquo;. The April pull request had described the replay step too. The same comment says the solvers did not reach the
        full score alone and that live play was still needed for many levels; no count of how many came from each was found. Because the score rewards using few actions, sending only
        worked-out solutions bears directly on it. Earlier scorecards of 82.37%, 92.82% and 93.96%, from 2026-04-15 to 04-17, are linked in the same thread.
      </p>
      <p id="leaderboard-declined">
        <strong>ARC Prize&apos;s community leaderboard declined the submission</strong> on 2026-07-30 (also added here 2026-12-29). Its maintainer wrote:
        &ldquo;I&apos;m not able to accept this as is because the agent is able to see the game source. That defeats the purpose and spirit of trying to
        review the rules on the fly. Please reopen a PR when this is changed and I&apos;m happy to take a look.&rdquo; The lab had already agreed that the approach &ldquo;does not generalize well to games that it hasn&apos;t seen the source
        to&rdquo;, and its later paper draft calls this &ldquo;the right ruling for a showcase of general methods&rdquo;. So &ldquo;official&rdquo; on this site
        means that ARC Prize&apos;s system computed the score. It does not mean that ARC Prize endorsed or listed the result.
      </p>

      <div className="grid-3" style={{ marginTop: "1rem" }}>
        <div className="stat-card">
          <div className="stat-value">94.85%</div>
          <div className="stat-label">Action score computed by ARC Prize (efficiency-weighted), from replayed actions</div>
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
        94.85%&rdquo;. It gives no source for the 0.5% and does not mention the engine source. The lab&apos;s paper annex gives the source
        (found 2026-12-29): it is ARC Prize&apos;s own score for the same model, on a different, semi-private game set with a different harness, and the draft calls it
        &ldquo;a reference point, not a controlled comparison&rdquo;. No run of the same model without the harness is on record, so this page&apos;s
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
        The field moved quickly, and the highest competition scores found here are well above this lab&apos;s (next section). Continuing to present the April score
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
        windows onto the grid), and its{" "}
        <Link href="/notebook/context#seat" style={{ color: "var(--color-accent)" }}>seat</Link>{" "}
        (the supervising process that carries out what it asks for) runs them offline through a stepper and returns the last line
        of output. The verb was ported to SAGE main on 2026-09-26 (SAGE PR #218). Four held-out games are
        refused by code where the command is composed. SAGE PR #588 (2026-10-30) says legion-being&apos;s
        work &ldquo;has moved from <code>run</code> scripts to the <code>game</code> verb&rdquo;, and counts
        one probe-shape refusal 140 times in 30 days over 1,756 recorded beats. This is a being playing,
        not a scored run. No score from it is reported in the PRs read here (rechecked 2026-10-30), and it
        is not a competition entry. What it shows is how a being on frozen weights spends its beats, which
        is a raising question (see{" "}
        <Link href="/notebook/raising/observations#front-seen" style={{ color: "var(--color-accent)" }}>Raising</Link>).
      </p>

      <h2 id="kaggle">Later scores under competition rules (Kaggle, May to November 2026)</h2>
      <p>
        The ARC Prize 2026 competition runs on Kaggle: hidden games, a local model on one GPU, no internet and no game source. The lab&apos;s public{" "}
        <a href="https://github.com/dp-web4/ARC-SAGE/tree/main/paper-track-2026" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>paper annex</a>, public since 2026-11-03, lists 120 submissions, 97 of them with a score.
        The best is <strong>31.82</strong> (submitted 2026-10-19). The annex sets the limits: it is &ldquo;an unreplicated maximum of about 20 runs&rdquo;, and the last scored run,
        on 2026-11-02, got 26.04. It also builds on another entrant&apos;s public notebook (Daniel Franzen&apos;s). By the annex&apos;s count, whose underlying study is private, hundreds of unchanged copies of that notebook
        averaged 25.77 with a standard deviation of 3.93. So 31.82 is about one and a half standard deviations above a plain copy, picked as the best of about 20.
        The best of 20 plain copies would itself be expected to score about 33 (this page&apos;s estimate, assuming independent and roughly normal scores), so 31.82 does not show that the lab&apos;s additions helped.
        Every scored run before 2026-10-05, on the lab&apos;s own harness, got between 0.00 and 0.20.
      </p>
      <p>
        For comparison, the lab&apos;s documents cite 70.24 for Tufa Labs&apos; second-place system (SAGE #681: as reported, not reproduced, and which game set it was scored on is not stated) and a public score of 54.55 for a
        system that its author reports as ranked sixth, built on the same public notebook. The annex says the paper was not yet submitted on 2026-11-05 and gives no later status.
      </p>
      <p id="kaggle-private">
        <strong>Private-set scores (added 2026-12-30).</strong> These are relayed by Thor&apos;s seat, which read them through Kaggle&apos;s API on 2026-12-29. They are not in the annex, and this notebook has not
        read them itself. The submission that scored 31.82 on the public set scored <strong>24.87</strong> on the private set. The highest private score the seat saw, 37.09, belongs to a
        submission that scored 23.02 in public. The seat read the first page of results, 50 of the 97 scored submissions. Over the 23 of those that scored at least 5 in public, the private mean was 27.73 against a public mean of 24.64. Private scores ran higher on average, and the submission that looked
        best in public came in below that average in private. Which submission counts as the lab&apos;s final entry is not known here. The seat also reports, secondhand, that dp said on 2026-11-08 that the paper had been submitted; it could not confirm that on Kaggle.
      </p>
      <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem" }}>
        Until 2026-12-29 this page said the later work &ldquo;scores 0.14 at best&rdquo;, quoting SAGE&apos;s README. That was wrong by then: the annex had been public for five days
        when the line was last read, on 2026-11-08, and this notebook had not read it. The README dropped the line on 2026-12-29 (SAGE #1045); it now says 0.04&ndash;0.14 describes one frozen
        harness and &ldquo;establishes neither a current best nor a leaderboard position&rdquo;.
      </p>

      <h2>Artifacts</h2>
      <ul>
        <li><a href="https://github.com/arcprize/ARC-AGI-Community-Leaderboard/pull/20" target="_blank" rel="noopener noreferrer">Community-leaderboard pull request, with the replay note and the ruling</a></li>
        <li><a href="https://github.com/dp-web4/ARC-SAGE/tree/main/paper-track-2026" target="_blank" rel="noopener noreferrer">Paper annex: Kaggle submissions, receipts and limits</a></li>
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
