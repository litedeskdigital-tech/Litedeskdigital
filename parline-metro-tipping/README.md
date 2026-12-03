# Parline Metro Tipping (Android)

An Expo app that wraps the Parline single-page tipping model (`web/parline.html`) in a WebView, keeps its state on the device with AsyncStorage, and builds to a standalone APK on Expo EAS.

## Layout

| Path | What it is |
| --- | --- |
| `web/parline.html` | The app itself (UI and model). **Edit this file.** |
| `parlineHtml.js` | Generated from the HTML by `npm run build:html`. Never edit it by hand. |
| `App.js` | Native shell: WebView, saved-state injection, debounced AsyncStorage writes. |
| `scripts/build-html.cjs` | Syntax-checks the page's script and writes `parlineHtml.js`. |
| `scripts/smoke.cjs` | Headless Chromium test: every state and tab, sync, weekly optimisation and CSV import. Fails on page errors or visible `NaN`/`undefined`. |
| `build-apk.sh` | Local build: install, generate, smoke test, bundle gate, then EAS build and APK download. |

## Build the APK

From the repo: run the **Parline APK (EAS)** workflow (Actions → Run workflow). It uses the repository's `EXPO_TOKEN` secret.

From your own machine:

```bash
cd parline-metro-tipping
export EXPO_TOKEN=...        # or run `npx eas-cli login` once
./build-apk.sh               # cloud build; writes parline-metro-tipping.apk
./build-apk.sh --local       # build on this machine (needs JDK 17 and the Android SDK)
```

The first build links the app to an EAS project and writes `extra.eas.projectId` into `app.json`. Commit that change.

## Notes

- **⟳ Sync Next & Settle** has no live results feed. It *simulates* results from the model's own probabilities and marks those races as simulated. Simulated races never count toward the W/L record, log loss or the weekly optimiser. Import real results (JSON/CSV) to replace them.
- Analytics only. 18+. Gambling Help Online: 1800 858 858.
