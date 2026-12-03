#!/usr/bin/env bash
# Builds the standalone Android APK on Expo EAS (profile "preview").
#
#   export EXPO_TOKEN=...   # https://expo.dev/settings/access-tokens  (or run `npx eas-cli login` once)
#   ./build-apk.sh          # add --local to build on this machine instead (needs JDK 17 + Android SDK)
#
# Fixes vs the original script: no nested `git init`/auto-commit inside the parent repository, no
# `eas init --force` re-linking on every run, no login that cannot work non-interactively, the page is
# regenerated and smoke-tested before uploading, and the build waits and downloads the APK.
set -euo pipefail
cd "$(dirname "$0")"

LOCAL=0
[ "${1:-}" = "--local" ] && LOCAL=1
EAS="npx -y eas-cli@latest"
export EXPO_NO_TELEMETRY=1

echo "==> Installing dependencies"
if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi

echo "==> Generating parlineHtml.js from web/parline.html (syntax-checked)"
node scripts/build-html.cjs

if node -e "require.resolve('playwright')" >/dev/null 2>&1; then
  echo "==> Smoke-testing the page"
  node scripts/smoke.cjs
else
  echo "==> Skipping smoke test (playwright not installed)"
fi

echo "==> JS bundle gate"
npx expo export --platform android --output-dir .export-check >/dev/null
rm -rf .export-check

echo "==> Expo account"
if ! $EAS whoami >/dev/null 2>&1; then
  if [ -n "${CI:-}" ]; then echo "Not logged in: set EXPO_TOKEN." >&2; exit 1; fi
  $EAS login
fi
$EAS whoami

# EAS reads the project from git when the folder is inside a repository; this app lives in a subfolder of the
# Litedeskdigital repo, so that works without creating a nested repository. Outside git, skip VCS entirely.
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || export EAS_NO_VCS=1

if ! node -e "process.exit(require('./app.json').expo?.extra?.eas?.projectId ? 0 : 1)"; then
  echo "==> Linking to an EAS project (first run only; commit the projectId it writes to app.json)"
  $EAS init --non-interactive --force
fi

if [ "$LOCAL" = 1 ]; then
  echo "==> Local build"
  $EAS build --platform android --profile preview --local --non-interactive --output ./parline-metro-tipping.apk
else
  echo "==> Cloud build"
  $EAS build --platform android --profile preview --non-interactive --wait --json \
    --message "Parline Metro Tipping $(node -p "require('./app.json').expo.version") APK" > .eas-build.json
  URL=$(node -p "const b=require('./.eas-build.json'); const x=Array.isArray(b)?b[0]:b; x.artifacts.buildUrl || x.artifacts.applicationArchiveUrl")
  echo "APK: $URL"
  curl -fsSL -o parline-metro-tipping.apk "$URL"
fi

[ "$(head -c 2 parline-metro-tipping.apk)" = "PK" ] || { echo "Downloaded file is not an APK" >&2; exit 1; }
ls -l parline-metro-tipping.apk
