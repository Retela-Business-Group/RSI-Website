# Retela Strategic Intelligence

An eight-page static website for Retela Strategic Intelligence, the intelligence division of Retela Business Group. The site turns public data into a single, defensible next move — built in Harare, for markets that cannot afford to guess.

**Clarity is the North Star.** Every page is designed to be read in one pass: large serif statements, plain-language explanations, and data that shows its working.

---

## Open it

1. Unzip the folder.
2. Open `index.html` in a browser.
3. For the best experience (and so relative paths and anchor links behave exactly as intended), serve it locally:

```bash
cd retela-site
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

No build step, no framework, no install. The site is plain HTML, CSS and JavaScript.

**Network note:** the pages load Instrument Serif, DM Sans and IBM Plex Mono from Google Fonts. Offline, the site still works but falls back to Georgia / system sans / monospace. Everything else is local.

---

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home. Orbit hero, premise, pinned four-stage bridge, method, eight-domain accordion, live instruments, report vault, founder quote, contact. |
| `about.html` | Who Retela is, vision and mission, the founder, the group standard, how an engagement works, values, fit, and a founder message. |
| `reports.html` | The intelligence catalogue: six products, filters, a bespoke commission band, trust strip and FAQ. |
| `report-dsiir.html` | DSIIR Q1 2026 dashboard. Live signal feed, eight-domain key (four published, four reserved), 29-signal archive with per-signal and per-domain pop-ups, Quarter 2 watch table, value perspectives. |
| `report-harare-readiness.html` | Harare Business Readiness. Five inputs, eight KPIs, three scenarios, a live 12-month cash chart, sensitivity levers, an eight-step guided tour and a 13-term glossary. |
| `report-harare-6-scenes.html` | Harare in 6 Scenes. An auto-advancing dashboard of remittances, yield inversion, density, route economics, the cash cycle and the decision. |
| `report-hr-strategy.html` | How to Turn HR Data Into Business Strategy. An eight-part guide: context, the seven-step framework, six data domains, the African market, dashboard discipline, governance and the 30-60-90 roadmap, then six working tools. |
| `contact.html` | Contact. Direct lines, a brief form that composes an email, and the four ways to engage. |

All four report pages (DSIIR, readiness, 6 scenes, HR guide) carry a **← Back to intelligence reports** link at the top and a **← Reports** link in the sticky sub-navigation. The HR guide and the two Harare reports also close with a link back to the catalogue. A floating **back-to-top** button appears after scrolling.

---

## Folder structure

```
retela-site/
├── index.html
├── about.html
├── reports.html
├── report-dsiir.html
├── report-harare-readiness.html
├── report-harare-6-scenes.html
├── report-hr-strategy.html
├── contact.html
├── README.md
└── assets/
    ├── css/
    │   ├── site.css        # tokens, header, hero + orbit, home sections, footer, to-top
    │   ├── pages.css       # page heroes, medallion, subbar, catalogue, about components
    │   ├── reports.css     # DSIIR archive/modals, readiness dashboard, scene stage
    │   ├── guide.css       # long-form guide: charts, tables, ladder, roadmap, product cards
    │   └── contact.css     # contact page: direct lines, brief form, engagement types
    ├── js/
    │   └── site.js         # loader, reveals, orbit, pinned bridge, accordion, charts, menu, to-top
    └── img/
        ├── logo-mark.png
        ├── logo-main.png
        ├── favicon.png
        ├── favicon.svg
        └── og-image.png
```

Each report page keeps its own data and interaction logic inline at the bottom of the file, so a page can be edited without touching the others.

---

## Design system

**Palette — sampled from the Retela aperture mark.** There is no lime anywhere.

- Ink `#07080A`, paper `#F5F1E8`
- Petrol `#0B4A57`, teal `#0FA3A3` / `#5ACFC4`
- Leaf `#6FB43F`, amber `#F2B92B`, orange `#EE7B1E`
- Rose `#C6305A` / `#94203F`, plum `#7A2340`, slate `#2A3440`

**Legibility rule:** luminous amber and rose are for dark backgrounds. On paper, text accents switch to their deep variants — `--gold-deep:#7E5309`, `--rose-deep:#94203F`, deep teal `#076B6B` — so nothing glows illegibly on cream.

**Type:** Instrument Serif for display, DM Sans for body, IBM Plex Mono for labels and data.

**Signature elements:** the rotating aperture logo as the sun, eight coloured domains as planets on three tilted orbit rings; spectrum rules; film grain; oversized serif statements; generous whitespace.

