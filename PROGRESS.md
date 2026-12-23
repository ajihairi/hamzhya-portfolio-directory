# Progress Log - hamzhya-portfolio-directory

Timestamped build/work log. New sessions: read this file first to see where the work stopped.

## 2026-12-16 12:35 WIB

- Design refresh round 2 (user feedback):
  - Removed Portfolio Directory meta project card from AI Experiments.
  - Removed all em dashes and en dashes from public content.
  - Switched title font to Poppins, body font to Nunito Sans (self-hosted); kept JetBrains Mono for small labels.
  - Re-themed to Figma logo colors: blue `#1a75ce`, navy `#13132b`, cyan `#42c6f2`, combined with existing lime `#c8f03e`.
  - Extracted Figma logo node `1571-354` / `1571:389` / `1571:457`, recreated gradient mark as `assets/img/logo-mark.svg` and updated favicon.
  - Added Humaaans flat illustrations from `/Users/hamzhya/Downloads/Flat Assets`: `standing-3.svg` (hero cutout), `sitting-2.svg` (CV section cutout).
  - Added motion/life: scroll progress bar, parallax layers (hero orbs/sparks/cutouts/watermark), hero card 3D pointer tilt + spotlight, project card pointer spotlight, staggered project card reveal, animated lime marker on hero headline, count-up stats, marquee, reduced-motion fallbacks.
  - Used UI/UX Pro Max skill search outputs (E-Ink/Paper, Scroll-Triggered Storytelling, parallax/motion rules, accessibility/reduced motion).
  - Updated CV content to December 2026 version (AI Product Manager headline, AI competencies incl. LLM/RAG/prompt/evaluation/human-in-the-loop/governance, BRI end date Nov 2026), copied new PDF to `assets/cv/`, updated Drive link to new file `1VkrvVM52oQdZGqQI1HUNxCeBzL5k-bg2`.
  - Kept personal site card (`hamzhya.hairy.web.id`) even though temporarily unreachable.
  - Regenerated OG card after refresh, verified desktop 1440px and mobile 390px, no console errors, no horizontal overflow, reveal/parallax/tilt/counters/menu work, no em/en dash in public content.
- Next: commit and push refresh, then verify Pages deployment.

## 2026-12-16 12:36 WIB

- Committed `2ecb613 feat: refresh portfolio brand, typography, CV, and motion` and pushed `main`.
- GitHub Pages updated: `/`, CSS, JS, Figma logo mark, Humaaans illustration, and December 2026 CV all return HTTP 200; page title now `Hamzhya Salsatinnov Hairy | AI Product Manager`.
- Personal site card retained despite site being temporarily unreachable; Drive CV link updated to `1VkrvVM52oQdZGqQI1HUNxCeBzL5k-bg2`.

## 2026-12-16 12:52 WIB

- Added dark mode as default with navbar sun/moon icon switcher; light preference saved in localStorage and applied before first paint.
- Light mode converted to cool neutral `#F4F4F6` page, `#ECEEF2` section, `#E2E5EC` deeper paper, white cards; removed warm ivory tone.
- Dark palette centered on logo navy/blue/cyan plus lime: page `#0B1020`, section `#0F1629`, card `#121A31`, deep band `#070B16`, text `#F4F4F6`, accents `#53B9F5` / `#7BCBFA` / `#C8F03E`.
- Refactored CSS to semantic tokens (`--text`, `--surface`, `--deep`, `--on-deep`, `--on-acid`, `--border-strong`, `--shadow-color`, navigation/grid/marker tokens) and added dark refinements for cards, tags, visuals, stats band, CV band, footer.
- Removed remaining blue underline marker on CV `fits?` accent for cleaner look.
- QA: fresh context defaults to dark; toggle switches to light and persists after reload; desktop and mobile no horizontal overflow; no console errors on clean retest; local `ERR_CONNECTION_RESET` was transient server noise and did not reproduce.
- Regenerated `og-card.png` from dark default design.
- Committed `b6ff427 feat: add dark mode default and cool light theme switcher` and pushed `main`; live Pages serves `data-theme="dark"` default and theme toggle.
- Connection note: one local `ERR_CONNECTION_RESET` during screenshot QA was transient; clean retest had zero failed requests. Live site and assets return HTTP 200.

