# Habit Tracker — PWA → APK setup guide

This folder is a complete, installable web app (PWA). Follow these steps to get
a real, tappable app icon on your phone — and optionally a real `.apk` file.

## What's in this folder
- `index.html` — the app itself
- `manifest.json` — tells phones/browsers this is an installable app
- `service-worker.js` — makes it work offline once installed
- `icons/` — app icons

## Step 1 — Put it online (needed before it can be installed or packaged)
Easiest free option: **GitHub Pages**
1. Create a free GitHub account if you don't have one: github.com
2. Create a new repository (e.g. `habit-tracker`)
3. Upload all the files in this folder (keep the `icons/` folder structure)
4. Go to the repo's **Settings → Pages**, set source to the `main` branch, root folder
5. GitHub gives you a live URL like: `https://yourusername.github.io/habit-tracker/`

(Any static host works — Netlify, Vercel, Cloudflare Pages — GitHub Pages is just the simplest free option.)

## Step 2 — Install it like a normal app (no APK needed for this part)
Once it's online:
- **Android (Chrome)**: open the URL → tap the ⋮ menu → **Install app** (or **Add to Home screen**)
- **iPhone (Safari)**: open the URL → Share icon → **Add to Home Screen**

This already gives you a real home-screen icon, full-screen app window, and offline use — for most people this is all you need.

## Step 3 — Generate an actual `.apk` (optional, if you specifically want an installable Android package)
1. Go to **pwabuilder.com**
2. Paste in your GitHub Pages URL
3. Click **Start** — PWABuilder will scan the site and confirm it sees the manifest and service worker
4. Click **Package for stores → Android**
5. Download the generated `.apk` (or `.aab` if you plan to submit to Google Play)
6. To install directly: transfer the `.apk` to your phone and open it (you may need to allow "Install unknown apps" for your file manager/browser in Android settings)

## Step 4 — (Optional) Publish to Google Play
If you want it listed on the Play Store itself:
1. Create a Google Play Developer account (one-time $25 fee) at play.google.com/console
2. Use the `.aab` file from PWABuilder's Android package
3. Follow Play Console's app listing steps (screenshots, description, content rating, closed testing with 12 testers, etc.)

## Important note on your data
This version stores your habit data **on each device separately** (in the browser's
local storage), not in a Claude account. To move your data from one phone to another:
1. Open the app → **Edit** tab → **Download backup**
2. Send that file to your other device (email, cloud drive, etc.)
3. On the other device → **Edit** tab → **Restore from backup**
