HR & LABOUR LAW DAILY — ANDROID APP (PWA)
=========================================

What is in this folder
  index.html             the app (tabs, cards, full-screen story view, share to WhatsApp, dark mode)
  data.json              the news data the app shows (this is the only file that changes with each update)
  manifest.webmanifest   app name, icon and colours, so Android can install it
  sw.js                  makes the app open and work offline
  icons/                 app icons (192 px, 512 px, maskable 512 px)

STEP 1 — Put it online (GitHub Pages, about 5 minutes)
  1. Sign in to github.com with the sumitcreate account (the one connected to Claude).
  2. New repository, name: hr-labour-daily, Public, then Create.
  3. "uploading an existing file", then drag in ALL files and the icons folder from this zip, then Commit.
  4. Settings > Pages > Source: "Deploy from a branch", Branch: main, folder / (root), then Save.
  5. After a minute the app is live at  https://sumitcreate.github.io/hr-labour-daily/

STEP 2 — Install on Android (no Play Store needed)
  1. Open that link in Chrome on the phone.
  2. Tap the "Install app" banner, or Chrome menu (three dots) > "Install app" / "Add to Home screen".
  3. The "HR Daily" icon appears on the home screen and opens full-screen like any app.
     Long-press the icon for shortcuts: "What's new" and "Case tracker".

STEP 3 (optional) — Make a real APK file
  1. Go to https://www.pwabuilder.com and paste your GitHub Pages link.
  2. Choose Package for stores > Android > Generate. Download the zip.
  3. Inside you get a signed .apk (install directly; allow "Install unknown apps" for your file manager)
     and an .aab for Google Play. KEEP the signing key file from that zip safe: it is needed for every update.

HOW THE APP STAYS CURRENT
  The app re-reads data.json every time it is opened or brought back to the screen, and when you tap Refresh.
  Replace data.json in the GitHub repository and every installed phone shows the new briefing; no reinstall.
  The scheduled briefing refresh (07:17, 10:17, 13:17, 16:17, 19:17 IST) can push data.json to GitHub
  automatically once it has write access to this repository.

Informational only, not legal advice.