## 2026-12-16 12:00 WIB

- Recon done: located latest CV PDF (`~/Downloads/Hamzhya Hairy - Technical Product Manager CV.pdf` = Drive file), extracted text via PDFKit.
- Confirmed project sources/data: `internify-ai` local at `~/works/cimb/internify-ai`, `figma-xml-to-ui` README, `uteuk` README/logo, Semantic Naming site, `movie-swift` repo, personal site link.
- Excluded FilmViper and MovieDb per user instruction (only `movie-swift` for Mobile).
- Design approved: recruiter-first, editorial-technical notebook, static HTML/CSS/JS, English content.
- Created folder `/Users/hamzhya/works/career-ops-hq/hamzhya-portfolio-directory/` with asset structure, self-hosted fonts, `.nojekyll`, and latest CV copied to `assets/cv/Hamzhya-Hairy-Technical-Product-Manager-CV.pdf`.
- Wrote `index.html`, `assets/css/styles.css`, `assets/js/main.js`, `assets/img/favicon.svg`.

## Next

- Commit and push only `hamzhya-portfolio-directory` to `ajihairi/hamzhya-portfolio-directory`.
- Enable GitHub Pages if credentials allow; otherwise report manual step.

## 2026-12-16 12:06 WIB

- Visual QA done at 1440px and 390px via Playwright + local Python server: no console errors, no horizontal overflow, all local assets 200, all anchor links resolve, mobile menu opens/closes, reveal animations trigger, copy-email handler present.
- Centered hero card alignment, fixed DOSSIER ribbon overlap, added OG social card (`assets/img/og-card.png`, 1200×630) + OG/Twitter meta + canonical URL.
- Added `.gitignore` (`.DS_Store`).
- Ready to commit and push to `ajihairi/hamzhya-portfolio-directory` (only this folder; parent `career-ops-hq` untouched).

## 2026-12-16 12:07 WIB

- Committed `43a0121 feat: build portfolio directory site` and pushed `main` to `ajihairi/hamzhya-portfolio-directory`.
- Enabled GitHub Pages (`main` / root) via API. Live URL: `https://ajihairi.github.io/hamzhya-portfolio-directory/`.
- Only `hamzhya-portfolio-directory` was pushed; parent `career-ops-hq` repo untouched.
- GitHub Pages build completed: live site, CSS, JS, fonts, CV PDF, and OG image all return HTTP 200.
- New sessions: run `git -C ~/works/career-ops-hq/hamzhya-portfolio-directory status` and read this file + `README.md` first.

## 2026-12-16 13:20 WIB

- Built interactive `03 / Flows & states` homepage section with three case studies: Trakr ERP procure-to-pay, Kesia HIS back-office, BRI design system parity. Each has clickable flow steps, schema-style UI screen mockups, status/tone states, and a state rail.
- Added seven project detail HTML pages under `projects/`: `internify-ai`, `figma-xml-to-ui`, `uteuk`, `semantic-naming`, `movie-swift`, `personal-site`. Cards now expose a `Project page` link while keeping external repos/docs/live links.
- Scaffolded detail pages from local `~/works` sources and live screenshots: internify docs assets, figma preview PNG, uteuk logo, Semantic Naming live screenshots, movie-swift source theme/state details with CSS phone mock, personal-site browser mock. Common project CSS in `assets/css/project.css`; shared main.js made safe for relative nav links.
- Updated `Let's talk` in header and mobile nav (home + detail pages) to WhatsApp `https://wa.me/6285157623307?text=Hi%20Hamzhya%2C%20I%27m%20interested%20in%20your%20profile.`.
- QA: all 7 detail pages return 200, no console errors, no broken images, dark default + light toggle works on detail pages, mobile 390px no horizontal overflow on home and all detail pages (added `.case-* min-width: 0` fix), flow tabs/steps update inspector and UI screen, all local links resolve.
- Committed `b9578de feat: add project detail pages, flows showcase, and WhatsApp CTA` and pushed `main`. Live Pages verified: home, all detail pages, `flows.js`, `project.css`, and project images return HTTP 200; live home contains flows section, project page links, and WhatsApp CTA.

