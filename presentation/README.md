# QikTik presentation files

**Updated:** November 19, 2026 — metallic black UI, orange `#f97316`, locale order **ar → he → en → ru**, demo venue **My Restaurant**.

Keep **`logo.png`** in this folder — all HTML files load the circular venue logo from it (`public/logo.png` is used by the live app).

There are no separate PNG screenshots in the repo: these HTML phone frames **are** the visual screenshots for sales. Capture with Win+Shift+S or Ctrl+P → PDF if needed.

## Arabic (عربي)

| File | Use |
|------|-----|
| **`pitch-ar-onepage.html`** | 1-page owner pitch — print / PDF |
| **`pitch-slides-ar.html`** | 8 slides — ← → to navigate |
| **`mockups-restaurant-ar.html`** | Full UI mockups (guest · kitchen · waiter · admin) |

## Hebrew (עברית)

| File | Use |
|------|-----|
| **`pitch-he-onepage.html`** | 1-page owner pitch — print / PDF |
| **`pitch-slides-he.html`** | 8 slides — ← → to navigate |
| **`mockups-restaurant-he.html`** | Full UI mockups |

## English (generic)

| File | Use |
|------|-----|
| **`architecture-onepage.html`** | 1-page architecture · design · diagram · stack |
| **`guest-walkthrough.html`** | Timed phone-frame guest demo (auto-play) |
| `mockups.html` | Generic English wireframe mockups (reference) |

## Guest walkthrough (shareable demo)

Open **`guest-walkthrough.html`** in Chrome (double-click or drag into the browser). It auto-advances every 3 seconds through real Coffee Up production screens:

home → menu → item detail → call waiter → waiter sent → ask bill → confirm → bill sent.

Screenshots live in **`demo-walkthrough/`**. Use Play / Pause / Next / Prev as needed. For an MP4, screen-record this page (Win+G, OBS, or Loom). Live app: `https://app.qiktik.tech/r/coffee-up/en/main`.

## Suggested meeting flow

1. Present **`pitch-slides-he.html`** or **`pitch-slides-ar.html`** (match the owner’s language)  
2. Leave the matching **one-page** PDF  
3. Show screens from **`mockups-restaurant-he.html`** / **`-ar.html`**  
4. Play **`guest-walkthrough.html`**, or open the live demo: `https://app.qiktik.tech/r/coffee-up/en/main`

## Mockup screens (current)

- Guest: language (large logo) · registration + language switch · menu (dimmed unavailable) · cart / tip / pay · unlock  
- Kitchen: KDS columns (tap / drag in live app)  
- Waiter: floor · cash · history / reset passcode (live app)  
- Admin: dashboard · **add / edit / remove** menu items · tables + guest URL  

## Export

- **PDF:** open file → Ctrl+P → Save as PDF  
- **Screenshots:** Win+Shift+S on each phone frame  
