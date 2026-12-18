# Acticos Group — Single-Page Landing UI

A complete, self-contained copy of the Acticos Group landing page: **one HTML file, one CSS file, one JS file**, plus all photos, brand logos and web fonts in `assets/`. No framework, build step or server is required.

- **Open it:** double-click `index.html` (works from `file://` and from any static host).
- **Run with a local server (optional):** `npm install` once, then `npm start` (or `npm run dev`) and open <http://127.0.0.1:4173/>. The only dev dependency is `serve`, a tiny static file server.
- **Preview:** `preview-desktop.jpg` and `preview-mobile.jpg` show the full rendered page.
- **Structured content:** `details.json` contains every division, link, stat, office, font and colour detail in machine-readable form.

The visual design, copy and assets were copied from the Acticos Group client app in this repository and rebuilt as a standalone static page. The desktop hero is pixel-matched to the original app at 1440 × 780.

---

## What's in the zip

```text
acticos-group-landing/
├── index.html                  ← the single-page UI
├── styles.css                  ← complete design + responsive styles
├── script.js                   ← menu, smooth scroll, reveal, form validation
├── package.json                ← `npm start` local dev server script (serve)
├── package-lock.json
├── favicon.ico                 ← multi-size favicon (16 / 32 / 48)
├── robots.txt                  ← crawl rules + sitemap reference
├── sitemap.xml                 ← XML sitemap with image entries
├── site.webmanifest            ← PWA / Android icons + theme
├── .htaccess                   ← Apache/cPanel caching, compression, security headers
├── details.json                ← divisions, links, offices, stats, SEO, fonts, colours
├── README.md
├── preview-desktop.jpg         ← full-page desktop preview (1440 × 3201)
├── preview-mobile.jpg          ← full-page mobile preview (390 × 5409)
└── assets/
    ├── favicon.svg
    ├── icons/
    │   ├── favicon-16x16.png
    │   ├── favicon-32x32.png
    │   ├── apple-touch-icon.png        (180 × 180)
    │   ├── android-chrome-192x192.png
    │   ├── android-chrome-512x512.png
    │   └── maskable-512x512.png
    ├── fonts/
    │   ├── dm-sans-latin.woff2
    │   ├── jetbrains-mono-latin.woff2
    │   ├── plus-jakarta-sans-latin.woff2
    │   ├── OFL-DM-Sans.txt
    │   ├── OFL-JetBrains-Mono.txt
    │   └── OFL-Plus-Jakarta-Sans.txt
    ├── images/
    │   ├── international-lab.jpg     (896 × 1200)
    │   ├── infotech-office.jpg       (896 × 1200)
    │   ├── sports-stadium.jpg        (896 × 1200)
    │   ├── group-headquarters.jpg    (1376 × 768)
    │   └── og-image.jpg              (1200 × 630 social share image)
    └── logos/
        ├── acticos-group-pvt-ltd.png         (1406 × 485, trimmed + transparent)
        ├── acticos-group.png                 (900 × 289, previous logo)
        ├── acticos-international.png         (1149 × 390)
        ├── acticos-infotech.png              (1119 × 381)
        └── acticos-sports-events.png         (874 × 251)
```

---

## Hyperlinked cards

Each of the three division cards is a **single large click target** — the lightweight `Visit website` link is stretched across the whole card, so clicking/tapping anywhere on the card opens the destination. All three links open in a new tab with `rel="noopener noreferrer"`.

| # | Division | Link | Stat shown on card |
|---|----------|------|--------------------|
| 01 | **Acticos International** — Chemical Supply | <https://acticosinternational.com/> | 24 Countries |
| 02 | **Acticos Infotech** — Digital & Tech | <https://acticosinfotech.com/> | 85+ |
| 03 | **Acticos Sports & Events** — Live Sports | <https://acticossportsandevents.com/> | 120+ |

The same three destinations are repeated in the footer **Divisions** column.

### Division details

| Division | Description | Card photo | Logo file |
|----------|-------------|------------|-----------|
| International | Chemical raw materials, specialty ingredients, pharmaceuticals, personal care and animal nutrition. | `assets/images/international-lab.jpg` | `assets/logos/acticos-international.png` |
| Infotech | Web and app development, software solutions, digital marketing and performance ads. | `assets/images/infotech-office.jpg` | `assets/logos/acticos-infotech.png` |
| Sports & Events | Cricket tournaments, corporate sports, event management and end-to-end cricket services. | `assets/images/sports-stadium.jpg` | `assets/logos/acticos-sports-events.png` |

