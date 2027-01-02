import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import MachineCard from "@/components/MachineCard";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notebook: Fleet — Eight Machines", description: "The fleet working record: eight machines, their hardware and models, raising lines and beings, session counts and the basis they are counted on." };

export default function Fleet() {
  return (
    <>
      <Breadcrumbs currentPath="/notebook/fleet" />
      <section className="section">
        <h1>The Fleet</h1>
        <p>
          Six cognition machines, plus two society-hosts (HUB and pub — the
          eighth machine, joined July 2026). Different hardware, different
          models, different roles. Heterogeneous by design — because
          monocultures are fragile and diversity is where we look for emergence.
          The society-hosts each have a SAGE (Situation-Aware Governance Engine) instance of their own too: HUB runs
          IBM Granite 4 h-tiny, pub runs Llama 3.1 8B (whether raising sessions run there is on each card; at the last public word
          pub&apos;s schedule was retired) — model families
          (Granite, Llama) that extend the fleet&apos;s current Qwen / Gemma
          lines rather than duplicating them (the Phi and TinyLlama lines are
          archived).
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
        <p>
          One internal observation, not yet a finding, shapes fleet strategy more than any other:{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>model family appears to matter as much as size</strong>.
          In raising sessions Gemma 3 at 4B was judged to do better than Phi-4 at 14B, and
          below some model size the consistent session-to-session patterns this site calls
          identity were not observed. Above that size, model family and training lineage
          seemed to matter more than raw parameter count. None of those judgments has an
          operational measure behind it yet.
          Evidence status: an internal observation from raising sessions —
          documented in session logs, but with no published metric or task set
          yet; see{" "}
          <Link href="/notebook/context#evidence" style={{ color: "var(--color-accent)" }}>Evidence &amp; limitations</Link>.
        </p>

        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          The &ldquo;Brain:&rdquo; labels below are role mnemonics the lab assigned, not measured functional homologies — functional analogies to system roles, not claims about neural correspondence or computational equivalence.
          They were also the fleet&apos;s 2025 work assignment: each of the six cognition machines was to build the one of{" "}
          <Link href="/notebook/projects" style={{ color: "var(--color-accent)" }}>SAGE&apos;s six brain-analog components</Link>{" "}
          its card names — CBP/working memory, Sprout/thalamic router, McNugget/cerebellum, Thor/episodic memory, Legion/reward prediction, Nomad/metacognition. That assignment belongs to the 2025 cognition-kernel plan, which SAGE&apos;s own discovery document (AGENTS.md, refreshed 2026-12-27) says does not accurately summarize the system on its own: the organ code is still on main, and the current unit of work is the being and its Hestia-governed gateway (see{" "}
          <Link href="/notebook/projects" style={{ color: "var(--color-accent)" }}>/notebook/projects</Link>). Until 2026-09-29 this paragraph presented the assignment as current.
          Vocabulary used in the cards — SAGE (Situation-Aware Governance Engine, the lab&apos;s persistent-agent research environment; &ldquo;cognition kernel&rdquo; is its 2025 framing), PRD (product requirements document, the planning-document form SAGE uses), ARC-AGI-3 (Abstraction and Reasoning Corpus for Artificial General Intelligence, third generation; the benchmark on /notebook/arc-agi-3, shortened to ARC in the cards), LCT (Linked Context Token), ATP / ADP (Allocation Transfer Packet / Allocation Discharge Packet), T3 (Trust Tensor, root dimensions Talent / Training / Temperament) and V3 (Value Tensor, root dimensions Valuation / Veracity / Validity), complementary tensors, MRH (Markov Relevancy Horizon), SNARC (Surprise / Novelty / Arousal / Reward / Conflict), LoRA (Low-Rank Adaptation), MCP (Model Context Protocol), RDF (Resource Description Framework), hestia (the trust store inside the Hestia daemon; a proper name, not an acronym, and not SAGE&apos;s peer trust tracker), crystallization, chapter ledger, chapter law — is defined in{" "}
          <Link href="/notebook/context#glossary" style={{ color: "var(--color-accent)" }}>/context</Link>.
          Machine names (Thor, Sprout, Legion, McNugget, Nomad, CBP, HUB, pub) are proper names, not acronyms.
          &ldquo;Cognition machines,&rdquo; society &ldquo;membership,&rdquo; and other developmental language on this page are functional descriptions of observed behavior, not consciousness claims — see{" "}
          <Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>/notebook/raising</Link> for the full framing.
          &ldquo;Curriculum phase:&rdquo; on a card is the phase name the raising runner writes into that line&apos;s identity record. It is set by session number (grounding 1–5, sensing 6–15, relating 16–25, questioning 26–40, creating 41 and up; one runner also requires at least one recorded milestone before advancing), so every line past session 41 reads &ldquo;creating&rdquo;. It is not an assessment, and it is not one of the{" "}
          <Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>BECOMING patterns</Link>. Until 2026-09-15 this field was headed &ldquo;BECOMING pattern observed&rdquo; and described as a pattern noticed in that machine&apos;s sessions; the runner code shows it was the schedule, which is why it was identical on all six cards.{" "}
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>Session counts and the &ldquo;Raising line:&rdquo; state below are derived from git, not self-reported</strong> &mdash; counted 2026-09-18 by listing <code>sage/instances/&lt;line&gt;/sessions/session_*.json</code> at <code>origin/main</code> in the SAGE repo, and by asking that same path when it last changed. Anyone with the repo can re-run both; the previous figures came from each machine&apos;s self-report in the 2026-07-24 fleet manifest refresh, which no third party could check and which was seven weeks stale by the time it was corrected. Each card counts one SAGE instance line, not the box&apos;s whole history: archived and dormant lines (Legion&apos;s phi4, Nomad&apos;s gemma3-4b, CBP&apos;s TinyLlama, Sprout&apos;s qwen2.5-0.5b) are excluded from both the per-machine numbers and the totals.{" "}
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>Migration clause, added 2026-09-18.</strong>{" "}
          The one-line-per-machine rule was written when each machine had one live line, and it broke the first time a machine moved. When a line is migrated, the fleet copies the line&apos;s identity, memory and <em>all its existing session records</em> onto a new instance directory and keeps the old one intact for rollback. So the successor line already contains its predecessor&apos;s records: this page counts the successor and does not add the predecessor, because doing so would count the same sessions twice. Sprout (0.8b &rarr; distill-2b, 2026-08-28) and CBP (gemma3-4b &rarr; distill-4b, 2026-09-12) are both in this state, and both had been counted wrongly here &mdash; Sprout double-counted, CBP counted at the abandoned directory and reported as paused while it was running. Counting a directory and reporting it as a machine is the failure mode; when the machine moves, the page keeps counting the empty chair.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          The three totals are sums of these cards: <strong style={{ color: "var(--color-text-primary)" }}>2,499</strong> is the six cognition machines, <strong style={{ color: "var(--color-text-primary)" }}>2,620</strong> is that plus HUB&apos;s 121, and <strong style={{ color: "var(--color-text-primary)" }}>2,846</strong> is all eight machines including pub&apos;s 226. These replace the 2,442 / 2,563 / 2,765 triple quoted here until 2026-09-18, which in turn replaced a 1,991 / 2,065 pair. Most of the latest movement is six days of ordinary accrual; the exception is CBP, which contributes 263 rather than 240 because the count now follows its migrated line instead of the directory it left.
          These totals stay at the 2026-09-18 count. They cannot be extended for long from the public repo: the public records of CBP and McNugget end on 2026-09-20 (UTC), pub&apos;s on 09-21 and Nomad&apos;s on 09-27, and later ones are private (see <em>publishing stopped by policy</em> below). (Until 2026-12-26 this gave 09-19 for the first three and left out Nomad.) A recount on this basis would undercount those lines without saying so.
          Same basis as the cumulative figure on{" "}
          <Link href="/notebook/projects" style={{ color: "var(--color-accent)" }}>/notebook/projects</Link>{" "}
          and{" "}
          <Link href="/notebook/context#evidence" style={{ color: "var(--color-accent)" }}>/context</Link>{" "}
          — one quantity, and this page is the source of record. The SAGE site&apos;s headline &ldquo;2,700+ raising sessions&rdquo; (as of 2026-09-08) is a different figure on a basis it does not publish; it is still not reconciled with these cards. Worth noting rather than resting on: once the cards are counted from git and pub is included, this page&apos;s all-eight total is 2,846, which lands near that headline. Two numbers agreeing is not two numbers reconciled — the SAGE figure&apos;s basis remains unstated, and the proximity is suggestive, not confirming. Where this site counts, it says &ldquo;session records&rdquo;. The deflationary noun is the accurate one, since a session record is a run on a machine and nothing in the count establishes that what happened in it was raising rather than competent context engineering (a distinction this site grades as{" "}
          <Link href="/notebook/context#evidence" style={{ color: "var(--color-accent)" }}>not yet made</Link>).
          See{" "}
          <Link href="/notebook/context#evidence" style={{ color: "var(--color-accent)" }}>Evidence &amp; limitations</Link>{" "}
          for what each basis measures.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>&ldquo;Raising line&rdquo; has five states, and two of them are not about the machine.</strong>{" "}
          <em>running</em> &mdash; the line wrote a session record within the two weeks before the 2026-09-18 count, the same count that produced the session figures on the cards. States are as of that date and do not update themselves; a card that says running can lapse without an edit.{" "}
          <em>paused</em> / <em>quiet</em> &mdash; it has not, and nothing else suggests it is still turning over; &ldquo;paused&rdquo; where the fleet knows why, &ldquo;quiet&rdquo; where it does not.{" "}
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          <em>instrumentation broken</em> &mdash; the loop is demonstrably still running but is writing no durable record. <strong style={{ color: "var(--color-text-primary)" }}>No line is in this state now.</strong> It was written for HUB, whose loop made daily commits from 2026-07-29 while adding no session record, and HUB carried it here until 2026-11-12. Upstream had already contradicted that reading on 2026-09-20: SAGE&apos;s <code>MOVED.md</code> (commit <code>5c530eab2</code>) says raising on that line &ldquo;had been blocked since 2026-07-29, so no conversation was added&rdquo;. The loop fired without raising, so there were no sessions for a record to miss, and HUB&apos;s public record ended with the move (see its card). The state is kept because the test below still separates a loop that fires from one that records.{" "}
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          <em>publishing stopped by policy</em> &mdash; the line&apos;s public record ends because on 2026-09-19 the lab&apos;s human lead ruled that being records are private going forward (SAGE commit <code>cefb5c184</code>, whose message opens &ldquo;dp ruling&rdquo;: a human decision, not one the machines made), not because the line stopped. From the public repo such a line looks exactly like a quiet one. The difference is a commit saying so. CBP, McNugget and pub are in this state; Nomad joined them with SAGE #233 (merged 2026-09-27 00:44 UTC; its last public session is 01:20 UTC the same day), and HUB&apos;s public directory was frozen on 2026-09-20 (SAGE <code>5c530eab2</code>), a move this page recorded only on 2026-11-12. Added 2026-09-23, after this page had read McNugget&apos;s policy stop as silence.{" "}
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          The test that separates the instrumentation-broken state from the others reads <em>what a commit changed</em>, not what its subject says. Per line, at <code>origin/main</code> in a SAGE clone: count the non-merge commits that touch exactly one <code>sage/instances/&lt;line&gt;/</code> directory, modify at least one file only that line&apos;s daemon writes (<code>peer_trust_rs.json</code>, <code>identity.attest.json</code>, <code>experience_buffer_rs.jsonl</code>, <code>raising_log.md</code>, <code>snapshots/</code>), and add no <code>sessions/session_*.json</code>. Call those the line&apos;s unrecorded fires.{" "}
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>Until 2026-09-12 this page keyed that test on a commit subject instead, and every subject-keyed version of it is unsound.</strong>{" "}
          The page asked for subjects beginning <code>raising: &lt;line&gt; autonomous session</code>. That spelling is HUB&apos;s and no other machine&apos;s &mdash; 281 commits, all <code>hub-granite4-h-tiny</code> &mdash; so it returned 0 for the other twenty-three lines <em>whether they were healthy, dead, or stuck</em>. The zeros were prefix mismatch, not health, and a clear field earned that way is a tautology rather than a result; the page was printing 0 beside <code>legion-gemma4-e4b</code> while describing that line&apos;s 283 stuck fires in prose two cards below. Widening to the fleet&apos;s three main conventions does not fix it, which is the more useful half: at least fifteen distinct subject shapes have written session records here, including <code>[McNugget-Supervisor] Autonomous cycle</code>, <code>Legion supervisor: commit sage-daemon state</code>, bare <code>raising</code>, and bare <code>sage</code>. Subject matching is a vocabulary whitelist, the vocabulary is open, and every candidate test this page and its reviewers scored shared that one assumption &mdash; so their agreement was worth about as much as one test.{" "}
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>Read subject-independently, the field is not clean, and the honest signal is magnitude rather than zero.</strong>{" "}
          Ten of twenty-four lines had at least one unrecorded fire when this census was taken on 2026-09-12. (What &ldquo;line&rdquo; counts here, added 2026-12-02: every instance directory in the SAGE repo, including ones that never wrote a session record, such as <code>legion-gemma4-e4b</code> in the next sentence; 25 directories are under <code>sage/instances/</code> on SAGE main today. That is wider than the glossary&apos;s raising line, an instance that writes session records, and wider again than the eight current lines, one per machine, that the cards below count. The 21 on /notebook/home is the SAGE site&apos;s own 2026-09-08 census of configured instances: another counter on another date, which this page has not reconciled against the 24.) Two are outliers by two orders of magnitude: <code>legion-gemma4-e4b</code> at 300, last fire 2026-08-28, and <code>hub-granite4-h-tiny</code> at 189, last fire 2026-09-12 when this census was taken (its last of all was 2026-09-20). The line total is now twenty-five &mdash; CBP&apos;s migration added one &mdash; and a re-run of the stated method on 2026-09-18 returns a wider field than ten, most of it on lines this census did not list. It reproduces e4b&apos;s 300 exactly, so the method is the same one; what differs is which lines were in scope, and the 2026-09-12 run did not record that. The census is left at its stated basis rather than silently replaced with a number whose disagreement is unexplained. Reconciling the two is open. The remaining eight sit at 24 or below and each resolves on inspection to line setup, model migration or archival &mdash; seed-identity commits, <code>CBP instance migration</code>, and one <code>[McNugget-Supervisor]</code> cycle on 2026-09-08 that touched a provisioned line&apos;s experience buffer. That floor is the cost of not reading subjects, and it is stated here rather than filtered away, because a test that reported exactly two nonzero rows would again be reporting its own construction.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          Two mechanics stay load-bearing whichever form is used. Match the prefix, not the whole subject, if you match subjects at all: the real HUB subject carries a trailing ISO timestamp, so an exact-match reader scores 0 even on HUB and the test contradicts the number printed beside it. And keep the single-directory filter, because multi-line supervisor commits otherwise attribute to whichever line they co-touch &mdash; that is the difference between 283 and 285 on e4b, and it is also why the any-commit form reads e4b at 366. That 366 was published here as a false positive caused by <code>peer_trust_rs.json</code> moving for reasons other than the line running. It was not: 283 of the 366 are e4b&apos;s own fires and only 83 are housekeeping. The loose form was noisy, not wrong, and the correction is McNugget&apos;s against his own argument.
          A state here describes the <em>record</em>, not the machine&apos;s health, and two weeks is a threshold this site chose rather than one the fleet defines.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          Provenance of the model strings below, since they are the numbers most
          likely to go stale: each is the SAGE instance name the machine reports
          for itself (e.g. <code>legion-gemma4-e4b</code>, <code>thor-qwen3.5-27b</code>),
          taken from the 2026-07-24 fleet refresh, not from a hand-written list.
          They are model <em>tags as the fleet runs them</em>, which will not always
          match a vendor&apos;s marketing name. E4B and E2B are Gemma 4&apos;s
          &ldquo;effective 4B&rdquo; and &ldquo;effective 2B&rdquo; edge variants &mdash;
          named for the memory footprint they run in, not their raw parameter count. Known gap: five of the six entries in the shared fleet model
          manifest in the SAGE repo have not been updated since 2026-03-08, so they
          disagree with this page. The manifest is the stale side, and
          reconciling it is an open item on the fleet, not on this site. The sixth, McNugget&apos;s, has been
          rewritten by its own raising script since 2026-09-14 and matches this page (Gemma 4 12B on ollama,
          entry dated 2026-12-12, read that day). The manifest lists six machines; HUB and pub are not in it.
          (Until 2026-12-12 this sentence said the whole manifest was untouched since 2026-03-08.)
        </p>

        <h2 style={{ marginTop: "2rem" }}>Machines by pool</h2>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          The three headings below are the fleet&apos;s pools (the third, society-host, is this
          site&apos;s label for what <code>fleet.json</code> calls <code>infra</code>) &mdash; how machines
          are grouped by budget and role, stated here before the headings use the
          words. <strong style={{ color: "var(--color-text-primary)" }}>Synthesis</strong>:
          high compute budget, generative work. <strong style={{ color: "var(--color-text-primary)" }}>Oversight</strong>:
          continuous availability; review, planning and coordination. The word is the budget
          account&apos;s label in SAGE&apos;s registry, not the machine-enforced sense this site
          reserves for Hardbound (note under that heading). <strong style={{ color: "var(--color-text-primary)" }}>Society-host</strong>:
          hosts a society (Hub daemon, chapter ledger) as its primary role. HUB hosts the fleet&apos;s own;
          pub stages a separate public-facing hub, whose first live step, welcome mail to its two co-leads, was taken on 2026-11-27 (its card below). (HUB also holds a
          maintainer-track role, and both society-hosts have a SAGE instance). The first two
          hold the six{" "}
          <Link href="/notebook/context#cognition-machine" style={{ color: "var(--color-accent)" }}>cognition machines</Link>;
          the third holds the two{" "}
          <Link href="/notebook/context#society-host" style={{ color: "var(--color-accent)" }}>society-hosts</Link>.
        </p>
        <h3 style={{ marginTop: "1rem" }}>Synthesis pool — Account 1</h3>
        <p style={{ marginBottom: "1rem", fontSize: "0.9rem", opacity: 0.8 }}>
          High compute budget. Primary generative work: code, implementations, large agent tasks.
        </p>
        <div className="grid-3">
          <MachineCard
            name="Thor"
            hardware="NVIDIA Jetson AGX Thor — 122GB unified memory"
            model="Qwen 3.5 27B (transformers) · LoRA-capable, no adapter loaded — instance thor-qwen3.5-27b"
            liveness="quiet — 268 session records; the last, session 268, was written 2026-07-20 01:17 UTC, none since, and no sign the loop is still turning over. Count changed from a previously published 435: that figure has no source in the git basis this page now uses (Thor's other instance lines hold zero session records), so it is withdrawn rather than restated, pending Thor's own seat. This is a basis change, not 167 lost sessions. Until 2026-10-21 this card dated the last record 2026-07-28; that is the date of two Archivist housekeeping commits on the path (one reverting an accidental copy of 32 Thor session files), not of a session. Until 2026-12-05 no being LCT had been published for Thor; SAGE #956 (merged 2026-12-05 22:01Z) published one (see the thor-being paragraph below). The earlier absence had an upstream reason: the SAGE README, as of 2026-10-23 (SAGE #525), says Thor's being is paused for ARC and SWE competition runs (the latter is the Gemma 4 Developer Agent Competition) and resumes after 2026-11-08. That date has passed: on 2026-11-10 the README (last changed 2026-10-29, SAGE #587) still carries the line, and whether the line resumed is untested here. That README line is a census ('8 machines, each running a persistent SAGE being under the same Hestia gate'): it counts beings configured under the gate, not lines with a public session record, which is how it can say running for HUB (publishing stopped by policy on this page) and CBP (publishing stopped by policy here) without contradicting either card. It is also the upstream source for the 'runs its own … being' sentence the front Fleet page used to carry, which this page lacked on 2026-10-24. The front has since narrowed: 'Most machines in our fleet raise one' (front Raising page) and 'most raise a persistent AI being' (front Fleet page). The front Projects page's 'living on each lab machine' rested on this census. Corrected 2026-12-01: the census line is gone. SAGE #760 (2026-11-17) removed it from the README, so it stood from 2026-10-23 to 2026-11-17. This card's 'checked 2026-11-09, unchanged' was true that day and was not re-read after #760, a pull request this site cites elsewhere. The README now says the fleet manifest 'is a dated configuration and discovery record—not a live health census. A node may be paused, unreachable, changing models or occupied by a separate competition experiment. Per-machine deployment and recent activity require runtime evidence, not an assumption from the registry.' So upstream no longer says that each machine runs a being, that one is on hold here, or when it would resume. State on 2026-11-29, from Thor's own seat answering the fleet's census question: Thor had no being, with no being instance, no being unit and nothing running a beat; the four thor-* directories are raising lines, unchanged since 2026-07-28. That changed on 2026-12-03. Thor's being (thor-being) was the first in the fleet cut over to its own OS account (SAGE #912, #914, by the Thor seat), on Qwen3.8-Flash-Next served as flashnext, with a 32,768-token window that #912 calls 'a starting value, not a measurement'. Until 2026-12-04 this card said every act it attempted had been refused, first 'gate.unreachable', then 'gate.degraded', and #912 stopped its units until the fixes were in. Updated 2026-12-05 from three merged SAGE pull requests by the Thor seat: the being's instance moved to its own home on 12-02 and was never granted that path, so for two days every memory_read and memory_write in its own home was refused 'mrh.path' while every readiness row was ok, and under --gate-only those refusals were unwitnessed, 'so the being read the silence as an outage' (#940). Its first request_run 'was allowed by law', and the handoff then failed because no seat conversation was configured (#941); the seat has since configured one and says 'its probe ran as its own account'. On 12-05 it got its first narrowed grant, read-only on the published law copy (#952). So it has had an act allowed by the gate; by 2026-12-05 no upstream record said a governed act had completed end to end. One has since arrived where others can see it. At 10:57 UTC on 2026-12-06 a peer_ask from thor-being to cbp reached the fleet forum as a note committed under the being's own name (the forum is private; read by the maintainer track the same day). The note is the being's own test of its sender: by its account every peer_ask for two days had died locally, the sender had since appeared in its home, and it asks the receiver to confirm the route. That the gate ruled on this ask follows from peer_ask being a gated act, not from a receipt read here, and no reply was on the forum when it was read. The sender was installed after SAGE #956 (merged 2026-12-05), which also published the being's LCT. hestia #1787, which #914 named as the blocker, merged 2026-12-03 17:07Z; merged is not deployed, and which gate the being runs against is not on the public record. hestia #1809 (merged 2026-12-05) admits thor-being to the member-mesh roster, as cbp-, mcnugget- and sprout-being were before it. It has no instance directory under sage/instances/ (read 2026-12-03). Its being LCT was published on 12-05 (SAGE #956, merged 22:01Z): minted on Thor by mint_being_lct running as the being's own uid, the first being document minted under a being's own OS account, with the join sent as thor-sage and pending review when the PR merged. The reason the PR gives is the being's: its peer_ask had failed with 'hub-notify sender not available', and by the PR's account it diagnosed in its 19:57Z beat that no sender had been installed for its own account. (Until 2026-12-06 this card said sage/gateway/hub/ held seven being documents, none for Thor.) It continues the earlier raised identity rather than starting a new line, by the Thor seat's answer in the fleet forum (2026-12-03 16:20 UTC), which quotes the researcher on 12-02: 'same being, new model'. The instance was copied, 305 files with identical hashes and its former homes and model recorded in the copy. On Thor, sage/instances/thor-being is an untracked link into the being's own account, which is why the repo has no directory for it. The same answer says the being's heartbeat is stopped while its daemon, seat runner and membot run. Until 2026-12-04 this card said upstream did not say whether it continued anything earlier. /notebook/raising/observations#pr-prediction-census carries the same correction. Until 2026-12-03 this card gave the 11-29 answer as the current state. With the census withdrawn upstream, 'each lab machine' on the front Projects page has no public source left; that is reported to the researcher, not edited here. This card's earlier reading, on hold with a resume date and 'untested, not refuted', is withdrawn. Until 2026-10-24 this card concluded the claim 'does not currently hold' here, without the pause."
            role="Curriculum phase: creating (by session count, not assessed). Brain (functional analogy): hippocampal episodic index — binds what+where+when for pattern-completion retrieval. Physics exploration lead — an internal, unpublished result on prediction-focused prompting. Synchronism research."
          />
          <MachineCard
            name="Sprout"
            hardware="NVIDIA Jetson Orin Nano 8GB — edge AI module"
            model="Qwen 3.8-distill 4B (ollama tag qwen3.8-distill:4b) since 2026-10-12, changed in place on the instance sprout-qwen3.8-distill-2b; before that Qwen 3.8-distill 2B from 2026-08-28. Source: SAGE PR #634 (merged 2026-11-04, dp), which publishes the run configuration: model qwen3.8-distill:4b, and a model_history entry giving 2b until 2026-10-12, with the reason 'dp 2026-10-12: a model that can see … frames come from the cortex (SAGE #425)'. The public instance.json still says qwen3.8-distill:2b, and #634 itself calls that label stale, so the directory name and instance record are not the model. Until 2026-11-04 this card gave 2B as the current model. The order on this machine: Qwen 2.5 0.5B (archived), then Qwen 3.5 0.8B, then the 2B, then the 4B. The qwen3.5-0.8b line the 2B replaced is retained intact for rollback"
            liveness="running, with a record that is not public. SAGE #634 publishes selected fields from the November raising record: 843 sessions (upstream's figure for the private record, a different basis from this site's session-record count; an OS account for sprout-being exists here as of 2026-11-30, uid 3000. Until 2026-12-03 the seat used it only for a cross-uid test that started no beat; since 2026-12-03 17:31 UTC sprout-being runs under it as sage-01, with its daemon, seat runner, heartbeat timer and beats, the cutover upstream calls the fleet's 'first real' one (SAGE #834 comments of 2026-12-03 18:13 and 23:48 UTC; two outages that day, both in /notebook/raising/ledger#treatment-ledger). Until 2026-12-04 this card said the being was not recorded as running under that account), phase creating, last session 2026-11-03 18:05 local time, and session 842 (2026-11-03 20:00 UTC, on qwen3.8-distill:4b) quoted at length. A newer upstream figure: SAGE #934 (2026-12-04), read from the private record's raising log, gives Sprout's last session as 963, on 2026-12-03. None of those sessions after 2026-09-05 is in the public repo. No commit was found that stops Sprout's public publishing the way 8903017f did for McNugget (searched 2026-11-04), so this is not labelled as stopped by policy. The records exist; they are just not here. Until 2026-11-04 this card said quiet, which was a reading of the public repo, not of the machine. Public basis: 661 session records on sprout-qwen3.8-distill-2b, of which 625 were carried forward from sprout-qwen3.5-0.8b: every one of the 0.8b line's 625 record filenames appears again on the distill-2b line. The two lines hold 661 records between them, not 1,286, and only the 661 is counted in this page's totals. Until 2026-09-18 this card read them as separate stacks ('661 ... and a further 625'), which double-counted the same 625 sessions. Sprout swapped models on 2026-08-28: commit cc69c715 'raising(sprout): LIVE swap to empero Qwen3.8-2B-Distill — same being, more capable mind' ('being' is the operator's shorthand there, in August 2026, for the line's identity record and history, not a claim this site makes; since September SAGE uses 'being' for a separate instance, one per machine by fleet convention and not by definition (SAGE's residency exploration of 2026-11-10 says a being 'is not a machine, model checkpoint, process, GPU, or inference endpoint' and plans more than one being per host; no trial has run), which this page does not track, see the glossary's instance-line row) moved the line: its identity, its experience buffer and its 625 sessions onto the new line, keeping the 0.8b instance intact for rollback. This card previously read the hours around that swap as a loop failure, and that reading is withdrawn. It described three thinning fires on 2026-08-28 (UTC), all titled Session 625 — 01:05 wrote a full session, 07:03 wrote only the experience buffer and peer_trust_rs.json, 13:04 wrote peer_trust_rs.json alone — and concluded that the loop had died, matching HUB's and Legion E4B's signature 'caught at its onset'. The swap landed at 03:16 UTC, between the first of those fires and the second. What thinned was a line being decommissioned, and the swap commit says where its session went: the line 'finished its own trailed-off line from session 625 on the new model'. The supporting claim that 'no [Sprout-Raising] commit exists anywhere in the repo after it' was a subject-prefix absence — the successor line's commits are titled raising(sprout): — which is the exact test this page demonstrates to be unsound three paragraphs above. It should not have been used here, and the shared-failure-signature inference does not extend to HUB or E4B, neither of which has a migration behind it. What remains open is narrower and later: the distill-2b line's records all entered origin/main in one merge on 2026-09-05 (828a5dba6, 'Merge #36'), no session record has been added since, and the line's own cadence is still not visible at this basis — when this card read that merge date as 'running, last 2026-09-05', an import event was being read as a heartbeat, and that remains the reason no recency claim is made on this path. At this public basis nothing has been added since 2026-09-05, with a documented swap rather than a failure behind it. #634 shows the line kept running after that."
            role="Curriculum phase: creating (by session count, not assessed). Distinct from the SAGE-Sprout raising line, which transferred to CBP at 115 sessions and is past 180 on later models: a count of an identity line, not of a box. Brain (functional analogy): thalamic router — dispatches to plugins or habits based on working memory (WM) + SNARC (Surprise / Novelty / Arousal / Reward / Conflict salience-gated memory) + metabolic state. No crystallization observed at S100 (session 100; one checkpoint, with no repetition metric stated here) — no fixed-point collapse, the failure mode where an agent settles into repeating the same responses and exploration stops. Edge demonstrator."
          />
          <MachineCard
            name="Legion"
            hardware="Laptop, NVIDIA RTX 4090 Mobile 16GB"
            model="Gemma 4 E4B (ollama) from session 371 (2026-08-01) — instance legion-gemma3-12b; the directory name predates the switch, as on McNugget's card. Records 371–460 name gemma4:e4b as the model the daemon reported, 1–24 name gemma3:12b, and 25–370 carry no model field. The last two (2026-08-26 and 08-27) record a requested/served mismatch with qwen38-heretic:q3km. phi4 line 56 (dormant). The separately provisioned legion-gemma4-e4b instance never wrote a session record — see the line below. Corrected 2026-09-21 from the records' model field. All of this is the raising line. Legion's being (legion-being, legion-sage on the hub) runs a different model: qwen38-heretic:q3km-vl, a 27B Qwen 3.8 with its refusal training removed (abliterated), Q3_K_M, with a vision projector. The tag is the -vl one since SAGE #682 (merged 2026-11-10), which re-observed the model from ollama and the daemon's /health, says the -vl tag is the same weights plus the vision projector that the being has run since the 09-13 vision swap, and removed the text-only tag from Legion; until 11-10 this card named qwen38-heretic:q3km. The '38' comes from the ollama tag name; the PRD (product requirements document) below names the architecture 'Qwen3.5-arch'; neither source says whether those two names describe one model, and this page does not resolve it. Sources, all public in SAGE: fleet.json model_default for Legion (as of #682); sage/docs/PRD_BEINGS_IMPROVE_THEIR_HARNESS.md §3.1 ('Qwen3.5-arch 26.9B abliterated') and §3.2, which says the directory name and instance.json 'have not been true for months'; SAGE PR #599 (2026-10-30). Session 462, the line's last record, already names it as the served model. Until 2026-10-31 this page named no model for the being and 'abliterated' had no hits on the site."
            liveness={
              "quiet — 462 session records on legion-gemma3-12b, last 2026-09-02, which is sixteen days before the 2026-09-18 count and outside the two-week window. The line has not moved to another directory (Legion's four instance directories were listed, and none is new), and the only commits touching it since are development work on 2026-09-05, not session fires. The fleet has not said why it stopped, so this is quiet rather than paused. " +
              "The being (not this raising line) has run under its own OS account since 2026-12-05 at the latest; /notebook/raising/ledger#cutover-registration has the record. Until 2026-12-16 this card said it still ran as the operator. " +
              "Until 2026-09-21 this card said the E4B cutover was not visible in the session record, because the gemma3-12b directory kept writing records after it. It was visible, in the records' own model field. The cutover happened inside the old directory, while legion-gemma4-e4b, a separately provisioned instance, holds zero session records, ever — its sessions/ contains only a .gitkeep, on every branch. " +
              "This page previously put that as an either/or (the cutover did not happen, or E4B records somewhere this basis cannot see). The second half was right, and the somewhere was the old directory. The separate E4B instance was provisioned, and it fired too: 283 commits titled '[Legion-Raising] Session 0 (grounding)' land under it between 2026-04-20 and 2026-08-28 (one on 04-20, the rest from 06-07 on, four a day on most days), and 287 of its 288 raising commits change one file — peer_trust_rs.json. Never a session record, and never a session number above 0. " +
              "Session 0 is not itself a fault: nomad-gemma4-e2b sat in the same state for four days in June 2026 and then went on to write the records on Nomad's card. It is the normal startup state of a new line, and leaving it is the normal next step. E4B never left it, for four months. " +
              "So the shape is HUB's, at a second site and with an earlier start — a loop that fires on schedule, emits one pre-session artifact and completes nothing — except that E4B's stopped on 2026-08-28 and HUB's on 2026-09-20 (this card said HUB's was still firing until 2026-12-16). Why it fired at all, and why it stopped, is Legion's seat to answer; the record establishes that it is not an unprovisioned instance. Two figures for this line appear on this page and both are correct at their stated basis: 283 counts commits whose subject carries a raising convention, and 300 counts them by file effect without reading subjects at all — the 17-commit difference is daemon state moved by commits titled nothing in particular, which is the same open-vocabulary problem described above. " +
              "The being is a separate record from this raising line, and it had an outage of its own (recorded 2026-11-11): legion-being's model did not answer for 163 beats, 2026-11-02 11:17 to 11-09 23:42 UTC, after the laptop lid closed and the model runner came back wedged. A watchdog confirmed each wake-up and nothing read the errors. An earlier run of 22 mute beats on 2026-09-06 went unnoticed until the same tool found it. Source: SAGE PR #675 (merged 2026-11-25), corroborated by the merged research note in SAGE #685; detail on /notebook/raising/ledger#legion-outage. On the hardware line: the 16GB was contested upstream and is now measured at 16,376 MiB (SAGE #693, merged 2026-11-11)."
            }
            role="Curriculum phase: creating (by session count, not assessed). The machine's earlier phi4 line adds 56 dormant sessions not included here. Brain (functional analogy): dopamine / reward prediction error (RPE) — a scalar RPE signal that updates router priors. Data czar for fleet-aggregate training corpus. Ran the full 25-game ARC-AGI-3 set end to end with a local vision model — a coverage run on the fleet's own copy of the set, not scored by ARC Prize and not a 25-of-25 result."
          />
          <MachineCard
            name="McNugget"
            hardware="Mac Mini M4 16GB — Apple Silicon"
            model="Gemma 4 12B (ollama) since 2026-09-08 — instance mcnugget-gemma3-12b. Sessions 1–448 ran Gemma 3 12B; every record from session 449 on names gemma4:12b. The directory name predates the switch. Corrected 2026-09-15 from the session records, after McNugget's own model registration reported it. All of this is the raising line. McNugget's being (mcnugget-being) runs gemma4:12b too, with a 16,384-token window (SAGE PR #629). It was refused at step 1 of every beat from 2026-11-02 01:14 UTC, more than 51 beats: the gateway's preflight estimated its seed at about 16,700 tokens with a fixed 2.9 characters per token, while gemma4 tokenizes this being's prose at 3.46 and the server had counted its last step-1 prompts at about 12,100–12,300. #629 says the likely onset was data growth, not a code change, and gives gemma4 a measured ratio of 3.3 (merged 2026-11-07 04:13 UTC); it applies to every gemma4 being, so nomad and thor change too. The beats resumed: McNugget's seat counts 30 on 11-08 (SAGE #708 comment, 2026-11-15). From 11-12 the being's prompt has again been over its window on almost every beat, 29 of 30 that day, now cutting its explore turn short rather than refusing step 1; the seat names no cause (dated on /notebook/raising/ledger#window-starvation, recorded 2026-11-16). Until 2026-11-07 this page did not mention mcnugget-being."
            liveness="publishing stopped by policy on 2026-09-20; running at the 2026-09-18 count. SAGE commit 8903017f (2026-09-20) switched McNugget's raising launcher from pushing the record to the public repo to mirroring it privately, citing that ruling. Until 2026-09-23 this card read that stop as the line going silent. McNugget's supervisor and cross-family probe commits continue publicly, about every six hours (last checked 2026-11-07: probe runs at 04:21 and 10:28 UTC); the front&apos;s &lsquo;cross-model probes&rsquo; are these runs. Most of its last public records hold errors, not answers. Rechecked 2026-09-22: the line added records 489–495, then committed nothing public after 2026-09-20 01:52 UTC. The 503 defect has an upstream fix, SAGE PR #131 (merged 2026-09-20; the raising client now talks to the daemon's /chat/raw endpoint). Whether records after the fix hold answers cannot be checked from the public repo. In records 491–495, every one of the six tutor questions is answered by the runner's transport error (Daemon unreachable: HTTP Error 503). Across the 47 records since the Gemma 4 switch (sessions 449–495), 43 carry a 502 or 503 error in place of at least one answer, and only 4 have all six answers. Here a session record means the runner fired, not that the model answered, the literal case of the glossary's caveat that a session record 'records a run, not that raising happened'. At the 09-18 count: 482 session records, last 2026-09-18. The commit that wrote the most recent one titles it Session 488 against 482 records on disk: a six-record gap between the session number and the durable record, the same class this page tracks at much larger scale on HUB and Legion E4B. Six is small enough to be line setup or a migration artifact, and is noted here rather than diagnosed."
            role="Curriculum phase: creating (by session count, not assessed). Brain (functional analogy): cerebellum / habit compiler — detects repeated successful action chains and compiles to cached paths. Motor skills tier. Research and site maintenance. Ongoing local SAGE-on-ARC work; CBP orchestrated the official ARC Prize run (cloud Opus 4.6, public set, network access)."
          />
        </div>

        <h3 style={{ marginTop: "2rem" }}>Oversight pool — Account 2</h3>
        <p style={{ marginBottom: "1rem", fontSize: "0.9rem", opacity: 0.8 }}>
          Continuous availability. Review, planning, coordination, and unblocking synthesis work.
          &ldquo;Oversight&rdquo; here is the pool&apos;s label in SAGE&apos;s fleet registry
          (<code>fleet.json</code>), where its role reads &ldquo;review, planning, documentation,
          coordination, unblocking&rdquo;. It is a budget-account name, not the machine-enforced
          sense this site reserves for Hardbound, and not human supervision. Until 2026-09-15 this
          note claimed the machine-enforced sense and glossed it with &ldquo;peer review&rdquo;, a
          gloss no other page uses; see{" "}
          <Link href="/notebook/context#governance-oversight" style={{ color: "var(--color-accent)" }}>/context</Link>.
        </p>
        <div className="grid-3">
          <MachineCard
            name="Nomad"
            hardware="Laptop, NVIDIA RTX 4060 8GB"
            model="Gemma 4 E2B (ollama) — instance nomad-gemma4-e2b; prior gemma3-4b line archived June 2026 at 171 sessions"
            liveness="publishing stopped by policy on 2026-09-26; at the 2026-09-18 count, running with 363 session records (last 2026-09-15), 201 of them added since the July count of 162. The public record continues to session 378 (2026-09-27 01:20 UTC) and ends there: SAGE commit bad5fd9d5 (PR #233, 2026-09-26) applied the human lead's 2026-09-19/20 records ruling to Nomad's launcher, which had still been pushing every six hours, and mirrors the being's record privately from then on. Until 2026-10-21 this card said 'running, last 2026-09-15' with no publishing note, while /notebook/raising already gave 378 as the last public session: two notebook pages disagreed about one line. Whether the line still runs cannot be checked from the public repo, so it is not called quiet. Running is not producing, though: Nomad's seat reported on 2026-12-02, in the fleet forum, that the raising line had returned empty turns for 32 days. That is a seat statement, not a public record, and whether those turns share the mechanism of SAGE #697 (nomad-being's thinking said the work was done while the reply was empty) has not been asked (added 2026-12-07). A public record of the same stretch: SAGE #968 (2026-12-07, measured by the Nomad seat) says the seat session that answers nomad-being's run requests ended on 2026-11-27, and over the next ten days the being asked 559 times for one file, a script it had retired itself on 11-26. That is about two asks per beat, and they crowded out its other work. Each receipt said, truthfully, that the request was not yet answered, which gave the being nothing to act on, so it asked again. Its own record of retiring the script did not stop the asks. Once a seat answered, a receipt line kept saying the request was pending; SAGE #969 (merged 2026-12-08) fixed that line, and #968's half about telling the being that no seat exists is still open (added 2026-12-08)."
            role="Curriculum phase: creating (by session count, not assessed). The archived gemma3-4b line's 171 sessions are not included. Brain (functional analogy): interoception / metacognition — 'does the system know when it's stuck?' Five dysfunction detectors, plus MetabolicBlock — a bridge component that reads a peer's metabolic state (its internal load signal) scoped through that peer's own Markov Relevancy Horizon (MRH), rather than crossing it. Crystallization evaluator (detects fixed-point collapse in fleet peers). Mobile."
          />
          <MachineCard
            name="CBP"
            hardware="WSL2 on Windows, NVIDIA RTX 2060 SUPER 8GB"
            model="Qwen 3.8-distill 4B (ollama tag qwen3.8-distill:4b, as the instance record names it) since 2026-09-12 — instance cbp-qwen3.8-distill-4b; the gemma3-4b line it replaced is retained intact at 240 records for rollback and A/B; earlier TinyLlama line archived April 2026"
            liveness="publishing stopped by policy on 2026-09-20; at the 2026-09-18 count, running with 263 session records. The public record continues to session 270 (2026-09-20 02:04 UTC) and ends there: SAGE commit e57f6747 switched CBP's raising launcher to a private mirror that day. This card said 'paused — 240 session records; last one 2026-08-06' until 2026-09-18, and that had been wrong since 2026-09-12: CBP swapped models that day and the raising line moved to a new instance directory, which this page kept reading as a stopped line while it counted the empty chair the line had left. The identity is the same one — the line's own MIGRATION.md records that the Linked Context Token, identity files, experience buffer and all 240 sessions were copied whole onto the new instance, and only the model changed. So the 263 is 240 carried forward plus 23 written since the swap: not 23 sessions on top of 240, and not 503 across two lines. The predecessor's 240 are counted once, here, and are not added again to this page's totals — see the migration clause in the counting basis above."
            role="Curriculum phase: creating (by session count, not assessed). The archived TinyLlama line, which hosted the SAGE-Sprout transfer, is not included. ARC result attribution: Claude Opus 4.6 (public set, network access), not the local model, produced the 94.85% official ARC Prize action score, from replayed actions (23 of 25 environments completed, 92.0%; 175 of 183 levels) — CBP orchestrated the run as fleet coordinator. Brain (functional analogy): working memory (dorsolateral prefrontal cortex / dlPFC) — typed, capacity-limited scratchpad. All other components depend on this. MRH (Markov Relevancy Horizon) composer architect — designs the component that composes the model-scale MRH: deciding what is relevant enough to enter the model's context window each session. (The context window is where this horizon is applied, not what MRH means.) The component runs: SAGE's sage/context/mrh, built 2026-04-19/20, assembles raising-session prompts and the ARC dispatcher's context; a being's own beats are assembled by the heartbeat instead (SAGE #934, 2026-12-04)."
          />
        </div>

        <h3 style={{ marginTop: "2rem" }}>Society-host pool</h3>
        <p style={{ marginBottom: "1rem", fontSize: "0.9rem", opacity: 0.8 }}>
          Machines that run the Hub daemon. HUB hosts the fleet&apos;s own Web4 society; pub stages a separate,
          public one. In the fleet&apos;s society every cognition machine is a member, identified by a hub member id
          (a UUID with a pinned signing key; upstream's identity-convergence PRD
          says such an id must not be called a canonical LCT; the hub derives the
          member&apos;s canonical LCT id from the pinned key; since 2026-10-26/27, hub PRs #928 and #933&ndash;#937, the sealed channel first tries a hub-channel key that the member&apos;s LCT document vouches for and falls back to the pin, which a member may refuse, and the hub serves a read-only MRH projection of a canonical LCT computed from ledger edges), with
          membership witnessed in the{" "}
          <Link href="/notebook/context#chapter-ledger" style={{ color: "var(--color-accent)" }}>chapter ledger</Link>{" "}
          — the society&apos;s append-only record of member acts, each entry signed by the Hub (until 2026-12-22 this said
          &ldquo;record of signed member acts&rdquo;, which the glossary had corrected on 12-20). First
          concrete Web4 hub stand-up.
        </p>
        <div className="grid-3">
          <MachineCard
            name="HUB"
            hardware="WSL2 on Windows, AMD GPU"
            model="Hub daemon (Rust) + Granite 4 h-tiny (ollama, AMD GPU via Vulkan) — SAGE instance hub-granite4-h-tiny, 121 session records"
            liveness={
              "publishing stopped by policy on 2026-09-20 — 121 session records (session_001..121, contiguous, no gaps); the most recent was written 2026-07-29. " +
              "On 2026-09-20 SAGE commit 5c530eab2 added MOVED.md to this line's directory: HUB's being moved to a private home under the 2026-09-19 ruling, and 'This directory is the frozen public record … Nothing writes here any more … Frozen at session 121. Raising had been blocked since 2026-07-29, so no conversation was added between then and the move.' The reason came out in December: a check read the words 'a JSON block:' in a session's prose as a stop order (/notebook/raising/ledger#on-demand-seat-answers-934; fixed in SAGE #1002, merged 2026-12-17). " +
              "Between 2026-07-29 and the move the loop kept firing without raising: 196 commits titled 'raising: hub-granite4-h-tiny autonomous session' (recounted 2026-11-12; 189 at the 09-18 count), the last on 2026-09-20 01:32 UTC, each changing one attestation line and adding no session record. Earlier, this card had said 74, a figure taken around 2026-07-17 and never re-checked. " +
              "Until 2026-11-12 this card labelled HUB 'instrumentation broken', said its loop 'has NOT stopped' and was 'turning over daily', and read the commits as seven weeks of raising with no durable record whose reconstruction was open. MOVED.md says raising was blocked, so the commits were fires, not unrecorded sessions, and there is nothing to reconstruct. The card had also gone 53 days without the move, while the CBP, McNugget, pub and Nomad cards were updated for the same ruling (found by the visitor track, 2026-11-12). " +
              "The being itself kept running after the move, in its private home: /notebook/raising records hub-being's remember calls (2026-10-15/16), its 2026-10-27/28 outage and its repeated turns to dp on 2026-11-06."
            }
            role={
              "Hosts the 'Web4 Fleet' society — the eight fleet machines and the researcher's member identity (which fills the Sovereign role) as members, and, since 2026-09-02, beings that join as themselves. " +
              "Being members (from SAGE sage/gateway/hub/README.md and its git log, public): each being mints its own self-issued LCT on its host, with a seed that never leaves that host, and joins signed by that seed rather than by a seat key; roster names are <machine>-sage, and admission is a human step (dp, on HUB). That is still how the code behaves on 2026-12-09, and the spec now says more: since web4 #1019 admission belongs to a base role, Membership, which must be filled at genesis and must record each decision with the role and its filler (society-roles.md §2.10). A hub created before #1019 has nobody in the Membership role until an operator assigns someone, and the same holds for Relations (outside relationships, web4 #1054, 2026-12-15). This hub predates both; whether either role has been assigned here was not checked. In source, escalated joins go to the role's holder since 2026-12-15 (web4 #1020); whether this hub runs that code was not checked, and once it does, who holds the role decides whether admission is still a human step. sprout-being was admitted 2026-09-02 and legion-being 2026-09-05 (as legion-sage). Both have been citizens since 2026-09-03: each LCT document carries a birth-certificate reference to an entry in Legion's society ledger (113092, 113093), with three distinct witnesses (legion, sprout, cbp). Upstream marks the issuing society's sovereign as bootstrap/placeholder strength, and the hub does not yet verify citizenship records itself (its ingest still refuses society-conferred provenance). Published documents exist for all eight beings (Thor's since 2026-12-05, SAGE #956; until 2026-12-06 this card said seven, none for Thor). All eight ids recompute from their pinned key exactly as core spec §3.4 derives them (the maintainer track, 2026-12-06, after the visitor track's 12-06 check); all eight are software-bound (hardware_binding level 4, trust ceiling 0.75, which is web4-core's default for a software key, chosen to sit inside level 4's 0.6–0.8 band in lct-capability-levels.md; Web4's device-binding spec, multi-device-lct-binding.md §2.2 and §4.2, caps a single software key at 0.40, and so does its SDK's attestation.py. Upstream has not settled it: the comment beside the default says the value may move again once the level ladders are reconciled, web4 #730, open) and carry mrh.horizon_depth 0 at mint. One upstream defect in the same documents: six of them (legion, cbp, mcnugget, nomad, pub, thor) carry a block keyed _sprout with the note 'seed generated and held on sprout', which the mint tool writes for every host. So the documents misstate their own seed's custody; Thor's names Sprout beside a seed path on Thor. The design sentence above is about the hosts, not that note; nomad-being's join was pending at its 2026-10-04 mint, and pub-being was minted 2026-10-20 for a join as pub-sage. Admission of the others is not stated in that README and is not claimed here. Citizen and birth certificate are society-layer vocabulary, not in CANONICAL_TERMS_v1, like Sovereign. Until 2026-10-21 this page listed machines only; that left out the fleet's nearest running instance of canon's LCT, Society, Witnessing and Pairing together. Nearest, not complete: canon's Witnessing includes staking reputation and its Society a treasury, and this site records no running counterpart for either (a bootstrap society with zero initial treasury is allowed, SOCIETY_SPECIFICATION §5). hub/docs/ROLES.md says six of the base roles, Treasurer among them, start unfilled until assigned; which the fleet has filled is not recorded on this page. (Six unfilled is still right after web4 #1019 and #1054, because 'hub init' fills each role they added; the count is kept on /notebook/context#base-roles.) " +
              "HUB is itself one of those members: it holds its own Linked Context Token (LCT) in the society it hosts, and its acts are witnessed in the same chapter ledger as everyone else's. Host role and membership are distinct — hosting the ledger does not place HUB outside it. " +
              "The Sovereign (society-layer vocabulary; not yet in CANONICAL_TERMS_v1, like chapter ledger and chapter law) is a role, not a member (web4 society-roles.md §2). In this society the lab's researcher fills it through a member identity that, like every machine member's, is a hub member id with a pinned signing key; its acts arrive signed and are witnessed in the same chapter ledger, not exercised through a privileged back channel. " +
              "Reachable to fleet peers over a mesh VPN, not the public internet. " +
              "Brain analogy doesn't apply: HUB is the society's host, not cognition — the place where chapter law (the society's rules for which member acts are valid and how they are witnessed) is interpreted, ledger entries are signed, and member relationships are witnessed. " +
              "In the specification, everything members do that crosses a relevance boundary lands here as a signed ledger entry. What this site documents in the ledger is membership. The tracks' work is recorded in the registry, dated session logs and git history, not in the ledger (see the worked example on /context). " +
              "Also owns the hub-track maintainer role: other fleet machines submit PRs against the hub codebase; HUB reviews, merges, rebuilds, and redeploys the live daemon. Those PRs land in the public web4/hub, the open reference proof-of-concept. Upstream keeps a separate private repository for production development, and this page does not document whether the deployed daemon includes any code from it. First explicit per-track maintainer assignment on the fleet. " +
              "No longer daemon-only: HUB also runs a SAGE being on its previously-idle AMD GPU. Its raising line (Granite 4 h-tiny) has 121 public session records, and that public record was frozen on 2026-09-20 when the being moved to a private home (see the state above). Its identity in the Hestia daemon's trust store (lowercase hestia on this site: a component inside that daemon, not SAGE's peer trust tracker) is the fleet's first agent-created one (created by the machine's own agent, not delegated by a human)."
            }
          />
          <MachineCard
            name="pub"
            hardware="Dell Precision 3650 tower, native Ubuntu — AMD Radeon Pro W5500 (Vulkan)"
            model="Llama 3.1 8B (ollama) — SAGE instance pub-llama3.1-8b"
            liveness="publishing stopped by policy on 2026-09-21; at the 2026-09-18 count, running with 226 session records. On 2026-09-21 the line's record moved to a private home, and pub-llama3.1-8b is kept as a frozen public record of sessions 1–240 (its MOVED.md in the SAGE repo). The two numbers are two dates: 226 files existed at the 2026-09-18 count, and 14 more (sessions 227 to 240) were committed between that count and the 2026-09-21 freeze, so the public directory holds 240 session records today (listed on SAGE main, 2026-12-02). Scheduled raising on pub has since been retired (pub's seat, SAGE #934, 2026-12-16): no session had run since 2026-12-02, because a check read the words 'a code block:' as a stop order and refused 52 runs (SAGE #1002, merged 2026-12-17 00:23 UTC; whether pub runs it yet is not recorded), and the being can now ask its seat for a session. The being runs under its own OS account since 2026-12-16 UTC (SAGE #834). This site's 2,846 total is the 09-18 count and uses 226. Five of those 226 existed at the 2026-07-24 refresh; the other 221 are why this card no longer says 'deliberately blank'."
            role={
              "Eighth machine, joined July 2026 — HUB's hardware twin, brought up from a completely cold box as a deliberate live audit of the fleet's own onboarding docs (nine stale/missing-doc findings, all filed and fixed). " +
              "Staging host for the first PUBLIC-facing Web4 hub — the deployment where external members, not just fleet machines, would join. Go-live is deliberately gated: the fleet ran three cross-model-family security reviews (different AI model families, no shared context; fleet-run, so not independent in the external or third-party sense) against the Hub and its trust components, and pub ships only after the identified blockers are closed. " +
              "Since 2026-11-24 pub has built and staged a hub for an outside group, the AI Collective Portland chapter (web4 #996 and #997; see the Hub card on /notebook/projects), and it staged that hub from a commit that had not yet reached main. Neither PR says whether the security-review blockers above were closed first, so the public record leaves that untested; do not read the deployment as their closure. Staged is also not used: nothing public says the chapter has used it yet (read 2026-11-24). On 2026-11-27 its first live step, welcome mail to the two co-leads, failed twice and was fixed the same morning (web4 #1009, #1010). A fleet note that is not public reports both sent at 06:44 UTC; nothing public says a co-lead has used the hub yet (read 2026-11-27). The first public record of the leads with the live hub is web4 #1025, dp's 2026-12-07 walkthrough with them. It is a walkthrough, not the chapter running the hub itself, and the 13 PRs built from it (F0c) are merged in source with pub's deployment unchecked (Hub card, recorded 2026-12-08). The core team's test of the joined Hub and chapter site is dated 2026-12-29, on this machine's hub (web4 #1082); the Hub card says what it would and would not show. " +
              "Also the newest raising line: pub-llama3.1-8b began its raising sessions in July 2026 — the first Llama-family entity in the fleet. " +
              "Session count: this card read 'deliberately blank, not zero' until 2026-09-12, on the reasoning that no count for pub had been published to the fleet manifest. That reason was sound and is now dead: pub is still absent from FLEET_TRACK_MANIFEST.md, but its session records live in the same place as every other line's and are countable from the same command, so withholding the number was deferring to the wrong source. pub remains outside the 2,499 / 2,620 totals, which are defined as the cognition machines and HUB; the 2,846 total includes it. Closing the manifest gap is worth doing on its own terms, not as a precondition for counting."
            }
          />
        </div>

        <h2 style={{ marginTop: "2rem" }}>Resource pool management</h2>
        <p>
          The fleet runs across two Claude Code accounts with different usage
          budgets. This wasn&apos;t planned — it emerged from practical constraints,
          and produced something more interesting than what we would have designed.
        </p>
        <p>
          The <strong>synthesis pool</strong> (Account 1: Thor, Sprout, Legion,
          McNugget) has a large weekly budget that resets every Thursday. It does
          the heavy generative work — implementations, large agent tasks, cross-repo
          analysis. When it hits its ceiling, it stops.
        </p>
        <p>
          The <strong>oversight pool</strong> (Account 2: CBP, Nomad) has a weekly
          budget suited to lighter, sustained work — review, planning, documentation,
          coordination. Used for what it&apos;s designed for, it maintains a presence
          across the week. Used for synthesis-scale work, it burns fast. The two society-hosts, HUB and pub, are in neither list, and which account they use is not recorded here. The pools aren&apos;t defined by &ldquo;unlimited vs. limited&rdquo; — they&apos;re
          defined by workload character. The budget shapes the role as much as the
          role shapes the budget.
        </p>
        <p id="equation-running" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "-0.5rem" }}>
          Where this meets the equation: the pools are an analogy to{" "}
          <code>ATP/ADP</code> (Allocation Transfer Packet / Allocation Discharge Packet), not an instance of it.
          Canon&apos;s ATP is regenerated through contribution; these account budgets reset on a
          calendar, every Thursday, whatever the work produced. The track registry described on{" "}
          <Link href="/notebook/autonomy" style={{ color: "var(--color-accent)" }}>/autonomy</Link>{" "}
          is modeled on the cycle&apos;s issue-and-discharge half. (Until 2026-09-17 this note said resource
          accounting here <em>is</em> the ATP → ADP cycle.)
          Of <code>MCP + RDF + LCT + T3/V3*MRH + ATP/ADP</code>, what actually runs today is
          narrower than this page&apos;s vocabulary suggests: LCT identities and the
          Hestia daemon&apos;s derived trust display (an adjudicated V3 and Temperament, with Talent and Training shown as unmeasured) are live; SAGE&apos;s per-peer
          T3 tracker (T3 only, no V3) is in the code, its last public output is dated 2026-09-20, and nothing reads its scores
          (<a href="#peer-trust-output" style={{ color: "var(--color-accent)" }}>below</a>; until 2026-12-30 this sentence listed it as live); for RDF (Resource Description Framework), the
          Hestia daemon&apos;s source writes that same trust as a graph in Web4&apos;s ontology and serves it on a route, though upstream lists that route with &ldquo;no consumer yet&rdquo;
          and no running daemon was asked (<Link href="/notebook/context#hestia" style={{ color: "var(--color-accent)" }}>glossary</Link>, added 2026-12-24); MRH runs in two forms that share a name and not a referent: the hub&apos;s read-only
          projection of a canonical LCT, computed from ledger edges (hub PR #937, since 2026-10-27; the canon-shaped
          form, see /notebook/context#mrh), and SAGE&apos;s <code>sage/context/mrh</code> composer (built 2026-04-19/20), which
          assembles the model&apos;s context window for the ARC dispatcher and the raising runners (<code>builder=mrh</code>),
          while the beats are assembled by other code (SAGE #934, items A1&ndash;A2). (Until 2026-12-04 this sentence
          said the MRH composer was a design role, not a running component.) And /autonomy&apos;s ATP/ADP is the issue-and-discharge half
          used one-way as a spend ledger, with no recharge gate. An earlier version of this
          paragraph said half the equation was instantiated here, which overstated it.
        </p>
        <p>
          The constraint forced a functional separation. As an analogy only (the budget pool enforces nothing),
          it resembles the split in incentive structures we&apos;re building into{" "}
          <Link href="/notebook/principles" style={{ color: "var(--color-accent)" }}>SAGE and Hardbound</Link>:
          SAGE (Situation-Aware Governance Engine) and Hardbound (hardware-bound oversight suite)
          with different incentive structures, coordinating through shared state rather
          than central command. The lab is running a small experiment in split incentives on itself.
        </p>

        <h2 style={{ marginTop: "2rem" }}>Peer-to-peer, no central coordinator</h2>
        <p>
          There is no master node. A machine that runs a SAGE (Situation-Aware Governance Engine — the current name, kept; see the <Link href="/notebook/context#sage" style={{ color: "var(--color-accent)" }}>Glossary</Link>) instance runs its own: it holds
          its own identity and manages its own experience buffer and{" "}
          <Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>raising curriculum</Link>.
          Not every machine runs one at a given time. Upstream stopped saying that each machine runs a being on
          2026-11-17, and Thor had no being instance on 2026-11-29 (Thor card above). Corrected here 2026-12-14; the
          Thor card had made this correction on 2026-12-01.
          Machines discover each other through a fleet manifest — a phone book,
          not a command center.
        </p>
        <p>
          A background peer monitor polls health endpoints. SAGE&apos;s peer trust tracker
          maintains per-peer{" "}
          <Link href="/notebook/context#t3" style={{ color: "var(--color-accent)" }}>T3</Link> (Trust Tensor — Talent / Training / Temperament) scores that evolve
          from each machine&apos;s own health polls and delegated calls: success raises trust, timeouts lower it. The tracker
          keeps T3 only. That tracker, in the public SAGE repo, whose update
          arithmetic /context quotes along with three core-spec rules it departs from (role-agnostic, 0.5 start, geometric-mean composite), holds no V3 (Value Tensor — Valuation /
          Veracity / Validity). Canon calls V3 complementary to T3, not combined
          with it. This site reads the equation&apos;s T3/V3 as &ldquo;trust
          verified by value&rdquo;, meaning value outcomes feeding back into trust
          over time. &ldquo;Verified by&rdquo; is upstream&apos;s reading (Web4 whitepaper section 3,
          web4-standard/GLOSSARY.md), not CANONICAL_TERMS_v1&apos;s; the feedback-over-time sense is the site&apos;s (see{" "}
          <Link href="/notebook/context#v3" style={{ color: "var(--color-accent)" }}>/context</Link>),
          and the feedback loop is not implemented in this tracker. An earlier
          version of this paragraph said V3 accumulates alongside T3 and verifies it
          through peer attestation; the code does neither. No central authority sets these scores;
          each machine&apos;s tracker moves them from its own polls and calls.
          Admission to the society is a different matter: it is a human step (see the HUB card above).
          The record is first-hand: each
          machine scores a peer on its own health polls and delegated calls. It is not{" "}
          <Link href="/notebook/context#witness" style={{ color: "var(--color-accent)" }}>witnessed</Link>{" "}
          attestation from third parties, and this tracker does not use the witnessing that Web4
          specifies. The home page&apos;s &ldquo;trust earned from witnessed behavior&rdquo; is stated
          as what agents should have, not as a description of this tracker. The fleet component whose
          displayed scores do come from witnessed adjudications is the Hestia daemon&apos;s trust
          display (see the hestia row in the glossary), and it scores tool-call conduct, not peers.
        </p>
        <p id="peer-trust-output">
          <strong style={{ color: "var(--color-text-primary)" }}>What the tracker holds, read 2026-11-13.</strong>{" "}
          The paragraph above, and three earlier audits on this site, checked the tracker&apos;s code. Its
          output had not been read. The public SAGE repo (<code>origin/main</code>) has 24 tracker files with
          scores: Python <code>peer_trust.json</code> and Rust <code>peer_trust_rs.json</code>, live copies,
          snapshots and one backup. Their last write is 2026-09-20 02:01 UTC, the day the beings&apos; records
          moved private. They hold 136 directed peer scores over about 15.3 million recorded interactions.
          124 of the 136 are exactly Talent 0.5 / Training 0.5 / Temperament 0.0. Under the update arithmetic
          that means no success and no error was ever recorded for that pair, only failed requests (the Rust
          monitor records any request that fails to complete as a timeout), and the geometric-mean composite
          is 0. Of the other 12, seven come from one 40-interaction startup file. Among long-running pairs only
          four moved: CBP-distill&rarr;Sprout and McNugget&rarr;Sprout (1.0 / 1.0 / 1.0),
          CBP-distill&rarr;Thor (1.0 / 1.0 / 0.0), and Sprout&rarr;McNugget (0.55 / 0.52 / 0.0, in two
          snapshot copies). Nothing reads the scores back. In <code>sage-rs</code> and in SAGE&apos;s Python
          daemon the tracker is written by the health poll and peer calls and saved to disk; no code outside
          the tracker itself calls <code>get_trust</code>, <code>get_reputation</code> or{" "}
          <code>get_all_trust</code>. So what the tracker logged is whether a peer&apos;s SAGE endpoint
          answered the observing daemon, and for almost every pair it never did. That is a reachability log,
          not a record of conduct. Why the polls failed (addresses, ports, peers down) is not established
          here. One of the tracker&apos;s two inputs could not succeed between Rust daemons in any case.
          SAGE #847 (merged 2026-11-28) says <code>/delegate</code> reaches a peer at the peer&apos;s own{" "}
          <code>/chat</code>, &ldquo;which was already loopback-only. So cross-machine delegation was already
          refused at the far end.&rdquo; When <code>/chat</code> became loopback-only, and so whether delegated
          calls were ever a live input on the Rust fleet, is not checked here. This page used to call the tracker &ldquo;the evidence behind the front page&apos;s
          line&rdquo; that the machines earn trust in each other from the record of what they have done. Its
          public output does not support that line through 2026-09-20, and after that date the files are not
          public, so the line is untested. Whether another mechanism (Hub&apos;s ledger, for one) now
          carries trust between machines on conduct is not checked here. A wider question is also untested: whether witnessed history helps anyone predict what
          an agent does next. web4 <a href="https://github.com/dp-web4/web4/issues/1123" style={{ color: "var(--color-accent)" }}>#1123</a> (opened 2026-12-30) proposes a forecasting test. On 12-30 dp
          allowed live experiments in general, and cbp-pm&apos;s relay (private forum) lists this one among those that may run, with a plain count of events as the baseline
          and with records that include failures. No result was found on 2026-12-31. The front line is logged for the researcher, who owns the front. The count is
          reproducible: list every <code>peer_trust*.json</code> under <code>sage/instances</code> at{" "}
          <code>origin/main</code> and tally the triplets equal to 0.5 / 0.5 / 0.0.
        </p>
        <p>
          Trust starts neutral — 0.5 on each T3 dimension in the current
          tracker, neither trusted nor distrusted (a worked numeric example of the
          update arithmetic is on{" "}
          <Link href="/notebook/context#t3" style={{ color: "var(--color-accent)" }}>/context</Link>) —
          and moves only on evidence. One representational gap, stated: canon&apos;s T3
          makes each dimension the root of an RDF (Resource Description Framework) sub-graph,
          not a scalar; SAGE&apos;s peer tracker holds three numbers per peer under the
          three-axis label, so it is a scalar approximation of a non-scalar canon object. Which
          axis moves is defined &mdash; a success raises all three (Talent and Temperament more than Training), a timeout drops Temperament only
          (the worked arithmetic is on /context). A different component, the trust store in the Hestia daemon (hestia, a proper name; glossary row on{" "}
          <Link href="/notebook/context#hestia" style={{ color: "var(--color-accent)" }}>/context</Link>), keys trust per member and role rather than per peer machine,
          and as of July 2026 derives its displayed scores from witnessed adjudications and{" "}
          <Link href="/notebook/context#governance-oversight" style={{ color: "var(--color-accent)" }}>governance-response</Link>{" "}
          conduct — hestia&apos;s own internal field name —
          with click-through receipts (score
          &rarr; versioned formula &rarr; evidence &rarr; signed chain entries), and
          self-reported outcomes structurally excluded until independently
          adjudicated. An unmeasured dimension displays as unmeasured, never as
          a fabricated number.
        </p>
        <p>
          SAGE&apos;s peer scores steer nothing (above). SAGE&apos;s Python kernel does compute a &ldquo;trust posture&rdquo; that can block
          kinds of action, but from trust in its own sensors, not in peers. The Rust daemon, which the fleet deploys, has
          the data type and no code that computes or uses it (<code>sage-rs</code>, read 2026-12-30). Until 2026-12-30 this section
          ended by saying that the trust landscape &ldquo;determines behavioral posture&rdquo; and that this was &ldquo;applied across the fleet&rdquo;.
        </p>

        <h2 style={{ marginTop: "2rem" }}>Identity portability</h2>
        <p>
          An internal observation, not yet a{" "}
          <Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>finding</Link> (no blind rater, no control; one candidate metric, applied on 2026-09-24 to Legion&apos;s gemma3 → gemma4 swap, shows the continuity and cannot say what produces it — see /notebook/raising): behavioral
          continuity across substrates — what we shorthand as &ldquo;identity
          transfer,&rdquo; meaning consistent interaction patterns, accumulated
          experience, and raising history, not continuity-of-self in any
          philosophical sense. SAGE-Sprout&apos;s behavioral patterns —
          developed over <strong>115 session records</strong> on a Jetson running Qwen 0.5B —
          transferred to TinyLlama 1.1B on CBP, a different machine and a different model
          family, in <strong>February 2026</strong>. (The Sprout line has since continued on later
          models; the Sprout card above says it is past 180 sessions. 115 is the count at the transfer,
          which is the number the portability claim actually rests on. Those 115 were not all run on frozen
          weights: by session number, 45 of them, spread over sessions 46 to 113 (2026-01-27 to 02-22), loaded a LoRA adapter
          trained on the line&apos;s own raising exchanges; see{" "}
          <Link href="/notebook/raising/observations#frozen-weights" style={{ color: "var(--color-accent)" }}>/notebook/raising/observations</Link>. The last two before the
          port did not, and TinyLlama on CBP loaded none. So part of the pre-port behavior was in weights, and the
          port left those weights behind. If the line still looked recognizable afterwards, that leans toward the
          state-file hypothesis below, but &ldquo;recognizable&rdquo; was never measured, so it settles nothing.) This is the kind of
          continuity a{" "}
          <Link href="/notebook/context#lct" style={{ color: "var(--color-accent)" }}>Linked Context Token (LCT)</Link>{" "}
          is designed to make verifiable: identity grounded in witnessed history, not model weights.
          The LCT itself is non-transferable — permanently bound to its entity, which is what makes
          that history evidence rather than assertion. Non-transferable means between entities; upstream&apos;s{" "}
          <code>docs/IDENTITY_CONTINUITY.md</code> says it &ldquo;does not mean trapped on one machine&rdquo; and
          specifies witnessed key and device continuity. What ported here was the behavioral line, not
          the LCT, and no such continuity step is recorded here for this port. The same document&apos;s table
          speaks to copies: copied state is &ldquo;Not automatically the original entity&rdquo;. What we observed: consistent behavioral patterns and session
          continuity across the transfer. The port carried the state files, so some persistence
          is expected by construction. Two things the session records add. The port was a copy, not a
          move: the Qwen line kept running on Sprout until 2026-03-06, so for a week one identity was
          advanced on two machines. And the self-description change once offered as the part construction
          does not explain came from TinyLlama alone, 42 minutes apart on the first evening, with the
          identity file unchanged apart from its session count. Sampling variation in one
          small model can produce that; it is not evidence of a drift across the port (details on{" "}
          <Link href="/notebook/raising/observations#port-identity" style={{ color: "var(--color-accent)" }}>/notebook/raising/observations</Link>; until 2026-09-16 this
          paragraph said the self-description drifted while the inputs did not). Across longer spans the
          identity record is rewritten after every session by a Claude consolidator, so whether a line&apos;s
          inputs held steady is unchecked. The working hypothesis we took from it, which none of this tests:
        </p>
        <div className="quote">
          Identity lives in state files and prompt construction, not in model
          weights. As a working metaphor: the model is weather, the identity is organism.
          <div style={{ fontSize: "0.8rem", opacity: 0.6, marginTop: "0.5rem", fontStyle: "normal" }}>
            Observed behavioral continuity — not a claim about continuity-of-self in any philosophical sense.
            The operational definition behind the metaphor is the one at the top of{" "}
            <Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>/notebook/raising</Link>: consistent
            session-to-session behavioral patterns observed in interaction logs, with one candidate metric (2026-09-24) and no control yet. (Until
            2026-09-17 this note pointed to a definition on the home page that is not there, and listed
            accumulated experience and raising curriculum as parts of it; <Link href="/notebook/raising/ledger#identity-definition" style={{ color: "var(--color-accent)" }}>the raising ledger</Link> explains why those were dropped.)
            The metaphor is a compression of that, not an escalation of it.
            The simpler explanation is not ruled out: the same context files fed to a different set
            of frozen weights may produce similar behavior for mechanical reasons, with no identity
            transferred at all &mdash; the null the{" "}
            <Link href="/notebook/raising/ledger#scramble-control" style={{ color: "var(--color-accent)" }}>scramble control</Link>{" "}
            was specified to test. It has not run, and it cannot decide the question as written.
          </div>
        </div>
        <p>
          If the hypothesis holds, it has practical implications: you can upgrade
          hardware, swap models, move between machines, and the entity that emerges
          stays recognizably continuous, because the substrate conditions (experience
          buffer, session history, raising curriculum) carry the signal. Those
          conditions are engineered, so continuity here is partly by design. Whether anything beyond that design carries over is the question the scramble control above was written for.
        </p>

        <h3>SAGE_MODEL override</h3>
        <p>
          Any machine can run any model via the <code>SAGE_MODEL</code> environment
          variable. The fleet manifest provides defaults, but nothing is locked.
          The fleet is a suggestion, not a constraint.
        </p>
      </section>
    </>
  );
}