## 2026-12-16 13:42 WIB

- Removed standalone homepage `03 / Flows & states` section and restored nav to About / Career / Work / CV.
- Renamed all project card links from `Project page` to `See Details`, styled as primary-filled button with border and hard shadow.
- Added **Work Project Showcase** group inside Work section above AI Experiments with three cards: Trakr ERP, Kesia HIS, BRI Design System. Each has custom schematic visual and `See Details`.
- Created `projects/trakr-erp.html`, `projects/kesia-his.html`, `projects/bri-design-system.html`. Each page explains the product and embeds an interactive complete flow with UI screens, per-step interface states, and state rail using `assets/js/flows.js`.
- Updated nav in existing detail pages (removed Flows, Work 03, CV 04).
- QA: 10 project cards and 10 detail pages local links resolve, new detail flows switch states after click, no console errors, no mobile overflow 390px, no em dashes.
- Committed `0d29e95 feat: move flows into Work Project Showcase detail pages` and pushed `main`. Live Pages verified: home, Trakr/Kesia/BRI detail pages, flows.js, project.css all 200; home has Work Project Showcase and 10 `See Details` buttons, no standalone Flows section.

## 2026-12-16 14:25 WIB

- Removed GAUNG from the public portfolio repo (card, detail page, screenshots) and deleted its Upwork portfolio entry at user request to avoid exposing business details.
- Updated AI Experiments grid to one full-width card (Semantic Naming) and fixed prev/next links on uteuk and semantic-naming detail pages.
- Cleaned README and log references to the removed project.

## 2026-12-17

- Hid the Wolin Ventures experience entry from the public portfolio timeline using the HTML `hidden` attribute; content remains in the repo for later restore, not deleted.

## 2026-12-17

- Updated CV download to the newest December 2026 Product Manager CV: `assets/cv/Hamzhya-Hairy-Product-Manager-CV-Dec-2026.pdf`, removed old PDF file, and updated Drive link to `1nvB16W_slQuc8xgu2z9vkSovg-B8kIub`.
- New CV excludes Wolin Ventures; portfolio timeline entry remains hidden (not deleted) per earlier instruction.

## 2026-12-17 14:45 WIB

- Added OCTO Mobile - CIMB Niaga as the first Work Project Showcase card (next to Trakr ERP), role iOS Developer at Skandasoft Solution, client Infosys Solusi Terpadu.
- Added short experience summary entry under Product Manager & Design Engineer (PT Inari): iOS Developer, Skandasoft Solution, OCTO Mobile - CIMB Niaga, Jul 2026 - Present.
- Created `projects/cimb-octo-mobile.html` summarizing iOS work from ~/works/cimb specs: ApplyCCETB, ApplyCNAF, CLI, SwiftUI/UIKit, localization, API integration, and screen/state flows.
- Switched Work Project Showcase grid to 2-column for 4 cards.

## 2026-12-17 15:00 WIB

- Added `design.html` visual design portfolio page with five design case studies: Kesia HIS, BRI Design System, OCTO Mobile - CIMB Niaga, Semantic Naming, Trakr ERP, plus design principles and capabilities.
- Added `assets/css/design.css` and generated design showcase covers in `assets/img/design/`.
- Added `03 / Design` to primary and mobile nav on homepage and all detail pages; renumbered Work to 04 and CV to 05; added Design portfolio link on homepage hero links.
- Purpose: give design work a clearer, more artistic front door for design opportunities, separate from the engineering-flavored project directory.

