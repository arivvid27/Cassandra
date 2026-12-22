// Static year — intentionally hard-coded so the page prerenders. Bump each January.
const YEAR = 2026;

export function Footer() {
  return (
    <footer className="relative border-t border-[color:var(--color-line)] px-5 py-14 sm:px-8">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-10 sm:gap-14">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[13px] tracking-[0.18em] text-[color:var(--color-ink)]">CASSANDRA</span>
            <p className="copy max-w-[42ch] !text-[13.5px]">
              An eBPF rooted guard that watches, scores and freezes AI agents while they
              run. Part of&nbsp;
              <a href="https://fragmos.dev" className="lk text-[color:var(--color-ink)]" target="_blank" rel="noreferrer">
                Fragmos.dev
              </a>.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 font-mono text-[12.5px]">
            <p className="meta mb-1">Project</p>
            <a href="https://github.com/arivvid27/Project-CASSANDRA"           target="_blank" rel="noreferrer" className="lk text-[color:var(--color-ink-dim)]">GitHub</a>
            <a href="https://github.com/arivvid27/Project-CASSANDRA/releases"  target="_blank" rel="noreferrer" className="lk text-[color:var(--color-ink-dim)]">Releases</a>
            <a href="https://github.com/arivvid27/Project-CASSANDRA/tree/main/docs" target="_blank" rel="noreferrer" className="lk text-[color:var(--color-ink-dim)]">Docs</a>
            <a href="https://medium.com/@videsh.arivazhagan/project-cassandra-05ec7f332361" target="_blank" rel="noreferrer" className="lk text-[color:var(--color-ink-dim)]">Write-up · Medium</a>
            <a href="https://github.com/arivvid27/Project-CASSANDRA/blob/main/LICENSE" target="_blank" rel="noreferrer" className="lk text-[color:var(--color-ink-dim)]">LICENSE · BSL&nbsp;1.1</a>
          </div>

          <div className="flex flex-col gap-2.5 font-mono text-[12.5px]">
            <p className="meta mb-1">Fragmos</p>
            <a href="https://fragmos.dev" target="_blank" rel="noreferrer" className="lk text-[color:var(--color-ink-dim)]">fragmos.dev</a>
            <a href="mailto:videsh.arivazhagan@gmail.com" className="lk text-[color:var(--color-ink-dim)]">Contact</a>
          </div>
        </div>

        <div className="rule" />

        <div className="flex flex-col gap-3 font-mono text-[11px] text-[color:var(--color-mute-low)] sm:flex-row sm:items-center sm:justify-between">
          <span>© {YEAR} Videsh Karthik Arivazhagan · Fragmos.dev</span>
          <span>built in the open · verified on x86_64 linux</span>
        </div>
      </div>
    </footer>
  );
}
