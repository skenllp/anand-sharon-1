#!/usr/bin/env node
/* Production build script:
   - Validates all assets referenced by js/config.js
   - Copies static assets into ./dist
   - Resolves %SITE_URL% and %OG_IMAGE% in dist/index.html
   - Generates dist/sitemap.xml when siteUrl or VERCEL_PROJECT_PRODUCTION_URL is set */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const C = require(path.join(root, 'js', 'config.js'));

const exists = (p) => fs.existsSync(path.join(root, p));
const problems = [];
const warnings = [];
const need = (p, what) => {
  if (p && !exists(p)) problems.push(`Missing ${what}: ${p}`);
};

// Required core assets
need(C.ogImage, 'OG image');
need(C.favicon, 'favicon');
need(C.appleTouchIcon, 'apple-touch-icon');
need(C.hero?.poster, 'hero poster');
need(C.hero?.fallbackPhoto, 'hero fallback photo');
need(C.hero?.video?.desktop, 'hero desktop video');
need(C.hero?.video?.mobile, 'hero mobile video');
need(C.couple?.groom?.photo, 'groom portrait');
need(C.couple?.bride?.photo, 'bride portrait');
need(C.invitation?.photo, 'invitation photo');
need(C.footer?.background, 'footer background');
need(C.guestbook?.background, 'guestbook background');
need('images/decorations/gate-bg.webp', 'gate desktop background');
need('images/decorations/gate-portrait.webp', 'gate mobile background');
need('fonts/EdwardianScriptITC.woff2', 'Edwardian Script woff2');

(C.events || []).forEach((ev) => {
  need(ev.image, `${ev.id} static image`);
  need(ev.poster, `${ev.id} poster`);
  if (ev.venueImage) need(ev.venueImage, `${ev.id} venue photo`);
  if (ev.video) need(ev.video, `${ev.id} video`);
  else warnings.push(`${ev.id}: video is null — displaying static image (future path: ${ev.futureVideoPath})`);
  if (!ev.mapUrl && !ev.directionsUrl) warnings.push(`${ev.id}: mapUrl is null — directions button hidden`);
});

(C.gallery || []).forEach((g, idx) => {
  need(g.src, `gallery[${idx}] thumbnail`);
  need(g.large, `gallery[${idx}] full image`);
});

if (C.music?.src) need(C.music.src, 'background music');
else warnings.push('music is null — audio player hidden');

if (!C.rsvpEndpoint) warnings.push('rsvpEndpoint is null — RSVP submission disabled');

let site = (C.siteUrl || '').replace(/\/$/, '');
if (!site && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  site = 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL;
}
if (!site) {
  warnings.push('No siteUrl set: og:image and canonical tags in dist/index.html use relative paths');
}

if (problems.length) {
  console.error('\nBuild failed:\n - ' + problems.join('\n - '));
  process.exit(1);
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

['css', 'js', 'images', 'videos', 'audio', 'fonts'].forEach((dir) => {
  const srcDir = path.join(root, dir);
  if (fs.existsSync(srcDir)) {
    fs.cpSync(srcDir, path.join(dist, dir), { recursive: true });
  }
});

['robots.txt'].forEach((file) => {
  const srcFile = path.join(root, file);
  if (fs.existsSync(srcFile)) fs.copyFileSync(srcFile, path.join(dist, file));
});

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
html = html
  .replace(/%SITE_URL%\/%OG_IMAGE%/g, (site ? site + '/' : '') + C.ogImage)
  .replace(/%SITE_URL%\//g, site ? site + '/' : '/')
  .replace(/%SITE_URL%/g, site);

fs.writeFileSync(path.join(dist, 'index.html'), html);

if (site) {
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n`
  );
}

const dirSize = (d) => {
  let n = 0;
  for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, entry.name);
    n += entry.isDirectory() ? dirSize(p) : fs.statSync(p).size;
  }
  return n;
};

console.log(`\nBuild OK -> dist/ (${(dirSize(dist) / 1048576).toFixed(1)} MB, ${site || 'relative URLs'})`);
warnings.forEach((w) => console.log('  note: ' + w));