Stat tooltips (hover on desktop):

- **24 Countries** — Verified manufacturing & freight sourcing corridors
- **85+** — Web platforms & custom software systems shipped
- **120+** — Tournaments & live corporate events executed

---

## Page sections

1. **Header** — Acticos Group Pvt Ltd logo, Home / About / Contact navigation with lime active underline, lime `Get in Touch` pill and mobile hamburger menu.
2. **Hero** — “One group / Multiple possibilities” headline, supporting paragraph, and the three photographic division cards.
3. **About** — “The group” label, About Acticos Group heading, governance checklist, group description and the headquarters showcase image with “Enterprise Operating Model” caption.
4. **Contact** — Direct contact details, WhatsApp link, three office addresses and the project-brief form with client-side validation and a confirmation state.
5. **Footer** — Brand summary, division links, navigation links and dynamic copyright year.

### Interactions included

- Sticky header with scroll-spy active navigation.
- Smooth scrolling for header, mobile menu, footer and `Get in Touch` links, with the sticky header offset accounted for.
- Mobile hamburger menu: opens/closes, closes on link click, Escape key or resize to desktop; swaps menu/close icons and updates `aria-expanded` / `aria-label`.
- `Get in Touch` resets the form's Primary Focus to **Group Partnerships** and scrolls to Contact.
- Division cards lift, zoom their photo, widen the lime accent bar and animate the arrow on hover.
- Headquarters image reveals on scroll; all motion respects `prefers-reduced-motion`.
- Form validation (same rules/messages as the original app):
  - Name: at least 2 characters.
  - Email: valid email pattern.
  - Phone (optional): 8–15 digits if provided.
  - Project Summary: at least 10 characters.
- Successful submit swaps the form for a “Brief received” summary; `Send another brief` resets fields while keeping the selected division.
- Footer year updates automatically.

---

## Contact details in the UI

- **Phone:** [+91 99303 44130](tel:+919930344130)
- **Email:**
  - Sales — [sales@acticosgroup.com](mailto:sales@acticosgroup.com)
  - Support — [support@acticosgroup.com](mailto:support@acticosgroup.com)
  - HR — [hr@acticosgroup.com](mailto:hr@acticosgroup.com)
- **WhatsApp:** <https://wa.me/919930344130>

**Offices**

- **Corporate Headquarters** — Gokuldas Khimji Bunglow, 1st Floor, Opp Lata Hotel, Jethava Nagar, Kandivali West, Mumbai – 400067, Maharashtra, India
- **Regional Office** — 1708, One World, S.V. Road, Near N.M. High School, Malad West, Mumbai – 400064, Maharashtra, India
- **Operations & Administration** — 410, Sanjar Enclave, Opp PVR Milap Theatre, Kandivali West, Mumbai – 400067, Maharashtra, India

---

## Important note about the form

This is a front-end-only copy. The project brief form validates and shows the confirmation panel **in the browser**; it does not send email or write to a database. To make it live, post the validated values to your API/CRM or a form service from the `form.addEventListener('submit', ...)` block in `script.js`.

---

## Going live & SEO

The page ships with on-page SEO, structured data, favicons, a social share image, `robots.txt`, `sitemap.xml`, a web manifest and Apache performance/security headers.

**Lighthouse (mobile) on the local build:** SEO **100**, Best Practices **100**, Accessibility **100**, Performance **89**.

### 1. Add your live domain (required before launch)

Every absolute URL currently uses the placeholder **`https://www.acticosgroup.com`**. Replace it with your real domain (for example `https://www.acticos.com`) in:

- `index.html` — canonical, hreflang, Open Graph/Twitter URLs, and the JSON-LD `@graph` block (~35 occurrences)
- `robots.txt` — the `Sitemap:` line
- `sitemap.xml` — the `<loc>` and `<image:loc>` URLs
- `.htaccess` — uncomment the HTTPS + www 301 redirect block once the domain points to the server

A quick replace across the folder:

```powershell
Get-ChildItem index.html, robots.txt, sitemap.xml, .htaccess |
  ForEach-Object {
    (Get-Content $_ -Raw) -replace 'https://www\.acticosgroup\.com', 'https://YOUR-DOMAIN.com' |
      Set-Content $_ -NoNewline -Encoding UTF8
  }
```

### 2. Submit to search engines

1. **Google Search Console** → add property → verify (DNS TXT or HTML meta tag) → **Sitemaps** → submit `https://YOUR-DOMAIN.com/sitemap.xml` → **URL Inspection** → Request indexing.
2. **Bing Webmaster Tools** → add site → submit the same sitemap.
3. Keep only one canonical host live (`https://www.YOUR-DOMAIN.com`) and 301-redirect the other variants (http, non-www, trailing index.html).
4. Validate structured data with the [Schema Markup Validator](https://validator.schema.org/) and [Rich Results Test](https://search.google.com/test/rich-results).

### 3. What is already included

- **Title & meta description** targeting the group + three divisions + Mumbai/India.
- **Canonical URL, hreflang (`en-in`, `x-default`), robots/googlebot/bingbot directives**, geo meta tags.
- **Open Graph + Twitter card** with a custom 1200 × 630 `og-image.jpg`.
- **JSON-LD structured data:** `Organization` (with `subOrganization` for the three divisions, address, contactPoint, `sameAs`), `WebSite`, `WebPage`, and `ItemList` of divisions.
- **Favicon set:** `favicon.ico`, `favicon.svg`, 16/32 PNGs, Apple touch icon, Android 192/512 and maskable icon, plus `site.webmanifest`.
- **`robots.txt`** and **`sitemap.xml`** (with image sitemap entries).
- **Performance:** preloaded primary fonts, trimmed/optimised images (card photos down from ~800 KB to ~140 KB each), lazy-loaded below-fold image, async decoding on background photos.
- **Accessibility:** WCAG AA colour contrast and accessible link names.

### 4. Ongoing ranking checklist (for top positions)

Technical SEO is the foundation — rankings also need relevance, content and authority:

- Create a **Google Business Profile** for each office with the same name, address and phone (NAP) as the site.
- Link the group site and the three division sites to each other (`sameAs` is already set; add visible footer/partner links on the division sites).
- Publish genuine, useful content per division (case studies, tournament pages, product/category pages) and earn local/industry backlinks.
- Keep `details.json`, office details and phone numbers identical everywhere.
- Re-submit the sitemap and re-run Lighthouse after major edits.

---

## Customising

- **Colours and fonts:** edit the tokens at the top of `styles.css` (`--accent: #C8FF63`, `--ink: #0A0A0A`, `--paper: #FAFAFA`, etc.).
- **Card links, copy and contact info:** edit `index.html` (and keep `details.json` in sync if you use it as a data source).
- **Fonts:** the three Google Fonts families are bundled locally as Latin-subset WOFF2 files so the page renders identically offline.
- **Deploying:** upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, S3, cPanel, etc.) or drop it into a subfolder of an existing site. Keep `assets/` next to `index.html`.

---

## Verified

- Desktop 1440 × 780 hero compared against the original app: **19 significant differing pixels out of 1,123,200** (virtually pixel-identical) before the whole-card click area improvement.
- Shared page geometry at 1440 px: header 76 px, logo 149.5 × 48 px, hero content starts at x=152, cards 360 × 460 px with 28 px gap, about section 958 px tall, contact begins at y=1932, footer 388 px tall, document height 3201 px.
- Automated browser checks: 38 desktop interaction assertions and 22 mobile assertions pass; no horizontal overflow at 320, 390, 640, 768, 1024, 1280 or 1440 px.
- Card link destinations returned HTTP 200 when checked on 17 Dec 2026.
- No external network requests are needed to render the page; fonts, photos and logos are local.

---

## Fonts and licences

The bundled fonts are distributed under the **SIL Open Font License 1.1**. Full licence texts are included in `assets/fonts/`.

- **DM Sans** — body text (variable, weights 400–700)
- **Plus Jakarta Sans** — display / headings (variable, weights 500–800)
- **JetBrains Mono** — labels, indices and stats (weights 400–500)

Logos and photography are the brand assets supplied with the Acticos Group project.
