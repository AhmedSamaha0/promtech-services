# Promtech

![Promtech social card](assets/img/og-image.png)

The marketing site for **Promtech** (برومتيك), a web design and development studio in Ismailia, Egypt, run by Ahmed Samaha. It sells three packages (landing page, company site, online store), a monthly maintenance retainer, custom systems, rebuilds of old sites, and small coding courses. A visitor reads the packages, then starts the conversation on WhatsApp.

The site is two complete static pages: Arabic at `/` and English at `/en/`. There is no framework, no build step and no package manager. Upload the folder and it runs.

**بالعربي:** ده كود موقع برومتيك، موقع خدمات تصميم وتطوير المواقع. الموقع نسختين كاملتين، عربي على `/` وإنجليزي على `/en/`، وبيحوّل الزائر للنسخة المناسبة لوحده حسب لغة متصفحه أو بلده. HTML وCSS وجافاسكريبت عادي، من غير أي framework ومن غير build step: ترفع الفولدر زي ما هو وبيشتغل. الخطوط مستضافة جوه المشروع، فمفيش أي اعتماد على جوجل فونتس. ومفيش أي أسعار منشورة على الموقع: السعر بيتقال في أول رسالة، بالدولار الأمريكي.

## What is in the site

- Hero with a browser-window mockup drawn in CSS, three package cards, a limited first-3-clients offer, a work gallery of three projects, an about section, a four-step process, an FAQ, and a closing call to action.
- A package request dialog: the visitor writes what they need, optionally names a budget in US dollars, and the site opens WhatsApp with the message filled in.
- A language switch in the header, plus automatic language detection on first visit.
- Full right-to-left layout for Arabic and left-to-right for English.

No prices are published anywhere on the site. That is a product decision, not an oversight: the price is quoted in the first conversation, in USD. If you add a price back, add it on purpose.

## Tech stack

| Layer | What is used |
| --- | --- |
| Markup | Hand-written HTML5, one file per language (`index.html`, `en/index.html`) |
| Styling | One plain CSS file, `assets/css/styles.css`. Custom properties in `:root`, CSS grid and flexbox, no preprocessor, no utility framework |
| Scripting | Vanilla JavaScript in three small files. No jQuery, no bundler, no TypeScript |
| Fonts | Self-hosted WOFF2: Cairo (Arabic subset, weights 200 to 900) and Open Sans (Latin and Latin Extended, weights 300 to 800), declared with `@font-face`, `unicode-range` and `font-display: swap` |
| Images | PNG for the logo, favicons, app icons and the 1200×630 social card; JPG for the founder photo and the project screenshots |
| SEO | Canonical URLs, `hreflang` for `ar`, `en` and `x-default`, Open Graph and Twitter cards, JSON-LD `ProfessionalService`, `robots.txt`, `sitemap.xml` |
| PWA | `site.webmanifest` with 192 and 512 icons, including a maskable one |
| Hosting | Any static host. Nothing runs on a server |

Third-party calls at runtime are limited to WhatsApp links, the optional portfolio link, and the two IP geolocation lookups described below. Fonts, CSS and JS all come from the same folder.

## Project structure

```
.
├── index.html              Arabic page, dir="rtl", served at /
├── en/index.html           English page, dir="ltr", served at /en/
├── assets/
│   ├── css/styles.css      Tokens, layout, every section, responsive rules, motion
│   ├── js/
│   │   ├── config.js       Contact details, currency label, offer switch
│   │   ├── projects.js     The work gallery data
│   │   └── main.js         Language switch, WhatsApp links, request dialog, gallery, motion
│   ├── fonts/              cairo-arabic.woff2, opensans-latin.woff2, opensans-latin-ext.woff2
│   └── img/                Logo, favicons, app icons, og-image, founder photo, project shots
├── site.webmanifest
├── robots.txt
└── sitemap.xml
```

30 files in total, about 1 MB, and most of that is images.

## How it works

### Language detection

Each page carries a small inline script in `<head>`. It runs before anything paints, so the visitor never sees the wrong language first. The order is:

1. A language the visitor picked from the header switch, saved in `localStorage` under `promtech_lang`. This wins over everything and lasts.
2. The browser's own languages: if any of them starts with `ar`, the Arabic page loads.
3. Otherwise the script asks an IP geolocation service for the visitor's country (`ipwho.is`, then `ipapi.co` as a fallback), with a 900 ms cap. A country from a list of 22 Arabic-speaking codes gets the Arabic page; anything else gets English.
4. If the lookup fails or runs past the cap, the browser language decides, and English is the default.

The result is cached in `sessionStorage` for the rest of the visit, and the page stays hidden for at most 1.8 seconds while this resolves. With JavaScript off, the page the visitor opened is the page they get. The country list lives in `ARABIC=[...]` in the `<head>` script of both pages and the two copies must match.

This is the only thing on the site that talks to a third party before the visitor does anything. If you would rather not make that request, delete the two `ask(...)` calls and the site will fall back to the browser language alone.

