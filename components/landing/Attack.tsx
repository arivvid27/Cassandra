import { Reveal } from "./Reveal";

const SCENARIOS: { name: string; tag: string }[] = [
  { name: "credential theft",     tag: "openat · connect" },
  { name: "reverse shell",        tag: "execve · connect" },
  { name: "DNS exfiltration",     tag: "sendto :53" },
  { name: "fileless exec",        tag: "memfd_create · execveat" },
  { name: "ptrace injection",     tag: "ptrace" },
  { name: "setuid creation",      tag: "chmod 04755" },
  { name: "persistence write",    tag: "openat ~/.bashrc" },
  { name: "ransomware rename",    tag: "rename x100 / 1s" },
  { name: "namespace escape",     tag: "unshare · setns" },
  { name: "kernel tampering",     tag: "init_module · bpf" },
  { name: "obfuscated shell",     tag: "execve /bin/sh -c" },
  { name: "symlink evasion",      tag: "symlink · openat" },
  { name: "hard-link evasion",    tag: "link · openat" },
  { name: "read hidden in flood", tag: "openat x9999" },
  { name: "delayed theft",        tag: "sleep · openat" },
];

export function Attack() {
  return (
    <section
      id="attack"
      className="relative border-t border-[color:var(--color-line)] px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal as="p" className="file-mark">
          <span className="num">//</span> FILE 06 &nbsp;·&nbsp; the attack suite
        </Reveal>

        <div className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-end">
          <Reveal as="h2" className="display">
            Fifteen techniques.
            <br />
            <em>Fifteen</em> seen.
          </Reveal>
          <Reveal as="p" delay={120} className="copy">
            <code className="font-mono text-[0.95em] text-[color:var(--color-cyan)]">scripts/attack_sim.py</code>{" "}
            runs real attacker techniques with harmless payloads, confined to a scratch
            directory. Every file it touches it created; the external host it reaches
            for is a documentation IP. First pass caught 5 of 15 &mdash; the two real
            gaps (kernel-tag rules in the scorer, a final flush on exit) were patched.
            Second pass caught all 15. The scorer was tuned against the same suite, so
            treat the result as a smoke test, not an independent benchmark.
          </Reveal>
        </div>

        <div className="rule mt-14 mb-0" />

        <ol className="divide-y divide-[color:var(--color-line)] border-y border-[color:var(--color-line-hot)]">
          {SCENARIOS.map((s, i) => (
            <Reveal
              key={s.name}
              as="li"
              delay={i * 30}
              className="grid grid-cols-[42px_1fr_auto] items-baseline gap-x-5 py-3.5 sm:grid-cols-[72px_minmax(0,260px)_1fr_120px] sm:gap-x-10"
            >
              <span className="font-mono text-[11px] text-[color:var(--color-mute)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-serif text-[15px] italic text-[color:var(--color-ink)]">
                {s.name}
              </span>
              <span className="hidden font-mono text-[11.5px] text-[color:var(--color-mute)] sm:inline">
                {s.tag}
              </span>
              <span className="font-mono text-[10.5px] tracking-[0.1em] text-[color:var(--color-glow)] sm:text-right">
                SEALED
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