- Committed `bbb1bc5 feat: add design portfolio page` and pushed `main`; live `/design.html`, CIMB detail page, design CSS and cover images return HTTP 200. Design nav link active; no console errors; no horizontal overflow on desktop or mobile; light/dark toggle works.

## 2026-12-17 15:10 WIB

- Revised Skandasoft Solution experience entry: Jul 2026 - Present, Hybrid remote (Indonesia). Updated CIMB/OCTO detail page timeline to match.

## 2026-12-17 15:20 WIB

- Corrected Skandasoft Solution start date to Mar 2026 - Present (Hybrid remote, Indonesia), verified against contract agreement dated 13 March 2026 with term starting 16 March 2026. Updated CIMB/OCTO detail page timeline.

## 2026-12-17 15:30 WIB

- Updated Movie Explore (movie-swift) project card and detail page from current project docs and screenshots at ~/works/hamzhya-movies/movie-project and ~/works/film-viper/docs.
- Card now reflects UIKit + XIB + VIPER stack; detail page includes real 6 simulator screenshots, Figma design link, features, VIPER architecture, design system, API layer, migration story (SwiftUI -> UIKit + XIB), testing, and interface states.
- Copied resized screenshots into assets/img/projects/movie-swift/.

## 2026-12-17 16:10 WIB

- Cropped YELO.png into five original design sections (hero + value props, lifestyle, how it works, pricing plans, app CTA + footer) into assets/img/projects/yelo/.
- Added YELO Mobile as Work Project Showcase card after OCTO Mobile - CIMB Niaga (before Trakr ERP) with See Details button.
- Created projects/yelo-mobile.html with visual design case study, brief, design choices, user flow, and all five cropped sections.
- Added YELO Mobile to design.html visual design portfolio grid as a wide feature card.

## 2026-12-17 16:40 WIB

- Added Movie Explore mobile design showcase page `projects/movie-explore-design.html` from `~/works/film-viper/docs/design/figma-import/movie-explore-design.html` sections: art direction, design system (palette, typography, spacing, controls, cards, feedback states), wireframes, SF Symbols iconography, and six real simulator screens.
- Added `assets/css/movie-explore.css` and `assets/img/design/movie-explore.png`; added Movie Explore as a wide card in `design.html` linking to the design showcase page.
- Refreshed visual cover boards in `assets/img/design/` for Kesia HIS, Trakr ERP, BRI Design System, and OCTO Mobile using schematic UI recreations; CIMB board explicitly labeled "Schematic recreation, no client data".
- Linked Movie Explore design showcase from `projects/movie-swift.html` aside and updated README detail page count to twelve.
- QA on `projects/movie-explore-design.html` and `design.html`: no console errors, no horizontal overflow at 1440px and 390px, light/dark themes work, real screenshots lazy-load correctly, all local links resolve.
- Pending next: enhance remaining work detail pages to be more visual-first (BRI and CIMB enhancement skipped for now, keep as is).

## 2026-12-17 - CIMB portfolio export plan (15 screens, 5 per feature)

- CCETB: 01 Application Information, 02 Product Selection, 03 Member Information (co-brand), 04 Summary, 05 Receipt. Optional swap: Source of Funds instead of Member Information.
- CNAF: 01 Landing Page, 02 Select Model, 03 Simulation, 04 Customer Info / Address, 05 Summary or Receipt.
- CLI: 01 Entry CTA (Manage Card / My Account), 02 Main Form (TCL/PCL options, amount, period/date), 03 TnC / Disclosure, 04 Summary, 05 Receipt.
- Export PNG @2x with consistent frame size, no Figma editor chrome, redacted/dummy data. File naming: `ccetb-01-application-info.png` etc. Screens will be exported later by user, then processed into `assets/img/projects/cimb/` and added to the CIMB case page.

## 2026-12-17 16:50 WIB

- Moved the Mobile & Personal project group above AI Experiments in index.html, keeping Work Project Showcase first. Verified desktop and mobile with no console errors or overflow.

