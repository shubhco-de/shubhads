# Shubh Ads

Shubham Gumasta — Performance Creative Strategist portfolio.
Live: https://shubhads.vercel.app

## Structure
- `index.html` — the portfolio page (edit this for content/design updates)
- `assets-b64/` — videos, thumbnails and photo stored base64-encoded as text
  (the GitHub connector used to push this repo only accepts UTF-8 files)
- `build.js` — Vercel build step: decodes `assets-b64/` back into real
  MP4/JPG files under `public/` and copies `index.html` there
- `vercel.json` — build command, output directory, cache headers

## Updating
Push to `main` and Vercel auto-deploys to https://shubhads.vercel.app.
To replace a video/thumbnail, replace its `.b64` file with the base64 of the
new file (same name + `.b64`).
