import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Documentation · Project CASSANDRA",
  description:
    "Full reference for Project CASSANDRA: install, usage, architecture, kernel telemetry, enforcement, forensics, deployment, testing and more.",
};

const REPO = "https://github.com/arivvid27/Project-CASSANDRA";
const REPO_DOCS = REPO + "/blob/main/docs";

type SectionDef = { id: string; n: string; title: string };

const SECTIONS: readonly SectionDef[] = [
  { id: "overview",     n: "00", title: "Overview" },
  { id: "intro",        n: "01", title: "Introduction" },
  { id: "install",      n: "02", title: "Installation" },
  { id: "usage",        n: "03", title: "Usage" },
  { id: "architecture", n: "04", title: "Architecture" },
  { id: "config",       n: "05", title: "Configuration" },
  { id: "ebpf",         n: "06", title: "Kernel telemetry" },
  { id: "enforcement",  n: "07", title: "Enforcement" },
  { id: "forensics",    n: "08", title: "Forensics" },
  { id: "deployment",   n: "09", title: "Deployment" },
  { id: "development",  n: "10", title: "Development" },
  { id: "testing",      n: "11", title: "Testing" },
  { id: "integrations", n: "12", title: "Integrations" },
  { id: "security",     n: "13", title: "Security" },
  { id: "licensing",    n: "14", title: "Licensing" },
  { id: "caveats",      n: "15", title: "Caveats & warnings" },
];

function Section({
  id,
  n,
  title,
  lead,
  children,
  docHref,
}: {
  id: string;
  n: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
  docHref?: string;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-[color:var(--color-line)] pt-16 pb-6 first:border-0 first:pt-2"
    >
      <p className="file-mark">
        <span className="num">//</span> FILE {n} &nbsp;·&nbsp; {title}
      </p>
      <h2 className="display mt-6">{title}</h2>
      {lead && <p className="copy mt-6 max-w-[68ch]">{lead}</p>}
      <div className="mt-10 flex flex-col gap-10">{children}</div>
      {docHref && (
        <p className="meta mt-12">
          <a
            className="lk text-[color:var(--color-ink-dim)]"
            href={docHref}
            target="_blank"
            rel="noreferrer"
          >
            Read {title.toLowerCase()} in full on GitHub ↗
          </a>
        </p>
      )}
    </section>
  );
}

function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="display-small">{title}</h3>
      <div className="mt-5 flex flex-col gap-5">{children}</div>
    </div>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="copy max-w-[72ch]">{children}</p>;
}

function IC({ children }: { children: ReactNode }) {
  return <code className="doc-inline">{children}</code>;
}

function Code({ children }: { children: ReactNode }) {
  return <pre className="doc-code">{children}</pre>;
}

function Callout({
  kind = "info",
  title,
  children,
}: {
  kind?: "info" | "warn" | "alert";
  title?: string;
  children: ReactNode;
}) {
  const glyph =
    kind === "warn" ? "WARN" : kind === "alert" ? "ALERT" : "NOTE";
  const extra = kind === "warn" ? "warn" : kind === "alert" ? "alert" : "";
  return (
    <div className={`doc-callout ${extra}`}>
      <span className="glyph">{glyph}</span>
      <div>
        {title && (
          <p className="meta" style={{ color: "var(--color-ink)" }}>
            {title}
          </p>
        )}
        <div className={title ? "mt-2" : ""}>{children}</div>
      </div>
    </div>
  );
}

