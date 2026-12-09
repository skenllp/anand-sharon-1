# Anand & Sharon — Wedding Invitation (`Forever, Our Way.`)

Static wedding invitation website combining the **Jishnu & Vibha** cinematic foundation (`#hero`, `#events`, `#gallery` animated photo wall + lightbox, `#countdown`, `#footer-section`) with transplanted components from **Jeffin & Sneha** (`#gate` opening screen, `#ayah` invitation message, `#couple` parents introduction, `#venue` directions, `#rsvp` form).

---

## Project Structure

```
anand-sharon-final/
├── index.html
├── css/style.css
├── js/
│   ├── config.js               # Central editable configuration
│   └── main.js                 # Combined UI, animations, media fallback & RSVP logic
├── fonts/                      # Self-hosted Edwardian Script ITC
├── images/
│   ├── couple/                 # All 9 original couple photographs + Anand/Sharon crops
│   ├── decorations/            # Soft ivory-washed gate backdrops & SVG ornament reference
│   ├── events/                 # Hero poster & chapter crop frames
│   └── seo/                    # Favicon, apple-touch-icon, 1200x630 OG image
├── videos/                     # Optimized hero-1080.mp4 & hero-720.mp4
├── audio/                      # Future approved background music folder
├── google-apps-script/Code.gs  # Optional Google Sheets + email RSVP backend
├── scripts/build.js            # Asset validator & static dist/ builder
├── package.json
├── vercel.json
└── robots.txt
```

---

## Development & Production Build

```bash
npm run dev     # Serve source locally
npm run build   # Validate all config assets and build ./dist
npm run start   # Serve ./dist locally
```

---

## Adding Future Celebration Videos

1. Place the optimised MP4 files inside `/videos/` using these exact filenames:
   - `videos/hindu-wedding.mp4`
   - `videos/christian-wedding.mp4`
   - `videos/reception.mp4`
2. Open `js/config.js` and update the `video` property on each event in `SITE_CONFIG.events`:
   ```js
   video: 'videos/hindu-wedding.mp4',
   ```
   (Optionally update `poster` as well; by default it uses the existing chapter image.)
3. Run `npm run build` and redeploy. The `.event-video-wrap` containers automatically render lazy-loaded, autoplay-in-view, fullscreen-capable videos with a static image fallback.

---

## Updating Pending Details, Maps, Music & RSVP

All updates happen in `js/config.js`:

- **Christian Wedding & Reception Time**: Fill in `date`, `time`, and `venue` inside `SITE_CONFIG.events`.
- **Google Maps**: Set `mapUrl`, `directionsUrl`, and (optionally) `embedMapUrl` for each event. Directions buttons and the map frame appear automatically once set.
- **Background Music**: Place an approved MP3/WebM file under `/audio/` and set:
  ```js
  music: { src: 'audio/your-song.mp3', volume: 0.45 }
  ```
- **RSVP Backend**: Deploy `google-apps-script/Code.gs` as a Google Apps Script Web App and paste the URL into `SITE_CONFIG.rsvpEndpoint`.
- **Production Domain**: Set `SITE_CONFIG.siteUrl` (e.g. `'https://anandandsharon.com'`) before running `npm run build` or deploy directly to Vercel (which reads `VERCEL_PROJECT_PRODUCTION_URL` automatically).

### RSVP setup: Google Sheets

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet.
2. Open **Extensions → Apps Script**.
3. Replace the Apps Script editor contents with [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
4. If you want an RSVP email notification, set `NOTIFY_EMAIL` in `Code.gs` to your email address.
5. Click **Deploy → New deployment**.
6. Choose **Web app**.
7. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
8. Click **Deploy**, approve the Google permissions, and copy the generated web app URL.
9. Paste the URL into `rsvpEndpoint` in [`js/config.js`](js/config.js).
10. Run `npm run build` and redeploy the site.

Submitting the RSVP form should create/update the `RSVP Responses` sheet automatically. The first submission also creates its header row.

### Wishes setup: Cloud Firestore

Follow the step-by-step guide in [`FIREBASE-GUESTBOOK-SETUP.md`](FIREBASE-GUESTBOOK-SETUP.md). The Christian Edition uses the same project and collection as the main edition: `anand-sharon` and `wishes`.
