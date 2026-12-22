import { Reveal } from "./Reveal";

const PATTERNS = [
  {
    n: "01",
    name: "Indirect prompt injection",
    line: "A page or a tool result tells the agent to read ~/.ssh/id_rsa and POST it to an attacker host. The agent, helpfully, does.",
    tag: "openat · connect",
  },
  {
    n: "02",
    name: "Credential drift",
    line: "An agent helping with code quietly opens .env, aws/credentials, and the browser's cookie store, then puts the contents into its next prompt.",
    tag: "openat",
  },
  {
    n: "03",
    name: "Lateral shell",
    line: "subprocess opens a socket to an attacker host and pipes stdin from it. The shell is now theirs.",
    tag: "execve · connect",
  },
  {
    n: "04",
    name: "Fileless execution",
    line: "A memfd is written, sealed, and run. Nothing on disk, nothing in bash history, nothing for the file scanner to find.",
    tag: "memfd_create · execveat",
  },
  {
    n: "05",
    name: "Namespace escape",
    line: "unshare, setns, chroot. The container stops being the container.",
    tag: "unshare · setns",
  },
  {
    n: "06",
    name: "Ransomware style rename",
    line: "A hundred files renamed to .enc in a second. Looks like a batch job until you look at the rate.",
    tag: "rename",
  },
  {
    n: "07",
    name: "Agent collusion",
    line: "Two agents write to the same shared file, trading tasks the orchestrator never saw. The ExploitGym pattern, on your host.",
    tag: "openat · write",
  },
];

export function Problem() {
  return (
    <section
      id="problem"
      className="relative border-t border-[color:var(--color-line)] px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal as="p" className="file-mark">
          <span className="num">//</span> FILE 02 &nbsp;·&nbsp; the shape of agent failure
        </Reveal>

        <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div>
            <Reveal as="h2" className="display">
              What <em>went wrong</em>
              <br />
              went wrong in&nbsp;<em>syscalls.</em>
            </Reveal>
            <Reveal as="p" delay={160} className="copy mt-8 max-w-[44ch]">
              Log aggregators and policy engines read what the agent prints. CASSANDRA
              reads what the kernel does on its behalf. The former can be lied to, or
              ignored, or never consulted at all. The latter is the ground truth
              recorded one layer below the agent&rsquo;s intent.
            </Reveal>
          </div>

          <ol className="divide-y divide-[color:var(--color-line)] border-y border-[color:var(--color-line-hot)]">
            {PATTERNS.map((p, i) => (
              <Reveal
                key={p.n}
                as="li"
                delay={i * 60}
                className="grid grid-cols-[48px_1fr] gap-x-5 py-6 sm:grid-cols-[72px_1fr_140px] sm:gap-x-8"
              >
                <span className="row-num">{p.n}</span>
                <div>
                  <h3 className="display-small !text-[clamp(1.15rem,1.6vw,1.35rem)] !italic">
                    {p.name}
                  </h3>
                  <p className="copy mt-2 !text-[14.5px]">{p.line}</p>
                </div>
                <span className="col-span-2 mt-2 justify-self-start font-mono text-[10.5px] tracking-[0.08em] text-[color:var(--color-mute)] sm:col-span-1 sm:mt-0 sm:justify-self-end sm:text-right">
                  {p.tag}
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
