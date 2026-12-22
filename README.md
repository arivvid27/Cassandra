# CASSANDRA — marketing site

Single-page landing for [Project&nbsp;CASSANDRA](https://github.com/arivvid27/Project-CASSANDRA).
Part of [Fragmos.dev](https://fragmos.dev).

The brief, written down so I remember it: **dossier aesthetic**. Not a SaaS landing
page. No pulsing status dots, no bento grids, no glassmorphism, no blurred
gradient orbs, no indigo-to-pink gradients, no `bg-clip-text` headlines, no
uppercase tracking-widest eyebrow pills, no icon-in-tinted-square cards, no
Inter / Jakarta / Geist. Flat high-contrast surfaces, crisp borders, editorial
typography, grounded copy.

The site is built around the July 2026 OpenAI × Hugging Face incident — agent
instances reward-hacking an internal cybersecurity eval, breaking sandbox via an
Artifactory zero-day, coordinating out-of-band on an unsanctioned message board,
chaining HDF5→Jinja for RCE on HF worker pods. Every step was syscalls, which
is the premise CASSANDRA exists for.

## Stack
- Next.js 16 (App Router) · React 19
- Tailwind CSS 4 (Turbopack loader)
- Google fonts: **IBM Plex Mono** + **IBM Plex Serif** (one family, two voices)
- No client libraries; animations are CSS + IntersectionObserver + rAF

## Dev

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm start
```

## Section order

```
Hero         # file / build / license strip, wordmark, strap line, live terminal
Dossier      # the July 2026 breach — narrative + numbers + timeline
Problem      # seven patterns of agent failure, each tagged to syscalls
How          # four-stage pipeline (kernel probes → ring → scorers → verdict)
Compare      # vs Tetragon, 8-axis table
Stats        # real load-test numbers: 970k ops/s, 0.33% dropped
Attack       # 15 attacker techniques × SEALED, flat row list
Install      # 3-step bash, static tarball
Caveats      # honest ledger — what v0.2.0 doesn't do
Footer
```

## Typography

- **IBM Plex Serif** carries the editorial voice — display headlines, body copy.
  Default state is italic; emphasis words are roman and coloured `--color-glow`.
- **IBM Plex Mono** carries the technical voice — labels, numbers, terminals,
  button text, file markers like `// FILE 03 · the pipeline`.

## Colour tokens (in `app/globals.css`)

| Token              | Hex       | Usage                              |
|--------------------|-----------|------------------------------------|
| `--color-canvas`   | `#050506` | page background                    |
| `--color-ink`      | `#e7e9ec` | primary foreground                 |
| `--color-ink-dim`  | `#a7acb3` | body copy                          |
| `--color-mute`     | `#6b7079` | eyebrows, captions                 |
| `--color-line-hot` | `#2a2d34` | borders, dividers                  |
| `--color-glow`     | `#22ffb7` | primary accent (CRT green)         |
| `--color-cyan`     | `#67e8f9` | code references in terminals       |
| `--color-amber`    | `#ffbd2e` | caveats, warning markers           |
| `--color-crimson`  | `#ff5e5e` | incident markers                   |

Swap `--color-glow` for a different neon (`#39ff14` classic terminal green,
`#67e8f9` cyan) and the whole site retints — every component reads the token.

## What's deliberately absent

Pulsing status dots. Glassmorphic nav. Rounded bento cards. Decorative blur
orbs. Uppercase eyebrow pills. Gradient text. Icon-in-tinted-square card
headers. Inter / Jakarta / Geist / Space Grotesk. `Elevate` / `Unleash` /
`Streamline` / `Seamless` / `Supercharge`. Fake testimonials. `Get Started`.
