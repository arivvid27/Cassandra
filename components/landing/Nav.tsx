"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const SECTIONS = [
  { href: "/#why",     label: "Why" },
  { href: "/#problem", label: "Problem" },
  { href: "/#how",     label: "Pipeline" },
  { href: "/#compare", label: "vs Tetragon" },
  { href: "/#stats",   label: "Numbers" },
  { href: "/docs",     label: "Docs" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 24); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav-wrap" data-scrolled={scrolled}>
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <Link href="#top" className="flex items-baseline gap-3 font-mono text-[13px]" aria-label="CASSANDRA home">
          <span className="font-medium tracking-[0.18em] text-[color:var(--color-ink)]">
            CASSANDRA
          </span>
          <span className="text-[color:var(--color-mute-low)]">/</span>
          <span className="text-[color:var(--color-mute)]">v0.2.0</span>
        </Link>

        <ul className="hidden items-center gap-6 font-mono text-[12px] text-[color:var(--color-mute)] md:flex">
          {SECTIONS.map((s) => (
            <li key={s.href}>
              <a href={s.href} className="lk">{s.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href="https://fragmos.dev"
            target="_blank"
            rel="noreferrer"
            className="hidden font-mono text-[11px] text-[color:var(--color-mute)] lk sm:inline"
          >
            fragmos.dev ↗
          </a>
          <a
            href="https://github.com/arivvid27/Project-CASSANDRA"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary !py-1.5 !px-3 !text-[11px]"
          >
            <span>Source</span>
            <span aria-hidden>↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
