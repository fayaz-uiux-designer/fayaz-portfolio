# Change log

## 6 Nov 2026 — graphic tags

### Updated
- Graphical design cards now show the title first, then a light rounded tag such as Digital Poster, Brochure, Social, or Banner

## 5 Nov 2026 — AI cards and graphic popup

### Updated
- AI design now uses the same case-study cards as selected work. View more opens a case-study page for App screen, App flow, and App detail
- Graphical design posters, the social frame, and the banner open in a popup. An image placed inside the frame is what the popup shows

## 5 Nov 2026 — selected work tabs

### Updated
- Selected work now has three tabs beside the shared title: Case study, AI design, and Graphical design
- Case study keeps the existing UI projects. AI design and Graphical design are separate sections with frames ready for app screens and posters, banners, and other graphic images

## 2 Nov 2026 — scroll fade on the full page

### Updated
- Every section, image, and text block on the homepage and the FinTrack case study fades up as it enters the screen

## 2 Nov 2026 — hero role

### Updated
- Homepage hero now types “AI Designer” instead of “Brand Designer”

## 2 Nov 2026 — project type placement

### Updated
- “Project Type: Concept” now sits on the top-right of the FinTrack hero image

## 2 Nov 2026 — case study column spacing

### Updated
- `case-study/case-study.css` — reduced the gap between the side list and the article from 140px to 64px, and let the article use the remaining width so the page lines up with the header

## 2 Nov 2026 — case study back link

### Updated
- `case-study/fintrack.html` — Back arrow returns to the homepage
- “IN THIS PROJECT” is now bold

## 2 Nov 2026 — clean case study and section links

### Updated
- Case study URL no longer shows `.html` (`/case-study/fintrack`)
- Homepage section links still scroll, and no longer add `#work`, `#about`, `#experience`, or `#contact` to the address bar
- `.htaccess` serves those clean addresses on cPanel

## 2 Nov 2026 — hide index.html in the address bar

### Updated
- Links back to the homepage now use `../` instead of `../index.html`
- `script.js` removes `index.html` from the address bar when the homepage opens
- `.htaccess` redirects `/index.html` to `/` on cPanel and other Apache hosts

## 2 Nov 2026 — moved images and log

### Updated
- `images/` now sits at the project root (`fintrack.png`, `logo.png`), outside `case-study/`
- `CHANGELOG.md` now sits at the project root
- `case-study/fintrack.html` image paths updated from `images/` to `../images/`

## 2 Nov 2026 — sidebar spacing

### Updated
- `case-study/case-study.css` — more space between the side list and the article (140px), and a larger side-list size (18px)

## 2 Nov 2026 — hero details

### Updated
- `case-study/fintrack.html` — side label “Overview” is now “In this project”
- Added a rounded card above the hero image: Project Type: Concept
- Added facts under the hero image: Duration 2 weeks, Category Fintech/Mobile App, My Role Product Designer
- `case-study/case-study.css` — styles for the project-type card and the fact row

## 2 Nov 2026

### Added
- `case-study/fintrack.html` — FinTrack case study page, following the attached long-page layout:
  - Site header and footer, matching the portfolio
  - Side index: Overview, The Challenge, Who it’s for, A clearer way forward, From concept to interface, Design system, User flow, Outcome
  - Mint hero, challenge, audience, phone views, wireframe, design system, three-step flow, and closing contact band
- `case-study/case-study.css` — layout and case-study components
- `images/` — `fintrack.png` and `logo.png` used by the case study page
- `CHANGELOG.md` — this log

### Updated
- `index.html` — the FinTrack “View case study” link now opens `case-study/fintrack.html` instead of scrolling to the project card

### Note
The reference image is a full-page capture at a very small size, so the section order, hero, phones, design system, flow, and closing band follow what is visible. Body copy uses the FinTrack story already on the portfolio: income and spending across UPI, ATM, and cash. Replace `your-email@example.com` in `fintrack.html` before publishing.