### Packages and the request dialog

Each package button carries a `data-plan` name. Clicking it opens the dialog, which asks for project details (required) and an optional budget in US dollars, then builds a WhatsApp message from the template in `data-wa-template` on `#planModal` and opens `wa.me` in a new tab.

`{plan}`, `{details}` and `{price}` are the placeholders. The price is a free-text hint from the visitor, not a published price, and it is labelled USD in both languages through `currency` in `config.js`.

### The work gallery

Cards are built at runtime from `window.PROMTECH_PROJECTS` in `assets/js/projects.js`. Each entry holds a title, a category, a status, a summary, tags, up to two images and an optional link. The first image shows by default and the second on hover. An entry with an empty `link` renders a muted, non-clickable button instead of a link, which is how the offline projects are handled.

Adding a project means copying an entry in that array. No HTML changes.

### Motion and small touches

- Sections fade in with `IntersectionObserver` through `[data-reveal]`.
- `prefers-reduced-motion: reduce` is honored in both CSS and JS, so animation turns off and content is visible immediately.
- The header switches to a solid background and a bottom border after 8 px of scroll.
- The hero mockup tilts toward the pointer, but only on fine pointers and only when motion is allowed.
- The mobile menu manages `aria-expanded`, closes on link click and on Escape.
- The dialog is a real `role="dialog"` with `aria-modal`, closes on Escape or backdrop click, and returns focus to the button that opened it.
- A skip link jumps to `#main`.

## Run it locally

Serve the folder over HTTP, from the project root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` for Arabic and `http://localhost:8000/en/` for English. Any static server works (`npx serve`, `php -S localhost:8000`, VS Code Live Server). Opening `index.html` straight from the file system is not the way it is meant to run: the manifest and the language redirect both expect an origin.

## Customizing

| What | Where |
| --- | --- |
| WhatsApp number, phone, email, portfolio link | `assets/js/config.js` |
| The currency label in the request dialog | `config.js`, the `currency` field |
| Hiding the first-3-clients offer | `config.js`, set `launchOffer.enabled` to `false`. The block is removed at runtime; the section can also be deleted from the HTML |
| Work gallery entries | `assets/js/projects.js` |
| Page copy | The two HTML files. There is no translation layer, so an edit in one language has to be repeated in the other |
| Colors, radii, spacing, max width | `:root` at the top of `assets/css/styles.css` |
| Fonts | The `@font-face` blocks at the top of `styles.css`, plus the files in `assets/fonts/` |
| Logo, favicons, app icons, social card | `assets/img/`. Replace in place with the same names and sizes: `logo.png` 256×256, `logo-128.png` 128×128, `favicon-16/32/48.png`, `favicon.ico` (16/32/48 frames), `apple-touch-icon.png` 180×180, `icon-192.png`, `icon-512.png`, `og-image.png` 1200×630 |

The logo is an `<img>` in the header and the footer, so swapping the files needs no code change. There is no inline SVG or CSS-drawn logo anywhere.

## Deploying

The folder is the site. Upload it as-is, keeping `en/` next to `index.html`, to Vercel, Netlify, Cloudflare Pages, GitHub Pages or any shared host's `public_html`.

GitHub Pages works with no workflow and no build: put `index.html` at the published root and enable Pages for the branch. If the site goes under a subpath rather than a domain root, adjust `start_url` in `site.webmanifest` and the absolute URLs below, because those are written as `/` and `https://example.com/...`.

Before the domain goes live, replace `example.com` in:

- `index.html` and `en/index.html`: `canonical`, `og:url`, `og:image`, `twitter:image`, the JSON-LD `url`, and the three `hreflang` links
- `robots.txt`: the `Sitemap:` line
- `sitemap.xml`: both `<loc>` values and the `hreflang` links

## Accessibility and performance

- Semantic landmarks, a skip link, labelled icon buttons, and `alt` text on meaningful images.
- Keyboard support for the menu and the dialog, including focus return.
- Reduced motion respected in CSS and in the script that drives the reveals.
- Images below the fold are lazy-loaded and decode asynchronously.
- Self-hosted fonts with `font-display: swap` and preload for the two that paint first.
- No framework, no polyfills, no tracking script. Total weight is about 1 MB with every image, and much less on a first load since the project shots and the founder photo load on scroll.

## Browser support

Current Chrome, Edge, Firefox and Safari, desktop and mobile. The code uses CSS custom properties, `IntersectionObserver`, `matchMedia` and `fetch`, all of which are long supported. Without JavaScript the site still renders and all content is readable; only the language redirect, the gallery and the request dialog need it, and the gallery data is also the only part of the page that would be empty.

## Contact

- WhatsApp and phone: +20 102 187 5669
- Email: ahmed.samaha212@gmail.com
- Location: Ismailia, Egypt

## License

No license file is included. The code and the artwork are published for viewing; ask before reusing them.
