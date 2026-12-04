# DesiCal AI — QA Report

**Latest pass: 2026-12-04 (pre-publish audit & clarity polish)**
Harness: node + jsdom against the app served over local HTTP (same as GitHub Pages).
**Result: 562 checks passed, 0 failed, 0 JavaScript/page errors.**

## What was tested

- **Dish database** — exactly 113 dishes; every entry has a name, serving, kcal > 0,
  protein/carbs/fat ≥ 0 and a valid category; no duplicate ids.
  Split: Desi 48 · Middle Eastern 20 · Global 21 · Drinks 13 · Desserts 11.
- **Today** — goal ring (eaten/goal/remaining), macro bars, water counter (+/−, floor 0),
  4 meal groups, add entry → ring updates, delete entry → totals revert, over-goal state.
- **Navigation** — all 5 tabs switch correctly; Today quick-action buttons route to Scan/Search.
- **Search** — 113 shown by default; English query ("biryani") and Urdu query ("بریانی")
  both filter; no-match shows 0; category chips filter to the exact DB counts.
- **Portion sheet** — opens per dish, ½×/1×/1½×/2× scaling is mathematically exact,
  meal slot defaults by time of day, Add logs to diary, Cancel/backdrop close.
- **Scan (no key)** — honest "key needed" card visible; Analyse disabled with no photo;
  card buttons route to Settings and manual Search. (Photo→Gemini call itself needs a
  real device + key and is not headless-testable; its error paths show a clear message
  and never invent a result — verified by code review.)
- **History** — 7 chart columns + 7 day rows, today highlighted, goal shown.
- **Settings** — goal presets, custom goal (invalid values rejected with an explanation),
  Mifflin-St Jeor calculator (70 kg/175 cm/30 y male, moderate → 2,560 kcal suggestion,
  Apply works), API key save/remove + status text, dark-mode toggle, EN⇄Urdu switch
  (labels, placeholder, RTL direction all flip and flip back).
- **Persistence** — state survives in `localStorage` (`desical_state_v1`).
- **i18n parity** — every UI string key exists in both English and Urdu.
- **PWA** — manifest parses; name/short_name/standalone display present; `start_url` and
  `scope` relative (`./`) so it works under `github.io/<repo>/`; icons verified as real
  PNGs at exactly 192×192, 512×512, 512×512 (maskable) and 64×64 (favicon); every file
  in the service worker's cache list exists on disk; no absolute paths anywhere in
  `index.html`; all JS passes `node --check`; all 10 publish files return HTTP 200.

## Fixes & clarity improvements in this pass

1. **New "Your privacy" card** (Settings, EN + Urdu) — plain language: no account,
   diary/water/settings stay on this device, no server, the Gemini key stays on the
   device and goes only to Google, and a scan photo is sent to Google Gemini.
2. **Scan without a key no longer fails silently** — tapping "Analyse with AI" with a
   photo but no key now shows "AI scan is off — add your free API key in Settings
   first, or pick the dish manually."
3. **Saving an empty API key** no longer claims "key saved" — it says no key is saved.
4. **Invalid custom goal** (outside 800–6000) now explains the allowed range instead
   of doing nothing silently.
5. **Search and History tabs gained a one-line explanation** of what to do there
   (tap a dish to add it; empty days show 0), EN + Urdu.
6. **Portion sheet now repeats "values are estimates"** — previously that note sat
   behind the sheet.
7. **Honest wording** — store/manifest descriptions changed from "Accurate nutrition"
   to "Nutrition estimates" (all values in this app are estimates).
8. **Service worker cache bumped** `desical-v1` → `desical-v2` so installed copies
   pick up this polish instead of serving the old build.

## Publish file list (GitHub Pages)

Text files (push via connector or git):
`index.html`, `css/styles.css`, `js/db.js`, `js/app.js`, `manifest.json`, `sw.js`
(+ optionally `README.md` and this file as repo documentation)

Binary files (upload via github.com web UI — the connector cannot push binaries):
`icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png`, `icons/favicon-64.png`

Not published: `screenshots/` (testing screenshots only; they predate the Dec 4 polish).

## Known minor notes (not defects)

- Changing theme/language re-renders Settings, which resets any half-typed custom
  goal back to the saved goal. Saved data is never lost.
- AI scan, camera capture and service-worker install need a real browser/device;
  they follow the standard patterns and are guarded so failures show messages,
  never fake data.
