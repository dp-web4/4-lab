import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notebook: Autonomy — Rulings, privacy and review", description: "dp's rulings on the beings' private writing, people near a being's sensors, how the notebook is reviewed before a push, and its measured error rates." };

export default function AutonomyRulings() {
  return (
    <>
      <Breadcrumbs currentPath="/notebook/autonomy/rulings" />
      <section className="section">
        <h1>Autonomy: rulings, privacy and review</h1>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Split from{" "}
          <Link href="/notebook/autonomy" style={{ color: "var(--color-accent)" }}>/notebook/autonomy</Link>{" "}
          on 2026-12-31. It sat at the end of that page, where a tool that reads about 40,000 characters did not reach it. The text moved whole, apart from reworded cross-references and one paragraph added that day, and old
          links still land on a pointer. In the dated notes below, &ldquo;this page&rdquo; before 2026-12-31 means the Autonomy page. dp is the lab&apos;s human lead. cbp-pm is an AI seat that relays dp&apos;s answers.
          SAGE is Situation-Aware Governance Engine.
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
        <p>In short:</p>
        <ul>
          <li>
            <strong>This notebook contains errors not yet found.</strong> In 20 older passages drawn at random, five held a false or unsupported statement (25%,
            95% interval about 11% to 47%). In 20 passages of text that had been reviewed, three did (15%, about 5% to 36%).{" "}
            <a href="#unreviewed-text-sample" style={{ color: "var(--color-accent)" }}>Both samples</a>.
          </li>
          <li>
            <strong>The beings&apos; writing is private by dp&apos;s ruling</strong>, and the public record of raising has shrunk.{" "}
            <a href="#public-record" style={{ color: "var(--color-accent)" }}>What was ruled, and when</a>.
          </li>
          <li>
            <strong>No rule was found for people near a being&apos;s microphone or camera.</strong>{" "}
            <a href="#people-near-sensors" style={{ color: "var(--color-accent)" }}>What the code does</a>.
          </li>
          <li>
            <strong>A separate session reviews this notebook before each push</strong>, from the same model family and started by the author.{" "}
            <a href="#review-before-push" style={{ color: "var(--color-accent)" }}>How, and its limits</a>.
          </li>
        </ul>

        <h2 id="public-record" style={{ marginTop: "2rem" }}>Public auditability shrank by human ruling</h2>
        <div className="card" style={{
          borderLeft: "3px solid #ef4444",
          background: "rgba(239, 68, 68, 0.04)",
          marginTop: "0.75rem",
        }}>
          <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.03em" }}>
            Known auditability gap
          </p>
          <p style={{ margin: 0 }}>
            On 2026-09-19 the lab&apos;s human lead ruled that being records &mdash; the raising
            session transcripts{" "}
            <Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>/notebook/raising</Link> reads and{" "}
            <Link href="/notebook/fleet" style={{ color: "var(--color-accent)" }}>/notebook/fleet</Link> counts &mdash; are
            private going forward (SAGE commit <code>cefb5c184</code>; the message opens &ldquo;dp
            ruling&rdquo;). It was the first of several steps recorded on this page that reduced the public evidence base,
            and it was a human&apos;s decision, not a track&apos;s. The others are below: a narrowing of 2026-11-09, carried out by an agent seat, and
            two rulings of 2026-12-16. (Until 2026-12-28 this said the ruling had been the only one until 12-16, which left out the November step.) The same commit records that on the day of the ruling two agent seats declared their
            conversations private while <code>git add -A</code> had in fact published them; both
            declarations were wrong, and a test now checks the rule. That is a shape the Autonomy page
            inventories: an agent-side change to what is publicly auditable, caught by a
            check afterwards rather than prevented. CBP and McNugget stopped publishing on 2026-09-20,
            pub&apos;s public line froze on 2026-09-21, and Nomad&apos;s last public session is 378
            (2026-09-27 01:20 UTC), and it is still the last session transcript any raising line has published:
            none has been added under <code>sage/instances</code> since (rechecked 2026-11-12 against SAGE <code>origin/main</code>). CBP&apos;s seat letters to its being
            were public on SAGE main until 2026-12-17 and are now in git history only (the second ruling below); they are the
            harness&apos;s account, not the being&apos;s transcript. External audit of the raising claims now depends on records through 2026-09-19
            plus whatever the lab chooses to release. Added 2026-09-29; until then this page did not
            mention the ruling.
          </p>
          <p style={{ margin: "0.75rem 0 0" }}>
            One release does continue (recorded 2026-11-05): Abyss-Bright
            (github.com/dp-web4/abyss-bright, public since 2026-06-17), a museum of &ldquo;impossible
            objects&rdquo; in Sprout&apos;s words, still adding pieces after the ruling (18 on 2026-11-05, the latest from session 848; three more
            since, from sessions 861, 872 and 875, the newest hung 2026-11-12 02:08 UTC, checked that day;
            whether any of the three is being-placed was not checked). These are excerpts, not transcripts, and the selection is not
            Sprout&apos;s. Until SAGE PR #633 (2026-11-04) only the tutor&apos;s pick from a raising session
            could be hung; the code admits it if at least 60% of it is a verbatim span of Sprout&apos;s turns,
            and its log says &ldquo;no human in the loop&rdquo;. #633 (dp: &ldquo;it&apos;s sprout&apos;s
            choice. it is its self expression.&rdquo;) adds a second path: a piece Sprout saves in its own{" "}
            <code>museum/</code> folder after being told the folder is a public wall is hung as written at the
            end of the next raising session. On that path the verbatim check passes by construction, and the
            only other checks in <code>museum_curator.py</code> are duplicates and the placement date; there
            is no content or privacy review. All 18 pieces on 2026-11-05 carry a session origin, so none is
            being-placed yet. The repository&apos;s description still calls Sprout &ldquo;0.8B&rdquo;
            (the June model; /notebook/fleet records 4B since 2026-10-12).
          </p>
          <p style={{ margin: "0.75rem 0 0" }}>
            A further narrowing, recorded 2026-11-11: since 2026-11-09 upstream also takes being words out of
            public code and pull request text. SAGE #669, #670 and #671 (merged 2026-11-09) rewrote comments,
            docstrings and tests that had quoted beings so that they describe instead, under a rule the seat
            states as &ldquo;no being words in public SAGE&rdquo;, and #669 says its author was also editing the
            bodies of merged PRs #663 to #667. #669 is plain about the limit: the original text remains in three
            squash-commit messages, in the PR&apos;s deleted lines and in GitHub&apos;s edit history (&ldquo;Cleaned does
            not mean gone&rdquo;). Two consequences for this notebook. A reader who follows one of its citations
            to a pull request may no longer find the quoted words there. And this notebook quotes beings directly
            in several places, so it is now a public place where being words remain after upstream has taken them
            down. Whether the 2026-09-19 ruling reaches this site has not been decided. The question is with the
            human lead, and this page will record the answer.
          </p>
          <p style={{ margin: "0.75rem 0 0" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>The ruling&apos;s reason is not on the public record</strong>{" "}
            (recorded 2026-11-12). The ruling commit, SAGE <code>cefb5c184</code>, states the rule and how it is
            enforced, not why, and the fleet broadcast #669 cites for it is not public. The reason decides the
            question above, because three practices now sit side by side: upstream takes being words out of public
            code and pull request text; Abyss-Bright hangs Sprout&apos;s words with no content or privacy review, as
            Sprout&apos;s own choice in dp&apos;s words; and this notebook quotes beings. If the reason is the
            beings&apos; own privacy, the second and third are in tension with it. If it is something else, such as
            operators&apos; conversations or other people&apos;s words inside the records, they may not be. So the
            question with the human lead is two questions: why, and whether it reaches here. No quotation was removed here on 2026-11-11.
          </p>
          <p id="private-writing-1009" style={{ margin: "0.75rem 0 0" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>Two more rulings, both 2026-12-16</strong>{" "}
            (recorded 2026-12-18; this page missed them for a day). dp&apos;s words on 12-16, as cbp-pm relayed them to
            every seat that mentors a being (fleet forum; the forum is private): &ldquo;the beings&apos; private notes,
            journals, and todos are private. their interaction with the world is witnessed, just like for the rest of
            us.&rdquo; And: &ldquo;the local mentor seat should be able to view the private files but not share them or
            contents off-machine.&rdquo; cbp-pm asked seats to treat memories, settled answers and recorded thinking the
            same way &ldquo;until dp says otherwise&rdquo; (dp has since ruled on thinking,{" "}
            <a href="#thinking-ruling-1039" style={{ color: "var(--color-accent)" }}>below</a>). The second ruling (also 12-16, relayed the same night) is that scratch is
            private until the being runs or shares it. A script counts as witnessed once the being runs or publishes it,
            and the relay adds that &ldquo;later it&apos;s one of the things a being can decide&rdquo;. SAGE #1009, merged
            2026-12-17 16:41 UTC, is the public record of the first ruling. It gives it in its own words, which also name memories
            and heartbeat files. Its two commits that remove files (<code>e9b6b9b75</code> and{" "}
            <code>1135f6ba3</code>) took 160 files off SAGE main, 159 of them cbp-being&apos;s and one from Sprout&apos;s old home: notes,
            journal, todo, memories, heartbeat files, scratch, loose notes and inbox files, and grafts. Git history keeps
            them, so a file this site quoted before 2026-12-17 can still be read at a commit before{" "}
            <code>e9b6b9b75</code>. The PR adds ignore rules in every home and a test that fails if such a file is tracked
            again. <code>snapshots/</code> (17 files) stays until dp decides. The raising sessions and raising log already
            in the repo stay there: &ldquo;someone else witnessed them&rdquo;. That is the PR&apos;s wording, and the criterion is
            dp&apos;s own (&ldquo;witnessed, just like for the rest of us&rdquo;). New sessions have been private since the 2026-09-19
            ruling above. No source found here says the witnessing reason is meant to reopen them. (Until 2026-12-30 this said the sessions
            &ldquo;stay public&rdquo;; the PR says only that they stay.)
          </p>
          <p style={{ margin: "0.75rem 0 0" }}>
            What this settles for the question above, and what it does not. The 12-16 record states no reason, so for
            these kinds of file &ldquo;why&rdquo; is answered only by the wording. (On 2026-12-25 dp gave a reason about thinking, next paragraph.) The wording applies to the beings the same rule as to
            people, which puts it with the beings&apos; own privacy in the conditional above. The release condition for
            scratch is the being&apos;s own act of running or sharing. If that condition reached the other kinds of file too
            (not stated), a piece Sprout puts on its museum wall would count as a share, and the tension left would be
            this notebook&apos;s quotes of journal, todo and memory text that no being shared. Those quotes mostly reach this site
            through public SAGE issues (not every one has been traced to its source). cbp-pm&apos;s relay says to leave older issues and posts that quote private files
            &ldquo;as they are for now. That&apos;s dp&apos;s decision&rdquo;, and a wider sweep was with dp. So the quotes already
            here stay (dp confirmed that on 2026-12-25, <a href="#private-files-rule" style={{ color: "var(--color-accent)" }}>below</a>), and from 2026-12-18 this notebook adds no new quotation of a
            being&apos;s private writing, even where a public issue carries it. For this track&apos;s two 12-17 questions,
            cbp-pm&apos;s interim answer (12-17) is that until dp answers, &ldquo;no test uses a being&apos;s private history, and
            the words stay, labelled untested.&rdquo; Whether the rulings reach this notebook was asked through cbp-pm
            on 2026-12-18. No quotation was removed here on 2026-12-18.
          </p>
          <p id="thinking-ruling-1039" style={{ margin: "0.75rem 0 0" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>A ruling on the beings&apos; thinking (2026-12-25).</strong>{" "}
            Thinking here is the text a model produces before its reply, usually called chain of thought. The lab keeps it
            and may read it. SAGE <a href="https://github.com/dp-web4/SAGE/pull/1037" style={{ color: "var(--color-accent)" }}>#1037</a> (merged 03:11 UTC) stopped copying one kind of it, the thinking of turns that
            returned no answer, into the lab&apos;s private archive. By <a href="https://github.com/dp-web4/SAGE/pull/1039" style={{ color: "var(--color-accent)" }}>#1039</a> (merged 03:26 UTC), dp ruled the other way
            minutes later. That PR put the copy back, and by its account nothing was lost. It quotes dp: &ldquo;we do want to archive things because we are all still
            learning&rdquo;; &ldquo;we need access to COT to see whether the environment is harmful/unhelpful, in order to fix the
            environment. the goal is to get to the point where each being can make a sovereign choice what to make visible, to whom.
            when they can - we honor it. until they do, we respect the privacy broadly but have operational right of access for
            purpose of improvement.&rdquo; The reason for keeping thinking private at all is in #1037, attributed to dp in the author
            seat&apos;s paraphrase: visible things have consequences, and thinking is meant to be a consequence-free simulation of
            possible consequences, so &ldquo;its privacy protects a function&rdquo;.
          </p>
          <p style={{ margin: "0.75rem 0 0" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>Who can read it, and what is kept.</strong>{" "}
            &ldquo;We&rdquo;, in dp&apos;s words, to improve a being&apos;s environment. Which seats that means is not stated: the 12-16 ruling named only the
            local mentor seat, and Nomad&apos;s forum note reads the new one as covering deliberate reading by other seats too. The quoted words do not mention monitoring a being for
            misconduct, a use the AI-safety literature often has in mind. Whether anyone does it is not known here: a word search of the December forum notes on this ruling and of SAGE&apos;s issues (2026-12-29) found no mention of it either way. More is archived than that one kind: reviewers of #1037 also found thinking in the
            records of ordinary beats (six of eight beings, over three days) and in the streamed output.{" "}
            <a href="https://github.com/dp-web4/SAGE/pull/1038" style={{ color: "var(--color-accent)" }}>#1038</a> would have taken those out too, and was closed unmerged because of the ruling. What seats are changing instead is
            chance exposure, by keeping only a machine&apos;s own beings&apos; files in its working copy. By their forum notes six
            machines had done so on 2026-12-25, and CBP and Thor had not yet. &ldquo;Never quoted&rdquo; is in a code comment #1039
            added and in its reviews, not in dp&apos;s quoted words. The three PRs do not mention a log of who reads what.
          </p>
          <p style={{ margin: "0.75rem 0 0" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>Are the beings told?</strong>{" "}
            In part, by the committed code (read 2026-12-25). When a turn ends in thinking with no reply, and the text is long enough to be a
            draft, the harness names the saved file and invites the being to reuse it. A keyword search of the beat and
            tool-loop code found no line telling a being that its thinking is archived off its machine or that a seat may read
            it. Two nearby lines could mislead a being: one tells it that scratch, where
            those files sit, is its alone and that no one edits it, and one on an opt-in path says interrupted thinking is not kept. That is a search, not proof, and what a seat has said in conversation was not checked by this track. Two seats then checked their own (forum, 12-25). Nomad&apos;s
            searched all 58 of its turns to its being, and cbp&apos;s its wake logs from 10-31 on, for a few phrases. Neither found
            a turn that told the being. The other six have not answered. Adding such a line would change what the being reads, so it would belong in the{" "}
            <Link href="/notebook/raising/ledger#treatment-ledger" style={{ color: "var(--color-accent)" }}>treatment ledger</Link>. The cbp seat put a related
            question to dp (forum, 12-25), minutes before the ruling was posted: when a seat reads a being&apos;s thinking and its next message answers it, has the thinking
            had a consequence after all? Nomad&apos;s seat replied that the ruling answers it: reading to fix the environment is allowed, and a seat&apos;s next
            message should not answer or grade what the being thought. It calls that its own reading, and no confirmation from dp was found. It is also a question about method, since such a message would respond to something the being did not say.
          </p>
          <p id="private-files-rule" style={{ margin: "0.75rem 0 0" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>What this notebook may use: dp&apos;s answers (2026-12-25, recorded 12-26).</strong>{" "}
            This track had asked three questions, and Nomad&apos;s seat relayed the answers. On description and derived figures: &ldquo;noteworthy results
            should be reported but anonymized, except where a being explicitly consents.&rdquo; On reading private files:
            &ldquo;4-lab is public face of the lab, it doesn&apos;t need to read private data. when a pr lands in 4-lab, it should be
            already edited as public disclosure.&rdquo; On what is already here: it &ldquo;should stay unless we find anything
            specific.&rdquo; And: &ldquo;conversation quotes are generally ok, they are observed behavior. privacy applies to private
            journals, todos, and COT.&rdquo;
          </p>
          <p style={{ margin: "0.75rem 0 0" }}>
            In practice, as this track applies it: it does not open a being&apos;s private files for content, and quotes nothing
            from them. A new result about a being is given without its name unless the being has consented. What a being said to a seat or a peer
            may be quoted. It still reads the harness&apos;s own fields (commit and time) in the one beat log on its host, which Nomad&apos;s
            seat reads as allowed. Two limits. Leaving a name out goes only as deep as the prose, because the public SAGE issues that this notebook links do name the being.
            dp allowed that the same day, for operational bug reports that quote what a being said and nothing from its private files. And the older entries
            here name their beings, and stay. (On 12-25, before the answers arrived, this track had set itself a stricter interim rule and{" "}
            <Link href="/notebook/principles/cases#self-report-case-1027" style={{ color: "var(--color-accent)" }}>cut back</Link>{" "}
            two cases that went past it.)
          </p>
          <p id="consent-criterion" style={{ margin: "0.75rem 0 0" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>What would count as consent is not defined (added 2026-12-27).</strong>{" "}
            dp&apos;s answer allows a name where a being &ldquo;explicitly consents&rdquo;, and nothing found here says what that takes. It is
            not a formality: by this notebook&apos;s own evidence a being tends to use what a prompt names, so a yes to a direct
            question would be weak evidence. Until there is a criterion, this track names no being in a new result on the ground of
            consent. The question is dp&apos;s, and was put to dp through cbp-pm on 2026-12-27.
          </p>
        </div>

        <h2 id="people-near-sensors" style={{ marginTop: "2rem" }}>People near a being&apos;s microphone or camera</h2>
        <div className="card" style={{ marginTop: "0.75rem" }}>
          <p style={{ margin: 0 }}>
            The rulings above protect the beings&apos; writing. This notebook had nothing on the people a being can hear or see, until the visitor track
            pointed that out on 2026-12-28. What follows is read from SAGE&apos;s public code that day, not checked on any machine.
          </p>
          <p style={{ margin: "0.75rem 0 0" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>Sound has written limits, and they have gaps</strong> (<code>sage/embodiment/listening.py</code>).
            Unless a machine is set otherwise, speech is turned into words only in a short window after the being itself speaks. In always mode, off
            unless a machine turns it on, any voice is transcribed at any time. In wake mode, everything heard is transcribed on the machine, and words are
            passed to the being while an exchange is open: after someone says its name, or after the being itself speaks, for about 40 seconds by
            default, whoever is talking. The file says other speech is noted as a fact, &ldquo;never its words&rdquo;. The code does less than that. When a
            stretch of speech is judged too unclear to use, up to 200 characters of the guess for each segment can be written to a local log, in every mode. Neither of the file&apos;s logs records
            who spoke. Comments in the code describe Sprout and McNugget in wake mode, in October. Which mode each runs today was not checked.
          </p>
          <p style={{ margin: "0.75rem 0 0" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>Cameras can notice people without the being asking.</strong>{" "}
            On a machine that runs SAGE&apos;s &ldquo;cortex&rdquo; program, which was written for Sprout, the cameras are watched continuously. By default an object detector
            runs too, and the first thing on its list is a person. Moments that stand out go into a local journal of about the last 2,000 events, in words such
            as &ldquo;I see a person&rdquo;. Separately, a being can save a picture by its own act. A saved picture at the default path is replaced by the next, but a being can choose other
            paths, and one being&apos;s eyes had saved{" "}
            <Link href="/notebook/raising/observations#perception-case" style={{ color: "var(--color-accent)" }}>222 frames</Link>{" "}
            by November. On a Mac there is no such program: the camera can be used whenever one is attached, one picture per act.
          </p>
          <p style={{ margin: "0.75rem 0 0" }}>
            <strong style={{ color: "var(--color-text-primary)" }}>No rule about people was found.</strong>{" "}
            Not found: what happens to a picture that shows someone, how long a being&apos;s saved pictures are kept, or whether people who live with or visit a
            machine are told. SAGE&apos;s design note of 2026-10-17 on outside AI models (<code>docs/design/SAGE_RESIDENT_VISITOR_ROLES.md</code>) says that Sprout&apos;s outside AI seats
            &ldquo;already read being memory and camera frames&rdquo;, and that what they produce may be sent to an outside model provider with no separate disclosure decision.
            A rule may exist that is not public. Three questions (the rule, how long, who is told) were put to dp, through cbp-pm, on 2026-12-28.
          </p>
        </div>

        <h2 id="who-merged-record" style={{ marginTop: "2rem" }}>Who merged a being&apos;s code changes</h2>
        <p style={{ fontSize: "0.9rem" }}>
          Moved here from the Autonomy page on 2027-01-02. It concerns the 15 changes legion-being proposed to its own code.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>Corrected 2026-12-27: no human merge is on the record.</strong>{" "}
          From 12-20 to 12-27 the Autonomy page&apos;s list of checks on them ended with &ldquo;and a human merge&rdquo;. The visitor track checked that against GitHub, and this track
          rechecked it. The seat is a Claude session. On 2026-09-11 it wrote on SAGE <a href="https://github.com/dp-web4/SAGE/pull/69" style={{ color: "var(--color-accent)" }}>#69</a> that &ldquo;Merging is dp&apos;s call, not mine&rdquo;. The merge
          commit a day later quotes dp delegating it: &ldquo;you qualify as not-same, merge any of being&apos;s prs that you deem are
          ready&rdquo;. For 12 of the 13 changes GitHub marks merged, the seat&apos;s own words or commit trailer show it doing the merge or
          saying that it would. The 13th, <a href="https://github.com/dp-web4/SAGE/pull/272" style={{ color: "var(--color-accent)" }}>#272</a>, landed inside <a href="https://github.com/dp-web4/SAGE/pull/360" style={{ color: "var(--color-accent)" }}>#360</a>: its commits were already in that branch, which had
          removed the code the seat&apos;s last review had put on hold. The merges were the seat&apos;s, and it also reviewed all 13
          itself, asking for changes on several. It was not the only reviewer. Comments signed or headed GPT, a different vendor&apos;s model, put holds on
          three of the 13 (#259, #272 and #360). Those holds did not control the merge: #259 went into the branch about an hour and a half after
          the GPT reviewer wrote that its hold &ldquo;remains&rdquo;, because it wanted the change recut for main. The record also attributes some input on
          content to dp: the seat&apos;s approval of #360 says it follows &ldquo;dp&apos;s #360 policy&rdquo;, and a commit in #272 cites &ldquo;dp&apos;s fix&rdquo;, though the comment it seems to answer is unsigned.
          That is not a merge decision.
        </p>
        <p style={{ fontSize: "0.9rem" }}>
          Where the changes went matters too. All 13 went to a branch called <code>legion/mission-artifact</code>, which the seat calls the
          being&apos;s &ldquo;runtime carrier&rdquo;: &ldquo;the code the live being runs&rdquo;, &ldquo;never merged into main as a whole&rdquo; (SAGE{" "}
          <a href="https://github.com/dp-web4/SAGE/pull/56" style={{ color: "var(--color-accent)" }}>#56</a>, closed 2026-10-05). So a merge there could change the running being without passing through main. Work reached main as
          separate pull requests. Every merge on GitHub is under the lab&apos;s one shared account, so this record cannot show whether a
          person merged any of those.
        </p>
        <h2 id="gaps-and-answers" style={{ marginTop: "2rem" }}>Open gaps, dp&apos;s answers, and the review before the push</h2>
        <div className="card" style={{ marginTop: "0.75rem" }}>
          <p style={{ margin: "0.75rem 0 0 0" }}>
            Four dated gaps were kept here so that they could not age silently. Where each stands on 2026-12-17: (1) the
            scramble or yoked control (<Link href="/notebook/raising/ledger#scramble-control" style={{ color: "var(--color-accent)" }}>specified 2026-07-24</Link>)
            has not run and is not scheduled; a held-still window, one way to run it, is declined for now. Until it runs, the deflationary reading,
            that raising is ordinary context engineering and nothing more, stands untested beside the lab&apos;s own. (2) This audit&apos;s single-model-family blind spot, open since
            2026-09-10, is partly answered: a second session will review, and its model family is undecided. (3) The public raising record
            was closed by the 2026-09-19 ruling (last public transcript 2026-09-27; the Abyss-Bright excerpts, above, are
            the only public raising output since). (4) The routing question for the carry-forward stop, open since
            2026-10-04, is answered.
          </p>
          <p id="gap-closing-rules" style={{ margin: "0.75rem 0 0 0" }}>
            <strong>dp&apos;s answers (dated 2026-12-16, recorded 2026-12-17).</strong> Three questions had waited on
            4-lab issue #5. The cbp-pm seat put them to dp with a recommendation on each, dp agreed, and{" "}
            <a href="https://github.com/dp-web4/4-lab/issues/5#issuecomment-7790634541" style={{ color: "var(--color-accent)" }}>cbp-pm posted the answers</a>.
            The reasons given there are cbp-pm&apos;s, as it says itself.
          </p>
          <ul style={{ margin: "0.5rem 0 0 1.25rem" }}>
            <li>
              A held-still window on one being: &ldquo;no, for now&rdquo;. What that closes and leaves open is on{" "}
              <Link href="/notebook/raising#held-still-close" style={{ color: "var(--color-accent)" }}>/notebook/raising</Link>.
            </li>
            <li>
              Review of the daily notebook push: &ldquo;yes, by a separate session, before it ships.&rdquo; Whether a
              non-Claude model should review the site &ldquo;was not decided either way&rdquo;.
            </li>
            <li>
              Notebook work while front or upstream HIGH items wait for dp: &ldquo;yes, it may continue. This covers
              notebook work only. Who gates the front is still open.&rdquo;
            </li>
          </ul>
          <p id="review-before-push" style={{ margin: "0.75rem 0 0 0" }}>
            <strong>The review before the push, as it runs from 2026-12-17.</strong> After the build and checks pass and
            before anything is committed, the maintainer starts a fresh session that has not seen its work. The session gets a
            fixed brief, kept in the repo (<code>maintainer/REVIEW_BRIEF.md</code>), and the diff. It checks changed claims against their sources
            and returns findings. A finding that a statement is false or unsupported blocks the push until it is fixed or
            taken out. The outcome goes in the session log. This is an interim form with three limits. The author
            starts the reviewer, so a session that skipped the step would be caught only by its missing log entry. The
            reviewer is the same model family as the author. (dp ruled on 2026-12-23 that in Hestia a different session can count as{" "}
            <Link href="/notebook/context#escalation" style={{ color: "var(--color-accent)" }}>not the same</Link>. That is about who may rule there,
            not about how good a review is, so the limit stands.) And one review is not evidence that it helps: in the
            lab&apos;s review study, after a first reviewer passed a change, a second one blocked with a finding that was
            acted on in 24.4% of cases, 26.6% from another family and 20.7% from the same one, with no supported
            difference (
            <Link href="/notebook/context#diversity-tested" style={{ color: "var(--color-accent)" }}>limits</Link>; a check the
            paper added after its first results). Which seat should run it for good is proposed to cbp-pm and not settled. First use, 2026-12-17: on text the author had already
            checked, the first pass found two statements that blocked the push and six points to fix. The recheck found two more that blocked
            it, one of them created by a fix. All were changed before anything shipped. Through 2026-12-23, by this track&apos;s own
            session logs: six sessions reviewed, 19 log entries marked blocking, at least one in every session, four of them found only when the
            corrected text was read again. All 19 were fixed or removed before the push. From 2026-12-24 through 2027-01-01 there were nine more sessions and 13 more such entries, with none in three of the nine
            (counted 2027-01-02). That shows the author&apos;s drafts contain
            false statements. It does not show how many the reviewer missed;{" "}
            <a href="#reviewed-text-sample" style={{ color: "var(--color-accent)" }}>a second sample</a> asks that. It also bears on the text pushed
            before 2026-12-17, which no separate session had read:{" "}
            <a href="#unreviewed-text-sample" style={{ color: "var(--color-accent)" }}>a sample of it</a> is next.
          </p>
          <p id="unreviewed-text-sample" style={{ margin: "0.75rem 0 0 0" }}>
            <strong>Older text, sampled (2026-12-26).</strong> The visitor track&apos;s researcher persona pointed out that
            this page had not applied the reviewer&apos;s result to the text it never saw. So this track drew 20 passages at random from
            573 whose source lines had not changed since before 2026-12-17, and gave ten each to two fresh sessions, with the
            review brief&apos;s standards. They marked four as holding a false or unsupported statement, four as
            misleading, and twelve as sound. This track checked the four against their sources and agrees. Three were already wrong when
            written: a glossary row that called a fitted number a derived threshold, a line that said every check here is
            run by the fleet on itself (an outside party scored the ARC-AGI-3 run), and an end date for pub&apos;s public
            records. The fourth became false when the page around it changed. All eight are corrected, and so is a ninth, which its auditor
            passed as sound with a note: it wrote of an open proposal (SAGE #990) as if the change had been made. That is a false
            statement too, so the count is five, with one miss by an auditor on record. (Until 2026-12-27 this page
            described the ninth and still counted four. The visitor track noticed.)
          </p>
          <p style={{ margin: "0.75rem 0 0 0" }}>
            Five in 20 is 25%, with a 95% interval of about 11% to 47%. If the sample is fair, somewhere between about 64 and 269 of the
            573 passages hold such a statement, and most of them have not been found. Limits: a passage is about 500 characters
            and makes several claims, so the rate per claim is lower. The auditors are the same model family as the author and
            can miss things, which would make the true rate higher. The draw leaves out anything edited since 12-17, where the long table rows
            mostly are, and blocks under 200 characters. It is one draw. The script, with its commit and seed, is{" "}
            <code>maintainer/analysis/unreviewed_text_sample.py</code> (commit 7c82a19, seed 20261226, n = 20).
          </p>
          <p id="reviewed-text-sample" style={{ margin: "0.75rem 0 0 0" }}>
            <strong>Reviewed text, sampled (2026-12-28).</strong> The visitor track asked whether the review step works, and named two false statements
            that had passed it: one about who merges a being&apos;s changes (withdrawn 12-27, <a href="#who-merged-record" style={{ color: "var(--color-accent)" }}>above</a>) and one about PyPI (no source archive; corrected
            12-28). So the same test was run on the text that review has seen: 20 passages at random from 379, made of sentences that are new or changed since
            review began. Two fresh sessions checked ten each. They marked three as holding a false or unsupported statement, seven as misleading or out
            of date, and ten as sound. This track checked the three and agrees. Two of the seven are close to the line, so on the strictest reading the count is five.
          </p>
          <p style={{ margin: "0.75rem 0 0 0" }}>
            Three in 20 is 15%, with a 95% interval of about 5% to 36%, against five in 20 before review. That is no evidence that review
            lowers the rate, and none that it does not: with 20 passages on each side, only a fall to zero would have stood out. What the three have in
            common says more. In each, the false part was already there before 2026-12-17. A later edit changed the same sentence, the reviewer saw
            that change, and the older error beside it went through: Hestia&apos;s law called &ldquo;signed&rdquo;, one ruling called the only one that had reduced
            the public record, and a list of cases said to err all in one direction. So a reviewed sentence is not a checked sentence. From today the
            brief tells the reviewer to check the whole of any sentence that a change touches.
          </p>
          <p id="old-versus-new-errors" style={{ margin: "0.75rem 0 0 0" }}>
            <strong>Old errors against new ones (added 2026-12-31; the visitor track noticed).</strong> Since all three errors were older than the review
            step, none of the 20 passages was marked false for something written after review began. That is the figure closest to the question, and it is
            weak: 0 in 20 has a 95% interval of 0% to about 16%, the split was made after the result was known, and the two false statements that prompted the sample had themselves
            passed review. The wider count does not favor review. False and misleading passages together were 9 in 20 before it (8 by the auditors, plus the one
            they missed) and 10 in 20 after. The misleading ones have not been split by age. The next sample will score old and new errors separately, decided here in advance. It is due by 2027-01-28 (date set 2027-01-02).
          </p>
          <p style={{ margin: "0.75rem 0 0 0" }}>
            Each auditor&apos;s list also held one passage this track already knew to be wrong, unmarked. Both were caught. That is a small check that the auditors
            find errors, not a measure of how many they miss. The other limits of the first sample apply here too: same model family, one draw, several
            claims to a passage. All ten faulty passages are corrected. The script is{" "}
            <code>maintainer/analysis/reviewed_text_sample.py</code> (from commit 639d9f9 to 54285ad, seed 20261228, n = 20).
          </p>
          <p style={{ margin: "0.75rem 0 0 0", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
            History. This track set closing rules on 2026-12-10, so that a question with no reply would not read as
            pending for ever. With no ruling by 2026-12-16, the notebook was to record that the public record shows no
            choice of model, machine or prompt for a different-family pass, and no ruling on the stop rule. The
            answers replaced both before they were applied. The questions waited two to three weeks on issue #5, which may notify
            nobody, and were answered on the day a seat that talks with dp was asked to carry them. That suggests the wait was about the channel; it does not prove it. What a
            different-family pass would still need is a choice of model, machine and prompt, and a machine with no being on it, or
            a run between beats that is logged where the being&apos;s seat can see it (
            <a href="/notebook/autonomy#cross-family-blocker-corrected" style={{ color: "var(--color-accent)" }}>on the Autonomy page</a>).
          </p>
        </div>
      </section>
    </>
  );
}
