# Parline Metro Tipping (Android)

An Expo app that wraps the Parline single-page tipping model (`web/parline.html`) in a WebView, keeps its state on the device with AsyncStorage, and builds to a standalone APK on Expo EAS.

## Layout

| Path | What it is |
| --- | --- |
| `web/parline.html` | The app itself (UI and model). **Edit this file.** |
| `parlineHtml.js` | Generated from the HTML by `npm run build:html`. Never edit it by hand. |
| `App.js` | Native shell: WebView, live TAB refresh, saved-state and feed injection, debounced AsyncStorage writes. |
| `src/live.js`, `src/ladbrokes.js`, `src/tab.js` | Race feeds: Ladbrokes first, TAB as fallback, both normalised to the shape the page reads. |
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

## Live daily races

- **Source.** Each day the app loads that day's races at the metro and major city tracks: race cards, fixed prices, scratchings, speed maps and results. These tracks are Randwick (including Kensington), Rosehill, Canterbury, Warwick Farm, Flemington, Caulfield, Moonee Valley, Sandown, Eagle Farm, Doomben, Morphettville, Ascot, Belmont and Ballarat. Every race at those meetings is shown.
- **Ladbrokes first, TAB as fallback.** The main source is Ladbrokes Australia's public affiliate racing API (`src/ladbrokes.js`), which works from any country. TAB (`src/tab.js`) answers only Australian connections, so it's used only when Ladbrokes fails. `src/live.js` tries them in that order.
- **Refresh.** The feed refreshes when the app opens or returns to the foreground, every 3 minutes while it's open, and on ⟳ Refresh. The last feed is cached, so the app still opens offline.
- **Learning.** When a race result comes in, it settles that race and updates each finisher's rating. Ratings carry over to the horse's next start, and the weekly loop tunes the form/market blend. The record only counts real results. On the first day the bundled sample slate is replaced.
- **Unofficial APIs.** Neither feed is a licensed data contract: the clients read every field defensively and are tested against mocks in `scripts/fixtures/`, but either provider can change or block access without notice. Ladbrokes asks API users to identify themselves with `From` and `X-Partner` headers, which the app sends.

## Updates

- **Over the air.** JavaScript changes reach installed APKs (1.1.0 and later) over the air. On every push to `main` that touches the app's JavaScript, **Parline app update (EAS Update)** publishes to the `preview` channel. Phones pick it up on the next launch.
- **New APK.** Native changes (packages, `app.json`) need a new APK: bump `expo.version` and `android.versionCode`, then run **Parline APK (EAS)**.

## Notes

- **Tests.** `npm test` runs the page build check, the TAB client test and the headless smoke test.
- Analytics only. 18+. Gambling Help Online: 1800 858 858.
