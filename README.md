# Aneetta Sara Shany — Personal Portfolio 2026

Software Researcher
Built with plain HTML/CSS/JS · Hosted on PythonAnywhere

Live site: https://pyaneetta.pythonanywhere.com

---

## Folder Structure

```text
aneetta-profile-2026/
├── index.html              # Entry point; fetches and assembles sections
├── css/
│   └── styles.css          # Global styles, variables, and themes
├── sections/               # Modular HTML components
│   ├── nav.html            # Navigation & social links
│   ├── hero.html           # Landing: name, tagline, CTAs
│   ├── about.html          # Bio & achievements timeline
│   ├── writings.html       # Blog and Publications
│   ├── projects.html       # GitHub repository cards
│   ├── resume.html         # Experience & skills
│   └── contact.html        # Footer & CO₂ tracker
├── js/                     # Functional logic
│   ├── cursor.js           # Custom gold cursor animations
│   ├── particles.js        # Red swirl canvas background
│   ├── scroll-reveal.js    # Fade-in & scroll animations
│   ├── eco-tracker.js      # Live carbon data fetching
│   └── active-nav.js       # Scroll-spy navigation
└── static/                 # Assets and downloads
    ├── images/             # Profile photos and icons
    └── resume/             # PDF versions of Resume
```

---

## How to Run Locally

This site uses `fetch()` to load section files, so it **must be served from a local web server** (not opened directly as `file://`).

```bash
cd /path/to/aneetta-profile-2026
python3 -m http.server 8080
```

Then open **http://localhost:8080** in your browser.

---

## Quick Edit Guide

| I want to…                        | Edit this file                          |
|-----------------------------------|-----------------------------------------|
| Change my name or tagline         | `sections/hero.html`                    |
| Update bio and achievements       | `sections/about.html`                   |
| Swap my profile photo             | Replace `static/images/me.jpg`          |
| Add a blog post card              | `sections/writings.html`                |
| Add a GitHub project card         | `sections/projects.html`                |
| Update work experience            | `sections/resume.html`                  |
| Update email and social links     | `sections/contact.html`                 |
| Change the color palette          | `css/styles.css` → `:root { }` at top   |
| Change fonts                      | `css/styles.css` + `<link>` in `index.html` |
| Adjust particle intensity         | `js/particles.js` → count, opacity, speed |
| Update nav links                  | `sections/nav.html`                     |


---

## How the CO₂ Carbon Tracker Works

The tracker in the Contact section fetches **real, live data** about this site's carbon footprint — it is not hardcoded.

### Data source

On page load, `js/eco-tracker.js` calls the [Website Carbon API](https://api.websitecarbon.com):

```
GET https://api.websitecarbon.com/site?url=pyaneetta.pythonanywhere.com
```

The API analyses the page's data transfer, hosting energy source, and grid carbon intensity, then returns:

| Field | What it means |
|---|---|
| `statistics.co2.grid.grams` | Grams of CO₂ produced per page view on a standard grid |
| `statistics.energy` | Energy consumed per page view in kWh |
| `cleanerThan` | Percentile rank: 0.79 = cleaner than 79% of all pages the API has tested |
| `green` | Whether the hosting provider runs on verified green energy |

### What each number in the widget means

| Displayed value | How it is calculated |
|---|---|
| **g CO₂ per visit** | Directly from the API (`co2.grid.grams`) |
| **CO₂ this session** | Starts at one visit worth; increments by 0.08% of a visit per second while the tab is open — represents ongoing energy use |
| **CO₂ saved / month** | `(0.36 g − this site's g) × 10,000 visits` — the 0.36 g baseline is the global average quoted directly on websitecarbon.com; 10,000 visits/month is a stated estimate, not a measured count |
| **Energy per visit** | `statistics.energy × 1000` converted from kWh to Wh for readability |
| **Cleaner than X%** | The API's own `cleanerThan` percentile, based on all pages it has ever tested |

### Caching

Results are cached in `localStorage` for 24 hours. The API is only called once per browser session so it is not hammered on every page load. The widget label shows `live data (cached 24 h)` or `⚡ live` accordingly.

### Fallback

If the API is unreachable, the tracker falls back to the last known values from a manual test (0.033 g/visit, 79th percentile) and shows `cached estimate` in the header. The widget never breaks or shows blank values.

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Structure | HTML5 | Semantic, no compile step |
| Styling | CSS3 | Custom properties, grid, flexbox, scroll-snap |
| Behaviour | Vanilla JavaScript | No frameworks, no `node_modules` |
| Fonts | Playfair Display, DM Sans, DM Mono | Google Fonts — loaded once, cached |
| Carbon data | websitecarbon.com API | Free, public, CORS-enabled |
| Hosting | PythonAnywhere | Free tier, static file serving |

Zero npm. Zero bundlers. Zero build process. Clone → serve → done.

---

## Credits

- Carbon baseline (0.36 g/visit average) — [websitecarbon.com](https://www.websitecarbon.com)
- Carbon API — [api.websitecarbon.com](https://api.websitecarbon.com)
- Fonts — [Google Fonts](https://fonts.google.com)

---

**Last updated: 2026-02-26**

**Author: Aneetta Sara Shany**