## 2026-12-17 17:15 WIB

- Added BRI UX standardization sections showcase to `projects/bri-design-system.html` (`#ux-standards`): 4 visual rule boards copied to `assets/img/projects/bri-ux/`:
  - `01-floating-fab-help-center.png` (floating help FAB rules)
  - `02-load-balance-failed-state.png` (load balance while failed to load balance)
  - `03-detail-on-receipt.png` (detail on receipt, scroll behavior, full screen receipt)
  - `04-confirmation-behavior.png` (confirmation behavior do's and don'ts: header scroll, transaction details layout, multiline notes alignment, account naming, back navigation)
- Added BRI UX section CSS in `assets/css/project.css`, anchor nav, and updated BRI card copy in `design.html`.
- Added fifth BRI section `#ux-homepage` ("Homepage BRImo Timor Leste") below the UX rules: flow board copied to `assets/img/projects/bri-ux/05-brimo-timor-leste-homepage-flow.png`, with notes for logout confirmation, activity history, accounts overview, homepage states, and a link to open the high-res board. Wide board uses a horizontal scroll container with `min-width: 1500px` so text stays readable on desktop and mobile.
- QA on BRI page desktop and mobile: no console errors, no horizontal page overflow, all 5 boards load, anchors resolve.
- Updated design.html BRI card thumbnail to use `assets/img/projects/bri-ux/04-confirmation-behavior.png` and moved BRI card directly below YELO (paired with OCTO, followed by Movie Explore wide card).


## 2026-12-18

- Added a Design teaser section (`#design`, `03 / Design`) to homepage between Career and Selected Work: top 3 design cards in a horizontal row (Kesia HIS, YELO Mobile, BRI Design System) plus a View all button linking to `design.html`.
- Homepage nav and mobile nav `03 / Design` now point to `#design` on the homepage (other pages still link to `design.html`).
- On small screens the 3 design cards become a horizontal snap-scroll row. Verified desktop and mobile: no errors, no overflow, all images load.


## 2026-12-21

- Added Remi Score Keeper (game-remi-pwa) to Work Project Showcase on homepage as the sixth card, with generated cover artboard `assets/img/projects/remi-pwa/cover.png`, tags (Next.js 14, TypeScript, Supabase, PWA), See Details link, and production app link (`https://remi-pwa-hamz.vercel.app/`). GitHub repo is private and intentionally not linked.
- Added `projects/remi-pwa.html` detail page covering setup/local pass-and-play, online rooms + join codes, scoreboard and Aturan Peuncit resets, same-player rematch, communities/leaderboards, history, PWA shell, tech notes, and a 5-screenshot gallery copied from `game-remi-pwa/docs/screenshots/`.
- Updated `group-count` for Work Project Showcase to 06 projects and README project detail count to thirteen.
- QA: desktop and mobile no console errors or horizontal overflow; remi gallery and homepage card render correctly.

- Removed GitHub repo links for Remi Score Keeper from homepage card and detail page; replaced with production app link https://remi-pwa-hamz.vercel.app/. Source repo is private.

- Linked Remi Score Keeper to client Coffee shop Kopi Air Hujan (https://www.instagram.com/_kopiairhujan/) and added production domain https://remikuy.pages.dev/ as primary app link; Vercel deploy kept as alternate link.

## 2026-12-22

- Finalized Remi Score Keeper client details in homepage Work Project Showcase and `projects/remi-pwa.html`: client is Kopi Air Hujan (coffee shop community, https://www.instagram.com/_kopiairhujan/), primary production app link https://remikuy.pages.dev/, alternate deploy https://remi-pwa-hamz.vercel.app/.
- Source repository remains private; no GitHub link is published on the portfolio.
- QA on desktop and mobile: no errors, no overflow, all internal links valid, both production URLs return HTTP 200.

## 2026-12-23

- Changed PT Inari work experience location on homepage from "Batam, Indonesia" to "Indonesia" (keep Remote / Project-based).
