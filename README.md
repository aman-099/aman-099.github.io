# Portfolio — Android Developer

Android developer portfolio with two deployable versions: the original glassmorphic v1 and the SEO-first static v2.

## Version flag (v1 / v2)

`config.json` decides what the GitHub Pages workflow deploys:

| `siteVersion` | Root `/` | `/v2/` |
| --- | --- | --- |
| `1` | current v1 | v2 preview, `noindex` |
| `2` | v2 | not deployed |

v1 files stay in the repo either way, so rolling back is a one-line change.

```bash
# local deploy assemble
node scripts/build-site.js

# serve the assembled artifact
python3 -m http.server 8080 -d _site
# siteVersion=2 (current): v2 at http://localhost:8080/
# siteVersion=1: v1 at / and the v2 preview at /v2/
```

The workflow runs `node build.js` (v1 data), then `node scripts/build-site.js` (v1 root + v2 preview or v2 root), and uploads `_site/`.

## V2 — SEO-first portfolio

The v2 build lives in `v2/` and is fully static HTML at runtime:

- `v2/src/content.js` — single source of truth: facts, apps, posts, experience, FAQ, stats
- `v2/src/build.js` — static page generator (19 pages + sitemap, robots, `llms.txt`, feed, manifest)
- `v2/assets/css/` — source styles; the build concatenates them into `site.css`
- `v2/assets/js/site.js` — vanilla interactions (reveals, counters, tilt, filters, lightbox, menu, form)
- `v2/assets/apps/` — local app icons and screenshots
- `v2/assets/fonts/` — self-hosted Space Grotesk + JetBrains Mono

Apps with `hidden: true` in `content.js` are omitted from case-study pages, project grids, filters, related links, schema, `sitemap.xml`, and `llms.txt`. Their content and assets stay in place for easy restoration.

Useful commands:

```bash
# rebuild local app icons/screenshots from Google Play (one-off asset pipeline)
node scripts/fetch-assets.js

# build v2 at the site root for a live-mode check
node v2/src/build.js --out /tmp/v2-live --base / --mode live
```

The resume PDF at `v2/assets/aman-kushwaha-android-developer-resume.pdf` is generated from the `/resume/` page with Chrome print-to-PDF using the A4 print stylesheet. Regenerate it after changing resume content.

The contact form posts to FormSubmit's AJAX endpoint. Submit it once from the live site and confirm the verification email sent to `kushwahaamanbhunna@gmail.com` before relying on it for real messages.

SEO output per page: canonical, title/description, Open Graph/Twitter, JSON-LD (`Person`, `ProfilePage`, `SoftwareApplication`, `BlogPosting`, `FAQPage`, `BreadcrumbList`), plus `sitemap.xml`, `robots.txt`, `llms.txt`, `feed.xml`, and `site.webmanifest`.

## Quick Start (v1)

1. Edit `data.json` with your details
2. Run `npm run build`
3. Open `index.html`

That's it. One file controls everything.

## Updating Content

Just edit `data.json` and rebuild:

```bash
npm run build
```

## Project Structure

```
├── index.html          # Minimal HTML shell
├── data.json           # YOUR DATA — edit this only
├── data.js             # Auto-generated from data.json
├── build.js            # Converts data.json → data.js
├── script.js           # Rendering + all interactions
├── styles.css          # Glass design system
├── package.json        # Build script
├── assets/
│   ├── placeholder-masked.jpg    # Hero base layer (600×800)
│   └── placeholder-unmasked.png  # Hero reveal layer (600×800)
└── worker/
    ├── worker.js       # Cloudflare Worker proxy
    ├── wrangler.toml   # Worker config
    ├── package.json    # Deploy deps
    └── deploy.sh       # One-command deploy
```

## Play Store Integration

Live app icons, ratings, download counts, and screenshots are fetched from the Google Play Store via a Cloudflare Worker proxy.

### Setup (one-time)

1. Deploy the Cloudflare Worker:

```bash
cd worker
bash deploy.sh
```

2. Paste your worker URL into `script.js` → `PLAY_STORE_WORKER` constant:

```js
const PLAY_STORE_WORKER = "https://your-worker.your-subdomain.workers.dev";
```

### Adding Play Store data to projects

Add `playStoreUrl` or `playStoreAppId` to any project in `data.json`:

```json
{
  "id": "ecommerce",
  "title": "E-Commerce App",
  "playStoreUrl": "https://play.google.com/store/apps/details?id=com.myapp.android",
  "playStoreAppId": "com.myapp.android"
}
```

- `playStoreUrl` — full Play Store URL (package ID is auto-extracted)
- `playStoreAppId` — package name directly (takes precedence)

Projects without Play Store data show the gradient glyph thumbnail as fallback.

### How it works

- Cards show the real app icon when fetched successfully
- Cards display star rating and download count below the description
- Detail modal shows a horizontal screenshots carousel, rating with review count, and download count
- Data is cached in `sessionStorage` for 1 hour (no re-fetch on same session)
- Falls back gracefully to gradient thumbnails if the worker is unreachable

## Tech Stack

- **Vanilla HTML/CSS/JS** — no framework, no build step
- **GSAP** — entrance animations, custom cursor, magnetic hover
- **Cloudflare Workers** — Play Store proxy (free tier)
- **Google Play Scraper API** — `play.rajkumaar.co.in` (free, no key)

## Design Features

- **Flashlight-reveal hero** — CSS `clip-path: circle()` with rAF lerp
- **Liquid glass UI** — `backdrop-filter: blur()` with glassmorphic borders
- **Scroll animations** — IntersectionObserver-triggered fade/slide
- **Custom cursor** — GSAP-powered dot + ring
- **Magnetic hover** — GSAP-powered button pull effect
- **Responsive** — 3-column desktop → stacked mobile
- **Dark theme** — `#060d09` base with `#3ddc84` accent

## Image Requirements

Hero images must be **identical dimensions** (recommended 600×800):

- `placeholder-masked.jpg` — base layer (shown by default)
- `placeholder-unmasked.png` — reveal layer (shown via spotlight)

Normalize with Pillow:

```bash
python3 -c "
from PIL import Image
img = Image.open('your-image.png')
img = img.resize((600, 800), Image.LANCZOS)
img.save('placeholder-unmasked.png')
img.save('placeholder-masked.jpg', quality=92)
"
```

## Browser Support

- Chrome 76+
- Firefox 103+
- Safari 15.4+
- Edge 79+

Requires `backdrop-filter` and CSS custom properties support.

## License

MIT