---

## What is interactive

**Home**
- Scroll-driven reveal and line masks
- Pinned horizontal “Raw noise in. A decision out.” bridge on desktop; swipeable cards on mobile
- Eight-domain accordion with per-domain question, evidence, intelligence and decision
- Five-period revenue/cash chart, people-performance tracks, operating contribution flow, signal bars
- Report vault links and a founder quote

**DSIIR**
- 29 published signals, filtered by domain chips and free-text search
- Click any signal for its own pop-up: domain, date, evidence tag, signal text, decision prompt
- Click any of the eight domain cards for a domain pop-up with the four questions and its signal list
- Deep links: `report-dsiir.html?d=D04#archive` opens the AI domain directly
- Live signal feed, Quarter 2 watch table, value perspectives

**Harare readiness**
- Five sliders recalculate eight KPIs, a 12-month cash chart and a resilience verdict instantly
- Sticky live readout keeps operating profit and the score visible while adjusting inputs on mobile
- Base / Downside / Upside scenarios
- Eight-step guided tour (also `?tour=1`)
- 13-term plain-language glossary
- Download the current numbers as CSV

**Harare in 6 scenes**
- Six auto-advancing scenes with pause / previous / next, keyboard arrows, and scene dots
- UK vs Zimbabwe cash-cycle toggle
- Deep-linkable scene rail on desktop

**HR guide**
- Sticky section sub-navigation with scroll-spy
- Eight sections on alternating paper and ink grounds, all charts built in HTML/CSS (no images)
- Dashboard preview with KPI tiles, turnover bars, a 12-month trend line and a strategic alert
- Six product cards linking to the Retela Business School store

**Contact**
- A brief form that validates in place, then opens the visitor's email app with the brief pre-filled — no backend, nothing stored
- Direct email, phone/WhatsApp and hours beside the form
- The four engagement types, mirrored in the form's selector

---

## Content notes

- **44 analyses** across **eight domains** in Q1 2026; **29 signals** are published in the dashboard.
- Domains D01–D04 are live; D05–D08 are reserved for the full brief and show a deliberate locked state.
- The readiness model is illustrative, not financial advice. It uses monthly figures in USD, operating profit before tax, financing and depreciation. Default case: $25,000 capital, $22,000 monthly revenue, 30% gross margin, $5,200 fixed costs, 12% growth, retail (45-day cash cycle). Score weights: profit 35%, runway 20%, cover 25%, growth 20%, with caps for negative operating profit and very short runway.
- Scenes use public-source estimates. Remittances ~US$3.5bn a year; the 90-day cash-cycle comparison is at US$500k revenue.
- Founder: Angus Nigel Stephen Muzvidziwa. Group founded 2022. Contact: retelazw@gmail.com · +263 715 026 323.
- HR guide sources are printed under each chart: Gallup State of the Global Workplace 2026, WEF Future of Jobs 2025, PwC Global AI Jobs Barometer 2025, Deloitte Human Capital Trends 2025, SHRM and the Q1 2026 RSI intelligence synthesis. Edition May 2026.
- The contact form is a `mailto:` composer, not a server endpoint. To collect submissions, point the form at a form service or backend and remove the inline handler at the bottom of `contact.html`.

---

## Editing

- **Colours and type:** change the tokens at the top of `assets/css/site.css`; the other stylesheets inherit them.
- **Home copy and sections:** edit `index.html` directly. Each section is labelled with an HTML comment.
- **DSIIR signals:** the 29-object `DATA` array sits inline in `report-dsiir.html`. Each object has `id`, `domainCode`, `domain`, `idx`, `title`, `signal`, `tag`. Domain names and pop-up copy are in the `DOMAINS` and `DPROMPT` maps beside it.
- **Readiness model:** inputs, scenario multipliers and KPI formulas are in the inline script at the bottom of `report-harare-readiness.html`. The tour steps and glossary terms are arrays in the same script.
- **Scenes:** each scene is an `<article class="spanel">`; the sequence, timing and copy live in `report-harare-6-scenes.html`.

---

## Browser support

Built and tested in current Chromium (Chrome / Edge) at 1440×1000 and 390×844. Uses CSS custom properties, `backdrop-filter`, `aspect-ratio`, `svh` units and `IntersectionObserver`; all are supported in current Safari and Firefox. Reduced-motion preferences are respected.

---

© 2026 Retela Strategic Intelligence. A division of Retela Business Group. Harare · Zimbabwe.
