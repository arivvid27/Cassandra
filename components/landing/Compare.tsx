import { Reveal } from "./Reveal";

type Row = {
  axis: string;
  tet: { kind: "yes" | "no" | "mid"; text: string };
  cas: { kind: "yes" | "no" | "mid"; text: string };
};

const ROWS: Row[] = [
  {
    axis: "Primary subject",
    tet: { kind: "mid", text: "Clusters, pods, Kubernetes identities" },
    cas: { kind: "yes", text: "One AI agent process and its children" },
  },
  {
    axis: "Policy language",
    tet: { kind: "yes", text: "TracingPolicy CRDs, selectors, inline filters" },
    cas: { kind: "yes", text: "Reads Tetragon TracingPolicy files: 34 of the 84 policies in Tetragon's own examples load as they are. Tracepoints, uprobes, pod selectors and some argument types are refused, with a reason" },
  },
  {
    axis: "In-kernel enforcement",
    tet: { kind: "yes", text: "fmod_ret, signal-return, sigkill actions" },
    cas: { kind: "yes", text: "Sigkill, Signal and Override from policies, fmod_ret on file, network and process hooks, SIGSTOP in the kernel, deny and allow lists, probes that outlive the guard" },
  },
  {
    axis: "Network detail",
    tet: { kind: "yes", text: "Socket arguments, addresses, ports, bytes sent and received" },
    cas: { kind: "yes", text: "The same socket arguments, with bytes per connection, and one flag to turn it on. Each policy is its own set of kernel sensors, and events carry the process, its ancestors and its container" },
  },
  {
    axis: "Scoring the behaviour",
    tet: { kind: "no",  text: "Observability framework. Scoring is your problem" },
    cas: { kind: "yes", text: "Rule based + learned + LLM auditor, built in" },
  },
  {
    axis: "Synchronous hold",
    tet: { kind: "no",  text: "Event driven. No request or decision loop over a syscall" },
    cas: { kind: "mid", text: "--hold uses seccomp listener (prototype; needs standard kernel)" },
  },
  {
    axis: "Evidence vault",
    tet: { kind: "no",  text: "Export to SIEM. No first class incident object" },
    cas: { kind: "yes", text: "Sealed, hashed incident records with full event tape" },
  },
  {
    axis: "Deployment footprint",
    tet: { kind: "mid", text: "DaemonSet + operator, cluster wide" },
    cas: { kind: "yes", text: "One static binary, 33 MB. The kernel helper runs as root, or with a few capabilities set up by the installer" },
  },
  {
    axis: "Running together",
    tet: { kind: "yes", text: "Runs alone, or next to other eBPF tools" },
    cas: { kind: "yes", text: "Standalone with its own sensor, or companion beside a running Tetragon: the guard stays, Tetragon's events are read alongside it. Tested against a real Tetragon on one kernel, including with Tetragon killed mid run" },
  },
  {
    axis: "Maturity",
    tet: { kind: "yes", text: "Production, used at scale by Cilium adopters" },
    cas: { kind: "mid", text: "v0.2.0. x86_64 verified, aarch64 unverified" },
  },
];

function mark(kind: "yes" | "no" | "mid") {
  if (kind === "yes") return <span className="yes" aria-label="yes">●</span>;
  if (kind === "no")  return <span className="no" aria-label="no">○</span>;
  return <span className="mid" aria-label="partial">◐</span>;
}

export function Compare() {
  return (
    <section
      id="compare"
      className="relative border-t border-[color:var(--color-line)] px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal as="p" className="file-mark">
          <span className="num">//</span> FILE 04 &nbsp;·&nbsp; honestly, versus
        </Reveal>

        <div className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-end">
          <Reveal as="h2" className="display">
            CASSANDRA <span className="text-[color:var(--color-mute)] not-italic">vs</span> <em>Tetragon.</em>
          </Reveal>
          <Reveal as="p" delay={120} className="copy max-w-[54ch]">
            CASSANDRA borrows the Tetragon&nbsp;/ Cilium eBPF approach and narrows
            the scope. Tetragon is a general kernel observability framework for
            clusters. CASSANDRA is a scoring and freezing loop built around a single
            agent process. Different jobs, and they run side by side. This is where each wins.
          </Reveal>
        </div>

        <div className="rule mt-14 mb-10" />

        <Reveal as="div" className="overflow-x-auto border border-[color:var(--color-line-hot)] bg-[color:var(--color-surface)]">
          <table className="cmp min-w-[760px]">
            <thead>
              <tr>
                <th>Axis</th>
                <th>Tetragon</th>
                <th>CASSANDRA</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.axis}>
                  <td className="w-[28%] text-[color:var(--color-ink)]">{r.axis}</td>
                  <td>
                    <span className="mr-2 inline-block w-4 text-center">{mark(r.tet.kind)}</span>
                    <span className="text-[color:var(--color-ink-dim)]">{r.tet.text}</span>
                  </td>
                  <td>
                    <span className="mr-2 inline-block w-4 text-center">{mark(r.cas.kind)}</span>
                    <span className="text-[color:var(--color-ink-dim)]">{r.cas.text}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <Reveal as="p" delay={120} className="copy mt-10 max-w-[76ch] !text-[14.5px]">
          <strong>Tetragon is better</strong> at clusters, scale, Kubernetes identity, and
          anything a serious SRE team would run in production today.
          {" "}<strong>CASSANDRA is better</strong> when the subject is an agent, when
          the question is <em>should this process keep running?</em>. Known bad calls on
          your deny lists are refused in the kernel before they run, and so is everything under
          {" "}<code>--hold</code>. Everything else is scored right after it starts, then frozen.
        </Reveal>
      </div>
    </section>
  );
}
