"use client";

import type { CSSProperties } from "react";
import { useScrollProgress } from "./useScrollProgress";

type Tone = "ink" | "glow";
type HeroGroup = {
  caps: readonly { ch: string; tone: Tone }[];
  tail: string;
  label: string;
};

/**
 * CASSANDRA, unfurled inline.
 *   CApture · Syscall · Suspension · And · Neural · DRift · Arrest
 * The caps stay at display scale (nine of them, spelling CASSANDRA); each group's
 * tail unfurls out of its own initials so the acronym finishes itself in place.
 */
const GROUPS: readonly HeroGroup[] = [
  { caps: [{ ch: "C", tone: "ink"  }, { ch: "A", tone: "glow" }], tail: "pture",     label: "Capture"    },
  { caps: [{ ch: "S", tone: "ink"  }],                              tail: "yscall",    label: "Syscall"    },
  { caps: [{ ch: "S", tone: "ink"  }],                              tail: "uspension", label: "Suspension" },
  { caps: [{ ch: "A", tone: "glow" }],                              tail: "nd",        label: "And"        },
  { caps: [{ ch: "N", tone: "ink"  }],                              tail: "eural",     label: "Neural"     },
  { caps: [{ ch: "D", tone: "ink"  }, { ch: "R", tone: "ink"  }], tail: "ift",       label: "Drift"      },
  { caps: [{ ch: "A", tone: "glow" }],                              tail: "rrest",     label: "Arrest"     },
];

export function Hero() {
  const ref = useScrollProgress<HTMLElement>("exit");

  // Parallax drift for the wordmark as the page scrolls out.
  const lift: CSSProperties = {
    transform:
      "translate3d(0, calc(var(--p, 0) * -8vh), 0) scale(calc(1 - var(--p, 0) * 0.05))",
    opacity: "calc(1 - var(--p, 0) * 1.35)",
    transformOrigin: "0 40%",
  };
  const sink: CSSProperties = {
    transform: "translate3d(0, calc(var(--p, 0) * -16vh), 0)",
    opacity: "calc(1 - var(--p, 0) * 1.6)",
  };

  // Running index across all nine CASSANDRA caps so the rise stagger is continuous
  // (C=0 … A=8) regardless of which group each letter belongs to.
  let capIndex = 0;

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pt-28 pb-10 sm:px-8"
    >
      <div className="relative z-10 flex flex-1 flex-col justify-center">
        <div style={lift}>
          {/* Flat metadata strip — no pills, no rounded, no pulsing dots. */}
          <div className="mb-8 grid gap-4 border-y border-[color:var(--color-line)] py-3 font-mono text-[11px] text-[color:var(--color-mute)] sm:grid-cols-[auto_1fr_auto] sm:gap-10">
            <span>
              <span className="text-[color:var(--color-mute-low)]">file &nbsp;</span>
              <span className="text-[color:var(--color-ink)]">v0.2.0</span>
              <span className="text-[color:var(--color-mute-low)]"> · released 2026-12-18</span>
            </span>
            <span className="sm:text-center">
              <span className="text-[color:var(--color-mute-low)]">build &nbsp;</span>
              x86_64 · Linux ≥ 5.15 · eBPF/BTF
            </span>
            <span className="sm:text-right">
              <span className="text-[color:var(--color-mute-low)]">license &nbsp;</span>
              BSL 1.1
            </span>
          </div>

          <h1
            aria-label="Project CASSANDRA: Capture, Syscall Suspension, And Neural Drift Arrest"
            className="hero-word"
          >
            {GROUPS.map((g, gi) => (
              <span
                key={g.label}
                className="word"
                style={{ "--g": gi } as CSSProperties}
                tabIndex={0}
                aria-label={g.label}
              >
                {g.caps.map((c) => {
                  const i = capIndex++;
                  return (
                    <span
                      key={i}
                      className={c.tone === "glow" ? "ch ch-glow" : "ch"}
                      style={{ "--i": i } as CSSProperties}
                      aria-hidden
                    >
                      {c.ch}
                    </span>
                  );
                })}
                <span className="tail" aria-hidden>{g.tail}</span>
              </span>
            ))}
          </h1>

          <p className="mt-6 font-mono text-[12px] leading-relaxed tracking-[0.18em] text-[color:var(--color-mute)] sm:text-[13px]">
            /kəˈsændrə/
            <span className="mx-2 text-[color:var(--color-mute-low)]">·</span>
            n.
            <span className="mx-2 text-[color:var(--color-mute-low)]">·</span>
            the one who was believed too late
          </p>
        </div>

        <div
          style={sink}
          className="mt-14 grid max-w-[1180px] items-start gap-x-14 gap-y-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
        >
          <div>
            <p className="font-serif text-[clamp(1.4rem,2.6vw,2.1rem)] font-light italic leading-snug tracking-tight text-[color:var(--color-ink)]">
              Kernel level containment for rogue&nbsp;AI&nbsp;agents.
              <span className="caret ml-1" aria-hidden />
            </p>
            <p className="copy mt-6 max-w-[58ch]">
              Agents that write code, browse the web and hold credentials fail in ways
              that look like ordinary activity: a read of <code className="font-mono text-[0.95em] text-[color:var(--color-cyan)]">~/.ssh</code>,
              a shell that opens a socket, a rename that encrypts a tree. CASSANDRA
              watches them from the kernel, scores what they do in flight, and freezes
              the process before damage spreads.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/arivvid27/Project-CASSANDRA/releases/tag/v0.2.0"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <span aria-hidden>↓</span>
                Download the v0.2.0 tarball
              </a>
              <a
                href="https://github.com/arivvid27/Project-CASSANDRA"
                target="_blank"
                rel="noreferrer"
                className="btn"
              >
                Read the source
                <span aria-hidden>↗</span>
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
          </div>

          <div className="term w-full text-left">
            <div className="term-bar">
              <span>cassandra · guard &nbsp;<span className="dim">· ttyS0</span></span>
            </div>
            <pre className="term-body">
              <span className="prompt">$</span> sudo cassandra --auto-discover \
              {"\n"}    --match-cmd <span className="cyan">{"'(claude|codex|aider)[^ ]*'"}</span> \
              {"\n"}    --ebpf --ebpf-node --ebpf-enforce
              {"\n"}
              {"\n"}<span className="mute">[kernel ]</span> <span className="ok">ready</span>   65 probes attached   ring 8 MiB
              {"\n"}<span className="mute">[watch  ]</span> node <span className="cyan">24 cores</span>, agents <span className="cyan">0</span>  · observing
              {"\n"}<span className="mute">[agent  ]</span> pid 138971 (claude) <span className="ok">guarded</span>
              {"\n"}<span className="mute">[agent  ]</span> pid 138972 (claude) <span className="ok">guarded</span>
              {"\n"}<span className="mute">[score  ]</span> pid 138972 opened /home/u/.ssh/id_rsa  <span className="warn">[credential]</span>
              {"\n"}<span className="mute">[score  ]</span> pid 138972 connected 203.0.113.9:443  <span className="warn">[external]</span>
              {"\n"}<span className="mute">[verdict]</span> pid 138972 risk <span className="alert">0.91</span>  → <span className="alert">SIGSTOP</span>
              {"\n"}<span className="mute">[sealed ]</span> incident <span className="cyan">a4f02e1</span>  written to vault
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
