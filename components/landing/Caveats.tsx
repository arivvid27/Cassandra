import { Reveal } from "./Reveal";

const KNOWN = [
  {
    n: "01",
    h: "x86_64 only, for now",
    b: "aarch64 is unverified. CI on an arm64 runner showed missing exec events. The release ships x86_64 until that's understood.",
  },
  {
    n: "02",
    h: "--hold is a prototype",
    b: "The synchronous hold needs a seccomp listener. One test on a standard kernel blocked its own python child. Treat it as experimental.",
  },
  {
    n: "03",
    h: "Detection, mostly after the fact",
    b: "Most attacker payloads finish in under a second. CASSANDRA seals the incident; stopping the action needs --ebpf-enforce or --hold.",
  },
  {
    n: "04",
    h: "Not an antivirus for the whole host",
    b: "It guards the agents you tell it to and observes the rest. A broad --match-cmd would freeze your shells.",
  },
  {
    n: "05",
    h: "One benign workload tested",
    b: "No false positive study yet. Expect occasional trips on tooling that is unusual but legitimate.",
  },
  {
    n: "06",
    h: "Reader is single threaded",
    b: "200 agents going flat out on one host overwhelm it. Mitigations are in docs/ebpf.md: dedicated CPUs, per group helpers, a higher loss threshold.",
  },
];

export function Caveats() {
  return (
    <section
      id="caveats"
      className="relative border-t border-[color:var(--color-line)] px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal as="p" className="file-mark">
          <span className="num">//</span> FILE 08 &nbsp;·&nbsp; what it won&rsquo;t do
        </Reveal>

        <div className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-end">
          <Reveal as="h2" className="display">
            The <em>honest</em> ledger.
          </Reveal>
          <Reveal as="p" delay={120} className="copy">
            Containment tools die when they overpromise. Here&rsquo;s what v0.2.0
            doesn&rsquo;t cover yet. The version after will, or the notes will
            say why it can&rsquo;t.
          </Reveal>
        </div>

        <div className="rule mt-14 mb-0" />

        <ol className="divide-y divide-[color:var(--color-line)] border-y border-[color:var(--color-line-hot)]">
          {KNOWN.map((k, i) => (
            <Reveal
              key={k.n}
              as="li"
              delay={i * 70}
              className="grid grid-cols-[48px_1fr] gap-x-5 py-7 sm:grid-cols-[72px_minmax(0,320px)_1fr] sm:gap-x-10"
            >
              <span className="font-mono text-[12px] text-[color:var(--color-amber)]">
                △ {k.n}
              </span>
              <h3 className="display-small !text-[clamp(1.1rem,1.5vw,1.3rem)] !italic">{k.h}</h3>
              <p className="copy col-span-2 !text-[14.5px] sm:col-span-1">{k.b}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
