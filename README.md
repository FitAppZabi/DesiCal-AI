# DesiCal AI — Desi & Middle Eastern Calorie Scanner

A mobile-first, offline-capable PWA by **Zabi Ullah Apps**. Snap a photo of your
meal (or pick the dish manually) and get calorie + protein/carbs/fat estimates,
logged into a daily diary with a calorie-goal ring.

The differentiator: a deep, hand-built database of **113 South Asian & Middle
Eastern dishes** — the foods generic calorie apps get wrong (biryani, karahi,
nihari, haleem, mandi, kabsa, shawarma…).

## Features

- **Today diary** — calorie goal ring (eaten vs goal), protein/carbs/fat bars,
  meals grouped by Breakfast / Lunch / Dinner / Snacks, delete entries, water
  glasses counter (+ / −). Everything persists in `localStorage`.
- **AI photo scan** — camera/upload with preview; sends the photo to Google
  Gemini (`gemini-2.5-flash-lite`, JSON response) and returns dish, portion,
  calories, macros, confidence and alternatives. Result is shown on an editable
  confirmation card (rename, portion ½×/1×/1½×/2× with auto-scaled macros, meal
  slot) before anything is logged. **No key = no fake result** — the app shows
  an honest "add your free API key" card and offers manual dish picking instead.
- **Search / database** — 113 dishes, live search (English + Urdu names),
  category chips: Desi / Middle Eastern / Global / Drinks / Desserts. Portion
  picker with scaled nutrition before adding.
- **History** — last 7 days: pure CSS/JS bar chart vs goal + daily totals with
  macros and item counts.
- **Settings** — daily goal presets + custom; Mifflin-St Jeor goal estimator
  (weight/height/age/sex/activity/aim, clearly labelled an estimate); Gemini
  API key (password field, stored **only** in this browser's localStorage,
  sent only to Google); dark mode; English/Urdu UI for main labels (RTL);
  About & health disclaimer.
- **PWA** — `manifest.json`, generated icons (192/512/maskable/favicon),
  service worker caches the app shell + database for full offline use
  (search + diary work offline; AI scan needs internet and says so in the UI).

## How the AI scan works

1. User picks/takes a photo → the app downscales it to max 1024 px JPEG in the
   browser (nothing is uploaded anywhere except Google, on demand).
2. On "Analyse with AI" the app calls
   `generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent`
   with the image and a strict prompt demanding a single JSON object:
   `{dish, serving, calories, protein, carbs, fat, confidence, alternatives[]}`.
3. The result is parsed and shown for confirmation — the user can rename the
   dish, pick an alternative, scale the portion, and choose the meal slot.
4. Errors (bad key, no network, malformed response) show a clear message and
   point the user to manual search. The app never invents a scan result.

## Get a free Gemini API key (owner / testers)

1. Go to [Google AI Studio](https://aistudio.google.com/apikey) and sign in
   with a Google account.
2. Click **Create API key** → choose/create a project → copy the key
   (it starts with `AIza…`).
3. In DesiCal AI open **Settings → AI scan — Gemini API key**, paste the key,
   tap **Save key**.
4. The free tier is fine for personal testing. The key lives only in that
   browser's localStorage — it is not in the app code and is never sent to any
   server except Google's Gemini API.

## ⚠️ Production note (read before publishing to Google Play)

This build uses a **bring-your-own-key** design, which is correct for testing
and personal use. A **public Play Store release must not ship the owner's API
key inside the app** (it would be extracted and abused within days). For the
public version:

- Put a tiny **backend proxy** in front of Gemini (e.g. a Cloudflare Worker or
  Firebase Cloud Function): the app calls your proxy, the proxy holds the key
  server-side, enforces per-user daily limits, and forwards to Gemini.
- Cost is tiny: on `gemini-2.5-flash-lite` a photo→JSON scan costs roughly
  **$0.0005–$0.002 per scan**, so 10,000 scans ≈ $5–$20. Keep the free tier /
  BYO-key option for power users if you like.
- Add Play-required pieces at that stage: privacy policy URL, data-safety
  form (photos are sent to Google for analysis — must be disclosed), and the
  health disclaimer already present in Settings → About.

## Run locally

```bash
cd desi-calorie-scanner
python3 -m http.server 8931
# open http://localhost:8931
```

(A server is needed — service workers and module loading don't work from
`file://`.)

## Deploy to GitHub Pages

1. Create a repo (e.g. `desi-calorie-scanner`) under the owner's GitHub.
2. Push this folder's contents to the repo root (keep the folder structure:
   `index.html`, `css/`, `js/`, `icons/`, `manifest.json`, `sw.js`).
3. Repo **Settings → Pages → Build and deployment → Source: Deploy from a
   branch → main / (root)** → Save.
4. The app will be live at `https://<user>.github.io/desi-calorie-scanner/`.
   HTTPS is required for the service worker and camera — GitHub Pages provides
   it by default.

## Honest limitations

- Nutrition values are **estimates** from standard published sources; real
  dishes vary with oil, recipe and portion. AI results are estimates too —
  that's why every AI result is user-confirmable before logging.
- The AI model name (`gemini-2.5-flash-lite`) and free-tier limits are Google's
  and can change; if the model is renamed, update one string in `js/app.js`.
- Water counter and diary are per-device (localStorage) — no account, no sync,
  no cloud backup in this version.
- iOS Safari PWA quirks: camera capture uses the file input
  (`capture="environment"`), which opens the camera on modern iOS/Android.

## Files

```
index.html          app shell (5 views + portion sheet)
css/styles.css      warm cream / deep green theme, dark mode, RTL-aware
js/db.js            113-dish offline database
js/app.js           all logic (diary, search, AI scan, history, settings)
manifest.json       PWA manifest
sw.js               service worker (offline shell; never caches AI calls)
icons/              generated PNG icons (cloche mark)
screenshots/        phone-viewport screenshots from testing
```
