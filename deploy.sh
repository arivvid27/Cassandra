#!/usr/bin/env bash
# deploy.sh — ship the Cassandra marketing site to Vercel.
#
# Usage:
#   ./deploy.sh              # preview deploy (unique vercel.app URL)
#   ./deploy.sh --prod       # production deploy (promotes to the live domain)
#   ./deploy.sh --skip-build # hand off to vercel without a local build check
#
# First run on a new machine: vercel will walk you through linking this folder
# to a project. Pick the Fragmos scope and either link an existing project or
# create a new one named `cassandra`. The link is saved in .vercel/project.json
# and every run after that is non-interactive.
#
# Requirements: node + npm (used once to run `npx vercel@latest`). Vercel's CLI
# is pulled per-run via npx — no global install needed.

set -euo pipefail
cd "$(dirname "$0")"

SKIP_BUILD=0
VERCEL_ARGS=()

for arg in "$@"; do
  case "$arg" in
    --skip-build) SKIP_BUILD=1 ;;
    *) VERCEL_ARGS+=("$arg") ;;
  esac
done

mode="preview"
for a in "${VERCEL_ARGS[@]:-}"; do
  [ "$a" = "--prod" ] && mode="production"
done

echo "→ cassandra site · deploying ($mode)"

if [ "$SKIP_BUILD" -eq 0 ]; then
  echo "→ local build check"
  npm run build
fi

echo "→ uploading to vercel"
npx --yes vercel@latest deploy "${VERCEL_ARGS[@]:-}"

echo "✓ done"
