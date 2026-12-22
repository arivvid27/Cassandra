import { Reveal } from "./Reveal";

const STAGES = [
  {
    n: "01",
    name: "Kernel probes",
    body:
      "Tracepoints and fmod_ret hooks on exec, open, connect, ptrace, setuid, memfd, unshare, mount, bpf, module load and more. Paths resolved in-kernel with bpf_d_path — not from the string the agent passed.",
    tag: "eBPF · 65+ attach points",
  },
  {
    n: "02",
    name: "Ring buffer",
    body:
      "Per-agent rate limiting and kernel-side coalescing. Under pressure, bulk reads are shed first. Exec, connect, privilege changes and deny-list hits are never shed.",
    tag: "8 MiB · lock-free",
  },
  {
    n: "03",
    name: "Scorers",
    body:
      "A rule-based layer tags syscall patterns (System 1). A small learned scorer weighs them. An LLM auditor adjudicates the grey area. Each scorer runs independently; losing one does not blind the others.",
    tag: "System 1 + System 2",
  },
  {
    n: "04",
    name: "Verdict",
    body:
      "Freeze with SIGSTOP, refuse the open at the kernel with --ebpf-enforce, or pre-screen the syscall with --hold and a seccomp listener. The incident is sealed and written to the vault with the full event tape.",
    tag: "freeze · refuse · hold",
  },
];

export function How() {
  return (
    <section
      id="how"
      className="relative border-t border-[color:var(--color-line)] px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal as="p" className="file-mark">
          <span className="num">//</span> FILE 03 &nbsp;·&nbsp; the pipeline
        </Reveal>

        <div className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Reveal as="h2" className="display">
            Four stages, measured&nbsp;
            <em>in flight.</em>
          </Reveal>
          <Reveal as="p" delay={120} className="copy self-end">
            Each stage is independently testable. Each one can be turned off and the
            layer below still does something useful on its own.
          </Reveal>
        </div>

        <div className="rule mt-14 mb-14" />

        <ol className="divide-y divide-[color:var(--color-line)] border-y border-[color:var(--color-line-hot)]">
          {STAGES.map((s, i) => (
            <Reveal
              key={s.n}
              as="li"
              delay={i * 110}
              className="grid grid-cols-[64px_1fr] gap-x-6 py-10 md:grid-cols-[88px_minmax(0,220px)_minmax(0,1fr)_minmax(0,180px)] md:gap-x-10"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-glow)]">
                stage {s.n}
              </span>
              <h3 className="display-small italic">{s.name}</h3>
              <p className="copy col-span-2 !text-[15px] md:col-span-1">{s.body}</p>
              <span className="col-span-2 mt-2 font-mono text-[11px] tracking-[0.06em] text-[color:var(--color-mute)] md:col-span-1 md:mt-0 md:text-right">
                {s.tag}
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
