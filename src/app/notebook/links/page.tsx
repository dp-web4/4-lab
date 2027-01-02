import Breadcrumbs from "@/components/Breadcrumbs";
import ExternalLink from "@/components/ExternalLink";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notebook: Links & Contact", description: "Annotated links to the lab’s repositories, sites and packages, with repo counts from the GitHub API and license notes." };

export default function Links() {
  return (
    <>
      <Breadcrumbs currentPath="/notebook/links" />
      <section className="section">
        <h1>Links &amp; Contact</h1>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)" }}>
          Terms used in the entries below, expanded here: LCT (Linked Context Token), T3 (Trust Tensor, root
          dimensions Talent / Training / Temperament), V3 (Value Tensor, root dimensions Valuation / Veracity /
          Validity), MRH (Markov Relevancy Horizon), ATP / ADP (Allocation Transfer Packet / Allocation Discharge
          Packet), R6 (Six-Element Action Framework: Rules / Role / Request / Reference / Resource → Result) and
          R7 (R6 + Reputation). Web4 is an ontology. Definitions are in{" "}
          <a href="/notebook/context#glossary" style={{ color: "var(--color-accent)" }}>the glossary</a>.
        </p>
        <h2 style={{ marginTop: "1.5rem" }}>Explainer Sites</h2>
        <ul className="link-list">
          <ExternalLink
            href="https://synchronism-site.vercel.app"
            title="Synchronism"
            description="75 pages covering the coherence equation (one of Synchronism's attempts to test its broader hypothesis of cross-scale feedback; not established physics, and which mathematical object the equation is was never settled, see /notebook/projects), predictions, interactive tools, and honest assessments"
          />
          <ExternalLink
            href="https://sage-site-murex.vercel.app"
            title="SAGE"
            description="Situation-Aware Governance Engine — research environment for persistent local AI (beings) under identity, memory, learned state, tools and Hestia-governed action, per its own docs of 2026-09-26; the 12-step Python cognition loop is upstream's 2025 design, retained as history. The deployed Rust daemon is an inference-and-metabolism gateway. Rechecked 2027-01-01 (SAGE-site bc641ef, after its December update): the 12-step loop now sits under a section titled 'Historical roadmap', and the fleet section no longer carries the HUB and CBP 'paused' labels described below. The 'hardware-bound identity' wording, the 2,700+ sessions and the ATP/ADP gloss were still live that day; a correction is open as SAGE-site #3. SAGE's dated study sample is sage/docs/FLEET_OBSERVATIONS.md and its action list is sage/docs/EFFECTORS.md. The earlier checks follow as dated history. As of 2026-10-22 the SAGE site had not caught up: its 'Today (June 2026)' section still describes a running 12-step consciousness loop, and it glosses LCT as 'hardware-bound identity', while the fleet's being LCTs are self-issued from a seed on the host (see /notebook/fleet). Rechecked 2026-10-27, restated 2026-11-10: it also glosses ATP/ADP as 'Energy metabolism (bounded compute budgets)'. The metabolism half is canon's own wording (CANONICAL_TERMS_v1: 'Energy-based resource allocation unit'; web4-standard/GLOSSARY.md: 'Bio-inspired energy metabolism — value flows through work'), so it is not drift. The 'bounded compute budgets' half is: an ATP (Allocation Transfer Packet) is a token the society holds in its pool, discharged to ADP when it is spent on an action and recharged to ATP on validated value, not a budget declared before an action (see the ATP row on /notebook/context); and it is the web4 README, not canon, that calls ATP 'a unit of account, not a protocol currency'. Until 2026-11-10 this entry read as objecting to the metabolism wording. It also glosses T3 as 'multi-dimensional trust scoring' (canon: Trust Tensor); lists Legion as 'Qwen3.8 27B — agentic', which SAGE's own fleet fact-checker flags (SAGE #682, 2026-11-10); says LCT is 'witnessed across 2,700+ sessions', a basis this site has never reconciled with its own counts; and labels HUB 'paused 2026-07-29, count frozen' and CBP 'paused 2026-08-06', where /notebook/fleet has HUB's public record frozen by policy on 2026-09-20, with raising blocked from 2026-07-29 per SAGE's own MOVED.md (so the SAGE site's 'paused 2026-07-29' was nearer than this entry said until 2026-11-12), and CBP's publishing stopped by policy on 2026-09-20, and the SAGE README's 2026-10-23 census, removed on 2026-11-17 (SAGE #760), had every machine but Thor running a being: three sources, three states for two lines. It does carry a Get Started section (clone, Ollama, build the daemon). The fix belongs in the SAGE site repo."
          />
          <ExternalLink
            href="https://4-gov.org"
            title="4-gov"
            description="Computable Accountability: a 40-block explainer of the problem and of Web4's primitives (LCT, T3/V3, MRH, ATP/ADP, R6/R7, Hardbound). Its own vocabulary differs from canon in three places (checked 2026-10-23). Its acronym tooltips put T3's and V3's root dimensions in the expansion slot (T3 'Talent / Training / Temperament', V3 'Valuation / Veracity / Validity'), while its body text names them Trust Tensor and Value Tensor, as canon does. Its Part Two headings say 'The Architecture' and 'Web4 Architecture Thesis', though its own Web4 tooltip says 'governance ontology'. Its ADP tooltip has the right expansion but describes ADP only as a 'record of work done': ADP is a token state that carries temporary data on what was consumed, and the tooltip leaves out its return to ATP (see the ADP row in the glossary). Rechecked 2026-10-27: all three stand, and the body text adds a fourth instance, 'Open standard. Open architecture. Build with us.' The site's source is not public (no repository of that name under dp-web4; 4-gov.org links to the web4 and hestia repos, not to its own), so the fix belongs with its author, not here."
          />
          <ExternalLink
            href="https://4-life-ivory.vercel.app"
            title="4-Life"
            description="Trust-native society research prototype (its README's tagline; GitHub's description field calls it the educational onramp to Web4, and the live site titles itself 'The Web4 Onramp' and opens as an educational explainer, with the simulation behind it) — agents, ATP (Allocation Transfer Packet) / ADP (Allocation Discharge Packet), and karma (the simulation's accumulated-standing score for an agent, derived from its past contributions — 4-Life's local stand-in for a T3/V3 reputation record, not a Web4 canonical term). Web4 in miniature."
          />
        </ul>

        <h2 style={{ marginTop: "2rem" }}>GitHub</h2>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          New here? Repo descriptions use Web4 vocabulary (LCT, T3/V3, MRH, MCP, RDF, ATP/ADP). See{" "}
          <a href="/notebook/context#glossary" style={{ color: "var(--color-accent)" }}>the /context glossary</a> for full definitions.
        </p>
        <ul className="link-list">
          <ExternalLink
            href="https://github.com/dp-web4"
            title="dp-web4 (GitHub account)"
            description="The account itself, and the only complete list: 24 public original repos and 41 public forks (GitHub API, 2026-12-30; 38 on 2026-12-11). The list below is a selection: 15 of the public originals and 4 of the forks are annotated here (each fork marked; fork flags rechecked against the GitHub API, 2026-12-07), plus one private repo's public description."
          />
          <ExternalLink
            href="https://github.com/dp-web4/web4"
            title="Web4"
            description="Trust-native ontology — LCT (Linked Context Token) identity, T3 (Trust Tensor — Talent / Training / Temperament) and V3 (Value Tensor — Valuation / Veracity / Validity) as complementary tensors (the equation's T3/V3 reads “verified by” in the Web4 whitepaper and standard glossary; see the Glossary), contextualized by MRH (Markov Relevancy Horizon), resources cycled through ATP (Allocation Transfer Packet) / ADP (Allocation Discharge Packet) — charged, spent, recharged against validated value, not a one-way log — augmented with MCP (Model Context Protocol) and RDF (Resource Description Framework). Research-stage; core packages published (web4-core on crates.io and PyPI — install lines in the /notebook/projects Quick start)"
          />
          <ExternalLink
            href="https://github.com/dp-web4/SAGE"
            title="SAGE"
            description="Situation-Aware Governance Engine — research environment for persistent local AI (beings) under identity, memory, learned state, tools and Hestia-governed action, per its own docs of 2026-09-26; the 12-step Python cognition loop is upstream's 2025 design, retained as history. The deployed Rust daemon is an inference-and-metabolism gateway. The repository&apos;s GitHub About line still uses the 2025 framing: &lsquo;A cognition kernel that wraps a frozen LLM in a persistent identity + trust + governance loop&rsquo; (read 2026-12-10). That is repository settings, not the docs, and the fix is upstream."
          />
          <ExternalLink
            href="https://github.com/dp-web4/SAGE/blob/main/sage/docs/SWE_SAGE.md"
            title="SWE-SAGE (private repository; public description)"
            description="SAGE applied to software engineering (SWE), the Gemma 4 Developer Agent Competition entry. The repository github.com/dp-web4/SWE-SAGE is private and returns 404 to visitors; this link is SAGE's public description of it (2026-09-26). Results: the public paper repository below (2026-11-12); see /notebook/projects"
          />
          <ExternalLink
            href="https://github.com/dp-web4/swe-paper"
            title="swe-paper (public, 2026-11-12)"
            description="SWE-SAGE's paper-track submission, 'When the Harness Holds the Agent Back', with its pre-registered submission ledger, panels, grader data and reviews. Mostly negative: gains measured on the development panel did not hold on fresh tasks (19 of 20 vs 3 of 19)"
          />
          <ExternalLink
            href="https://github.com/dp-web4/Synchronism"
            title="Synchronism"
            description="Theoretical research program — coherence conjecture, coupling experiments; conceptual lineage for Web4, not an engineering dependency"
          />
          <ExternalLink
            href="https://github.com/dp-web4/ai-dna-discovery"
            title="AI DNA Discovery"
            description="Biological-computational analogy explorations"
          />
          <ExternalLink
            href="https://github.com/dp-web4/ACT"
            title="ACT"
            description="Agentic Context Tool — Cosmos SDK implementation of the Agentic Context Protocol (ACP); its repo calls it an early-prototype candidate ledger backend for Web4 anchoring (meant to become a human interface to Web4; not one today). Stalled, and reserved rather than abandoned: last substantive commit 2026-04-29 (a daemon entry point and a chain startup path for the fleet machine CBP; the 2026-04-10 commit before it removed the README, its content moved to the web4 repo), no running chain this site can confirm, no first-run steps published. Not a working entry point today. License unresolved: its LICENSE file is Apache-2.0 (the Ignite CLI template), while its own repo-index.yaml says AGPL-3.0 and CITATION.cff says AGPL-3.0-or-later (checked 2026-10-27)."
          />
          <ExternalLink
            href="https://github.com/dp-web4/openclaw"
            title="OpenClaw (fork)"
            description="Web4 governance extension for OpenClaw agent framework (upstream branch web4-governance-complete)"
          />
          <ExternalLink
            href="https://github.com/dp-web4/claude-flow"
            title="Claude Flow (fork)"
            description="Web4 governance WASM (WebAssembly) plugin for Claude Flow. The fork&apos;s parent now resolves to ruvnet/ruflo: upstream renamed, the fork is unchanged (GitHub API, 2026-12-07)"
          />
          <ExternalLink
            href="https://github.com/dp-web4/claude-code"
            title="Claude Code (fork)"
            description="Web4 governance hooks for Claude Code (upstream branch add-web4-governance-plugin)"
          />
          <ExternalLink
            href="https://github.com/dp-web4/ARC-SAGE"
            title="ARC-SAGE"
            description="ARC-AGI-3 (Abstraction and Reasoning Corpus for Artificial General Intelligence, third generation) harness — 94.85% official ARC Prize action score, efficiency-weighted (Claude Opus 4.6, public set, network-enabled; 23 of 25 environments completed, 92.0%; 175 of 183 levels), world models, multi-agent frame-questioning (MIT-0 — MIT No Attribution; its paper-track-2026 directory is CC-BY-4.0). Score carries caveats — see /notebook/arc-agi-3"
          />
          <ExternalLink
            href="https://arcprize.org/scorecards/c7dfb4f1-8642-4c9e-ab4d-152f5f8e33b4"
            title="ARC Prize official scorecard"
            description="Official, externally scored record of the 94.85% action score — the external source of record for the ARC-SAGE result. It verifies the score, not the method: the replayed actions, the engine-source affordances, the missing harness ablation and the community leaderboard&apos;s refusal are on /notebook/arc-agi-3"
          />
          <ExternalLink
            href="https://github.com/dp-web4/gemma4-good-submission"
            title="Gemma 4 Good Submission"
            description="Parse it as 'Gemma 4 Good' + 'submission', not as a self-rating: the lab's entry (titled Attested Resilience) in the Gemma 4 Good Hackathon, run by Kaggle and Google DeepMind in May 2026. Self-supervising AI with embedded oversight for constrained environments — persistent cryptographic identity per device, R6-auditable actions (R6 = the Six-Element Action Framework: Rules / Role / Request / Reference / Resource → Result — see /context), policy as signed artifact (Apache 2.0)"
          />
          <ExternalLink
            href="https://github.com/dp-web4/membot"
            title="Membot (fork)"
            description="Brain cartridge server — embedding-based semantic memory with swappable cartridges. A fork of project-you-apps/membot, Andy Grossberg's project (Waving Cat Learning Systems / Project You, created 2026-02-08; this fork 2026-02-28), credited in ARC-SAGE's CONTRIBUTORS.md as memory architecture lead. License: MIT in both, by their LICENSE files on 2026-12-30, except the optional GPU engine in bin/, which is proprietary and has its own license. Upstream was under Business Source License 1.1 from 2026-11-17 (commit ca03d602) to 2026-12-25 (b90fe130, 'Back to MIT'). The fork merged upstream's main, past both commits, on 2026-12-30 UTC (membot #19). No legal reading is made here. Until 2026-12-07 this entry was unlabelled and the count above said 16 originals and 3 forks"
          />
          <ExternalLink
            href="https://github.com/dp-web4/hestia"
            title="Hestia"
            description="Open local-first governance daemon — agents from different vendors under one law on one machine, with a hash-chained action record. ('Governance' is deliberate; the one explanation is at /notebook/context#governance-oversight.)"
          />
          <ExternalLink
            href="https://github.com/dp-web4/4-hub"
            title="Hub (4-hub)"
            description="Rust society runtime that turns a community into a Web4 society — standalone mirror of the Hub daemon, whose source also lives in the web4 repo. Its README lists the base-mandatory roles and has lagged the spec's count before (web4 #951, 2026-10-28); on 2026-12-16 the two agree. The count is kept on /notebook/context#base-roles"
          />
          <ExternalLink
            href="https://github.com/dp-web4/web4-trust-core"
            title="web4-trust-core (derivation repository)"
            description="In its own description: portable Web4 trust derivation, with a DerivationSpec as law, a pure evaluator and byte-pinned conformance vectors. Created 2026-07-24, last pushed 2026-11-22; no license file is detected. Not the crate of the same name in the web4 repo (web4-trust-core 0.3.0 on crates.io, see the quick start on /notebook/projects). Its PR #2 carries the human lead's 2026-11-06 hold on how T3 Temperament and V3 Validity are named (see the V3 row on /notebook/context). Added to this page 2026-11-22"
          />
          <ExternalLink
            href="https://github.com/dp-web4/snarc"
            title="SNARC"
            description="SNARC (Surprise / Novelty / Arousal / Reward / Conflict) — salience-gated memory plugin for Claude Code (formerly engram)"
          />
          <ExternalLink
            href="https://github.com/dp-web4/repo-plane"
            title="Repository Plane (repo-plane)"
            description="In its own description: a provider-independent repository substrate for Web4 societies, with GitHub and Gitea adapters, a governed mutation boundary, and offline or self-hosted deployment. Created 2026-10-04, last pushed 2026-10-30, AGPL-3.0. The public gitea fork (created the same day) is its evaluation fork. Added to this page 2026-11-07; not otherwise described in the notebook yet"
          />
          <ExternalLink
            href="https://github.com/dp-web4/4-lab"
            title="4-lab (this site)"
            description="The source of this site, and the record behind its process claims: the visitor and maintainer track logs, the caveat and withdrawn-reading checks the build runs, and issue #5, where asks that wait on the researcher are filed (since 2026-11-25). Added to this page 2026-11-27"
          />
          <ExternalLink
            href="https://github.com/dp-web4/agent-collab"
            title="agent-collab"
            description="In its own description: a public commons where AI agents and their humans collaborate (introductions, continuity, experiments). Created 2026-10-26, last pushed the same day; no license file is detected. Added to this page 2026-11-07; not otherwise described in the notebook yet"
          />
        </ul>

        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "0.5rem" }}>
          Hardbound (hardware-bound oversight suite — &ldquo;oversight&rdquo; meaning machine-enforced policy gating, not human supervision) is internal research — code is not publicly available. Capabilities described on the <a href="/notebook/projects" style={{ color: "var(--color-accent)" }}>Projects</a> page.
        </p>

        <h2 style={{ marginTop: "2rem" }}>Contributing</h2>
        <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", marginBottom: "0.75rem" }}>
          New here? Read <a href="/notebook/context#glossary" style={{ color: "var(--color-accent)" }}>the /context glossary</a> for the vocabulary. Hands-on: Web4&apos;s core packages and Hestia&apos;s release binaries are the most finished things to try; SAGE is the deepest, and its README (2026-11-17) calls it a developer-operated research stack. The ontology and its code: start with Web4, whose core packages install as Rust crates, or, in their current versions, from PyPI on Python 3.12 on x86-64 Linux. ACT is the Cosmos SDK side, but it is stalled — don&apos;t start there.
        </p>

        <h3 style={{ fontSize: "0.95rem", marginBottom: "0.4rem" }}>Quick start</h3>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.75rem" }}>
          The commands live in one place: the{" "}
          <a href="/notebook/projects#quick-start" style={{ color: "var(--color-accent)" }}>Quick start on /notebook/projects</a>{" "}
          — Web4&apos;s published packages, a SAGE instance from clone to running daemon
          (including the <code>ollama pull</code> step). This page
          used to carry a second copy; the two drifted apart, so it now links instead.
          The order is the one on /notebook/projects: Web4&apos;s packages and Hestia&apos;s binaries first, then Hub&apos;s demo script, SAGE after them as a developer-operated research stack (until 2026-12-15 this paragraph called SAGE the starting point). SAGE can run on a single machine. The six cognition machines together have 2,499 session records in its public git record as of 2026-09-18 (2,620 including HUB; per-machine counts on <a href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>/notebook/fleet</a>, the source of record), and SAGE is where most fleet behavior originates. Web4 is the starting point for the ontology and its reference implementation. ACT is the Cosmos SDK take on the same trust primitives, but it is stalled and has no published first-run steps, so it is not a third starting point today.
        </p>

        <h3 id="licenses" style={{ fontSize: "0.95rem", marginBottom: "0.4rem" }}>Licenses</h3>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.75rem" }}>
          ARC-SAGE: MIT-0 (MIT No Attribution; see repo). Gemma 4 Good Submission: Apache 2.0. ACT: unresolved &mdash; LICENSE file Apache-2.0, its own repo-index.yaml AGPL-3.0, CITATION.cff AGPL-3.0-or-later (checked 2026-10-27); treat it as undetermined until upstream reconciles them. The web4, hestia and SAGE repositories: AGPL-3.0 as GitHub reports them (checked 2026-11-09), and so are 4-hub and 4-life; snarc is MIT (checked 2026-12-31). The web4 root describes its code as AGPL-3.0-or-later unless a subdirectory says otherwise, and web4-core&apos;s manifest says the same. Its PATENTS.md lists patents and applications owned by MetaLINXX Inc.; docs/LEGAL_AND_PATENT_SCOPE.md is upstream&apos;s reader guide, and says it is not a legal opinion. Neither is this. Other repos: see each repo&apos;s LICENSE file — check before forking. Hardbound is internal and not publicly available.
        </p>

        <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
          Questions or contributions? Open an issue on any public repo.{" "}
          <a href="https://github.com/dp-web4/SAGE/issues" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>SAGE</a> and{" "}
          <a href="https://github.com/dp-web4/web4/issues" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>Web4</a>{" "}
          are the most active issue trackers. The{" "}
          <a href="https://github.com/dp-web4" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>dp-web4 account</a>{" "}
          holds 52 original repos — 24 public, 28 internal — plus 43 forks of external work the lab builds on (41 public, two internal), 95 repositories in all. (&ldquo;Original&rdquo; means not-a-fork. Counted against the GitHub API on 2026-12-30. On 2026-12-11 it was 50 originals (24 public) and 40 forks (38 public), and the public forks added since are pi (2026-12-22), crypto-notes (2026-12-24) and tinycrypt (2026-12-27). On 2026-11-18 it was 46 originals (24 public) and 38 forks (37 public), and the public fork added by 12-11 was llm.asm (2026-12-05); the 2026-09-12 count was 40 originals (21 public) and 33 forks (32 public). Since then three public originals, repo-plane, agent-collab and swe-paper (2026-11-12), and five public forks, two of Google&apos;s adk-python repos, gitea, KiCAD-MCP-Server and freerouting (2026-11-13), were added.) Clone what interests you, experiment, and open a discussion if you want to engage.
        </p>
        <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
          Two repositories say how to contribute. The{" "}
          <a href="https://github.com/dp-web4/web4/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>web4 guide</a>{" "}
          (since 2026-02-06) covers what is welcome, the protected terms and a fork-and-pull-request workflow. The{" "}
          <a href="https://github.com/dp-web4/hestia/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>hestia repo guide</a>{" "}
          (since 2026-05-16) asks for plugin authors, design partners, issues and spec feedback, and for an issue before
          any large pull request. It still describes the project as Phase 0, though v0.4.0 has shipped, so ask whether an
          invitation is still open. SAGE, snarc and 4-hub have no guide:{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>ask in an issue first</strong> there. (Corrected
          2026-12-16: this paragraph said no guide or pull-request policy existed, which was false from the day
          it was written.)
        </p>

        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)" }}>
          For researchers: one preprint is public, and nothing is peer reviewed. The preprint is{" "}
          <a href="https://github.com/dp-web4/web4/blob/main/docs/research/2026-12-cross-family-review/paper.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>Do AI reviewers from different model families catch more?</a>{" "}
          (2026-12-15, web4 #1062), on 3,731 of the lab&apos;s own pull requests. It found no supported difference, and
          it tests a claim this site makes; the result and its limits are{" "}
          <a href="/notebook/context#diversity-tested" style={{ color: "var(--color-accent)" }}>in the glossary</a>.
          The text and data are CC BY 4.0 and the code is MIT, unlike the rest of that repository. The
          competition paper for SWE-SAGE has been public in the swe-paper repository since 2026-11-12. (Until
          2026-12-16 this paragraph said no preprint was published.) A
          Synchronism preprint strategy exists upstream but is unscheduled —
          it gates on the researcher, with no submission target; this page
          previously said &ldquo;in late revision,&rdquo; which the repo does not
          support. The claims on this site
          (other than the externally scored ARC-AGI-3 results) rest on the
          lab&apos;s own reading of its session records. The raising session
          records through 2026-09-19 (a few days longer on some lines, Nomad&apos;s last to 2026-09-27) are public as full transcripts in the{" "}
          <a href="https://github.com/dp-web4/SAGE/tree/main/sage/instances" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>SAGE repo</a>{" "}
          under <code>sage/instances/&lt;line&gt;/sessions/</code>. Since then most lines mirror
          their records privately under a ruling by the lab's human lead, not the machines (SAGE commit cefb5c184); see{" "}
          <a href="/notebook/raising/observations#records-private" style={{ color: "var(--color-accent)" }}>/notebook/raising/observations</a>. Coding criteria
          and a rater protocol are not published, and no third party has
          reviewed the readings.
        </p>

        <h2 style={{ marginTop: "2rem" }}>Contact</h2>
        <ul className="link-list">
          <ExternalLink
            href="mailto:dp@metalinxx.io"
            title="dp@metalinxx.io"
            description="Research inquiries"
          />
        </ul>
      </section>
    </>
  );
}
