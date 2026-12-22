"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

type StatDef = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  foot?: string;
  compact?: boolean;
};

const PRIMARY: StatDef[] = [
  { label: "ops / sec, total",      value: 970338, compact: true, foot: "50 agents, flat out, 10s" },
  { label: "ops / sec, per agent",  value: 19407,  compact: true, foot: "stable across the burst" },
  { label: "events / sec read",     value: 44758,  compact: true, foot: "single Python reader" },
  { label: "events dropped",        value: 1506,   compact: true, foot: "of 456,232 emitted · 0.33%" },
];

const DELIVERY: StatDef[] = [
  { label: "p50 delivery",          value: 157.9, suffix: " ms", decimals: 1 },
  { label: "p99 delivery",          value: 363.3, suffix: " ms", decimals: 1 },
  { label: "max delivery",          value: 421.5, suffix: " ms", decimals: 1 },
];

const TESTS: StatDef[] = [
  { label: "unprivileged tests",    value: 448 },
  { label: "privileged eBPF tests", value: 66 },
  { label: "attack scenarios",      value: 15, foot: "detected 15 / 15 — see caveats" },
];

function fmt(v: number, d: number, compact?: boolean) {
  if (compact && v >= 1000) {
    if (v >= 1_000_000) return (v / 1_000_000).toFixed(2) + "M";
    if (v >= 10_000)    return (v / 1000).toFixed(0) + "k";
    return v.toLocaleString("en-US");
  }
  return v.toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
}

function useCountUp(target: number, ms = 1500) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const t0 = performance.now();
            let raf = 0;
            function tick(t: number) {
              const p = Math.min(1, (t - t0) / ms);
              const e2 = 1 - Math.pow(1 - p, 3);
              setN(target * e2);
              if (p < 1) raf = requestAnimationFrame(tick);
            }
            raf = requestAnimationFrame(tick);
            observer.disconnect();
            return () => cancelAnimationFrame(raf);
          }
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, ms]);
  return { ref, n };
}

function StatCell({ s, i }: { s: StatDef; i: number }) {
  const { ref, n } = useCountUp(s.value, 1400 + i * 120);
  return (
    <Reveal delay={i * 60} className="flex flex-col gap-2 py-7">
      <p className="font-mono text-[11px] tracking-[0.08em] text-[color:var(--color-mute)]">
        {s.label}
      </p>
      <div className="flex items-baseline gap-1.5">
        {s.prefix && <span className="text-[color:var(--color-mute)]">{s.prefix}</span>}
        <span ref={ref} className="stat-num tabular-nums">
          {fmt(n, s.decimals ?? 0, s.compact)}
        </span>
        {s.suffix && <span className="font-mono text-[14px] text-[color:var(--color-ink-dim)]">{s.suffix}</span>}
      </div>
      {s.foot && (
        <p className="font-mono text-[11.5px] text-[color:var(--color-mute)]">{s.foot}</p>
      )}
    </Reveal>
  );
}

export function Stats() {
  return (
    <section
      id="stats"
      className="relative border-t border-[color:var(--color-line)] px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal as="p" className="file-mark">
          <span className="num">//</span> FILE 05 &nbsp;·&nbsp; measured, not asserted
        </Reveal>

        <div className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:items-end">
          <Reveal as="h2" className="display">
            Fifty agents.
            <br />
            <em>970k ops/sec.</em>
            <br />
            0.33% dropped.
          </Reveal>
          <Reveal as="div" delay={120} className="copy">
            <p>
              The load test spins up 50 concurrent helper agents, each hammering the
              filesystem and the network for ten seconds, while CASSANDRA attaches 65
              probes and scores every call. These are the numbers from a single
              24-core WSL2 host, kernel&nbsp;6.18.
            </p>
            <p className="meta mt-5">
              <span className="text-[color:var(--color-mute-low)]">source &nbsp;</span>
              scripts/loadtest_ebpf.py · tests/test_ebpf_matrix.py
            </p>
          </Reveal>
        </div>

        <div className="rule mt-14 mb-0" />

        <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4 lg:[&>*:not(:first-child)]:border-l lg:[&>*]:border-[color:var(--color-line)] lg:[&>*]:pl-10 lg:[&>*:first-child]:pl-0">
          {PRIMARY.map((s, i) => <StatCell key={s.label} s={s} i={i} />)}
        </div>

        <div className="rule mt-0 mb-0" />

        <div className="grid gap-x-10 sm:grid-cols-3 sm:[&>*:not(:first-child)]:border-l sm:[&>*]:border-[color:var(--color-line)] sm:[&>*]:pl-10 sm:[&>*:first-child]:pl-0">
          {DELIVERY.map((s, i) => <StatCell key={s.label} s={s} i={i + PRIMARY.length} />)}
        </div>

        <div className="rule mt-0 mb-14" />

        <div className="grid gap-x-16 gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:items-start">
          <Reveal as="h3" className="display-small italic">
            <span className="text-[color:var(--color-glow)] not-italic">104</span>&nbsp;passed
            <br />
            on the stress run.
            <br />
            <span className="meta mt-3 inline-block not-italic">
              00:05:23 &nbsp;·&nbsp; kernel 6.18 &nbsp;·&nbsp; x86_64
            </span>
          </Reveal>
          <div className="grid gap-x-10 sm:grid-cols-3 sm:[&>*:not(:first-child)]:border-l sm:[&>*]:border-[color:var(--color-line)] sm:[&>*]:pl-10 sm:[&>*:first-child]:pl-0">
            {TESTS.map((s, i) => <StatCell key={s.label} s={s} i={i + PRIMARY.length + DELIVERY.length} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