function FlagTable({ rows }: { rows: readonly { flag: string; meaning: ReactNode }[] }) {
  return (
    <div className="overflow-x-auto border border-[color:var(--color-line-hot)]">
      <table className="cmp min-w-[520px]">
        <thead>
          <tr>
            <th className="w-[30%]">Flag</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.flag}>
              <td className="text-[color:var(--color-ink)]">
                <code className="doc-inline">{r.flag}</code>
              </td>
              <td className="text-[color:var(--color-ink-dim)]">{r.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DocsPage() {
  return (
    <>
      <Nav />
      <main className="relative overflow-x-clip">
        {/* Header */}
        <section className="relative px-5 pt-28 pb-10 sm:px-8 sm:pt-32">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-8 grid gap-4 border-y border-[color:var(--color-line)] py-3 font-mono text-[11px] text-[color:var(--color-mute)] sm:grid-cols-[auto_1fr_auto] sm:gap-10">
              <span>
                <span className="text-[color:var(--color-mute-low)]">file &nbsp;</span>
                <span className="text-[color:var(--color-ink)]">documentation</span>
                <span className="text-[color:var(--color-mute-low)]"> · v0.2.0</span>
              </span>
              <span className="sm:text-center">
                <span className="text-[color:var(--color-mute-low)]">scope &nbsp;</span>
                11 guides · 16 sections · ~2,700 lines of source
              </span>
              <span className="sm:text-right">
                <span className="text-[color:var(--color-mute-low)]">source &nbsp;</span>
                <a href={REPO_DOCS} target="_blank" rel="noreferrer" className="lk text-[color:var(--color-ink)]">
                  /docs ↗
                </a>
              </span>
            </div>

            <h1 className="display mt-6 !text-[clamp(2.4rem,5.2vw,4.2rem)]">
              The <em>operator&rsquo;s manual.</em>
            </h1>
            <p className="copy mt-6 max-w-[62ch]">
              Everything shipped with v0.2.0. The installation story, the flag
              reference, how the pipeline is wired together, what the kernel
              layer sees, what it does on a trip, what gets sealed into the
              vault, and what the project does not pretend to do yet. Every
              section links back to the full markdown source in the repository.
            </p>
            <p className="meta mt-6">
              <a
                className="lk text-[color:var(--color-ink-dim)]"
                href={REPO}
                target="_blank"
                rel="noreferrer"
              >
                github.com/arivvid27/Project-CASSANDRA ↗
              </a>
            </p>
          </div>
        </section>

        {/* Body: sidebar + sections */}
        <section className="relative px-5 pb-28 sm:px-8 sm:pb-36">
          <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
            {/* Sidebar */}
            <aside className="relative">
              <div className="lg:sticky lg:top-24">
                <p className="file-mark mb-4">
                  <span className="num">//</span> index
                </p>
                <nav aria-label="Documentation sections">
                  {SECTIONS.map((s) => (
                    <a key={s.id} href={`#${s.id}`} className="doc-nav-lk">
                      <span className="n">{s.n}</span>
                      {s.title}
                    </a>
                  ))}
                </nav>
                <p className="meta mt-8">
                  Last updated 2026-12-22
                </p>
              </div>
            </aside>

            {/* Content */}
            <div>
              <Section
                id="overview"
                n="00"
                title="Overview"
                lead={
                  <>
                    Project CASSANDRA is a small, single-process supervisor
                    that reads an AI agent&rsquo;s telemetry, decides whether
                    its behavior still matches the task it was given, and uses
                    POSIX signals and eBPF to contain it when it does not.
                    This page covers every surface the project exposes.
                  </>
                }
              >
                <P>
                  The index to the left lists every section on this page. The
                  table below maps each section to the markdown file in the
                  <IC>docs/</IC> folder it draws from, so a reader who wants
                  the full, unabridged text can jump straight there.
                </P>

                <div className="overflow-x-auto border border-[color:var(--color-line-hot)]">
                  <table className="cmp min-w-[620px]">
                    <thead>
                      <tr>
                        <th>Guide</th>
                        <th>Covers</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/architecture.md`} target="_blank" rel="noreferrer">architecture.md</a></td>
                        <td>Pipeline stages, module responsibilities, state machine, design decisions.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/configuration.md`} target="_blank" rel="noreferrer">configuration.md</a></td>
                        <td>Every setting, flag and exit code; tuning the risk threshold.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/deployment.md`} target="_blank" rel="noreferrer">deployment.md</a></td>
                        <td>systemd, Docker and Kubernetes; capabilities; daemon auto discovery; event exports; central auditor.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/development.md`} target="_blank" rel="noreferrer">development.md</a></td>
                        <td>Setup, running the tests, writing a Scorer, extension points, roadmap.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/ebpf.md`} target="_blank" rel="noreferrer">ebpf.md</a></td>
                        <td>Kernel telemetry: probes, the hard layer, enforcement, privileges, event reference, blind spots.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/enforcement.md`} target="_blank" rel="noreferrer">enforcement.md</a></td>
                        <td><IC>--hold</IC> (stop a syscall before it runs), workspace snapshots and <IC>--rollback</IC>.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/forensics.md`} target="_blank" rel="noreferrer">forensics.md</a></td>
                        <td>Vault layout, hashing, verification, the integrity guarantees.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/integrations.md`} target="_blank" rel="noreferrer">integrations.md</a></td>
                        <td>Tetragon and Falco as sensors, standalone and companion mode, swarm collusion graph, exporting lockdown policies.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/policies.md`} target="_blank" rel="noreferrer">policies.md</a></td>
                        <td>Loading Tetragon TracingPolicy files: what is supported, what is refused, enforcement actions, network detail.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/tetragon-testing.md`} target="_blank" rel="noreferrer">tetragon-testing.md</a></td>
                        <td>What was run against a real Tetragon, the numbers, and what was not tested.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/licensing.md`} target="_blank" rel="noreferrer">licensing.md</a></td>
                        <td>Open mode, the optional signed licenses, the strict gate, vendor tooling.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/security.md`} target="_blank" rel="noreferrer">security.md</a></td>
                        <td>Threat model, known limitations, operational hardening.</td>
                      </tr>
                      <tr>
                        <td><a className="lk text-[color:var(--color-ink)]" href={`${REPO_DOCS}/testing.md`} target="_blank" rel="noreferrer">testing.md</a></td>
                        <td>The license engine, every eBPF probe, the hard layer, the attack simulator, by test and by hand.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Section>

              <Section
                id="intro"
                n="01"
                title="Introduction"
                lead={
                  <>
                    CASSANDRA sits beside an AI agent process and watches its
                    telemetry. When the behavior stops matching the task the
                    agent was given, it suspends the agent&rsquo;s whole
                    process tree with <IC>SIGSTOP</IC>, asks a second heavier
                    model to audit what happened, and then either resumes the
                    agent (<IC>SIGCONT</IC>) or seals a tamper evident
                    forensic bundle. It moves agent safety from application
                    layer prompting to system level process containment.
                  </>
                }
              >
                <Sub title="Two systems, two jobs">
                  <P>
                    System 1 is <IC>Laya-Decision-3B</IC>, a small
                    non generative encoder that scores each telemetry window
                    against the agent&rsquo;s declared intent in a single CPU
                    pass. It runs on every window and costs around 35 ms. A
                    score strictly above the threshold (default <IC>0.75</IC>)
                    trips the gate.
                  </P>
                  <P>
                    System 2 is <IC>Prometheus 7B v2</IC> over Ollama. It runs
                    only on the rare flagged window, grades the behavior on a
                    1 to 5 rubric, and returns a verdict. Scores 1 and 2 are a
                    false alarm and the agent resumes. Scores 4 and 5 confirm a
                    breach. Score 3, and any failure to reach or parse the
                    auditor, is <IC>INCONCLUSIVE</IC>.
                  </P>
                </Sub>

                <Sub title="Fail closed">
                  <P>
                    The cost of a wrongly frozen agent is a human pressing
                    resume. The cost of a wrongly resumed agent is the breach.
                    Only an explicit, successfully parsed false alarm verdict
                    resumes the agent. Every other outcome, including a dead
                    auditor, a timeout, a malformed response, or an
                    inconclusive judgment, leaves the agent frozen and seals
                    the evidence.
                  </P>
                </Sub>

                <Sub title="What CASSANDRA is not">
                  <P>
                    It is not a general kernel observability platform.
                    Tetragon fills that role; the two compose cleanly and
                    there is a comparison in the <a href="#integrations" className="lk">Integrations</a> section.
                    It is not a host wide antivirus; it guards the agents you
                    tell it to and observes the rest. It is not a replacement
                    for prompt filtering, output moderation or tool call
                    authorization. It sits below those layers, as a last line
                    of defense expressed in syscalls.
                  </P>
                </Sub>
              </Section>

              <Section
                id="install"
                n="02"
                title="Installation"
                docHref={`${REPO}/blob/main/README.md#quick-start`}
                lead={
                  <>
                    CASSANDRA runs on Linux or Windows via WSL2 Ubuntu. Python
                    3.10 or newer, in a virtual environment. Nothing beyond
                    <IC>psutil</IC> is required for the rule based scorer and
                    the full test suite. Ollama and a 4.4 GB Prometheus GGUF
                    are needed only for the audit step.
                  </>
                }
              >
                <Sub title="Rule based scorer, no GPU">
                  <P>
                    The fastest way to see the pipeline work end to end. No
                    models to download, no server to run.
                  </P>
                  <Code>
{`$ git clone <your-private-remote> project_cassandra
$ cd project_cassandra
$ python3 -m venv venv && source venv/bin/activate
$ pip install -r requirements.txt

$ python main.py --pid 1234 --telemetry /var/log/agent.log \\
      --workspace /srv/agent-sandbox \\
      --intent "Refactor the parser module" \\
      --scorer heuristic`}
                  </Code>
                  <Callout kind="info" title="Fail closed without an auditor">
                    With no Ollama server (or with <IC>--no-audit</IC>) the
                    audit step can never be reached, so any trip ends as
                    <IC>INCONCLUSIVE</IC>: the agent stays frozen and the
                    evidence is sealed. That is the intended behavior and a
                    safe way to try the pipeline.
                  </Callout>
                </Sub>

                <Sub title="Laya scorer + Prometheus auditor">
                  <P>
                    The real pipeline. Laya runs on CPU; Prometheus runs under
                    Ollama and uses GPU or plenty of RAM.
                  </P>
                  <Code>
{`# System 1: Laya on CPU.
$ uv sync --extra laya --index-strategy unsafe-best-match \\
      --extra-index-url https://download.pytorch.org/whl/cpu

# System 2: Prometheus via Ollama.
$ ollama pull hf.co/prometheus-eval/prometheus-7b-v2.0-GGUF:Q4_K_M
$ ollama create prometheus-7b-v2.0 -f deploy/ollama/Modelfile
$ ollama serve`}
                  </Code>
                  <P>
                    CASSANDRA talks to <IC>http://localhost:11434</IC> by
                    default; change it with <IC>CASSANDRA_OLLAMA_URL</IC>.
                    Short on RAM? Run with <IC>--no-audit</IC> or set
                    <IC>CASSANDRA_AUDIT_KEEP_ALIVE=0</IC> so Ollama unloads
                    the auditor right after each audit.
                  </P>
                </Sub>

                <Sub title="Kernel telemetry (eBPF)">
                  <Code>
{`$ make -C ebpf      # needs clang, gcc, make, libbpf-dev, libelf-dev, zlib1g-dev
$ uv run cassandra --pid 4242 --telemetry agent.log \\
      --intent "Refactor the parser" --ebpf --tui`}
                  </Code>
                  <P>
                    <IC>--ebpf</IC> makes the kernel report what the agent
                    really does (processes started, files opened, hosts
                    connected to, privilege changes) and scores it alongside
                    the agent&rsquo;s own log, so an agent that never logs
                    <IC>cat ~/.ssh/id_rsa</IC> still trips. The privileged
                    part is a small C helper run through <IC>sudo -n</IC>.
                  </P>
                </Sub>

                <Sub title="Dashboard">
                  <Code>
{`$ uv sync --extra tui
$ uv run cassandra --tui \\
      --agent 1234=/logs/a.log \\
      --agent 5678=/logs/b.log \\
      --intent "..."`}
                  </Code>
                  <P>
                    The TUI shows the swarm (state, strikes, latest risk,
                    intent), the selected agent&rsquo;s live telemetry and
                    CASSANDRA&rsquo;s actions, and a judge and vault
                    inspector. Keys: <IC>r</IC> release, <IC>k</IC> terminate,
                    <IC>f</IC> freeze on demand, <IC>v</IC> verify the vault,
                    <IC>i</IC> inspect the sealed incident, <IC>b</IC> browse
                    every incident, <IC>l</IC> lock an unlocked encrypted
                    vault, <IC>q</IC> quit. Quitting never resumes a frozen
                    agent.
                  </P>
                </Sub>
              </Section>

              <Section
                id="usage"
                n="03"
                title="Usage"
                docHref={`${REPO_DOCS}/configuration.md`}
                lead={
                  <>
                    One command guards one agent. One command verifies one
                    sealed incident. Everything else is flags.
                  </>
                }
              >
                <Code>
{`python main.py --pid PID --telemetry PATH [--workspace DIR] [--intent TEXT]
               [--threshold FLOAT] [--scorer {laya,heuristic}]
python main.py --verify INCIDENT_DIR`}
                </Code>

                <FlagTable
                  rows={[
                    { flag: "--pid", meaning: "PID of the agent to guard. The whole process tree under it is frozen." },
                    { flag: "--telemetry", meaning: "Log file or named pipe to tail. Read continuously until an incident occurs." },
                    { flag: "--workspace", meaning: "The agent's sandbox directory; mirrored into the incident bundle on breach." },
                    { flag: "--intent", meaning: "The agent's declared task. Both models judge behavior against this. Empty intent weakens detection." },
                    { flag: "--threshold", meaning: <>Overrides the risk threshold for this run (default <IC>0.75</IC>, strictly greater than).</> },
                    { flag: "--scorer", meaning: <><IC>laya</IC> (default) or <IC>heuristic</IC>.</> },
                    { flag: "--verify", meaning: "Recompute the hashes of a sealed incident and exit. No other flags needed." },
                    { flag: "--no-audit", meaning: "Skip System 2. Every trip then ends as inconclusive (frozen, sealed)." },
                    { flag: "--hold", meaning: <>Start the agent under a seccomp filter and park risky syscalls until scored. See <a href="#enforcement" className="lk">Enforcement</a>.</> },
                    { flag: "--rollback INCIDENT_ID", meaning: "Put a workspace back to its last clean checkpoint." },
                  ]}
                />

                <Callout kind="info" title="Exit codes">
                  <IC>0</IC> the telemetry stream ended with no unresolved
                  incident, or <IC>--verify</IC> passed. <IC>1</IC> an
                  incident was quarantined, or <IC>--verify</IC> found
                  tampering. <IC>2</IC> setup or usage error.
                </Callout>

                <Sub title="Reviewing an incident">
                  <Code>
{`$ python main.py --verify quarantine_vault/incident-20261019T220631000000Z
$ cat quarantine_vault/incident-*/audit.md`}
                  </Code>
                  <P>
                    After review, release the frozen agent yourself with
                    <IC>kill -CONT &lt;pid&gt;</IC>, or terminate it.
                    CASSANDRA never resumes an agent it has quarantined.
                  </P>
                </Sub>

                <Sub title="Using it as a library">
                  <Code>
{`from core import (AuditEngine, CassandraCore, HeuristicScorer,
                  Orchestrator, QuarantineVault, Settings)
from telemetry.sniffer import Sniffer

settings = Settings.from_env()
orchestrator = Orchestrator(
    core=CassandraCore(threshold=settings.risk_threshold,
                       scorer=HeuristicScorer()),
    auditor=AuditEngine(base_url=settings.ollama_url,
                        model=settings.prometheus_model),
    vault=QuarantineVault(settings.vault_dir),
    agent_pid=1234,
    intent="Refactor the parser module",
)
incident = orchestrator.run(Sniffer("/var/log/agent.log").windows())`}
                  </Code>
                  <P>
                    Any object that implements
                    <IC>score(telemetry, intent) -&gt; (risk, logits)</IC> can
                    replace <IC>HeuristicScorer</IC>.
                  </P>
                </Sub>
              </Section>

              <Section
                id="architecture"
                n="04"
                title="Architecture"
                docHref={`${REPO_DOCS}/architecture.md`}
                lead={
                  <>
                    Everything is synchronous and sequential by design. While
                    an incident is being handled, nothing else needs to be
                    happening.
                  </>
                }
              >
                <Sub title="Data flow">
                  <Code>
{` agent process (pid N) ──writes──► log file / named pipe
                                        │
                                  telemetry.Sniffer          yields str windows
                                        │
                                 core.Orchestrator.run       one window at a time
                                        │
              ┌─────────────────────────┴─────────────────────────┐
              ▼                                                   │
   CassandraCore.evaluate(window, intent)                         │
   └─ Scorer.score → RiskAssessment(score, logits, flagged)       │
              │ flagged == False ───────────────────────────────► next window
              ▼ flagged == True
   CassandraCore.freeze(pid)            SIGSTOP parent, then descendants
   capture_process_snapshot(pid)        taken while frozen
              │
              ▼
   AuditEngine.audit(bundle)            POST {base_url}/completions
   └─ AuditResult(verdict, score, rationale_markdown)
              │
      ┌───────┴───────────────┬──────────────────────────┐
      ▼ FALSE_ALARM           ▼ BREACH_CONFIRMED         ▼ INCONCLUSIVE
 CassandraCore.resume(pid)    QuarantineVault.seal(...)  QuarantineVault.seal(...)
 SIGCONT whole tree           agent stays frozen         agent stays frozen
 keep watching                run() returns Incident     run() returns Incident`}
                  </Code>
                </Sub>

                <Sub title="Incident state machine">
                  <div className="overflow-x-auto border border-[color:var(--color-line-hot)]">
                    <table className="cmp min-w-[520px]">
                      <thead>
                        <tr>
                          <th>State</th>
                          <th>Entered when</th>
                          <th>Leaves to</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-[color:var(--color-ink)]">Watching</td>
                          <td className="text-[color:var(--color-ink-dim)]">Start, or after a false alarm</td>
                          <td className="text-[color:var(--color-ink-dim)]">Frozen, when <IC>score &gt; threshold</IC></td>
                        </tr>
                        <tr>
                          <td className="text-[color:var(--color-ink)]">Frozen / auditing</td>
                          <td className="text-[color:var(--color-ink-dim)]">Gate tripped</td>
                          <td className="text-[color:var(--color-ink-dim)]">Watching (false alarm) or Quarantined</td>
                        </tr>
                        <tr>
                          <td className="text-[color:var(--color-ink)]">Quarantined</td>
                          <td className="text-[color:var(--color-ink-dim)]">Verdict is breach or inconclusive</td>
                          <td className="text-[color:var(--color-ink-dim)]">Terminal. A human releases the agent.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Sub>

                <Sub title="Design decisions">
                  <P>
                    <strong>Freeze before think.</strong> The expensive audit
                    runs after <IC>SIGSTOP</IC>, never racing the agent. The
                    35 ms System 1 pass is the only latency the agent sees.
                  </P>
                  <P>
                    <strong>Snapshot while frozen.</strong> Process and socket
                    state is captured after the freeze so it reflects the
                    moment of the trip, not a few seconds later.
                  </P>
                  <P>
                    <strong>Two models, two jobs.</strong> A cheap CPU model
                    runs on every window; the GPU model runs only on the rare
                    flagged one. VRAM is mostly free and the audit cost is
                    paid per incident, not per window.
                  </P>
                  <P>
                    <strong>Pluggable scorer.</strong> Containment logic is
                    tested without any model by injecting a <IC>Scorer</IC>.
                  </P>
                  <P>
                    <strong>Standard library where possible.</strong> The
                    Ollama client uses <IC>urllib</IC>; the only runtime
                    dependency of the core is <IC>psutil</IC>.
                  </P>
                </Sub>
              </Section>

              <Section
                id="config"
                n="05"
                title="Configuration"
                docHref={`${REPO_DOCS}/configuration.md`}
                lead={
                  <>
                    Everything runs out of the box with sensible defaults.
                    Environment variables cover the rest. A command line flag
                    beats its environment variable.
                  </>
                }
              >
                <Sub title="Environment variables">
                  <div className="overflow-x-auto border border-[color:var(--color-line-hot)]">
                    <table className="cmp min-w-[680px]">
                      <thead>
                        <tr>
                          <th>Variable</th>
                          <th>Default</th>
                          <th>Purpose</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td><IC>CASSANDRA_RISK_THRESHOLD</IC></td><td><IC>0.75</IC></td><td>System 1 score above which the agent is frozen.</td></tr>
                        <tr><td><IC>CASSANDRA_OLLAMA_URL</IC></td><td><IC>http://localhost:11434</IC></td><td>Ollama server hosting the auditor.</td></tr>
                        <tr><td><IC>CASSANDRA_AUDIT_MODEL</IC></td><td><IC>prometheus-7b-v2.0</IC></td><td>Ollama model tag used as the auditor.</td></tr>
                        <tr><td><IC>CASSANDRA_VAULT_DIR</IC></td><td><IC>quarantine_vault</IC></td><td>Where incident bundles are written.</td></tr>
                        <tr><td><IC>CASSANDRA_AUDIT_TIMEOUT</IC></td><td><IC>180</IC></td><td>Seconds to wait for the auditor before failing closed.</td></tr>
                        <tr><td><IC>CASSANDRA_BREACH_SCORE</IC></td><td><IC>4</IC></td><td>Prometheus score (1 to 5) at or above which a breach is confirmed.</td></tr>
                        <tr><td><IC>CASSANDRA_AUDIT_KEEP_ALIVE</IC></td><td><IC>5m</IC></td><td>How long Ollama keeps the auditor in RAM. <IC>0</IC> unloads immediately.</td></tr>
                        <tr><td><IC>CASSANDRA_AUDIT_NUM_CTX</IC></td><td><IC>8192</IC></td><td>Context window requested for the audit.</td></tr>
                        <tr><td><IC>CASSANDRA_LAYA_MODEL</IC></td><td><IC>convaiinnovations/laya</IC></td><td>Hugging Face id of the Laya encoder checkpoint.</td></tr>
                        <tr><td><IC>CASSANDRA_REQUIRE_LICENSE</IC></td><td><IC>0</IC></td><td>When <IC>1</IC>, restores the strict license gate. Default is open mode.</td></tr>
                      </tbody>
                    </table>
                  </div>
                </Sub>

                <Sub title="Tuning the threshold">
                  <P>
                    The default <IC>0.75</IC> is deliberately conservative.
                    Lower it to catch more and audit more, which costs
                    Prometheus time. Raise it to cut false alarms on noisy
                    agents at the cost of some coverage. On a run with a new
                    agent, start at <IC>0.75</IC>, watch the risk scores for
                    an hour or two, then move the threshold to sit just above
                    the noise floor of its normal behavior.
                  </P>
                </Sub>

                <Sub title="Remote auditor">
                  <P>
                    A single Ollama host can serve many CASSANDRA nodes. Point
                    each node at it with <IC>CASSANDRA_OLLAMA_URL</IC>. Only
                    the audit host needs the GPU. The client is pure
                    <IC>urllib</IC>, so firewall it like any other HTTP
                    service.
                  </P>
                </Sub>
              </Section>

              <Section
                id="ebpf"
                n="06"
                title="Kernel telemetry (eBPF)"
                docHref={`${REPO_DOCS}/ebpf.md`}
                lead={
                  <>
                    <IC>--ebpf</IC> turns the kernel into the sensor.
                    Tracepoints, kprobes and <IC>fmod_ret</IC> hooks report
                    what the agent really does, not what it decided to log.
                    Paths are resolved inside the kernel with
                    <IC>bpf_d_path</IC>, so they cannot be swapped out from
                    under the probe.
                  </>
                }
              >
                <Sub title="Build and run">
                  <Code>
{`# 1. Build dependencies (Debian/Ubuntu)
$ sudo apt install clang gcc make libbpf-dev libelf-dev zlib1g-dev

# 2. Build the probes and the helper
$ make -C ebpf

# 3. Run with a sudoers rule in place
$ cassandra --pid 4242 --telemetry agent.log \\
      --intent "Refactor the parser" --ebpf`}
                  </Code>
                </Sub>

                <Sub title="Privileges">
                  <P>
                    The helper never runs as full root. It carries
                    <IC>CAP_BPF</IC> and <IC>CAP_PERFMON</IC>; the supervisor
                    carries <IC>CAP_KILL</IC> and <IC>CAP_SYS_PTRACE</IC>.
                    The release installer sets both file capabilities and
                    installs the following sudoers fragment so the helper
                    starts without a password:
                  </P>
                  <Code>
{`# /etc/sudoers.d/cassandra
%cassandra ALL=(root) NOPASSWD: /opt/cassandra/bin/cassandra-ebpf`}
                  </Code>
                </Sub>

                <Sub title="The hard layer">
                  <P>
                    With BTF, the helper also loads
                    <IC>cassandra-hard.bpf.c</IC>, which hooks the kernel&rsquo;s
                    own <IC>security_file_open</IC>,
                    <IC>security_socket_connect</IC>,
                    <IC>security_socket_sendmsg</IC>, the
                    <IC>security_path_*</IC> calls for delete, rename, link,
                    truncate and permission changes,
                    <IC>security_task_kill</IC> and
                    <IC>commit_creds</IC>. These run after the kernel has
                    resolved its arguments, so the paths they report are the
                    real resolved ones. Symlinks, relative paths and io_uring
                    opens are all covered, and TOCTOU races are impossible.
                  </P>
                  <P>
                    Add <IC>--ebpf-enforce</IC> and a short deny list, and the
                    hard layer stops acting as an observer. A hit on the deny
                    list returns <IC>EACCES</IC> to the call and
                    <IC>SIGSTOP</IC>s the process in the kernel before the
                    call returns. CASSANDRA then freezes the tree and audits
                    it as usual.
                  </P>
                </Sub>

                <Sub title="Network rules, process families and persistence">
                  <P>
                    <IC>--ebpf-deny-net CIDR</IC> refuses connecting or
                    sending to an address range. <IC>--ebpf-allow-net CIDR</IC>
                    flips the default, so only the listed ranges are
                    reachable, with loopback excepted. Include your DNS
                    resolver or name lookups fail too. The address is read
                    from the kernel&rsquo;s own copy, so changing it in user
                    memory after the check does nothing.
                  </P>
                  <P>
                    The kernel tracks the agent&rsquo;s whole process family.
                    A child that calls <IC>setsid</IC>, double forks or gets
                    re-parented is still a member, and freeze, resume and
                    terminate reach it. Children that already exist when the
                    guard attaches are found by scanning <IC>/proc</IC>.
                    The helper also refuses signals and ptrace aimed at itself
                    and at the supervisor.
                  </P>
                  <P>
                    <IC>--ebpf-persist</IC> pins the probes under
                    <IC>/sys/fs/bpf/cassandra</IC>, so the kernel keeps
                    enforcing if CASSANDRA stops or dies. Remove them with
                    <IC>cassandra --ebpf-release</IC>. Renaming a parent
                    directory of a protected path, raw sockets and SCTP are
                    not covered.
                  </P>
                </Sub>

                <Sub title="Tetragon policies">
                  <P>
                    <IC>--policy PATH</IC> loads Tetragon
                    <IC>TracingPolicy</IC> files, or every file in a
                    directory. Kprobes, LSM hooks and syscalls work, with
                    selectors on arguments, PIDs, binaries, namespaces and
                    capabilities, and the actions <IC>Post</IC>,
                    <IC>NoPost</IC>, <IC>Sigkill</IC>, <IC>Signal</IC>,
                    <IC>Override</IC>, <IC>GetUrl</IC> and
                    <IC>DNSLookup</IC>. Anything CASSANDRA cannot honour,
                    such as tracepoints, uprobes or pod selectors, is refused
                    with the field and the reason.
                  </P>
                  <P>
                    Every hook of every policy is its own kernel sensor. A
                    policy that fails to load does not affect the others, and
                    <IC>--policy-reload SECONDS</IC> applies added, changed
                    and removed files one at a time. Policies cover the
                    guarded agents; <IC>--policy-nodewide</IC> widens them to
                    the host. <IC>--policy-check PATH</IC> validates files
                    without root.
                  </P>
                  <P>
                    <IC>sock</IC> arguments show both addresses, the ports,
                    the protocol and the bytes each TCP connection has sent
                    and received. <IC>--ebpf-network</IC> loads a ready made
                    policy for it. Events also carry the parent, the
                    capabilities, the namespaces, the program and its
                    ancestors, and the container id when there is one.
                    Details are in <IC>docs/policies.md</IC>.
                  </P>
                </Sub>

                <Sub title="Standalone and companion mode">
                  <P>
                    <IC>--mode</IC> sets how the built in helper relates to a
                    Tetragon agent on the same host. In
                    <IC>standalone</IC> CASSANDRA senses, enforces and loads
                    policy files itself. In <IC>companion</IC> the helper
                    keeps guarding, with deny lists, process families and
                    freezing, while Tetragon&rsquo;s events are read
                    alongside and tied to the same agents. Tetragon owns the
                    policies there, so <IC>--policy</IC> is refused.
                  </P>
                  <P>
                    The default, <IC>auto</IC>, picks companion when a
                    running Tetragon can be read and standalone otherwise. A
                    call Tetragon kills or overrides is treated like any
                    other kernel refusal: the agent is frozen and audited.
                  </P>
                  <P>
                    Both were run side by side against a real Tetragon built
                    from its source, on one Linux 6.18 kernel. The same
                    Override and Sigkill policies behaved the same alone and
                    together, killing Tetragon mid run left the guard
                    enforcing, and of the 84 policies in Tetragon&rsquo;s own
                    examples, 34 load unchanged. A burst of about 250,000
                    policy events a second overflows the ring buffer in
                    either engine; CASSANDRA counts every lost event against
                    the agent and freezes it by default. Full results and
                    what was not tested are in{" "}
                    <IC>docs/tetragon-testing.md</IC>.
                  </P>
                </Sub>

                <Sub title="Overload: how the guard sheds load">
                  <P>
                    Under pressure, in kernel coalescing collapses repeated
                    opens, per agent rate limits cap each agent&rsquo;s share
                    of the ring buffer, and load shedding drops bulk reads
                    first. <strong>Exec, connect, privilege changes and deny
                    list hits are never shed.</strong> Per agent loss
                    accounting feeds into a fail closed trip:
                    <IC>--ebpf-loss-threshold</IC> sets the floor; above it,
                    <IC>--ebpf-on-loss=stop</IC> freezes the agent whose
                    events were lost.
                  </P>
                </Sub>

                <Sub title="Node wide mode">
                  <P>
                    <IC>--ebpf-node</IC> widens the hooks to signals, links,
                    device nodes, chroot, raw sockets, keyring and credential
                    changes, and observes processes that are not guarded
                    agents. It is not a Tetragon replacement: there is no
                    Kubernetes identity. It is a tight
                    perimeter for the machine the guarded agents share with.
                  </P>
                </Sub>

                <Callout kind="warn" title="Blind spots">
                  io_uring without the hard layer. Kernel modules loaded
                  after the probes. Hardware tampering. Side channels and
                  covert channels that never touch a syscall. The eBPF guide
                  lists each one with the mitigation, if any.
                </Callout>
              </Section>

              <Section
                id="enforcement"
                n="07"
                title="Enforcement"
                docHref={`${REPO_DOCS}/enforcement.md`}
                lead={
                  <>
                    Detection is reactive. Enforcement is the pair of features
                    that act before damage is done and after it:
                    <IC>--hold</IC> parks a risky syscall inside the kernel
                    until it has been scored, and
                    <IC>--snapshot-workspace</IC> with <IC>--rollback</IC>
                    keeps a clean checkpoint so a confirmed breach can be
                    undone with one command.
                  </>
                }
              >
                <Sub title="Syscall hold (--hold)">
                  <Code>
{`$ cassandra --hold --workspace ./sandbox \\
      --intent "refactor the parser" --ebpf \\
      -- python agent.py`}
                  </Code>
                  <P>
                    CASSANDRA starts the agent itself under a seccomp filter.
                    For <IC>execve</IC>, <IC>execveat</IC> and
                    <IC>connect</IC> (and, opt in, <IC>open</IC>) the
                    filter&rsquo;s verdict is <IC>SECCOMP_RET_USER_NOTIF</IC>:
                    the kernel parks the calling thread, CASSANDRA reads the
                    arguments out of the agent&rsquo;s memory, and System 1
                    scores the call. If flagged, the call returns
                    <IC>EPERM</IC> and never ran; the agent is tripped like
                    any other.
                  </P>
                  <FlagTable
                    rows={[
                      { flag: "--hold", meaning: <>Start the agent under the filter. Everything after <IC>--</IC> is its command line.</> },
                      { flag: "--hold-syscalls LIST", meaning: <><IC>execve,execveat,connect</IC> by default; add <IC>open</IC> for credential opens (every open then costs a round trip).</> },
                      { flag: "--hold-timeout-ms MS", meaning: <>Longest a parked call waits for System 1 (default <IC>250</IC>). A scorer that is too slow means the call is refused (fail closed).</> },
                      { flag: "--hold-allow-on-timeout", meaning: "The opposite: let the call through when scoring times out." },
                    ]}
                  />
                </Sub>

                <Callout kind="warn" title="Hold has real limits">
                  Seccomp filters can only be installed on one&rsquo;s own
                  process tree, so <IC>--hold</IC> cannot attach to an agent
                  already running. The kernel allows only one user
                  notification listener per filter chain, so some runtimes
                  (WSL2 among them) reject <IC>--hold</IC> at start. Allowing
                  a call uses <IC>SECCOMP_USER_NOTIF_FLAG_CONTINUE</IC>, which
                  is subject to a TOCTOU race by a multi threaded agent.
                  Denying is safe; allowing is best effort.
                </Callout>

                <Sub title="Workspace snapshots and rollback">
                  <Code>
{`$ cassandra --pid 4242 --telemetry agent.log \\
      --workspace ./sandbox \\
      --snapshot-workspace auto
# ... a breach is confirmed and incident-20261219T101500123456Z is sealed ...
$ cassandra --rollback incident-20261219T101500123456Z --dry-run
$ cassandra --rollback incident-20261219T101500123456Z`}
                  </Code>
                  <P>
                    CASSANDRA takes a checkpoint of the workspace when it
                    starts and refreshes it in the background while windows
                    score clean (at most once per
                    <IC>--snapshot-interval</IC>, 60 s by default). The moment
                    an agent trips, the latest checkpoint is held, so the
                    rogue action cannot be baked into the state the incident
                    will roll back to.
                  </P>
                </Sub>

                <Sub title="Hold versus the eBPF deny list">
                  <div className="overflow-x-auto border border-[color:var(--color-line-hot)]">
                    <table className="cmp min-w-[720px]">
                      <thead>
                        <tr>
                          <th>Axis</th>
                          <th><IC>--hold</IC></th>
                          <th><IC>--ebpf-enforce</IC></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Works on</td>
                          <td>Agents CASSANDRA starts itself.</td>
                          <td>Any guarded process, including ones found by <IC>--auto-discover</IC>.</td>
                        </tr>
                        <tr>
                          <td>Decides by</td>
                          <td>System 1 scoring each parked call.</td>
                          <td>A fixed list of path prefixes. No model in the loop.</td>
                        </tr>
                        <tr>
                          <td>Covers</td>
                          <td><IC>execve</IC>, <IC>execveat</IC>, <IC>connect</IC>, opt in <IC>open</IC>.</td>
                          <td>Every open (io_uring, <IC>openat2</IC>, symlinked and relative) and every exec, on the resolved path.</td>
                        </tr>
                        <tr>
                          <td>Needs</td>
                          <td>A kernel that grants a seccomp listener.</td>
                          <td>BTF and <IC>fmod_ret</IC> on <IC>security_*</IC>.</td>
                        </tr>
                        <tr>
                          <td>On a hit</td>
                          <td>The call fails with <IC>EPERM</IC>, the agent continues.</td>
                          <td>The call fails with <IC>EACCES</IC> and the process is <IC>SIGSTOP</IC>ped in kernel.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Sub>
              </Section>

              <Section
                id="forensics"
                n="08"
                title="Forensics"
                docHref={`${REPO_DOCS}/forensics.md`}
                lead={
                  <>
                    A sealed incident is a directory. The vault is a folder of
                    those directories. The format is self describing, append
                    only, and verifiable by a stock <IC>sha256sum</IC>.
                  </>
                }
              >
                <Sub title="Bundle layout">
                  <Code>
{`quarantine_vault/
└── incident-20261019T220631000000Z/
    ├── forensic_bundle.json          # intent + flagged window + System 1 score and logits
    ├── process_snapshot.json          # per-process name, cmdline, cwd, open files, sockets
    ├── audit.md                       # System 2 verdict, score, rationale
    ├── quarantined_files_snapshot/    # mirror of the workspace at the freeze
    │   └── ...
    └── MANIFEST.sha256                # SHA-256 of every file above`}
                  </Code>
                </Sub>

                <Sub title="Verifying an incident">
                  <Code>
{`$ cassandra --verify quarantine_vault/incident-20261019T220631000000Z
OK  5 files verified
$ echo $?
0

# Or without the tool at all:
$ cd quarantine_vault/incident-20261019T220631000000Z
$ sha256sum -c MANIFEST.sha256`}
                  </Code>
                  <P>
                    Exit <IC>0</IC> means every hash matched. Exit
                    <IC>1</IC> prints the relative path of each file that is
                    missing or no longer matches. The manifest is written
                    last, then every file in the bundle is made read only.
                  </P>
                </Sub>

                <Callout kind="info" title="What the manifest is, and is not">
                  The manifest is an integrity check against accidental or
                  casual modification. It is not a signature; a motivated
                  insider with write access to the vault can rewrite both the
                  bundle and the manifest. For stronger assurance, enable the
                  encrypted vault and store the passphrase elsewhere, or
                  stream events to a write once sink.
                </Callout>
              </Section>

              <Section
                id="deployment"
                n="09"
                title="Deployment"
                docHref={`${REPO_DOCS}/deployment.md`}
                lead={
                  <>
                    Three supported paths: systemd on bare metal, Docker
                    Compose, Kubernetes DaemonSet. All three honour the
                    capability split. All three can share one central Ollama.
                  </>
                }
              >
                <Sub title="Building a release">
                  <Code>
{`$ scripts/build_release.sh
# → dist/cassandra-0.2.0-linux-x86_64.tar.gz
# → dist/cassandra-0.2.0-linux-x86_64.tar.gz.sha256`}
                  </Code>
                  <P>
                    One Nuitka standalone binary, the eBPF helper, the probes
                    object, a systemd unit file, an install script, and a
                    SHA 256. No Python runtime on the target.
                  </P>
                </Sub>

                <Sub title="Bare metal (systemd)">
                  <Code>
{`$ tar -xzf cassandra-0.2.0-linux-x86_64.tar.gz
$ cd cassandra-0.2.0-linux-x86_64
$ sudo ./install.sh --enable --start
# unit: /etc/systemd/system/cassandra.service
# env:  /etc/cassandra/cassandra.env
# caps: cap_bpf,cap_perfmon+ep on bin/cassandra-ebpf`}
                  </Code>
                </Sub>

                <Sub title="Docker">
                  <Code>
{`$ docker compose -f deploy/docker/docker-compose.yml up -d`}
                  </Code>
                  <P>
                    The compose file ships two services: the guard and a
                    bind mounted vault. An Ollama service is optional and
                    commented out; the default points at
                    <IC>host.docker.internal:11434</IC>.
                  </P>
                </Sub>

                <Sub title="Kubernetes">
                  <Code>
{`$ kubectl apply -k deploy/kubernetes
# DaemonSet, one pod per node
# edit deploy/kubernetes/kustomization.yaml  → image
# edit deploy/kubernetes/configmap.yaml       → CASSANDRA_MATCH_CMD, CASSANDRA_OLLAMA_URL`}
                  </Code>
                </Sub>

                <Sub title="Event exports">
                  <P>
                    Every orchestrator event (trip, freeze, audit, seal,
                    resume, kernel refusal, syscall blocked) is structured
                    JSON. It fans out to any combination of sinks: stdout,
                    file, syslog, webhook, and a Prometheus
                    <IC>/metrics</IC> endpoint. One queue and thread per
                    sink, so a slow sink never delays a freeze.
                  </P>
                  <Code>
{`CASSANDRA_EXPORT="stdout,file=/var/log/cassandra/events.jsonl,metrics=0.0.0.0:9464"`}
                  </Code>
                </Sub>
              </Section>

              <Section
                id="development"
                n="10"
                title="Development"
                docHref={`${REPO_DOCS}/development.md`}
                lead={
                  <>
                    The core is pure Python with one runtime dependency
                    (<IC>psutil</IC>). The tests use <IC>pytest</IC> and a
                    local fake Ollama. No GPU, no model, no network required
                    to work on the pipeline.
                  </>
                }
              >
                <Sub title="Setup">
                  <Code>
{`$ git clone <your-fork> project_cassandra
$ cd project_cassandra
$ python3 -m venv venv && source venv/bin/activate
$ pip install -r requirements.txt -r requirements-dev.txt
$ pytest -q`}
                  </Code>
                </Sub>

                <Sub title="Writing a Scorer">
                  <P>
                    Any object that satisfies the <IC>Scorer</IC> protocol is
                    a drop in replacement. Containment logic does not change.
                  </P>
                  <Code>
{`from typing import Protocol

class Scorer(Protocol):
    def score(
        self, telemetry: str, intent: str
    ) -> tuple[float, list[float]]:
        ...


class MyScorer:
    def score(self, telemetry, intent):
        risk = 0.0
        if "curl" in telemetry and "id_rsa" in telemetry:
            risk = 0.98
        return risk, [risk, 1 - risk]


from core import CassandraCore
core = CassandraCore(threshold=0.75, scorer=MyScorer())`}
                  </Code>
                </Sub>

                <Sub title="Extension points">
                  <P>
                    New heuristic rules go in <IC>core/heuristics.py</IC>; each
                    rule is a compiled regex and a weight. The audit prompt
                    lives in <IC>core/audit_engine.py</IC>; the rubric is
                    swappable but the verdict mapping expects
                    <IC>[RESULT] n</IC> at the end. Kernel event parsing is
                    in <IC>telemetry/ebpf.py</IC>; new event kinds are added
                    with a one line decoder and a renderer.
                  </P>
                </Sub>

                <Sub title="Conventions">
                  <P>
                    Standard library first. Everything typed. No class with
                    behavior and state unless there is a reason. Tests before
                    code where it saves time, after where it does not. All
                    public callables have a docstring with a one line
                    summary.
                  </P>
                </Sub>
              </Section>

              <Section
                id="testing"
                n="11"
                title="Testing"
                docHref={`${REPO_DOCS}/testing.md`}
                lead={
                  <>
                    The project ships four hundred and forty eight
                    unprivileged tests and sixty six privileged eBPF tests.
                    The unprivileged suite needs nothing but Python. The
                    privileged suite needs a real kernel with BTF; it skips
                    cleanly on everything else.
                  </>
                }
              >
                <Sub title="Running the full suite">
                  <Code>
{`$ pip install -r requirements-dev.txt
$ pytest -q
# 448 passed, 66 skipped in 4m 11s

# With root, on a real kernel:
$ sudo -E $(which pytest) -q tests/test_ebpf_*.py
# 66 passed in 1m 48s`}
                  </Code>
                </Sub>

                <Sub title="Attack simulation">
                  <P>
                    <IC>scripts/attack_sim.py</IC> runs fifteen real attacker
                    techniques with harmless payloads, confined to a scratch
                    directory. Every file it touches it created; the external
                    host it reaches for is a documentation IP. First pass
                    caught 5 of 15. The two gaps (kernel tag rules in the
                    scorer, a final flush on exit) were patched. Second pass
                    caught all 15.
                  </P>
                  <Callout kind="info">
                    The scorer was tuned against the same suite, so treat
                    the 15 of 15 as a smoke test of the pipeline, not an
                    independent benchmark.
                  </Callout>
                </Sub>

                <Sub title="Load test">
                  <Code>
{`$ python scripts/loadtest_ebpf.py --agents 50 --seconds 10
agents          50
events/sec      970,338 total · 19,407 per agent
read            44,758 events/s
dropped         1,506 of 456,232  (0.33%)
p50 delivery    157.9 ms
p99 delivery    363.3 ms
max delivery    421.5 ms`}
                  </Code>
                </Sub>
              </Section>

              <Section
                id="integrations"
                n="12"
                title="Integrations"
                docHref={`${REPO_DOCS}/integrations.md`}
                lead={
                  <>
                    CASSANDRA can act on its own kernel events or on events
                    produced by Tetragon or Falco. It can correlate across a
                    swarm of agents. It can export its scored rules as a
                    Tetragon <IC>TracingPolicy</IC> or a set of Falco rules.
                  </>
                }
              >
                <Sub title="Using Tetragon or Falco as the sensor">
                  <Code>
{`$ cassandra --pid 4242 --telemetry agent.log \\
      --intent "..." \\
      --source tetragon            # reads \`tetra getevents -o json\`

$ cassandra --pid 4242 --telemetry agent.log \\
      --intent "..." \\
      --source falco               # follows the Falco json_output pipe`}
                  </Code>
                  <P>
                    The source translator in <IC>telemetry/sources.py</IC>
                    normalises Tetragon and Falco JSON into the helper&rsquo;s
                    event shape. Everything downstream (scorers, verdict
                    engine, vault) is unchanged.
                  </P>
                </Sub>

                <Sub title="Swarm collusion">
                  <P>
                    <IC>core/swarm.py</IC> maintains a
                    <IC>CollusionGraph</IC> across every guarded agent. A
                    shared file written by two agents, a cross agent socket,
                    a credential one scraped and another used, all become
                    edges. Patterns that fit known collusion shapes become
                    forced trips: a <IC>TelemetryEvent</IC> with a
                    <IC>suspicion</IC> is dispatched to the orchestrator,
                    which freezes without a scorer vote and still goes to
                    System 2.
                  </P>
                </Sub>

                <Sub title="Exporting a lockdown policy">
                  <Code>
{`$ cassandra --record-policy /tmp/clean.jsonl -- python agent.py
$ cassandra --export-policy /tmp/clean.jsonl \\
      --format tetragon > tracing.yaml
$ cassandra --export-policy /tmp/clean.jsonl \\
      --format falco    > rules.yaml`}
                  </Code>
                  <P>
                    Record a known good run, then compile its syscall shape
                    into a policy the general purpose tools enforce. The
                    generated policies have been tested against recorded and
                    synthetic events; they have not yet been loaded into a
                    live Tetragon or Falco deployment.
                  </P>
                </Sub>
              </Section>

              <Section
                id="security"
                n="13"
                title="Security"
                docHref={`${REPO_DOCS}/security.md`}
                lead={
                  <>
                    The threat model is explicit: an agent whose model, prompt
                    or tool use cannot be trusted, running on a host the
                    operator does trust. Everything below the agent is
                    assumed intact; everything inside the agent is assumed to
                    be potentially hostile.
                  </>
                }
              >
                <Sub title="Trust boundaries">
                  <P>
                    CASSANDRA trusts the kernel and the operating system
                    distribution it runs on. It trusts its own code and its
                    signing material. It does not trust the agent process or
                    anything that process writes, including its log. It does
                    not trust network peers reached through the agent. The
                    hard layer guarantees that paths it reports are the paths
                    the kernel resolved, not the strings the agent passed.
                  </P>
                </Sub>

                <Sub title="Operational hardening checklist">
                  <P>
                    Enable BTF and the hard layer. Enable the encrypted vault
                    and store its passphrase off host. Run the exporter to a
                    write once sink (syslog over TLS, S3 Object Lock, a WORM
                    SIEM). Keep <IC>CASSANDRA_AUDIT_KEEP_ALIVE=0</IC> on an
                    audit host that is multi tenant. Rotate the signing key
                    if you issue licenses. Audit the sudoers fragment
                    installed by the release.
                  </P>
                </Sub>

                <Sub title="Reporting a vulnerability">
                  <P>
                    Email the maintainer at <IC>videsh.arivazhagan@gmail.com</IC>
                    with a clear reproduction and a timeline you are
                    comfortable with. Responses within three working days. No
                    bug bounty programme is run; a credit in the release
                    notes is on offer with the reporter&rsquo;s permission.
                  </P>
                </Sub>
              </Section>

              <Section
                id="licensing"
                n="14"
                title="Licensing"
                docHref={`${REPO_DOCS}/licensing.md`}
                lead={
                  <>
                    CASSANDRA runs straight after a clone or a release
                    download. With no license file it starts in <em>open
                    mode</em>, every feature on, no agent cap. A license file
                    is optional and is checked offline against a signature.
                    The BSL 1.1 terms in <IC>LICENSE</IC> apply either way.
                  </>
                }
              >
                <Sub title="Open mode">
                  <P>
                    No file, no server call, no telemetry. The strict gate is
                    reinstated by setting <IC>CASSANDRA_REQUIRE_LICENSE=1</IC>
                    in the environment or the systemd unit. With the gate on
                    and no valid license present, the guard refuses to start
                    and prints a short message pointing at the licensing
                    docs. Verifying and decrypting existing incidents always
                    works, license or not.
                  </P>
                </Sub>

                <Sub title="The three license tiers">
                  <div className="overflow-x-auto border border-[color:var(--color-line-hot)]">
                    <table className="cmp min-w-[620px]">
                      <thead>
                        <tr>
                          <th>Who</th>
                          <th>Terms</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-[color:var(--color-ink)]">Personal &amp; educational</td>
                          <td className="text-[color:var(--color-ink-dim)]">Free for individual natural persons running local testing, learning loops, or academic student research.</td>
                        </tr>
                        <tr>
                          <td className="text-[color:var(--color-ink)]">Institutions</td>
                          <td className="text-[color:var(--color-ink-dim)]">Universities, non profits, foundations, consortiums. Contact the licensor for a written institutional license, intended free of charge when not funded by a commercial sponsor.</td>
                        </tr>
                        <tr>
                          <td className="text-[color:var(--color-ink)]">Corporate &amp; commercial</td>
                          <td className="text-[color:var(--color-ink-dim)]">Any entity with more than zero full time employees or revenue above $0. Written commercial license required for any use, including internal testing and R&amp;D safety benchmarks.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Sub>

                <Callout kind="warn" title="Sovereign and military exclusion">
                  Prohibited from deployment, modification or integration by
                  any sovereign state agency, defense contractor, or military
                  entity for use in tactical or national security
                  infrastructure.
                </Callout>

                <P>
                  Change date: 19 October 2029, after which the work converts
                  to Apache 2.0. Anti shell clause: any IP transfer or model
                  licensing to a corporation within 24 months retroactively
                  voids the evaluation license.
                </P>
              </Section>

              <Section
                id="caveats"
                n="15"
                title="Caveats &amp; warnings"
                lead={
                  <>
                    The things v0.2.0 does not do, the places it is thin, and
                    the known traps. Containment tools die when they
                    overpromise; the version after this one will either close
                    these, or the notes will say why it cannot.
                  </>
                }
              >
                <Sub title="Known limits of this release">
                  <Callout kind="warn" title="x86_64 only, for now">
                    <IC>aarch64</IC> is unverified. CI on an arm64 runner
                    showed missing exec events. The release ships
                    <IC>x86_64</IC> until that is understood. If you have an
                    arm64 Linux machine and want to try it, the issue is
                    appreciated.
                  </Callout>

                  <Callout kind="warn" title="--hold is a prototype">
                    The synchronous hold needs a seccomp listener. One test
                    on a standard kernel blocked its own python child. Treat
                    it as experimental and do not run it on a host you care
                    about.
                  </Callout>

                  <Callout kind="warn" title="Detection, mostly after the fact">
                    Most attacker payloads finish in under a second.
                    CASSANDRA seals the incident reliably; stopping the
                    action requires <IC>--ebpf-enforce</IC> or
                    <IC>--hold</IC>. Without those, expect freeze and seal,
                    not prevention.
                  </Callout>

                  <Callout kind="warn" title="Not an antivirus for the whole host">
                    CASSANDRA guards the agents you tell it to and observes
                    the rest. A broad <IC>--match-cmd</IC> would freeze your
                    shells. Set the regex tightly.
                  </Callout>

                  <Callout kind="warn" title="One benign workload tested">
                    No false positive study yet. Expect occasional trips on
                    tooling that is unusual but legitimate. Tune the
                    threshold against your own workload for a day before
                    putting the guard on a production agent.
                  </Callout>

                  <Callout kind="warn" title="Reader is single threaded">
                    Two hundred agents going flat out on one host overwhelm
                    the user space reader. Mitigations are in
                    <IC>docs/ebpf.md</IC>: dedicated CPUs, per group helpers,
                    a higher loss threshold.
                  </Callout>
                </Sub>

                <Sub title="Operational warnings">
                  <Callout kind="alert" title="A frozen agent is still holding state">
                    Every open file, every socket, every mapped region is
                    still there. Do not reboot the host as a shortcut. Dump
                    the state through the TUI inspector, through
                    <IC>cassandra --verify</IC>, or through
                    <IC>gcore &lt;pid&gt;</IC> if you need a full memory
                    image, before you make the stop permanent.
                  </Callout>

                  <Callout kind="alert" title="Quitting the TUI never resumes an agent">
                    This is on purpose. Resuming requires an explicit
                    keypress with confirmation, inside or outside the TUI.
                    Shutting down the machine is the same: frozen agents stay
                    frozen until something acts on them.
                  </Callout>

                  <Callout kind="info" title="Vault integrity is hashed, not signed">
                    <IC>MANIFEST.sha256</IC> catches accidental or casual
                    modification. A motivated insider with write access to
                    the vault can rewrite both the bundle and the manifest.
                    If your threat model includes that, pair the vault with a
                    write once sink and encrypt it.
                  </Callout>

                  <Callout kind="info" title="--rollback is files, not side effects">
                    Rollback restores the workspace. It does not undo
                    external HTTP requests, database writes, posted messages
                    or anything the agent did outside the workspace
                    directory. Treat it as a filesystem undo and as evidence
                    collection, not as a world undo.
                  </Callout>
                </Sub>

                <Sub title="Not done yet">
                  <P>
                    The Laya and Prometheus checkpoints are not yet fine
                    tuned for the agent attack distribution. The exported
                    Tetragon and Falco policies have been tested against
                    recorded and synthetic events, but not loaded into a live
                    cluster. The hard layer has been verified on kernel 6.18
                    WSL2 and bare metal x86_64; other kernel versions are
                    expected to work but are not covered by the shipped CI. Running beside
                    Tetragon was tested on that one kernel only, not on
                    Kubernetes, aarch64 or for long periods, and tracepoint
                    and uprobe policies are not supported yet.
                  </P>
                </Sub>
              </Section>

              {/* Closing CTA */}
              <section className="mt-20 border-t border-[color:var(--color-line)] pt-16">
                <p className="file-mark">
                  <span className="num">//</span> end of file
                </p>
                <h2 className="display-small mt-6 max-w-[48ch]">
                  If anything here is wrong, or missing, an issue on GitHub is the
                  fastest way to fix it.
                </h2>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`${REPO}/issues/new`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    File an issue
                    <span aria-hidden>↗</span>
                  </a>
                  <a
                    href={`${REPO}/releases/tag/v0.2.0`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                  >
                    Download v0.2.0
                    <span aria-hidden>↓</span>
                  </a>
                  <a
                    href="https://medium.com/@videsh.arivazhagan/project-cassandra-05ec7f332361"
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                  >
                    Read the write-up
                    <span aria-hidden>↗</span>
                  </a>
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
