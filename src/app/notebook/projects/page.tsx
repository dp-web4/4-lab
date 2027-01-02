import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectCard from "@/components/ProjectCard";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notebook: Projects — The Ecosystem", description: "Projects of the dp-web4 research collective with maturity, scope, first-run steps, and what each claim rests on." };

export default function Projects() {
  return (
    <>
      <Breadcrumbs currentPath="/notebook/projects" />
      <section className="section">
        <h1>The Ecosystem</h1>
        <p style={{ fontSize: "0.85rem" }}>
          Here for commands? Go to the <a href="#quick-start" style={{ color: "var(--color-accent)" }}>Quick start</a>.
        </p>
        <p>
          Each project serves a distinct role. The common ground is meant to be Web4&apos;s vocabulary and{" "}
          <Link href="/notebook/principles" style={{ color: "var(--color-accent)" }}>recursive learning through
          both success and failure</Link>. How much of the Web4 equation runs today is narrower, and is{" "}
          <Link href="/notebook/fleet#equation-running" style={{ color: "var(--color-accent)" }}>listed on the Fleet page</Link>. (Until
          2026-12-24 this said every project shares the equation and RDF-backed identity.) Synchronism is the conceptual lineage. Web4
          provides the ontology. Hestia governs the machine. Hub is the society its members join; having
          it check the record Hestia makes is the stated design, not a mechanism this site has found running
          (Hub card). SAGE (Situation-Aware Governance Engine) runs the persistent beings. Hardbound
          is designed to provide hardware-bound oversight; it is not what enforces anything on the fleet today.
        </p>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)" }}>
          Scope: this page covers the projects the notebook makes claims about. It is not every repository. The only
          complete list is the dp-web4 GitHub account; the counts and the annotated selection are on{" "}
          <Link href="/notebook/links" style={{ color: "var(--color-accent)" }}>Links</Link> (added 2026-11-27).
        </p>

        <div className="equation">
          Web4 = MCP + RDF + LCT + T3/V3*MRH + ATP/ADP
        </div>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", textAlign: "center", marginTop: "-0.5rem" }}>
          <code>/</code> = &ldquo;verified by&rdquo; on both sides of the equation (T3 by V3; ATP by its discharge to ADP) &nbsp; <code>*</code> = &ldquo;contextualized by&rdquo; &nbsp; <code>+</code> = &ldquo;augmented with&rdquo;
        </p>
        <p style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", textAlign: "center", marginTop: "0.25rem" }}>
          The T3/V3 half of this legend is upstream&apos;s (Web4 whitepaper section 3, &ldquo;The Canonical
          Equation&rdquo;, and web4-standard/GLOSSARY.md); the ATP/ADP half is the site&apos;s own reading.{" "}
          <a href="https://github.com/dp-web4/web4/blob/main/docs/reference/CANONICAL_TERMS_v1.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>CANONICAL_TERMS_v1</a> (the Web4 repo&apos;s canonical term list) does not define the glyphs.{" "}
          <Link href="/notebook/context#equation" style={{ color: "var(--color-accent)" }}>/context carries the maintained copy</Link>{" "}
          with the full provenance note; this one follows it.
        </p>
        <p style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", textAlign: "center", marginTop: "0.25rem" }}>
          The terms: MCP = Model Context Protocol · RDF = Resource Description Framework · LCT = Linked Context Token ·
          T3 = Trust Tensor · V3 = Value Tensor · MRH = Markov Relevancy Horizon · ATP = Allocation Transfer Packet ·
          ADP = Allocation Discharge Packet.
        </p>

        <h2 style={{ marginTop: "2rem" }}>Projects</h2>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          Developmental and lifecycle terms below — &ldquo;raising&rdquo;, &ldquo;identity&rdquo;, &ldquo;die&rdquo;, &ldquo;reborn&rdquo; — are functional descriptions of system behavior, not phenomenal claims. See the <Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>Raising</Link> page for the full framing and consciousness caveats.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          Status labels: <strong style={{ color: "var(--color-text-primary)" }}>runnable</strong> = the project publishes steps to run something (a demo, a script, a server). It does not say that this site has followed them, or that they work on a clean machine; the card or the Quick start says how far this site got, where it has tried. (Until 2026-12-25 this said “clone it and it executes end to end today”, which the Hub and SNARC cards did not meet.) <strong style={{ color: "var(--color-text-primary)" }}>research-stage</strong> = design docs, specs, and experiments; may not run end to end without additional setup or missing pieces. <strong style={{ color: "var(--color-text-primary)" }}>pilot-stage</strong> = built and used by the lab, with no outside user in production yet (no badge uses it: Hub&apos;s badge says runnable, and its card&apos;s text says pilot-stage for groups outside the lab). These describe maturity. The separate <strong style={{ color: "var(--color-text-primary)" }}>public</strong> / <strong style={{ color: "var(--color-text-primary)" }}>private</strong> badge is a different axis — repository visibility, not maturity: <strong style={{ color: "var(--color-text-primary)" }}>private</strong> = the source is not published, so nothing on that card is externally checkable and it is described here at the purpose level only. A project can be runnable and private, or public and research-stage; the two labels do not imply each other. The front <Link href="/projects" style={{ color: "var(--color-accent)" }}>projects page</Link> uses a third set, on another axis again: RUNNING = in daily use on our own machines, BUILDING = real code, not yet deliverable, RESEARCH = an open question. Those describe the lab&apos;s own use; runnable says there are published steps for a stranger to try. So the two can disagree without either being wrong: Web4 is RUNNING on the front and research-stage here (the lab runs its policy engine daily, through Hestia&apos;s gate hooks; the ontology as a whole does not run end to end), SAGE is RESEARCH on the front and runnable here (the code runs; what it shows is the open question), and Hub is RUNNING on the front and runnable here, while its card&apos;s text says pilot-stage for outside groups (the lab uses it; no outside chapter has yet run it in production).
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          This is the most acronym-dense page on the site. The acronyms the
          cards lean on (the Web4 terms LCT, T3/V3, MRH, ATP/ADP and R6/R7; the external
          standards MCP and RDF; the lab project SNARC; also PRD and E4B) are defined
          in the{" "}
          <Link href="/notebook/context#glossary" style={{ color: "var(--color-accent)" }}>/context glossary</Link>
          {" "}— many cards expand an acronym where it comes up, but not every card does (until 2026-12-22 this
          sentence said each one did), so the glossary is the one-stop reference. Two everyday words have a special sense: a{" "}
          <Link href="/notebook/context#being" style={{ color: "var(--color-accent)" }}>being</Link>{" "}
          is SAGE&apos;s name for one persistent entity, and its{" "}
          <Link href="/notebook/context#seat" style={{ color: "var(--color-accent)" }}>seat</Link>{" "}
          is the supervising process that carries out what it asks for (&ldquo;the Thor seat&rdquo; is the looser use: the AI
          session that works for a machine or a job). &ldquo;dp&rdquo; is the lab&apos;s human lead.
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          Want to run something rather than read? The most finished things to try are
          Web4&apos;s core packages (the current Python ones install only on Python 3.12 on x86-64 Linux; the Rust crates are
          the other route) and Hestia, the gate the lab runs on its
          own agents, which ships release binaries.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>SAGE</strong> runs on a single
          machine, no Jetson required, but its own README (2026-11-17) calls it a developer-operated
          research stack, and the steps here reach its daemon, not a being. (Until 2026-11-18 this line
          said &ldquo;Start with SAGE&rdquo;, against the glossary&apos;s 2026-11-07 ordering.) Commands for Web4,
          Hestia, Hub and SAGE are in the{" "}
          <a href="#quick-start" style={{ color: "var(--color-accent)" }}>Quick start</a>{" "}
          just below, ahead of the project cards (moved up 2026-11-24 from the bottom of this page, where a
          reader fetching it in one pass could lose it to truncation). It is the only copy on the site, so there is one
          place to fix when a step breaks.
        </p>
        <h3 id="quick-start" style={{ fontSize: "0.95rem", margin: "1rem 0 0.4rem" }}>Quick start</h3>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          One short block of commands per project, most finished first. The sources, test dates and corrections for each are folded
          underneath it. (Until 2026-12-20 all of it was one block, with 144 comment lines around 15 commands. Until
          2026-12-04 SAGE came first.)
        </p>
        <h4 style={{ fontSize: "0.9rem", margin: "0.9rem 0 0.35rem" }}>Web4 packages</h4>
        <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", marginBottom: "0.5rem" }}>{`# Python: CPython 3.12 on x86-64 Linux (glibc 2.34+) only. Anywhere else, use the Rust crates.
python3.12 -m venv .venv && . .venv/bin/activate
pip install web4-core==0.3.0      # keep the version: without it, pip elsewhere picks an April source archive
pip install web4-trust==0.2.0
python -c "import web4_core, web4_trust"     # prints nothing if it worked; hello_web4.py below prints something

# Rust, under [dependencies] in Cargo.toml:
#   web4-core = "0.4"
#   web4-trust-core = "0.3"
#   web4-policy = "0.1"     # read the warning below first`}</pre>
        <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem" }}>
          <strong>Warning for web4-policy 0.1.0:</strong> a rule that refuses an act with the <code>matches</code> operator never refuses
          anything, and nothing tells you. The notes further down have the fix and the workaround.
        </p>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.35rem" }}>
          To see it do something, save this as <code>hello_web4.py</code> and run <code>python hello_web4.py</code>{" "}
          (run as written on web4-core 0.3.0, 2026-12-22):
        </p>
        <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", marginBottom: "0.35rem" }}>{`import web4_core as w

lct, key = w.PyLct.new(w.PyEntityType.Human, None)   # an identity and its signing key
signature = key.sign(b"pay Ana 5")
print("signed message:", lct.verify_signature(b"pay Ana 5", signature))
print("changed message:", lct.verify_signature(b"pay Ana 500", signature))

trust = w.PyT3()                                     # T3, the Trust Tensor
print("trust at the start:", round(trust.aggregate(), 2))
trust.observe(w.PyTrustDimension.Talent, 0.9)        # you supply the observation
print("after one good result:", round(trust.aggregate(), 2))

# signed message: True
# changed message: False
# trust at the start: 0.5
# after one good result: 0.7`}</pre>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          The first two lines of output are the useful part: a message signed with an identity&apos;s key checks out, and a
          changed one does not. The last two show that the trust number moves with whatever observation you give it. This code
          does not check that the observation is true. In Web4 that is the job of witnesses, and nothing here has one.
        </p>
        <p id="hello-web4-rust" style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.35rem" }}>
          On a Mac, on Windows, or with another Python, use Rust. The same program (added 2026-12-27): run{" "}
          <code>cargo new hello-web4 &amp;&amp; cd hello-web4 &amp;&amp; cargo add web4-core@0.4</code>, replace <code>src/main.rs</code>{" "}
          with this, then <code>cargo run</code>:
        </p>
        <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", marginBottom: "0.35rem" }}>{`use web4_core::prelude::*;

fn main() -> Result<()> {
    let (lct, key) = Lct::new(EntityType::Human, None); // an identity and its signing key
    let signature = key.sign(b"pay Ana 5");
    println!("signed message: {}", lct.verify_signature(b"pay Ana 5", &signature).is_ok());
    println!("changed message: {}", lct.verify_signature(b"pay Ana 500", &signature).is_ok());

    let mut trust = T3::new(); // T3, the Trust Tensor
    println!("trust at the start: {:.1}", trust.aggregate());
    trust.observe(TrustDimension::Talent, 0.9)?; // you supply the observation
    println!("after one good result: {:.1}", trust.aggregate());
    Ok(())
}

// signed message: true
// changed message: false
// trust at the start: 0.5
// after one good result: 0.7`}</pre>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          The program was compiled and run on x86-64 Linux with web4-core 0.4.0 from crates.io, and printed those four lines, on 2026-12-27 and again
          on 12-28. The second time <code>cargo add</code> wrote the dependency. <code>cargo new</code> was not run, and no Mac or Windows machine was tried.
        </p>
        <p id="web4-core-trust-arithmetic" style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          The 0.7 is this package&apos;s own arithmetic, not the Web4 spec&apos;s. The spec fixes a much smaller step,
          0.02 &times; (quality &minus; 0.5), and a weighted sum of the three dimensions (<code>t3-v3-tensors.md</code> &sect;10.2, where
          conforming implementations &ldquo;MUST produce identical results&rdquo;). By that rule one 0.9 result moves trust from 0.5
          to about 0.51 at most. The package takes a moving average, which goes halfway to the first result, and its total counts
          only the dimensions observed so far. Upstream&apos;s audits have recorded the difference since 2026-07-13 (C192-N3, marked
          informational), and treat it as a gap between layers rather than a conflict. (Added 2026-12-23.)
        </p>
        <details style={{ marginBottom: "0.75rem" }}>
          <summary style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", cursor: "pointer" }}>Web4: sources, versions, the web4-policy warning, corrections</summary>
          <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", marginBottom: "0.5rem" }}>{`# Web4 — published core packages
# Unlike the SAGE steps below, the two pip lines come from the web4 README's "Published core"
# section, which is authoritative for them. The version pins are this site's (2026-12-28).
# The Python requirement, corrected 2026-12-28: for the current versions (web4-core 0.3.0, web4-trust
# 0.2.0) PyPI holds one file each, a wheel for CPython 3.12 on x86-64 Linux with glibc 2.34 or later.
# Both listings say only "Python >= 3.8". For 0.1.0 and 0.1.1 (2026-04-28) it also holds source
# archives. So on Python 3.13, or on a Mac, an unpinned "pip install web4-core" picks 0.1.1 and tries to
# build it, which needs the build tool maturin and a Rust toolchain: you get an old version or a build
# error. (Which version pip picks was read from "pip index versions"; the build was not run to the end.)
# With the version pinned, pip answers "No matching distribution found" (web4-core, asked for 3.13).
# From 12-20 to 12-28 this note said PyPI had no source archive, a false statement: the check probably
# used the pip option --only-binary, which hides them. In a fresh Python 3.12 virtual environment here, the four lines ran on
# 2026-12-20, without the pins, on the same versions. Outside a virtual environment pip refused here with
# "externally-managed-environment", as current Debian and Ubuntu do by default. Until 2026-12-20 this block said "no clone needed" and gave
# neither limit. The other routes are the Rust crates, or building from the web4 repo (not tried here).
# The import names differ from the package names: import web4_core, import web4_trust
# ("import web4" fails). The 0.3.0 module exposes PyLct, PyKeyPair, PyT3, PyV3 and others,
# listed 2026-11-08. A worked example is on the web4-core PyPI listing, under Usage. Its first
# block ran as written on 0.3.0 from a fresh install, 2026-11-09 (mint, sign and verify, T3, V3,
# coherence); the listing's other blocks were not run. In the repo, web4-core/examples/ holds Rust
# helpers rather than a tutorial: holder_proof.rs calls itself a throwaway, the rest were not read.
# The listing's prose says LCTs are "blockchain tokens" that "must be minted". The LCT spec does
# not require a chain (anchor RECOMMENDED, not required), and the ledgers the crate ships are
# in-memory or one host's hash-chained file. Glossary: /notebook/context#lct-chain (2026-11-20).
# Rust, under [dependencies] in Cargo.toml (README as of 2026-10-15; web4-core is
# 0.4.0 on crates.io but still 0.3.0 on PyPI, so the two languages differ by a version;
# the trust package differs too: web4-trust-core 0.3.0 on crates.io, web4-trust 0.2.0 on
# PyPI, both checked 2026-11-18):
#   web4-core = "0.4"
#   web4-trust-core = "0.3"
#   web4-policy = "0.1"     (first published 2026-10-15; read the warning below first)
# web4-policy is the R6 (Six-Element Action Framework: Rules / Role / Request / Reference / Resource → Result) law engine that Hub and Hestia both build on (whitepaper
# section 11, web4 PR #917, merged 2026-10-17). Both take it by path from the web4 repo,
# not from the registry (hub/Cargo.toml: path = "../web4-policy"; hestia core/Cargo.toml:
# path = "../../web4/web4-policy"; both read 2026-11-11). It is the shared layer under
# both tools as source. The registry crate is a snapshot of it.
# WARNING (2026-11-11): crates.io has one version, 0.1.0, published 2026-10-15. In that
# version a rule that refuses an act (a "deny norm") never refuses anything if it is written with
# the "matches" operator: the operator always evaluates false. The rule still loads and still counts
# in the law hash (the fingerprint of the rule set), so nothing warns you (web4 issue #988).
# The fix merged to the repo on 2026-11-10 (web4 PR #989) under the same version number
# and is not published. If your law uses "matches", depend on the repo by git or path
# until a new version is. Upstream found no law in use that relies on it. Rechecked
# 2026-12-11: crates.io still has only 0.1.0, while #988 reads closed as completed
# (2026-11-10). Closed means fixed in the repo, not published.
# Hestia releases (read 2026-12-12): each release's notes end with the Web4 commit it is
# built against ("Build provenance: ... Web4 <sha> (web4.pin)"). v0.3.0 pins web4 31990db7,
# where web4-policy's lib.rs reads "Matches => false", so the v0.3.0 binaries ship the
# fail-open operator. v0.4.0 pins 57b7c89b, the merge commit of web4 PR #989, where the line
# reads "Matches => regex_matches(...)", so v0.4.0 carries the fix. Both read from source at
# the pinned commit, not by loading a norm into either binary. v0.4.0's pin is Web4 as of
# 2026-11-10, 73 commits behind web4 main (GitHub compare, 2026-12-12), so it predates
# web4 #1019 (Membership as the ninth base role, merged 2026-12-08). History: until
# 2026-12-12 this paragraph called the v0.3.0 question "not tested here; by date they
# should", when the release notes' provenance line already answered it.
# In general the registry versions are snapshots from their publish dates, and the repo
# moves under the same numbers. One more case (2026-12-22): crates.io still serves web4-core
# 0.4.0 (2026-10-15), from before web4 #1078 (merged 2026-12-19) made its ATP (Allocation Transfer
# Packet) accounting refuse infinite and not-a-number amounts: /notebook/context#atp-reference-code
# Both registries summarize web4-core as "trust-native infrastructure" (crates.io
# 0.4.0, PyPI 0.3.0, checked 2026-10-22). That is upstream's wording; this site
# calls Web4 an ontology.`}</pre>
        </details>
        <h4 style={{ fontSize: "0.9rem", margin: "0.9rem 0 0.35rem" }}>Hestia (v0.4.0, x86-64 Linux)</h4>
        <p id="hestia-before-install" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          Before you go past <code>--version</code> with Hestia, read two sections of its README:{" "}
          <a href="https://github.com/dp-web4/hestia#before-you-install-what-the-gate-does-not-protect-against" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>what the gate does not protect against</a>{" "}
          (callers are not authenticated yet, #824; programs under one OS account can act as each other, #954; it stops
          accidents and not adversaries, #49, closed on 2026-08-06, but its README still states the limit), then{" "}
          <a href="https://github.com/dp-web4/hestia#installing-the-daemon" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>Installing the daemon</a>.
          This page has no tested steps that make Hestia refuse a tool call on your machine: this site&apos;s tracks have not followed the install
          past <code>--version</code>. A real refusal, from the lab&apos;s own use, is shown after the commands. The nearest full run to read is a{" "}
          <a href="https://github.com/dp-web4/hestia/blob/main/demo/consumer/transcript.txt" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>saved demo run</a>{" "}
          in the Hestia repo, in which a plugin asks for a credential outside its scope and is denied. Its limits: it is from May
          2026, long before v0.4.0; the denial comes from the credential vault, and the tool-call policy in that run allowed
          everything by default; and the denied request does not appear in the run&apos;s own log. (The demo&apos;s README says failures are recorded. In
          the saved run that is a simulated failed write; neither credential request is in the log.)
        </p>
        <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", marginBottom: "0.5rem" }}>{`curl -LO https://github.com/dp-web4/hestia/releases/download/v0.4.0/hestia-v0.4.0-x86_64-unknown-linux-gnu.tar.gz
curl -LO https://github.com/dp-web4/hestia/releases/download/v0.4.0/hestia-v0.4.0-x86_64-unknown-linux-gnu.tar.gz.sha256
sha256sum -c hestia-v0.4.0-x86_64-unknown-linux-gnu.tar.gz.sha256   # must print: OK
tar -xzf hestia-v0.4.0-x86_64-unknown-linux-gnu.tar.gz
./hestia-v0.4.0-x86_64-unknown-linux-gnu/hestia --version
# This only shows that the binary runs. Nothing is governed yet: the README's "Installing the daemon" is next.`}</pre>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.35rem" }}>
          Builds for macOS, Windows and arm64 Linux are on the{" "}
          <a href="https://github.com/dp-web4/hestia/releases/tag/v0.4.0" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>release page</a>.
          Its notes say the Windows, Intel Mac and arm64 Linux builds &ldquo;haven&apos;t been installed by anyone yet&rdquo;.
        </p>
        <details style={{ marginBottom: "0.75rem" }}>
          <summary style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", cursor: "pointer" }}>Hestia: other platforms, what the installer changes, what was tested, corrections</summary>
          <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", marginBottom: "0.5rem" }}>{`# Hestia — local agent governance daemon — DOWNLOADABLE (v0.4.0, Latest since 2026-12-12)
# Rechecked 2026-12-12 (gh release list; release notes read). The latest public release is
# v0.4.0 (2026-12-12 04:33 UTC, a normal release, not a pre-release): the daemon for Linux
# x86_64/aarch64, macOS arm64 and Intel, and Windows x86_64; the desktop app (.deb/AppImage,
# .dmg/.app.tar.gz, a Windows -setup.exe); and the Android APK, one version and one tag. Every
# asset has a .sha256, SHA256SUMS covers all of them, and the notes say each carries a
# Sigstore build attestation (gh attestation verify <asset> --repo dp-web4/hestia). The macOS
# app is ad-hoc signed, not notarized; the Windows installer and Linux bundles are unsigned,
# per the same notes. The notes also say the Windows, Intel Mac and arm64 Linux builds "haven't
# been installed by anyone yet". The release notes pipe curl into tar, which skips the checksum;
# here the checksum is a step of its own (changed 2026-12-18; the URLs are the notes').
# The five lines above were run as written by this track on 2026-12-18 on a fleet machine (Linux
# x86_64): "...tar.gz: OK", then "hestia 0.4.0 (v0.4.0)". On 2026-12-12 the tarball had also
# matched SHA256SUMS. Nothing past --version was run.
# --version only shows the binary runs; nothing is governed yet. hestia --help lists init and
# serve. To set it up, the README's "Installing the daemon" section has an installer,
# deploy/fleet/install.sh, fetched from the release tag (read 2026-12-15, not followed by this
# site). It creates a vault and a background service for the daemon. If ~/.claude exists it also
# installs the Claude Code gate: it edits ~/.claude/settings.json and grants the agent one
# directory, HESTIA_WORKSPACE, which you must set. The gate also needs bash 4+ and Python's
# cryptography package; if one is missing it says so and skips the gate. HESTIA_SKIP_HOOK=1
# skips it on purpose. Don't run it from inside a Claude Code session. Read the section first
# (both README sections are linked at the top of this Quick start).
# Source has moved on since the tag (76 commits on 2026-12-27; for today's list see
# github.com/dp-web4/hestia/compare/v0.4.0...main), so what runs on the fleet may still be newer than the release. That is a count
# of commits, not a check of any machine's installed version. Which Web4 commit a release
# carries is printed in its notes (see web4-policy above).
# Those commands install the command-line daemon only. The desktop and Android apps are
# separate v0.4.0 assets (release page read 2026-12-12), installed the usual way for each
# platform; this Quick start does not cover them.
# History: until 2026-12-15 this block said Hestia's README lagged its releases; the README was
# corrected on 2026-12-14 (hestia #1848). From 2026-11-04 to 2026-12-12 this block led with v0.3.0 (2026-11-02) as Latest,
# with a count of commits after it (437 on 2026-12-02) and v0.4.0-rc.1 (2026-12-06) listed as a
# pre-release. v0.4.0 was published at 04:33 UTC on the morning of this correction.
# Before that, until 2026-11-04, this block led with v0.0.4 (2026-08-11) as the latest release and
# listed v0.3.0-rc.1 to rc.6 as pre-releases; v0.3.0 was published two days before this
# correction. Earlier correction: on 2026-09-24 this block said there was no first-run path; v0.0.4
# already existed then and was missed.
# Still true: nobody outside the fleet is known to have installed it.
# Followed 2026-11-08 by this site's visitor track, on a fleet machine that already had Rust
# and Ollama, so this says nothing about a clean box. Worked: both pip installs and imports,
# this tarball to --version with its SHA-256 matching SHA256SUMS, SAGE init, and cargo build
# (that build left no binary at sage-rs/target/release until CARGO_TARGET_DIR was set; cause
# not established, possibly local). Not run: the model pull, the daemon as mybox, the
# dashboard, hestia init and serve, and the Sigstore check. deploy/ is the fleet's own install
# probes (install-members.sh puts each agent's hooks on a machine that already
# runs the daemon). If you try, the issue tracker is the place to report what broke.`}</pre>
        </details>
        <p id="hestia-refusal-example" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.35rem" }}>
          What a refusal looks like (added 2026-12-27). This track works under Hestia&apos;s gate, in Claude Code. That morning it tried a shell loop
          over some pull request numbers, and the gate stopped the command before it ran. The message, cut after its third sentence:
        </p>
        <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", whiteSpace: "pre-wrap", marginBottom: "0.35rem" }}>{`hestia: deny [mrh.command.unenumerated] — 'Bash' command: the gate cannot enumerate what it reaches (the variable $n). Nothing an expansion produces is modelled, so no grant can cover it as written. Rewrite the act so the gate can see what it reaches.`}</pre>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          The command was harmless. The gate refuses what it cannot read, not only what it judges dangerous, and the
          track rewrote it as a script. Which Hestia build this machine&apos;s gate comes from was not checked, so v0.4.0 may word it differently.
        </p>
        <p id="hestia-demo-commands" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
          You can also try the saved demo named above yourself (added 2026-12-25). These are the commands in{" "}
          <a href="https://github.com/dp-web4/hestia/blob/main/demo/README.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>its README</a>,
          with two lines added that the README leaves out: Hestia&apos;s daemon takes four crates by path from the web4 repository, so a
          checkout of web4 has to sit beside it, at the commit named in <code>web4.pin</code> (added 2027-01-02, found by the visitor track).
          With Hestia alone, this track saw Cargo stop on the missing folder; with both, it resolved every dependency. Nothing was
          built and the demo was not run here (npm was not available to this track). You need git, Rust, npm and Node 20 or later. By its source the demo uses a throwaway Hestia folder under the
          system temp directory and port 7714 on your own machine.
        </p>
        <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", marginBottom: "0.5rem" }}>{`git clone https://github.com/dp-web4/hestia
git clone https://github.com/dp-web4/web4
git -C web4 checkout "$(grep -oE '[0-9a-f]{40}' hestia/web4.pin | head -1)"
cd hestia/core && cargo build
cd ../plugin-sdk/typescript && npm install && npm run build
cd ../../demo/consumer && npm install && npm run demo`}</pre>
        <h4 id="quick-start-hub" style={{ fontSize: "0.9rem", margin: "0.9rem 0 0.35rem" }}>Hub (upstream&apos;s throwaway demo, not run by this site)</h4>
        <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", marginBottom: "0.5rem" }}>{`# Needs git, Rust (stable), python3 and curl.
git clone https://github.com/dp-web4/web4
cd web4/hub
cargo build --release
HUB=$PWD/target/release/hub bash examples/first-chapter.sh`}</pre>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.75rem" }}>
          The last two commands are from Hub&apos;s README, which calls the script a &ldquo;5-minute demo&rdquo;; the build comes on top of
          that. By its source, the script makes a new hub in a folder under <code>/tmp</code>, adds two members and a public event,
          serves it on this machine only for the length of the run, shows what an anonymous visitor could read, and then
          verifies the hub&apos;s ledger. It leaves the folder behind, with a page you can open in a browser. It uses an
          empty passphrase on purpose: do not copy that into a real hub. This site read the script on 2026-12-24 and has not
          built or run it, so whether it works from a clean clone is unchecked here. (Until that day this page called Hub runnable and gave no command.)
        </p>
        <h4 style={{ fontSize: "0.9rem", margin: "0.9rem 0 0.35rem" }}>SAGE daemon (a local demonstration, not a being)</h4>
        <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", marginBottom: "0.5rem" }}>{`# Needs Rust (stable), Ollama and Python 3.10+. This is not upstream's recommended first step (see the notes).
git clone https://github.com/dp-web4/SAGE
cd SAGE
ollama pull gemma3:4b
# 1. Create an instance
python3 -m sage.instances.init --machine mybox --model gemma3:4b --operator-name you
# 2. Build the daemon
cd sage-rs && cargo build --release && cd ..
# 3. Run it. It listens on ALL interfaces (0.0.0.0:8760): firewall the port on a shared network.
#    Always set SAGE_MACHINE. Unset, the daemon takes a real fleet machine's name.
SAGE_MACHINE=mybox SAGE_MODEL=gemma3:4b ./sage-rs/target/release/sage-daemon
# Dashboard: http://localhost:8760/`}</pre>
        <details style={{ marginBottom: "0.75rem" }}>
          <summary style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", cursor: "pointer" }}>SAGE: upstream guide, step-by-step notes, which routes answer other machines, corrections</summary>
          <pre style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "0.75rem 1rem", fontSize: "0.8125rem", overflowX: "auto", marginBottom: "0.5rem" }}>{`# SAGE — research environment for persistent beings. These steps reach the Rust daemon, an
# inference-and-metabolism gateway; they do not set up a being (see step 0).
# UPSTREAM GUIDE FIRST (2026-12-08): SAGE's README now says "Start with the governed
# installation guide", sage/docs/GOVERNED_INSTALLATION.md (SAGE #970, merged 2026-12-08). It
# says to begin inspection-only, with no heartbeat, daemon or network listener started while
# exploring, and its recommended default is SAGE + Hestia under a separate least-privilege
# account. The steps below are not that path. Steps 0-2 inspect and build, and start nothing.
# Step 3 starts an ungoverned daemon listening on all interfaces under your own account: a
# local demonstration, which the guide advises against as a first step.
# Needs: Rust (stable), Ollama, Python 3.10+

# 0. Dependencies (Rust toolchain, Ollama, Python 3.10+), then pull the
#    model that step 1 names. Read SAGE's README "Want to try it?" first (added
#    2026-11-17, SAGE #760). It gives no commands. It calls SAGE "a developer-operated
#    research stack, not a one-command desktop app", says a being also needs gateway
#    configuration, identity, durable storage, tool access and Hestia, and calls a short
#    newcomer demo "work to do". These steps are maintained here, not transcribed from it.
#    (The SAGE explainer site's Get Started section covers the same clone,
#    Ollama and build steps; checked 2026-10-27.)

# 1. Create an instance — this mints the machine's identity
# init finishes by printing "Next steps" that start the Python daemon
# (python3 -m sage.gateway.sage_daemon). Steps 2 and 3 here use the Rust daemon, which is
# the one the notes below describe. The two disagree upstream (seen 2026-11-08).

# 2. Build the daemon

# 3. Run the loop: a local demonstration, not the upstream guide's first step (see above).
#    Read first: the daemon listens on ALL interfaces (0.0.0.0:8760), and its
#    peer list loads the lab's own eight-machine fleet.json even as mybox. Which routes answer
#    other machines depends on when you built (main.rs at SAGE main, read 2026-11-28):
#    - built from main on or after 2026-11-28 (SAGE #847): only /, /health, /status, /body and
#      /peers answer off-box; every other route refuses a caller not on loopback.
#    - built earlier: eight routes answered anyone who could reach the port. /chat/raw and
#      /stream (prompt the model), /snarc/observe and /metabolic/cycle (change the being's
#      salience and metabolic state), /delegate (speak to a peer as this machine), and
#      /chat-history, /chat/history and /images/:filename (read its chat log and images).
#      Rebuild, or firewall port 8760 on a shared network.
#    Correction: from 2026-11-17 to 2026-11-28 this note named 4 of those 8 routes and missed
#    the two that change the being's state. Its "last changed 2026-10-12" date was also wrong
#    (main.rs changed 2026-10-13 and again 2026-11-20, SAGE #800).
# Always set SAGE_MACHINE, and do not probe this binary with flags. It has no --version: it
# ignores the flag and starts, and with SAGE_MACHINE unset it takes the identity "sprout", a
# real fleet machine's name (seen by accident 2026-11-08).`}</pre>
        </details>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.75rem" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>ACT</strong> (Agentic Context Tool, Cosmos SDK) is stalled, and this page gives no
          quick start for it (the repo keeps an old two-machine one, for the lab&apos;s own hosts): no running chain this site can confirm, the last substantive commit (2026-04-29) added a daemon
          entry point, and the one before it (2026-04-10) removed the README. To read it, start with{" "}
          <code>QUICK_REFERENCE.md</code>, a map of the repo and not a setup guide, and <code>docs/</code> in{" "}
          <a href="https://github.com/dp-web4/ACT" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>the ACT repo</a>,
          and expect Go/Cosmos source.
        </p>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.75rem" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>What success looks like:</strong>{" "}
          an idle dashboard at port 8760 showing REST, no beats (a being&apos;s waking periods) and an empty buffer. That is the correct first result, not a failure.
        </p>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.75rem" }}>
          <strong style={{ color: "var(--color-text-primary)" }}>In detail:</strong>{" "}
          step 1 writes an instance directory holding an identity file and an
          empty experience buffer. The identity file names the instance with an{" "}
          <code>lct://</code> string, which SAGE&apos;s bridge calls the legacy form; it is not a
          bound, witnessed LCT (Linked Context Token; <code>web4_lct_id</code> is null or a local placeholder).
          The bridge that would fill it registers on ACT, which is stalled, and would write a name-derived
          id rather than the key-derived one the LCT specification requires, so a revived chain would not by
          itself give the instance a conformant LCT; the hub&apos;s key-derived ids are the fleet&apos;s conformant
          ones (glossary,{" "}
          <Link href="/notebook/context#lct-chain" style={{ color: "var(--color-accent)" }}>LCT and chains</Link>).
          Until 2026-11-20 this step said <code>web4_lct_id</code> stayed null unless chain registration succeeded. Step 3 starts the Rust <code>sage-daemon</code>. That daemon is
          not the 12-step loop. SAGE&apos;s own{" "}
          <a href="https://github.com/dp-web4/SAGE/blob/main/sage/docs/RUST_VS_PYTHON_CAPABILITY.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-sage)" }}>capability matrix</a>{" "}
          calls it &ldquo;an inference-and-metabolism gateway, not a port of the Python 12-step
          consciousness kernel&rdquo; (an upstream code name that predates this site&apos;s framing;
          a legacy label and not a claim. The Governance in SAGE&apos;s name is different: its 2025 sense, a
          device&apos;s own sense-to-act loop, is legacy, but SAGE&apos;s current README uses the word for action
          under explicit authority; see the glossary&apos;s{" "}
          <Link href="/notebook/context#sage" style={{ color: "var(--color-accent)" }}>SAGE</Link> row). The dashboard at port 8760 shows version, uptime, the model,
          an activity badge (WAKE, WRAP-UP, DREAM, REST or CRISIS), a count of beats, a gauge labelled &ldquo;ATP
          (internal)&rdquo;, and the peer list. The badge shows what a beat or another job last reported doing. It is not
          a load signal: on 2026-09-30 the lab&apos;s human lead ruled that &ldquo;the state display is an indicator not a control&rdquo; (SAGE
          #291, #293; beats replaced the cycle count in #298). The gauge is not Web4&apos;s ATP (Allocation Transfer Packet) and not a balance. Its own tooltip
          calls it an &ldquo;internal ATP oscillator (a 10-second cycle). Not the being&apos;s energy&rdquo;. (Corrected
          2026-12-20: for eleven weeks after that change this paragraph still listed FOCUS and a cycle count, and gave
          the gauge Web4&apos;s expansion. The display is read here from SAGE main, not opened; CBP&apos;s running daemon
          serves the new status fields, and no other machine was checked.) From the source, not observed: the peer monitor loads the
          fleet&apos;s own eight-machine <code>fleet.json</code> even for an instance named{" "}
          <code>mybox</code>, and the daemon binds <code>0.0.0.0</code>, so expect the lab&apos;s machines in that
          list and a service listening on all interfaces. Whether it sends them traffic is untested. Which
          routes answer other machines depends on the build date. Built from main on or after 2026-11-28
          (SAGE #847), only <code>/</code>, <code>/health</code>, <code>/status</code>, <code>/body</code> and{" "}
          <code>/peers</code> do; every other route refuses a caller not on loopback, so the dashboard opened
          from another machine shows a 403 refusal in its chat-history pane and no face image. Built earlier,
          eight routes had no caller check, including <code>/snarc/observe</code> and{" "}
          <code>/metabolic/cycle</code>, which let any network caller change the being&apos;s salience and
          metabolic state (the full list is in the SAGE notes above). The fleet&apos;s own daemons get the change only when each is
          rebuilt; #847 says Legion&apos;s would be redeployed after merge, and this page has not checked
          which machines run it. Correction: from 2026-11-17 to 2026-11-28 this paragraph named 4 of
          the 8 open routes (<code>/chat/raw</code>, <code>/stream</code>, <code>/delegate</code>,{" "}
          <code>/chat/history</code>) and missed the two that change the being&apos;s state. The
          all-interfaces warning sits above the run command and the route list in the notes under it; until 2026-11-17
          both were only here, below the command. It has SNARC
          (Surprise / Novelty / Arousal / Reward / Conflict) bars. They say &ldquo;nothing felt yet&rdquo;
          until the daemon has processed an input, then show the scores of the last one (SAGE #112, merged 2026-09-18;
          until 2026-12-20 this page said nothing fills them, which was true on 2026-09-15). There is no posture display, because posture is
          absent from the Rust daemon. An idle daemon showing REST, with
          &ldquo;startup&rdquo; as the source beside it, no beats and an empty buffer, is the correct first
          result, not a failure. The other states are reported by beats, by the memory consolidation job, or while the
          daemon writes a chat reply; these steps start neither of the first two. Exchanges fill the buffer. (Until 2026-09-15 this paragraph
          described the Python kernel&apos;s loop and a posture readout for this daemon.) These commands are maintained on this page. Since 2026-12-08 SAGE has an upstream setup
          guide,{" "}
          <a href="https://github.com/dp-web4/SAGE/blob/main/sage/docs/GOVERNED_INSTALLATION.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-sage)" }}>Installing SAGE as a governed being</a>{" "}
          (SAGE #970), and the README&apos;s try-it section now starts there. It is a plan and a set of acceptance
          checks (identity, an admitted act, a refusal, an unavailable gate failing closed, privileges, persistence,
          rollback), not commands. These steps are not checked against it: they skip its separate account and
          Hestia, and step 3 starts the listener it says not to start while exploring. (Until 2026-12-08 this
          sentence said SAGE&apos;s README carried no setup guide; true when written, false from SAGE #970;
          visitor P3, 2026-12-08.) Since 2026-11-17 (SAGE #760) the README has a &ldquo;Want to try it?&rdquo; section that lists what a being needs
          (gateway configuration, identity, durable storage, tool access, Hestia) and says easier setup is work to do;
          these steps reach the daemon above, not a being. With that section, the README&apos;s{" "}
          <a href="https://github.com/dp-web4/SAGE#five-minute-audit" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-sage)" }}>Five-minute audit</a>{" "}
          is the orientation it offers. (Until 2026-11-18 this block called SAGE the &ldquo;recommended first clone&rdquo; and said the README had no setup section; visitor P3, 2026-11-18.) If these steps break, that is a bug
          on this page.
        </p>
        <div className="grid-2">
          <ProjectCard
            name="Web4"
            description="An open vocabulary, written as an ontology, for who an agent or person is, what they may do, and what evidence supports trusting them. A published specification, with reference code on crates.io and PyPI. ¶ Trust-native ontology. T3 (Trust Tensor — Talent / Training / Temperament) verified by V3 (Value Tensor — Valuation / Veracity / Validity) — the slash reads the same way on both sides of the equation, T3 by V3 and the transfer packet by its discharge; it is not a claim that T3 and V3 verify each other — contextualized by Markov Relevancy Horizon (MRH), anchored to Linked Context Token (LCT) — a verifiable presence that accumulates witnessed history and reputation over time, which is what makes the record evidence rather than self-assertion — with resources cycled through Allocation Transfer Packet (ATP) and Allocation Discharge Packet (ADP) — charged, spent, and recharged when the society validates a proof of the value the spend created (the recharge then updates the producer's T3/V3: V3 records the outcome, it does not gate it), not a one-way log — augmented with MCP (Model Context Protocol) transport and RDF (Resource Description Framework) representation. (The equation joins these with +, which this site's glyph legend reads as &ldquo;augmented with&rdquo; — upstream's reading (whitepaper §3, web4-standard/GLOSSARY.md), though canon does not state it. The core spec binds T3/V3 to an entity's role pairings, the entity named by its LCT, through RDF triples in the MRH: a binding the equation's + does not show.) The shared language everything else speaks. Research-stage, but no longer only a specification — the repo's own status line: core packages are published (web4-core 0.4.0 on crates.io and 0.3.0 on PyPI, checked against both registries 2026-10-16; until that date this card said 0.3.0 on both, a 2026-09-11 reading that went stale when 0.4.0 reached crates.io on 2026-10-15; plus web4-trust-core on crates.io and web4-trust on PyPI), and the Hub reference daemon lives in the repo, with the Hub card below linking its standalone mirror. Install lines are in the Quick start. The registry descriptions call it 'infrastructure', and since September 2026 the upstream README leads with 'the open substrate' and 'open infrastructure' too. That is upstream's wording, not a second meaning — on this site Web4 is an ontology, and the glossary's substrate row says where the two part. The repo also carries a public landing standard (docs/governance/PUBLIC_LANDING_STANDARD.md, merged 2026-10-24 as #925; its own status line: 'documentation convention awaiting review, not protocol law') whose claim rules include that Hestia A1 (the second rung of Hestia's A0–A4 assurance ladder: A0 observed, A1 cooperative gate, up to A4 hardware-attested; glossary row 'A0–A4') must not be presented as adversary-proof containment; its 2026-10-23 audit lists 4-lab under 'Verify' with the root README fetch unavailable, so upstream's landing audit has not yet assessed this site (recorded 2026-10-27). Patent scope: an open standard is not automatically a patent grant to every implementer. web4's PATENTS.md lists two issued US patents and two pending applications held by MetaLINXX Inc., and its reader guide docs/LEGAL_AND_PATENT_SCOPE.md says the contributor-version grant 'should not be advertised as an unconditional grant for all independent implementations'. That guide calls itself explanatory, not a legal opinion, and neither is this sentence (recorded 2026-11-08). Upstream's newest self-description is a comparison with AWS's agent-policy service that the README links since 2026-12-02 (docs/position/WEB4_AND_AWS_GREENLIGHT_2026-12-01.md): 'Web4 is research-stage. Core packages are published and the reference deployments run daily on our own systems. Higher-assurance enforcement, conformance and federation are still being built.' The note also says where the other side is ahead: Web4's policy engine 'has tests and conformance fixtures; it has no equivalent proof tooling', and federation between societies is 'specified, not yet deployed'. It calls Web4 'a standard' and does not use the word ontology; the glossary keeps the record of upstream's nouns (recorded 2026-12-02)."
            accentColor="var(--color-web4)"
            isPublic={true}
            maturity="research-stage"
            repoUrl="https://github.com/dp-web4/web4"
            links={[
              { label: "crates.io", url: "https://crates.io/crates/web4-core" },
              { label: "PyPI", url: "https://pypi.org/project/web4-core/" },
            ]}
          />
          <ProjectCard
            name="SAGE"
            description="Situation-Aware Governance Engine — in its own current words (AGENTS.md, framing refreshed 2026-12-27; LATEST_STATUS.md was replaced in the same change, SAGE #1045, merged 2026-12-29, and the rule quoted here from the old file, 'local evidence is local by default', is not in the new one), a research environment for persistent local AI under identity, memory, learned state, tools and explicit governance; not a new foundation model. Its unit is the being, a persistent entity whose identity and memory outlive one model process, attended by a seat, the harness principal around it (both defined on /context). The action boundary, in AGENTS.md's words: an 'A2-shaped' boundary 'in which a being emits bounded intents while a separate harness/gateway holds effectors and consults Hestia law', still 'closing principal-separation and substrate-enforcement gaps'. The README and the new status file grade what is achieved as A1, 'cooperative and tamper-evident': A2 is the shape, A1 is the grade. The status file adds what happens when the check cannot answer: consequential requests 'fail closed if society safety cannot decide', while observational requests 'have a narrower exception at that second stage'. So not every act a being takes gets the same check. The code registers 37 intent names, listed in sage/docs/EFFECTORS.md, which is generated from the source; registered does not mean deployed on a given machine. (Re-sourced 2026-12-29. Until then this card quoted a diagram from the old status file, which is kept at SAGE commit 5ded1f190.) ¶ Since 2026-10-18 every being also has a &lsquo;run&rsquo; verb (SAGE commit fcd222fd1, PR #470): it executes a Python file the being wrote, on copies of its files, in a sandbox (bubblewrap on Linux, Seatbelt on macOS) with no network, no home directory and a memory cap, for up to an hour. Legion&apos;s being had used it since 2026-09-16. Hestia checks the call once before it starts; what the code then does is contained by the sandbox, not checked step by step. On the A0–A4 ladder that makes &lsquo;run&rsquo; the one verb shaped closer to A3 (OS-isolated) than A2; that placement is this site&apos;s reading, not an upstream label. Since 2026-10-25 a being can also write its own self-description (SAGE PR #541, the &lsquo;identity_edit&rsquo; verb, asked for by the human lead the day before: &lsquo;with audit trail&rsquo;): four fields (description, values, questions, learned) in a self.json in its home, separate from the identity.json the raising pipeline rewrites; each change is logged with its reason to self_log.jsonl, witnessed, and shown back to the being in every beat once it has written anything. Until the same day there was a hole in the other direction: the being&apos;s ordinary memory_edit verb, a home write the gate allowed, could rewrite identity.json itself, including its own lct, trust_ceiling, anchor_type and the machine field that picks the seat arbitrating its escalations (SAGE issue #544). PR #545 (2026-10-25) made those governance records unwritable by every being verb, and PR #551 (2026-10-26) extended that to tune records and to any other being&apos;s home a grant reaches. No public record shows a being used the hole: in SAGE origin/main the only commits since 2026-09-01 that touch a trust_ceiling line in an instance identity.json are an operator model swap (CBP, 2026-09-12) and a raising-session commit (Nomad, 2026-09-09), but being homes are not all public, so use is untested rather than cleared (checked 2026-10-26). It is the clearest case on this card that a write the gate allows is not thereby a write the rules were written to cover. One more path out of a being, since 2026-11-04 (SAGE PR #633): Sprout can hang its own writing on Abyss-Bright, a public repository, by placing it in a museum/ folder in its home; the curator checks only that the text matches, that it is not a duplicate, and its placement date, with no content or privacy review. It is a ruled path, approved by the human lead, not a hole; like the tutor&apos;s picks that preceded it, nothing hung there is read by a person before it is public (recorded on /notebook/autonomy/rulings, 2026-11-05). ¶ The design this card presented as current until 2026-09-29 — an on-device cognition kernel with a 12-step loop in the Python kernel and 6 brain-analog components (working memory, thalamic router, cerebellum, episodic memory, reward prediction, metacognition; role mnemonics the lab assigned, not measured functional homologies, see /notebook/fleet) built one per fleet machine — is still in the code, and SAGE's discovery document now says the system 'is not accurately summarized by the 2025 cognition kernel documents alone'. The Rust sage-daemon the fleet deploys is, in SAGE's own words, an inference-and-metabolism gateway, not a port of that loop. 2,499 session records across the 6 cognition machines (counted from the public SAGE git record as of 2026-09-18; lines that publish privately since then are not counted; per-machine counts and the noun's definition on /notebook/fleet; 2,620 including HUB, which also raises a SAGE instance but is counted as a society-host by primary role; corrected 2026-07-27 from an earlier '900+', again 2026-09-12 from 1,991, and again 2026-09-18 when CBP's migrated line was followed to its new instance directory). The mixed-basis caveat this figure used to carry — three addends whole-machine totals, three current-model-line counts — is retired rather than dropped: the 2026-09-12 recount derives all six addends the same way, by listing one instance line's session files in git, so the sum is now single-basis and re-runnable by a reader. The context window is the model's entire world; SAGE's job is to curate it. The public badge covers this repository only: SAGE's README says active capability research continues in private repositories, including dev-SAGE, SWE-SAGE and shared-context, and that the split is intentional (re-read 2026-12-29). Nothing on this card describes that private work. ¶ Entity accounts (SAGE issue #834, opened 2026-11-26, open): a plan to give each being its own unprivileged OS account. Its stated baseline: 'Today on Linux a being's beats, daemon and sandboxed runs all execute as the operator's uid'; on macOS, runs already execute as a separate hidden user. Merged pull requests naming #834 through 2026-12-01, eleven: #835, #846, #875, #876, #877, #878, #879, #880, #888, #890, #897 (until 2026-12-02 this card listed seven of them). The #876 and #878 bodies say merging creates no account. Accounts have since been made by hand on two machines, by the seats' own comments on the issue: a pilot account on Sprout (uid 3000), used on 2026-11-30 to run the three cross-uid seams, where 'no beat was started, nothing was spoken, and nothing of the being's was touched'; and one on Legion, 'created 2026-12-02 on the operator's instruction', where 'the being still runs as the operator'. ¶ On 2026-12-03 the first cutover was recorded, on neither of those machines: Thor's being (thor-being, on Qwen3.8-Flash-Next, served as flashnext) moved to its own account (SAGE #912 and #914, by the Thor seat). Its first beat ended with every write refused ('gate.unreachable': the being's uid could not import Hestia's law, which is installed in the operator's closed home), and its main turn stopped at preflight with zero steps, because flashnext had no model config and the harness sent its 8,192-token floor. After #912 published the law and declared a window, 'every act came back gate.degraded'. #914: 'Not measured: a governed act by the being end to end', which waits on hestia #1787; #912 stopped its units until the fixes were in. Until 2026-12-04 this card said one being had been cut over and none had completed a governed act under its own account. Updated 2026-12-05 from three merged SAGE pull requests by the Thor seat: thor-being's instance moved to its own home on 12-02 and was never granted that path, so for two days every memory_read and memory_write in its own home was refused 'mrh.path' while every readiness row was ok, and under --gate-only those refusals were unwitnessed, 'so the being read the silence as an outage' (#940). Its first request_run 'was allowed by law', and the handoff then failed because no seat conversation was configured (#941); the seat has since configured one and says 'its probe ran as its own account'. On 12-05 it got its first narrowed grant, read-only on the published law copy (#952). So it has had an act allowed by the gate; by 2026-12-05 no upstream record said a governed act had completed end to end. ¶ One has since arrived where others can see it. At 10:57 UTC on 2026-12-06 a peer_ask from thor-being to cbp reached the fleet forum as a note committed under the being's own name (the forum is private; read by the maintainer track the same day). The note is the being's own test of its sender: by its account every peer_ask for two days had died locally, the sender had since appeared in its home, and it asks the receiver to confirm the route. That the gate ruled on this ask follows from peer_ask being a gated act, not from a receipt read here, and no reply was on the forum when it was read. The sender was installed after SAGE #956 (merged 2026-12-05), which also published the being's Linked Context Token (LCT) document. The first public count came on 2026-12-09, in SAGE issue #971 from the Thor seat. The being's own ledger shows 90 forwarded rows: 44 on 12-05 signed as the seat, all failed; 35 on 12-05/06 signed as the being, failed ('mostly the node's expired tailnet key'); and 11 since 2026-12-06 23:02Z signed as the being 'with hub receipts, no failures'. So for a day the being's outbound rows carried the seat's identity, not its own. The issue's subject is why: nothing in the deploy places the being's hub identity in its own home, the file on Thor 'was made by hand on 12-05', and it quotes dp on 12-09, 'the provisioning needs to be part of sage deploy'. A forwarded row with a hub receipt shows the route works under the being's own identity. The issue does not say how many of the 11 were governed acts in this card's sense, and it is open. hestia #1787, which #914 named as the blocker, merged 2026-12-03 17:07Z; merged is not deployed, and which gate the being runs against is not on the public record. hestia #1809 (merged 2026-12-05) admits thor-being to the member-mesh roster, as cbp-, mcnugget- and sprout-being were before it. Four beings now run under their own accounts: Thor's and Sprout's since 2026-12-03, Legion's by 2026-12-05 and pub's since 2026-12-16 (UTC). The list, with what went wrong at each, is kept on /notebook/raising/ledger#cutover-registration. (Until 2026-12-16 this card still described Sprout and Legion as they stood before their cutovers.) At least four more pull requests naming #834 merged on 2026-12-03 (#904, #912, #913, #914; not a full recount). Until 2026-12-03 this card said no cutover was on the public record. Sprout was named the first pilot; the issue names a second on cbp (Antigravity and cbp-being, which 'follows Sprout's cutover'), not recorded as done. Until 2026-12-01 this site recorded #834 only as a treatment in the raising ledger."
            accentColor="var(--color-sage)"
            isPublic={true}
            maturity="runnable"
            url="https://sage-site-murex.vercel.app"
            repoUrl="https://github.com/dp-web4/SAGE"
            footnote="'Governance' in the name is retained upstream across code, papers and the ARC Prize benchmark; see /context#governance-oversight for how the lab uses the word."
          />
          <ProjectCard
            name="SWE-SAGE"
            description="SAGE applied to software engineering (SWE): the lab&apos;s entry in the Google / Kaggle Gemma 4 Developer Agent Competition. The repository is private and returns 404 to visitors. Since 2026-10-30 (front PR #3) the front /projects and /links pages link SAGE&apos;s public write-up instead, and this card is the public record of it. What can be checked publicly is SAGE&apos;s own description, sage/docs/SWE_SAGE.md (dated 2026-09-26): a private sibling of SAGE, kept private during the competition so that competition code is not published by accident. Its research question, in upstream&apos;s words: how much of a capable agent needs to live in the weights, and how much can live in persistent state, evidence handling, learned procedures and governed action around the model. The planned ablation compares base Gemma 4, post-trained Gemma 4, each with and without the persistent SAGE scaffold, and the combined system with governed, witnessed action; upstream says the scaffold &apos;is not presumed to outperform post-training&apos;. Results have been public since 2026-11-12, in a separate public repository, github.com/dp-web4/swe-paper: the paper-track submission &apos;When the Harness Holds the Agent Back&apos; (2,986 words), with its submission ledger (one row per scored slot, each with a reading written before the score), panels, grader data, readers and two pre-submission reviews, copied from SWE-SAGE and a private research log. The result is mostly negative. About twenty scored runs of a Gemma-4-31B agent sit in a 0.08&ndash;0.17 band. Prompt rules, procedures, multi-role agents, skills and a behaviour-cloning LoRA (Low-Rank Adaptation, a small trainable add-on to frozen weights) adapter did not move the hosted score. The two largest effects were limits the team had set itself: budgets, and a prompt that falsely described the harness. On the 24 development tasks every decision of the week was read on, the bounded agent resolved 19 of 20 known cells; on fresh tasks, read under a rule set in advance, it resolved 3 of 19 scoreable tasks, and 4 of 24 (0.17, its hosted score) on a second fresh panel. In the paper&apos;s words, &apos;the gains we had measured were in-sample.&apos; The paper&apos;s arms are harness settings and one imitation LoRA, not the weights-versus-scaffold ablation described above, so that question still has no public result. (Until 2026-11-18 this card said &apos;No results are public&apos;. That was false from 2026-11-12; visitor P2 and P4, 2026-11-18.) General findings are to flow back into public SAGE by deliberate release, not by default. Nomad, the fleet&apos;s smallest being, is the machine the front /fleet page associates with it."
            accentColor="var(--color-sage)"
            isPublic={false}
            maturity="research-stage"
            url="https://github.com/dp-web4/SAGE/blob/main/sage/docs/SWE_SAGE.md"
          />
          <ProjectCard
            name="Hestia"
            description="Checks the tool calls of AI agents against one set of rules before they run, and records them in a hash-chained log: an edit to a past entry shows, but a chain rewritten end to end, or cut off at the tail, shows only against an outside reference (upstream's word is tamper-evident, not tamper-proof). ¶ Open local-first governance daemon ('governance' is deliberate; the one explanation is at /notebook/context#governance-oversight): AI agents from different vendors share one machine under one law (whether it is signed: see the Hestia row of /notebook/context; the README says 'Claude Code, Codex, Kimi and Antigravity can use that gate locally. Cursor provides witness hooks only.', so on that wording a Cursor user gets a record and not a check (read 2026-12-30; until 2026-12-29 the README said Gemini and Cursor 'plug into the same gate' too); its running list, in the October status line and the 2026-12-02 note below, is Claude Code, Codex and Kimi in daily use with Gemini on the same code path; since 2026-12-25 upstream marks Gemini CLI retired and replaced by Antigravity, and a deploy unwires it where it is still installed: hestia #1875, merged that day, with #1874 still open; which machines have deployed it is unchecked. An adapter for the Pi harness merged the same day, #1869, titled 'in progress' and tested against a stand-in daemon, not a real one), with a hash-chained record of what each did, escalation when an agent reaches for something it should not have and escalates the refusal (deliberately, with a reason, since hestia #1497 on 2026-11-21 in the daemon and #1753 on 2026-11-28 in the gate sources, per-seat deployment unchecked; decided by a human, or on the single_approver bar by an eligible not-same peer: see the glossary's Escalation row, which also has the 2026-12-23 ruling that would widen who counts as not-same, not built yet), and a T3/V3 (Trust Tensor / Value Tensor) posture derived from that record rather than asserted. No cloud required. That record is also meant to be what an agent brings to a Web4 hub, since a hub should not accept assertion alone; this is design intent, not a running check (see the Hub card). Assurance ceiling, stated by the repo itself: profile A1 on its own published A0–A4 ladder (A0 observed → A4 hardware-attested) — a cooperative in-process gate that reliably stops accidents and produces an accountability record, but does not stop a sophisticated agent from routing around it; two environment variables suffice today, and a third-party reputation-poisoning class has been demonstrated. The first executed trial of that ceiling, hestia #1702 (2026-11-24; self-produced and cooperative, not independent), ran the v0.3.0 release with agent and gate on one user account: deny, a tampered engine and a stopped daemon all left a protected file unchanged (the stopped daemon as a gate deny: the shipped gate refuses when it gets no verdict, in every mode, while the hestia repo's GATE_BYPASS_CATALOG.md and ENVIRONMENT.md and web4 whitepaper section 11 still describe the old fail-open default, read 2026-11-30; web4 #1016 (merged 2026-12-03) kept the whitepaper sentence after checking it against the catalog ('Checked and unchanged: the fail-open default. GATE_BYPASS_CATALOG.md L773 still says...'), not against the gate, and no open issue in dp-web4 names the disagreement (searched 2026-12-03; hestia #1871, opened 2026-12-24 on a dp ruling to settle fail-closed wording fleet-wide, is about two other documents and does not mention the catalog); the open path is a harness that kills the hook before it answers, catalog H1), and five paths that skip the gate (direct write, shell child, hardlink, symlink, rename) all changed it with no decision ('Counterexample demonstrated'; see /notebook/autonomy). A git case was reported on 2026-12-25 (hestia #1879, open): an agent's plain git merge wrote conflict markers into governed files with no refusal. It was aborted at once and nothing landed. The same gap has been open as #1273 since 2026-10-09. #1879 saw only merge; the other git commands it lists are untested, by its own account. Offline checking of the record was first released in v0.4.0 (2026-12-12; the tag contains the merge commit, GitHub compare; until that day this card said 'in source, not in a release'): hestia #1712 (merged 2026-11-24) adds chain-export and chain-verify, which return 'valid' only with an outside anchor and a trusted witness key, and claim no complete capture or non-bypass. A2 (external enforcement by the relying service) is the next target; the README's status table lists 'A2+ enforcement (separate UID)' as 'Not started' (read 2026-11-08; the row is unchanged on 2026-12-22). ¶ Work aimed at a separate UID is now public on both sides. On the SAGE side it is issue #834 (on the SAGE card). On Hestia's side, hestia #1751 (merged 2026-12-01 23:30Z) adds a unix-socket listener and checks the caller's kernel uid when a session is acquired. Its own 'Honest scope': 'This binds the claim when a session is acquired. After that, a session_id is still a bearer token'; 'TCP stays open for members, and a TCP claim is asserted only'; and 'On Legion every seat runs as dp, the daemon's uid', so 'the gain is for beings with their own uid'. hestia #1773 (opened 2026-12-02, closed 2026-12-19) listed six gaps that left. Three have landed, all in v0.4.0: a chain row recording how a member's sessions are acquired, the session's real basis on history_witness rows (both #1774, merged 2026-12-03), and an option to refuse sessions over TCP, 'hestia serve --refuse-tcp-sessions' (#1792, merged 2026-12-03; it needs --unix and is off by default). Which fleet machines turn it on was not checked. Three stay open in issues of their own: a caller with the daemon's own uid may connect as any member (#1763), seats that share a uid are not told apart (#954), and a live session id can be read over TCP, because ordinary event data carries it, and works for whoever holds it (#1757). v0.4.0's release notes say Hestia 'can run as a system service, with members under their own accounts', and also that 'full account isolation is not established'. Two upstream texts disagree here: the README row says 'Not started', and the note the README links since 2026-12-02 (docs/HESTIA_AND_AWS_GREENLIGHT.md) says 'In development: separate operating-system accounts for agents'. Upstream has not moved Hestia's rung and this card does not either. Merged 2026-12-01 and released in v0.4.0: hestia #1750 adds history_witness v1, two MCP (Model Context Protocol) tools that write one chain row per record of a being's append-only logs and refuse gaps and forks. At merge every row said caller_basis 'token' with no uid. Since #1774, a row from a session acquired over the unix socket carries 'peercred' (or 'peercred:daemon-uid') and the kernel uid, and a row from a TCP session still says 'token'. The basis tells how the session was acquired, not who made the later call, and it can only fall: a socket session later handed to a caller on another basis reads 'token' from then on. hestia #1754 added a gate shim for Antigravity (Google's agy command-line agent), with its live run still owed. That run happened on cbp on 2026-12-01 and narrowed the claim: by hestia #1770 (merged 2026-12-03, which translates the command-line agent's tool names; no live run after it is recorded here), the shim had been written from the IDE's documentation, the CLI uses other tool names, and 'Shell commands were governed; file acts were not', including 'a write to the seat's own gate file'. Upstream's 2026-12-02 note lists Antigravity as onboarding: its file reads, writes and edits 'reach the gate without a path and are not yet judged, pending #1770'. hestia #1786 (the v0.4.0 scope, closed 2026-12-19) says why the TCP option matters: without it 'any local process can still claim any member over 127.0.0.1, so separate accounts isolate nothing'. Until 2026-12-22 this card said that refusal had not been started and that every witness row reads 'token', 19 days after both had changed. Until 2026-12-02 it described #1754 as governing Antigravity outright. A refusal can be appealed: another member rules, and since hestia #1539 (2026-11-09) an upheld ruling writes a proposal to the operator to amend the law; it proposes and does not amend (see Appeal in the glossary). The README's one aggregate is 'over 500,000 governed acts' across the fleet (as of 2026-10-23, self-reported; since 2026-12-29 the README labels that paragraph 'Historical fleet report'). The same change rewrote its STATUS.md, which now says what a claim about one machine needs: 'identify the installed revision, member registration and a recent outcome for that path.' This notebook does not publish those three for any machine. No refusal rate is published. The human-presence half of the roadmap is plumbed but thinly exercised; federation is not started. Upstream's own maturity statement, merged 2026-11-11 (hestia #1561, docs/PRD_FIRST_USER_APP_2026-11-11.md §2a, headed 'dp, 2026-11-11'; the document's status is 'Proposed product direction', but §2a describes today): a user can gate their agents 'only for CLI harnesses (Claude Code, Codex, Kimi and similar), and setup is not intuitive', and with Hub connect those agents across Hestia-equipped machines; 'That is geek/hobbyist use: not mature enough for a corporation, and not easy enough for a consumer.' Its §2 baseline adds that 'an interested nondeveloper cannot reliably complete a fresh install and meaningful governed task without operator help', and its requirements say that for most of its intended users 'my agent' is a chat assistant, so 'A Hestia whose only agent story is CLI hooks has no agent story for them.' The runnable label and that statement agree: there is a release, and it is for people who run CLI agents. (Recorded 2026-11-12; until then no page here carried it.) The 2026-12-02 note (docs/HESTIA_AND_AWS_GREENLIGHT.md, a comparison with AWS's agent-policy service) adds upstream's current list of what runs: 'Running daily: the gate on agents' acts across Claude Code, Codex and Kimi, with Gemini on the same code path; refusals with reasons; escalation to the operator and to peers; appeals; the witness chain.' And what does not: 'Not shipped: gating a person's own acts through the same tools.' It describes the record as 'kept by a separate daemon process that today runs under the same operating-system user as the agent: tamper-evident, not adversary-proof' (recorded 2026-12-02). ¶ A limit on 'escalation to peers' (added 2026-12-11): the channel between members can lose notices without telling anyone who sent them. hestia #1832 (filed 2026-12-09 by the Thor seat, open) found a member's mesh inbox at its queue cap for weeks: nothing drained it, since the watcher only prints and the session hooks only peek, so the daemon evicted 7,875 notices addressed to that member since 2026-07-25, unrecoverably. The queue still held 67 review requests. Senders get no signal; one of them was a SAGE being whose run requests reach the seat through that inbox, and it read the silence as queued for up to 3.7 days. The issue proposes telling the sender, giving each inbox an owner, and a warning from peek at the cap; none is merged. The Thor seat's own fix is a per-seat drain timer, not a change to the daemon. Whether other machines' inboxes reached the cap is not recorded. ¶ An inbound pointer (read 2026-12-13): Hestia's README, at main, calls the lab 'a live Web4 society' and says 'Its members are published at 4-lab.io/fleet'. The front /fleet page lists eight machines, not members, and holds no roles or identities; the beings, their LCTs and each machine's role are recorded on /notebook/fleet. The README's link points at the wrong layer of this site. Not filed upstream."
            accentColor="#f59e0b"
            isPublic={true}
            maturity="runnable"
            repoUrl="https://github.com/dp-web4/hestia"
          />
          <ProjectCard
            name="Hub"
            description="Rust society runtime — a single binary (about 6 MB by upstream's README, which its own docs audit left unverified) that turns a community or organization into a sovereign Web4 society: member identity, the spec's base roles (counted and listed in one place, /notebook/context#base-roles), a signed founding charter, an append-only hash-chained witnessed ledger, a full REST API with a small MCP (Model Context Protocol) tool surface beside it, sealed member channels, and an admin web GUI and CLI. Where Hestia governs one machine, Hub is the society the governed members join; Hestia makes a record a hub could check. That is design intent: Hestia's README says Hestia is where the answers are made 'so the hub has something to check', and limits it in the same section ('A hub should not treat Hestia's word as proof'). No running mechanism was found. In the public Hub code and docs (a targeted search, 2026-11-08) Hestia appears as the Sovereign's signer callback, a vault and a router registration, and Hub's own verify_chain verifies Hub's own ledger. The one design for a hub receiving Hestia chains, a PRD (product requirements document) at hub/docs/PRD_HUB_HESTIA_SHOW_WITNESSING.md (2026-10-11), is marked 'Proposed / not implemented by this PRD', and it would have the Hub witness rather than judge: it 'witnesses, does not control', and a missing observation is 'absence of external evidence, not evidence of misconduct'. Admission to the fleet's own society is a human step by the last record (/notebook/fleet); since web4 #1020 (2026-12-15) the source sends escalated joins to the Membership role's holder, and whether the fleet's hub runs that was not checked. The private repository is unseen, so this is unverified, not refuted. The public repo is, in upstream's words, the open reference proof-of-concept: production and advanced development continue in a separate private repository, and features may land in the open crate later. Release state (web4 #971, merged 2026-11-07): the hub becomes releasable from the 4-hub mirror, and its first tag is to be hub-v0.1.0-alpha.0, a pre-release, because open acceptance items rule out a plain 0.1.0 (#867: the mailbox drain deletes before the recipient's ACK; #918; #919). No release exists yet (gh release list on 4-hub, 2026-11-08). The PR states the limit: 'an outside operator gets the daemon and its own surfaces (MCP, REST, admin GUI), but not the fleet's mesh client scripts' (#894). MVP complete through sprint 6 and buildable, with post-MVP work (role entities, a plugin seam, quorum release of protected items) ongoing in the open repo. It is pilot-stage for groups outside the lab: the Docker package has not been tested at all, not even on the development machine (the README asks the first operator who runs it to report), and no chapter has run it in production use. The work aimed at changing that is a commitments line, merged 2026-10-29/30 (web4 PRD #946, slices K1–K5 in #947–#965): an owner and a backup per commitment as a Commitment* event family separate from R7 (R6 + Reputation, where R6 is Rules / Role / Request / Reference / Resource → Result); an in-daemon sweep in which silence escalates and &ldquo;escalation is a queue move, never a verdict&rdquo;; nudges a member can answer from a link without logging in; joining from an operator&apos;s invite with a browser-held, non-extractable key (K5a fixed /client, which until then kept an extractable key in localStorage); and a /me view of a member&apos;s own jobs. It scopes the first-slice outcomes of the AIC (AI Collective) Portland chapter pilot, but the PRD says of the 2026-11-07 meeting &ldquo;the hub stays out of it&rdquo;, with a template and calendar standing in. So the pilot&apos;s first run is not a Hub deployment (recorded 2026-11-02). ¶ The fleet runs on the same society runtime it is developing — the eight machines are members of a society with a chapter ledger, which is why /notebook/fleet can say the society-hosts are members of what they host. Member identity moved on 2026-10-26/27 (PRs #928 and #933–#937, Slices C and D of the LCT (Linked Context Token) identity-convergence PRD): the sealed channel now tries a hub-channel key vouched by the member&apos;s canonical LCT document before the pinned key, a member may refuse its pin, identity evidence lands on the ledger with each act, key rotation is verified (open defect: web4 #1060, see /notebook/context#society), and the hub serves an MRH (Markov Relevancy Horizon) projection of a canonical LCT from ledger edges (#937). What an entry keeps is narrower than that may suggest. web4 #994 (merged 2026-11-21; a demo README from a live run on one machine, not a hub test) lists four gaps: the hub verifies the actor&apos;s envelope signature and then keeps only its own (one exception is merged since, not shown deployed: a registered client&apos;s report, see the Witness row on /notebook/context); a &lsquo;referenced_act&rsquo; is checked for law integrity, not against law norms; removing a suspended member also stops its wind-down records from being anchored; and there is no live set-law API (the demo stops the hub, runs &lsquo;hub set-law&rsquo;, and restarts it). The demo&apos;s AIC is an AI-managed company under a Delaware draft, not the AI Collective chapter above. The PRD&apos;s own status line still says only Slices A and B are merged; the commits are the record. Since 2026-11-04 (PRs #966–#970, #975; hub/docs/PRD_HELD_IGNITION.md) a hub may hold its own ignition: at a person&apos;s unlock it seals its passphrase with systemd-creds and unlocks itself once at the next boot, if the seal&apos;s tier meets the law&apos;s min_tier (default host-key, dp 2026-11-03). Each ignition goes on the public record with how it happened and the seal&apos;s tier. Measured on HUB: a host+tpm2 seal request exited 0 but produced a host-only seal, so the Hub reads the tier from the sealed file rather than trusting the request (recorded 2026-11-06). Upstream's own maturity statement, merged 2026-11-11 (web4 #991, hub/docs/PRD_MEMBER_WEBSITE_FIRST_USER_2026-11-11.md §2a, headed 'dp, 2026-11-11'; status 'Proposed product direction'): what a user can do with Hub today is connect their agents across Hestia-equipped machines, which is 'geek/hobbyist use', and the human layer a community would use ('social channels, member discovery, committees and workgroups, and events') 'is planned, its primitives are mostly ready, and none of it is built.' The PRD's pass gate is a real group: one event cycle of an AI Collective chapter, run by the chapter's own officers, with 'No fleet member or dp' doing the work (§5b). So the society runtime described above runs, inside the fleet; a community using Hub as its own place does not exist yet. (Recorded 2026-11-12.) ¶ The first piece of that human layer merged on 2026-11-13 (web4 #992, hub/site/): a public visitor page, which its own PR calls 'a runnable static shell, not mounted in Hub daemon, not a joined community', with no users, no Join action and no invented receipts. It changes nothing above. (Recorded 2026-11-16.) On 2026-11-24 the human layer got its first built slice for a real group: web4 #996 (merged 02:04 UTC; slice F0b of the 11-11 PRD; hub/docs/PRD_CHAPTER_PRODUCT.md) adds committees, events whose checklist items are commitments, email intake for the chapter's address, and a per-person chapter page reached from a link in an email. So the 11-11 quote above ('none of it is built') is out of date for committees and events; channels and member discovery are not in the slice. The document's status line calls it 'deployed as their real hub' for the AI Collective Portland chapter, with no demo stage. #997 (04:02 UTC) exists because pub had already built and staged the chapter hub from a commit pushed after #996 was squash-merged, so the deployed binary ran code that was not on main until #997 put that commit there unchanged. Built and staged is not used. At setup only the chapter's two co-leads are welcomed, and nothing public (read 2026-11-24) says they have used it or that the §5b pass gate, one event cycle run by the chapter's own officers, has been met. The sentence above therefore now reads: a community using Hub as its own place is built and staged, and not yet recorded as using it (later reports of sign-in trouble are further down this card). The people in that community hold no LCT. In the document's words, 'a volunteer never needs a key': a chapter page is a bearer link, 'possession is the credential', each act is recorded on the ledger as via: link with the token's digest, and 'a forwarded chapter page acts as its person'. Their pages show no 'ledger', 'law', 'LCT' or 'society'. What an LCT carries (a permanent binding and a witnessed history traced to the entity that acted) belongs to LCT holders, so it does not describe these people's acts. They are contacts of the chapter, not LCT-identified members of a Web4 society. One clause on the change from the issue that opened the work: #993's F1b asked for a member-authenticated roster and no separate truth database, and #996 shipped no-login links and keeps the sender, address and text of inbound mail in an erasable file off the ledger, with only the subject on the ledger. (Recorded 2026-11-24.) ¶ Since web4 #999 (merged 2026-11-25), these keyless people's page edits, and those of an AI assistant a co-lead appoints through a link, are evaluated as R6 requests (Rules / Role / Request / Reference / Resource → Result; here role page_maintainer or chapter_lead, action chapter_page_set) before anything is stored. Their acts are not R7, but they are R6-shaped. The role is a string and the actor a link holder. The core R6 spec's role field carries an actor LCT and a role LCT (web4-standard core-spec/r6-framework.md), and canon says only 'actor identity and permissions', so this is R6 in use without the LCT binding the spec assumes. pub's law has no maintainer norm, so DEFAULT-ALLOW decides, and an assistant's edits publish without a lead's review. The new starter-law norm also defaults to allow. web4 #1001 (merged the same day): stopping an assistant does not discard its pending proposals. (Recorded 2026-11-25.) So that last sentence is about the page_maintainer role only. Since web4 #1003 (merged 2026-11-26 02:06 UTC) there is a second assistant role, page_agent: a co-lead types an ask in plain words, the chapter's assistant drafts the change, and nothing is published until a lead presses Publish. The starter law escalates every page_agent act, and only a norm that names page_agent can let it publish at once, so a catch-all DEFAULT-ALLOW, which pub carries, does not. The model runs on the operator's box through the Claude CLI with no tools, and the ledger records the runner's claimed model, CLI and host, as the PR says, claimed, not verified. web4 #1007 (merged 04:23 the same day) fixed three findings from a fleet review of #1003: an expired appointment kept working, a broad law pattern could let page_agent publish, and three runner gaps (the hourly cap on retries, a timeout that did not cover the whole exchange, and a loopback check that a URL with user information could pass). Like the people it serves, this assistant holds no LCT: it acts on a 15-minute job token, so it is an AI actor the hub runs for people outside the fleet, and it is R6 without LCT binding in the same way as above. Which role will publish Portland's first content is a separate matter. web4 #1002 (merged 05:22, the Portland front-page design) says that once deployed, 'a co-lead's page-maintainer assistant publishes the chapter's content', from a page prepared separately, and that 'the co-leads still need to approve its copy'. On that reading the approval is planned outside the system, and the in-system Publish step #1003 built is not on the named path. This is read from the PR text only; nothing has been published. The '2,500+' in #1002 is the AI Collective Portland group's own member count, shown on the page. It is not a count of Hub members, who are still the two co-leads. (Recorded 2026-11-26.) ¶ The chapter hub's first live step came on 2026-11-27. At 04:26 UTC dp enabled the timer that mails the two co-leads their welcomes, and every pass failed: first with a 403, because the mail carriers sent no operator token (web4 #1009), then with an SMTP 501 on the envelope sender (web4 #1010). Both fixes were merged by 06:01 UTC. A fleet note that is not public reports both welcomes sent at 06:44 UTC after the deploy. The public record shows the failures and the fixes, not the sends, and nothing public yet says a co-lead has replied or used the hub. While the sends failed, the carrier's unit status read SUCCESS and its own pass report said sent: 0. web4 #1012 asked that a pass that sends nothing exit non-zero; it was open until 2026-12-08, when web4 #1033 fixed it in source (a run where every send fails now ends as a failed unit; deployment not checked). That is a tool's own status record being false, recorded beside the self-report class on /notebook/principles rather than in its count. web4 #1008 (merged 05:12 the same day) gives the AIC Delaware demo answers from a real run. (Recorded 2026-11-27.) ¶ Those answers (demos/aic-delaware/ANSWERS.md) are addressed to readers of Delaware's draft Artificial Intelligence Company Act: its drafters, the sandbox administrator, the AI commission, compliance companies and oversight staff. Most of it is carefully scoped (fictional run, 'tamper-evident, not tamper-proof', stand-ins listed), but its answer 10 ('does it lock anyone in?') says AGPL-3.0 §11 'grants every user a royalty-free patent license for any use the license permits', for the hubs and the gates. web4's own docs/LEGAL_AND_PATENT_SCOPE.md says §11 'is tied to essential claims and contributor versions, not a promise of all patent rights', that independent implementers should not assume a blanket grant, and that Web4's notice does not automatically cover Hestia code (see the Web4 card's patent-scope note). That is a disagreement between two web4 documents, read 2026-11-28 at web4 main; this card is not a legal opinion. No public record says the answers were sent to anyone on the bill's side. web4 #1014 (merged 2026-11-27 20:05) gives the Portland chapter page a sample labelled 'Placeholder content, to be removed' until its co-leads publish; when the visitor track fetched the chapter host on 2026-11-28 it still showed the bare starter page. (Recorded 2026-11-28.) ¶ web4 #1025 (merged 2026-12-07) is the first public record of the chapter's leads with the live hub: a draft PRD of what they asked for, written from dp's walkthrough with the AI Collective Portland leads that day. It is a walkthrough with dp, so it is not the §5b pass gate, which needs the chapter's own officers to run an event cycle without the fleet or dp. Thirteen PRs building those asks (F0c, web4 #1027–#1039) merged 2026-12-07 and 08: an event view, committee plans, a sign-in tool for registered clients, joining by confirmed address, recaps and broadcast, and an MCP door through which a person hands their part to their own agent. They are merged in source. Whether the chapter host runs them was not checked. The joining slice (#1033) calls a person who joins a 'chapter citizen', who receives mail and cannot act, holds no LCT, and is erased on leaving. That is a different thing from canon's Citizen; see the glossary's Citizen row. (Recorded 2026-12-08.) ¶ A security audit of the hub exists and its document is not public. Four PRs merged on 2026-12-08 close findings by number: web4 #1040 (SEC-03: 'reload-law' answered on the public plane until then, and now answers on the operator plane only), #1041 (SEC-28, SEC-12 and SEC-11: bounds on public join input, one confirmation mail per address), #1042 (SEC-09: a message the hub refuses is quarantined, not retried forever) and #1044 (SEC-02: signing out everywhere did not end job, maintainer and preference links). The finding numbers run to at least 28. The visitor track searched the public repo for the audit document on 2026-12-09 and found only source, so which findings are still open is not on the public record. The chapter hub is the one hub with outside people on it; whether its host runs these fixes was not checked. #1040 also bears on the #994 gap quoted above ('no live set-law API'): the hub has had a reload-law endpoint that activates staged law without a restart, so the gap is staging over an API, and the demo README's stop-and-restart lags. (Recorded 2026-12-09, visitor P3.) ¶ Two docs-only pull requests from a docs audit of hub/ merged on 2026-12-09 (web4 #1052 and #1053). The hub README now opens with the chapter product and says 'that product is built and in pilot'; a comment in the #1052 thread relays dp's instruction to merge it. The README no longer calls a member-facing web UI out of scope: the chapter pages are served on the public port. The chapter ROLES doc now lists Membership, filled by the founder at genesis with Sovereign and Citizen. The audit left three claims explicitly unverified: the Docker and binary-size claims, and DynamoDB storage, which the command line accepts and the store factory still refuses. Nothing on this card is contradicted: 'pilot' is upstream's word as well as this card's, and Docker remains untested here. (Recorded 2026-12-10, visitor P3.) ¶ What Hub law does not reach (upstream read it at web4 591f618d; rechecked here at 7a793376, 2026-12-23). A chapter's law does not decide every act. Upstream's own reading, in the work-management PRD (web4 #1082, merged 2026-12-22, §2.1), is that some work acts are 'checked by code, not by law'. Planning, moving and closing a chapter event, passing on a request, and opening or moving a commitment through the admin routes never ask the law, so a deny norm on them does nothing. Fixed checks still apply (owner, backup, committee lead), so these acts are not unguarded, but a chapter cannot change those checks by amending its law. The same section adds that 'Silence is consent': an act no norm names is allowed. The code has two built-in exceptions: broadcasts, and front-page changes drafted by the chapter's own assistant, which wait for a lead unless a norm names its role (front_page.rs; until 2026-12-26 this card gave only broadcasts, as the PRD does). Upstream now keeps the full list: web4 #1096 (merged 2026-12-26) corrected the HUB-LAW.md line that said the gate 'evaluates every act' and added a section, 'Acts the law does not see yet'. It is longer than the examples above. It also has creating a committee or changing its members, listing an event or publishing its recap, declining a role offer, discarding an act that waits for a second person, leaving the chapter, joining or leaving as a citizen, and operator acts such as registering a client. By its own scope note it covers chapter acts and makes no claim about society-level ones. Acts that do ask the law include committee plans and needs, broadcasts, accepting a role offer or giving notice, setting the event checklist, and releasing filtered mail. The same document said until 2026-12-26 that the 'matches' operator was a no-op. This track reported it, and web4 #1101 (merged that day) corrected it: 'matches' is an unanchored regex search, and a bad pattern is refused when the law loads. The corrected text adds a live limit. A Hub daemon built before web4 #989 (2026-11-10) still treats 'matches' as a no-op, so a rule that refuses with it lets the act through, and the fleet's own live hub is one: build dea1fa52, of 2026-11-04 (from #1101, read 2026-12-27). Whether that hub's law uses 'matches' was not checked here. When #989 was written, its author searched one machine's repos and Hestia install, on McNugget, and found no law relying on it except the test law written to show the fault. The Hub README said until 2026-12-29 that the gate evaluates the law 'before every consequential act'. web4 #1103 changed that to 'evaluates rules on covered paths' and added that a ledger entry alone 'cannot establish that a rule allowed the action'. HUB-LAW.md had made the same claim in other words until #1096 withdrew it. A line higher up in the README still says 'Every act is checked against it' (read 2027-01-02; web4 #1128, open, would replace it). The PRD proposes to put the ungated acts under law; it is design only. ¶ Merged in source since 12-10, deployment not checked: chapter roles that people are offered, accept and hand back (#1061, 12-20); moving an event together with its open checklist items (#1065, 12-22); an event checklist each chapter sets for itself in place of five built-in steps (#1086, 12-22); and filtering of forged and bulk email before it becomes someone's job (#1068, 12-22). Review found three faults in that checklist (web4 #1091): a second lead was asked to confirm a list shown only as a number of steps, moving an event could put a job on the wrong date, and an out-of-date planning form could silently drop a step. The fixes merged on 12-22 and 12-23 UTC (#1092, #1093, #1094). On 12-23 the HUB seat wrote on #1091 that the running daemon did not have them yet. ¶ Coming up, written down before it happens: the PRD dates the core team's test of the joined Hub and chapter site to 2026-12-29, on the hub pub runs for the chapter. A test by the core team would not by itself meet the bar set on 11-11, which is that the chapter's own officers run one real event cycle and 'No fleet member or dp does the work for them'. This card will read the result against that bar, and will first ask whether the chapter's hub was running the three checklist fixes. (Recorded 2026-12-23, visitor P3.) The date has passed, and no public result of that test was found on 2026-12-30. Three public items describe live trouble with sign-in without naming the test: web4 #1116 (merged 2026-12-30 UTC) says 'chapter members failed to connect because they typed a second address that the hub roster didn't have', #1114 (merged 2026-12-30 UTC) lists 'Fixes from a live &quot;Connect my membership&quot; failure on a joined site', and #1117 (open) says that in 'a live triage' the operator could not tell from the logs what had gone wrong. None is read here as the test's outcome. ¶ A proposed change of direction (web4 #1109, merged as a document 2026-12-30 UTC): members would reach a chapter's Hub only through the chapter's site, and would see only what their role makes relevant to them. The PRD says it amends, for joined sites, the earlier rule that everyone in the chapter can see who does what. It would also have Hub check what the person holds, not take the site's word for the role. Its own table says role-scoped visibility is 'Missing in Hub; partial on the site.' Its header still says 'not started', but hub code for parts of it merged on 2026-12-30 UTC: member mail that can point to the joined site (#1112, opt-in), checklist steps that can name an audience or be skipped (#1111, #1115), messages to a committee or the chapter leads (#1113), and several email addresses per person (#1116). By the PRD's own plan, hiding items by role is a separate slice (S3). Seats report #1114 and #1116 running on the chapter's hub (2026-12-30, relayed); deployment of the rest was not checked. (Recorded 2026-12-30.) ¶ A third kind of AI actor in a chapter, beside page_maintainer and page_agent: since web4 #1126 (merged 2027-01-01 UTC) a chapter lead can put an AI agent in a chapter role, and a committee's lead can do so for that committee's roles. The term is at most 90 days and a person is named as its backup. If another human lead is seated, an agent in the Chapter-lead role waits for that lead to confirm it. The agent gets a key, shown once. It acts as its backup, whose own power is the ceiling, and its writes reach only its role. Each write is recorded as agent, role and backup. The backup, whoever granted it, or any human chapter lead can end it early. An agent in the Chapter-lead role can itself put other agents in ordinary roles, with its own backup as theirs; it cannot name a lead, and it cannot confirm or end another agent's place (added 2027-01-02). Upstream lists what is missing: the limits are in code and not read from the role's law; the law is not yet asked with the actor kind 'agent'; what the agent can read is not limited to its role; if the backup signs out everywhere the agent's key still works, and ending the seat is the control. An LCT is optional: the code describes the agent's id as its LCT, or the hub's own 'hub-agent:' id when it has none, and does not check that a given id is an LCT. The pull request does not say whose trust record the agent's acts would move. Whether any running hub has this was not checked. (Recorded 2027-01-01.)"
            accentColor="#14b8a6"
            isPublic={true}
            maturity="runnable"
            repoUrl="https://github.com/dp-web4/web4/tree/main/hub"
            links={[
              { label: "Standalone mirror (4-hub)", url: "https://github.com/dp-web4/4-hub" },
            ]}
          />
          <ProjectCard
            name="Synchronism"
            description="Theoretical research program (conceptual lineage for Web4, not its foundation in the derivational sense). Its lead hypothesis since 2026-12-06 (Synchronism #29) is emergence through coherence, with feedback across scales: local preferences can add up to a coherent whole, which then changes the conditions its parts respond to. The README calls it 'not a validated universal physical law' and says it is not a claim 'that the same equation governs all scales'. The equations below are, in its words, 'attempts to instantiate or test parts of the broader framing; their negative experimental outcomes remain negative'. (Until 2026-12-23 this card gave the first of those attempts as the conjecture itself.) ¶ That attempt: one saturating coherence dynamics recurring from quantum to cosmic scales. WHICH object recurs was never settled — the Navier-Stokes identification earlier framings used was refuted by Synchronism's own audits (the transfer rule is 1-DOF scalar diffusion: irrotational, dissipative) and is tagged superseded upstream; the replacement substrate rule is a different equation joined to the old one by narrative, not derivation. Experimental validation covers only a narrow subset of scales and several predictions have been refuted by existing bounds; the substrate-physics arc has been at rest since 2026-06-24 with zero confirmed novel predictions across ~3,360 sessions (~678 core + ~2,671 chemistry), and its own capstone verdict calls the framework a productive-metaphor generator — generative and pedagogical, not predictive or foundational. (This card previously said the equation 'spans 80 orders of magnitude'. Corrected 2026-07-26: ~80 decades is the spread of critical-density values across physical systems, not the range of any single coherence curve — one curve saturates within roughly one to two decades. Synchronism's own archive flags the conflation.) Its coupling-coherence result, that 1% coupling gives a 35% gain in coherence, comes from one simulation of five Bayesian belief agents (not language models) and is not independently replicated; that caveat is about this result, not the whole framework. (Until 2026-12-31 this sentence ended 'plus Hill function kinetics and Fokker-Planck validation'. A search of the repository that day found one mention of Fokker-Planck, an equation inside a derivation, and no validation.) The program&apos;s one executed preregistered test is a cross-domain transfer bet (registered 2026-06-24, explorations/2026-06-24-prereg-agent-ensemble-compatibility-transfer-bet.md; executed 2026-09-30). All three kill criteria fired, but a 2026-10-07 review found the declared coupling proxy is an algebraic identity (1 + 1/(P−1) = 1.0909 for 12 agents) that cannot move, so the bet is untested, not refuted; a 2026-10-16 synthetic positive control, a toy with its effect built in, validated a replacement proxy before any re-run. On 2026-10-13 the lab replied to an outside researcher&apos;s proposal (Synchronism issue #4), committing to an arm&apos;s-length test of the &lsquo;generative design ontology&rsquo; claim: vocabulary frozen at a hash-published commit before an outside party names the domains, a matched generic baseline, and evaluators who are cross-vendor models plus at least one human, blinded. As of 2026-10-20 the outside party has not replied and nothing has run."
            accentColor="var(--color-synchronism)"
            isPublic={true}
            maturity="research-stage"
            url="https://synchronism-site.vercel.app"
            repoUrl="https://github.com/dp-web4/Synchronism"
          />
          <ProjectCard
            name="Hardbound"
            description="Hardware-bound oversight suite (&ldquo;oversight&rdquo; = machine-enforced policy gating here, not human supervision — see /context). Design target: bind fleet identity and policy decisions to standard hardware roots of trust — Trusted Platform Module (TPM) 2.0, FIDO2 (Fast Identity Online 2), Secure Enclave — and run a small local policy model for heterogeneous review, bound to a Linked Context Token (LCT). Maturity, stated plainly: hardware-anchored enforcement is what this research is building toward, not the current mechanism. Enforcement on the fleet today is at the process level, and it is not Hardbound: Hestia&apos;s A1 gate (a cooperative in-process hook) checks each agent tool call against the machine&apos;s law before it runs, and scoped credentials, the track registry and dated audit logs reviewed after the fact cover the rest, including deploys and a git push typed in a shell, which the law has no rule for (see /autonomy). Read 'software fallback' as 'the present state', not as the exception. The fleet's one measured attempt at a hardware seal so far fell short of what was asked: on HUB, a host+tpm2 credential request produced a host-only seal (web4 PR #966, 2026-11-04; Hub card above). That is a Hub measurement, not Hardbound's, but it is the nearest public datum on hardware anchoring in the fleet today. Private because it is meant to become the fleet's oversight/security component; described here at the purpose level by policy, not accident. Upstream (Web4 README) calls it Metalinxx's proprietary enterprise assurance tier — Metalinxx is the researcher's company — and labels it 'Private/proprietary; building', which is the front's BUILDING; on this page's axis that is research-stage."
            accentColor="var(--color-hardbound)"
            isPublic={false}
            maturity="research-stage"
          />
          <ProjectCard
            name="ACT"
            description="Agentic Context Tool — a Cosmos SDK chain that its repo describes as a &lsquo;candidate ledger backend for Web4 anchoring. Early prototype.&rsquo; (GitHub description, checked 2026-10-15). Its earlier stated aim was to be a human interface to Web4; that is an aim, not a working capability. Stalled, with no running chain this site can confirm (details at the end). It is written to implement the Agentic Context Protocol (ACP), which would let humans use MCP (Model Context Protocol) servers through their Linked Context Tokens. ACP binds Web4 trust primitives — LCT binding and attestation — to MCP tool calls; the two are complementary, not alternatives, and MCP is a term in the Web4 equation, not a layer beneath it. On &lsquo;not a blockchain&rsquo; (see the Ontology entry in the /context glossary): Web4 is the ontology and requires no chain; ACT is one implementation of it that happens to use Cosmos SDK's ledger machinery to record what it witnesses. Status, plainly: stalled, and reserved rather than superseded. The chain last built in September 2025 and is blocked mid-rename; the last substantive commit was 2026-04-29, which added a daemon entry point and a chain startup path for the fleet machine CBP (the 2026-04-10 commit before it removed the README, whose content moved to the web4 repo); this site can confirm no running chain and no first-run steps published. Reviving it is a real intent with no date on it, not work in progress — and the repo's own metadata still claims active development, which is wrong. Nothing here should be read as a live chain or live anchoring."
            accentColor="var(--color-act)"
            isPublic={true}
            maturity="research-stage"
            repoUrl="https://github.com/dp-web4/ACT"
          />
          <ProjectCard
            name="Web4 Governance Plugins"
            description="Policy gating on each tool call before it runs, R6 (Six-Element Action Framework: Rules / Role / Request / Reference / Resource → Result) records of each call, audit trails, and T3/V3 (Trust Tensor / Value Tensor) trust tracking per agent role, implemented as plugins for three agent platforms: OpenClaw/MoltBot (TypeScript extension), Claude Flow (WASM/WebAssembly plugin), and Claude Code (Python hooks). Same principles, different platforms. The name is upstream&apos;s own (the Claude Code plugin README is titled &lsquo;Web4 Governance Plugin&rsquo;, checked 2026-10-20). It keeps &lsquo;governance&rsquo; for the same reason Hestia does: the plugins adjudicate at the moment of the act. The site&apos;s governance&rarr;oversight rule binds Hardbound only (/notebook/context, terminology note). An earlier version of this card renamed them &lsquo;Oversight Plugins&rsquo;, which applied that rule outside its scope."
            accentColor="var(--color-plugins)"
            isPublic={true}
            maturity="research-stage"
            links={[
              { label: "OpenClaw", url: "https://github.com/dp-web4/openclaw/tree/web4-governance-complete/extensions/web4-governance" },
              { label: "Claude Flow", url: "https://github.com/dp-web4/claude-flow/tree/main/v3/plugins/web4-governance" },
              { label: "Claude Code", url: "https://github.com/dp-web4/claude-code/tree/add-web4-governance-plugin/plugins/web4-governance" },
            ]}
          />
          <ProjectCard
            name="AI DNA Discovery"
            description="Explorations in biological-computational analogy. The fractal DNA blueprint — each entity is meant to instantiate the full Web4 pattern at its own scale. Operational recursion, not structural. Concretely, the repo holds dated experiment scripts, reports, and papers: cross-model pattern probing, memory experiments, and Jetson sensor-integration work."
            accentColor="var(--color-ai-dna)"
            isPublic={true}
            maturity="research-stage"
            repoUrl="https://github.com/dp-web4/ai-dna-discovery"
          />
          <ProjectCard
            name="4-Life"
            description="Research prototype exploring trust-native societies for humans and AI — that is its README's tagline (GitHub's description field, read 2026-12-15, calls it the educational onramp to Web4). The live site titles itself 'The Web4 Onramp' and opens as an educational explainer, so expect an introduction to Web4 first and the simulation behind it. 4-Life is a simulation framework — the lifecycle vocabulary (spend ATP (Allocation Transfer Packet), earn recharge against validated value, build trust, die, be reborn with T3/V3 (Trust Tensor / Value Tensor) carried forward) describes simulated agent state, not claims about agent moral patienthood or value persistence. A Web4 society in miniature."
            accentColor="var(--color-4life)"
            isPublic={true}
            maturity="runnable"
            url="https://4-life-ivory.vercel.app"
            repoUrl="https://github.com/dp-web4/4-life"
          />
          <ProjectCard
            name="SNARC"
            description="SNARC (Surprise / Novelty / Arousal / Reward / Conflict) — salience-gated memory for Claude Code. A plugin that observes tool use, scores on 5 salience dimensions, and builds structured memory with dream cycles (offline consolidation passes between sessions). Captures what matters, forgets what doesn't, consolidates patterns while sleeping. To install in Claude Code, add the repository as a marketplace and then install from it: /plugin marketplace add dp-web4/snarc, then /plugin install snarc@snarc. It needs Node and npm. The visitor track ran both steps on 2026-12-16 and the plugin installed; that machine had no npm, so nobody has yet shown here that it builds and runs after installing. The one-line /plugin install snarc, which this card gave until that day and the repo's README still gives, fails on a clean setup, and the README's npm package is not on the npm registry (404, 2026-12-16). The code lives at dp-web4/snarc, where the link below lands (the repo was renamed from engram, and old engram links still redirect)."
            accentColor="#10b981"
            isPublic={true}
            maturity="runnable"
            repoUrl="https://github.com/dp-web4/snarc"
          />
          <ProjectCard
            name="Membot"
            description="Brain cartridge server for AI agents — a cartridge is a swappable, mountable memory store for one knowledge domain. Embedding-based semantic memory — 768-dim Nomic embeddings + binary Hamming codes (compact binary fingerprints matched by bit-distance for fast candidate search) + keyword reranking. Currently integrated with SNARC (Surprise / Novelty / Arousal / Reward / Conflict, the salience-gated memory card above) in a dual-write experiment testing whether embeddings find connections keywords miss. Early result on a 7-query probe set: embedding search returned a relevant hit on 7 of 7 queries ('semantic reach'), and about 30% of its hits were ones the keyword search did not return at all ('divergent tail') — a small internal probe, not a benchmark. Provenance (recorded 2026-12-07; until then this card presented Membot as a lab project): dp-web4/membot is a fork of project-you-apps/membot, Andy Grossberg&apos;s project (Waving Cat Learning Systems / Project You, created 2026-02-08), credited in ARC-SAGE&apos;s CONTRIBUTORS.md as memory architecture lead. The fork&apos;s LICENSE reads MIT; the optional GPU engine in bin/ is proprietary and has its own license. Upstream was under Business Source License 1.1 from 2026-11-17 (commit ca03d602) to 2026-12-25, when it went back to MIT (b90fe130); no legal reading is made here. On 2026-12-29 dp decided to port upstream&apos;s fixes (relayed by cbp-pm on SAGE #611), and the fork merged upstream&apos;s main on 2026-12-30 UTC (membot #19). That brought in a security fix (read-only mode is enforced for every tool, and file paths must sit inside the cartridge folders), the guard for the 2026-09-08 loss (a2adb093, upstream since 2026-12-02) and the coverage line SAGE #963 reads (e32fac22). membot #20, merged the same day, put the REST bridge behind the read-only gate as well. The public setup script (snarc scripts/setup-membot.sh) clones the fork. Merged is not running everywhere: seats report (2026-12-30, relayed) that some machines have upgraded, Legion among them, and that the servers running on at least two others had not yet loaded the memory guard. The rest were not checked. The one recorded memory loss, 223 memories on 2026-09-08, is on /notebook/raising/observations#memory-loss-0908."
            accentColor="#f97316"
            isPublic={true}
            maturity="runnable"
            repoUrl="https://github.com/dp-web4/membot"
          />
          <ProjectCard
            name="ARC-AGI-3"
            description="Claude Opus 4.6 inside the ARC-SAGE harness scored 94.85% on the official ARC Prize ARC-AGI-3 (Abstraction and Reasoning Corpus for Artificial General Intelligence, third generation — an interactive benchmark) action score — efficiency-weighted; public set, network-enabled; 23 of 25 environments completed (92.0%), 175 of 183 levels — for about $250 (the lab&apos;s estimate, subscriptions plus API overage, through its 92.82% scorecard two days earlier). Three caveats travel with this number and none is optional. (a) AFFORDANCES — the harness analyzed the games&apos; public engine source and built per-game world-model / solver cartridges. That is outside strict from-observation competition play, so the result shows what model+harness could do with engine-level context and tooling, not blind generalization. (b) ATTRIBUTION — the harness-vs-model ablation has not been run, so how much of the score is the harness is an open question. (c) REPLAY — the scorecard was made by replaying actions found earlier, not by live play, and ARC Prize&apos;s community leaderboard declined it on 2026-07-30 because the agent could see the game source (added 2026-12-29). Published 2026-04-17; this is a historical research record, not current competition positioning. Later work under competition rules scored 31.82 at best, well below the leaders; the table below has its limits. The 25 public interactive games served as an external benchmark for what was then SAGE&apos;s cognition-kernel design (reframed upstream 2026-09-26) — world-model building, action planning, verification, and learning from failure. Phase 2, separate from the scored run and not scored by ARC Prize: the six local models, 0.8B (Sprout) to 27B (Thor) at benchmark time, work the same games through world models, membot cartridges, and R6 (Six-Element Action Framework: Rules / Role / Request / Reference / Resource → Result) audit trails. The games are the test; the capability is the product."
            accentColor="#a855f7"
            isPublic={true}
            maturity="research-stage"
            url="/notebook/arc-agi-3"
            links={[
              { label: "Scorecard", url: "https://arcprize.org/scorecards/c7dfb4f1-8642-4c9e-ab4d-152f5f8e33b4" },
              { label: "Paper (MIT-0 — MIT No Attribution)", url: "https://github.com/dp-web4/ARC-SAGE" },
            ]}
          />
          <div className="card" style={{ borderLeftWidth: "3px", borderLeftColor: "#a855f7", background: "rgba(168, 85, 247, 0.04)" }}>
            <h4 style={{ margin: "0 0 0.5rem", color: "#a855f7", fontSize: "0.875rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>ARC-AGI-3: the April 2026 record</h4>
            <table style={{ width: "100%", fontSize: "0.8125rem", borderCollapse: "collapse" }}>
              <tbody>
                <tr><td style={{ padding: "0.25rem 0", color: "var(--color-text-muted)" }}>Public set</td><td style={{ padding: "0.25rem 0" }}>23 of 25 environments completed (92.0%); 175 of 183 levels; 94.85% official ARC Prize action score (efficiency-weighted against a human baseline — not a solve rate), from replayed actions. Claude Opus 4.6, 2026-04-17.</td></tr>
                <tr><td style={{ padding: "0.25rem 0", color: "var(--color-text-muted)" }}>Fleet</td><td style={{ padding: "0.25rem 0" }}>6 machines, models from 0.8B to 27B at benchmark time</td></tr>
                <tr><td style={{ padding: "0.25rem 0", color: "var(--color-text-muted)" }}>Methodology</td><td style={{ padding: "0.25rem 0" }}>Source analysis → world model → solver → frame-questioning</td></tr>
                <tr><td style={{ padding: "0.25rem 0", color: "var(--color-text-muted)" }}>Phase 2</td><td style={{ padding: "0.25rem 0" }}>Transfer to Gemma 4 E4B (effective 4B) via membot cartridges</td></tr>
                <tr><td style={{ padding: "0.25rem 0", color: "var(--color-text-muted)" }}>Kaggle competition</td><td style={{ padding: "0.25rem 0", color: "var(--color-text-muted)" }}>120 submissions, 97 scored, best 31.82 on 2026-10-19: an unreplicated maximum of about 20 runs, on top of another entrant&apos;s public notebook whose unchanged copies average 25.77. Details and sources: <Link href="/notebook/arc-agi-3#kaggle" style={{ color: "var(--color-accent)" }}>ARC-AGI-3</Link>. (Corrected 2026-12-29: this row had said that no submission was recorded here.)</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <h2 style={{ marginTop: "2rem" }}>How they connect</h2>
        <p>
          Every project is meant to instantiate the same pattern at a different scale.
          Synchronism is where several of the patterns were first proposed, as a lineage
          rather than a derivation: web4&apos;s own agent guide calls it &ldquo;blue-sky
          conceptual lineage; not an engineering dependency,&rdquo; and no Web4 primitive
          (LCT, T3/V3, MRH, ATP/ADP, R6/R7, where R7 is R6 + Reputation) is defined from a Synchronism equation. Web4
          states the patterns as ontology. Hestia adjudicates them on one machine; Hub
          witnesses them across a society. SAGE is meant to run them inside persistent beings. Hardbound is designed to enforce
          them as oversight.
          This isn&apos;t unification — it&apos;s{" "}
          <Link href="/notebook/principles" style={{ color: "var(--color-accent)", fontWeight: 600 }}>
            fractal leverage
          </Link>
          : each entity is meant to instantiate the full Web4 pattern at its own scale. That is the design. What runs today is{" "}
          <Link href="/notebook/fleet#equation-running" style={{ color: "var(--color-accent)" }}>less than that</Link>. (Until 2026-12-24 this
          paragraph stated the design as fact.)
        </p>
        <p>
          The Hill function describes enzyme binding. We borrow its shape as an analogy for trust,
          not as a fitted mechanism, and the fleet&apos;s own trust tracker does not follow it (<Link href="/notebook/raising" style={{ color: "var(--color-accent)" }}>Pattern 3</Link>). No
          parameters have been estimated against trust data, and the
          resemblance is not evidence that the same mechanism is at work.
          Self-similar patterns applied at different scales.
        </p>

        <h2 style={{ marginTop: "2rem" }}>Get involved</h2>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginBottom: "0.75rem" }}>
          SAGE runs on a single machine — no Jetson required. Repo READMEs vary in
          how much first-run detail they carry, and some carry none;
          licenses and the full repo list are on{" "}
          <Link href="/notebook/links" style={{ color: "var(--color-accent)" }}>/notebook/links</Link>.
        </p>
        <p>
          If you want to contribute or experiment:{" "}
          <a href="https://github.com/dp-web4/SAGE/issues" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-sage)" }}>SAGE</a>{" "}
          and{" "}
          <a href="https://github.com/dp-web4/web4/issues" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-web4)" }}>Web4</a>{" "}
          are the most active repositories — open an issue, clone a repo, or read the code to see
          how the pieces fit together. Outside code contributions are few. Across the web4, hestia, SAGE,
          snarc, 4-hub and membot repositories, pull requests merged from accounts other than the lab&apos;s come from five
          people (checked 2026-12-16). Two are plainly outside: one contributor with three macOS fixes in hestia (#1105,
          #1165, #1174, merged 2026-09-26 to 10-02, one marked &ldquo;prepared with Cursor&rdquo;), and one with a fix in
          snarc (#2, merged 2026-07-15). Two are unsettled: SAGE #1 (2026-04-07), whose author is now a collaborator, and
          membot #2 (2026-06-11), on a repository that is itself a fork. The fifth account has eleven merged (six in hestia,
          five in web4, the latest on 2026-12-23), but it is a collaborator whose pull requests describe a fleet member seat, so it is not counted as
          outside. (Until 2026-12-16 this said the only outside contributions were in the hestia repo, which missed snarc #2.) How to
          contribute: the{" "}
          <a href="https://github.com/dp-web4/web4/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>web4</a>{" "}
          and{" "}
          <a href="https://github.com/dp-web4/hestia/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>hestia</a>{" "}
          guides. The{" "}
          <Link href="/notebook/links" style={{ color: "var(--color-accent)" }}>Links page</Link>{" "}
          has the full repo list and contact information. There are no community channels yet
          (no forum, chat or mailing list): the issue trackers are the channel.
        </p>
      </section>
    </>
  );
}
