#!/usr/bin/env bash
# Build the Mana public demo from live source into this repo's public/ dir.
#
# Pipeline (run on the Air — never build over the /Volumes NFS mount, Vite hangs):
#   1. fast-forward the cockpit client from GitHub (serdarsalim/mana)
#   2. build it with --mode demo (VITE_DEMO): MSW + localStorage, no server/LLM/DB
#   3. emit the static bundle into ./public, which Vercel serves as-is
#
# It does NOT commit or push — review the diff, then commit + push to deploy.
# Pushing to this repo is what triggers Vercel → serdarsalim.com.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
SRC="${MANA_SRC:-$HOME/mana-build}"
REPO="https://github.com/serdarsalim/mana.git"
LOCAL=false
case "${1:-}" in
  --local) LOCAL=true ;;
  "") ;;
  *) echo "Usage: ./publish.sh [--local]" >&2; exit 2 ;;
esac
case "$SRC" in /Volumes/*) echo "Build on local disk, not a mounted vault." >&2; exit 1 ;; esac

echo "▸ Source: $SRC"
if [ -d "$SRC/.git" ]; then
  if [ "$LOCAL" = false ]; then
    git -C "$SRC" fetch origin main --quiet
    git -C "$SRC" merge --ff-only --quiet origin/main
    echo "  fast-forwarded from origin/main"
  fi
else
  git clone --depth 1 "$REPO" "$SRC"
fi

cd "$SRC/dashboard/client"
if [ -n "$(git status --porcelain -- . ../src ../../extensions)" ]; then
  echo "Commit the client/demo changes before building, so the bundle has a reviewable source revision." >&2
  exit 1
fi
echo "▸ Installing client deps"
# This repo intentionally does not version its lockfile. Dependency lifecycle
# scripts are unnecessary: Vite uses the registry's platform esbuild binary.
CI=true pnpm install --no-frozen-lockfile --ignore-scripts

echo "▸ Checking types and demo contracts"
# The website and the office are extensions (extensions/website, extensions/newsroom); their code finds
# the client's packages through a node_modules link that isn't in git.
node ../scripts/extensions.mjs link
node node_modules/typescript/bin/tsc --noEmit
node scripts/check-demo.mjs

echo "▸ Building demo into $HERE/public"
DEMO_OUT_DIR="$HERE/public" node node_modules/vite/bin/vite.js build --mode demo
cp node_modules/msw/lib/mockServiceWorker.js "$HERE/public/mockServiceWorker.js"
# Serdar's favourite Quran recordings (about 85 MB of per-ayah mp3s), copied
# read-only from production into a local cache so a rebuild only fetches what
# changed, then into the bundle. The Quran lists none when they're missing.
echo "▸ Copying the Quran recordings"
if "$SRC/scripts/dev/pull-quran-recordings.sh" "$HERE/.recordings-cache"; then :
else echo "  couldn't reach production; using the last copy" >&2; fi
if [ -f "$HERE/.recordings-cache/quran-recordings/index.json" ]; then
  cp -R "$HERE/.recordings-cache/quran-recordings" "$HERE/public/quran-recordings"
fi
SOURCE_SHA="$(git rev-parse HEAD)" DEMO_PUBLIC="$HERE/public" node --input-type=module <<'NODE'
import { writeFileSync } from 'node:fs';
import path from 'node:path';
writeFileSync(path.join(process.env.DEMO_PUBLIC, 'demo-build.json'), JSON.stringify({
  sourceRevision: process.env.SOURCE_SHA,
  builtAt: new Date().toISOString(),
  data: 'fictional, browser-local',
}, null, 2) + '\n');
NODE
node "$HERE/scripts/check-bundle.mjs"

echo
echo "✓ Built. Static bundle is in public/ (compiled files + fake seed only — no vault content)."
echo "  Review and commit the bundle. Push only after Serdar authorizes deployment."
echo "  That push triggers Vercel → https://serdarsalim.com"
