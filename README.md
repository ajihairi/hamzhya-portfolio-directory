# Hamzhya Hairy - Portfolio Directory

A hand-built, zero-framework portfolio for **Hamzhya Salsatinnov Hairy**, AI Product Manager, AI systems builder, and product engineer.

Built as a static site for GitHub Pages: HTML, CSS, and vanilla JS with no build step.

## Structure

```text
.
├── index.html                 # Single-page portfolio with flows showcase
├── projects/                  # Seven dedicated project detail pages
│   ├── internify-ai.html
│   ├── figma-xml-to-ui.html
│   ├── uteuk.html
│   ├── gaung.html
│   ├── semantic-naming.html
│   ├── movie-swift.html
│   └── personal-site.html
├── assets/
│   ├── css/styles.css         # Paper-editorial system, dark default + light
│   ├── css/project.css        # Project detail page layout
│   ├── js/main.js             # Theme, parallax, reveal, counters, tilt, nav
│   ├── js/flows.js            # Interactive flows, screens and state switcher
│   ├── fonts/                 # Poppins, Nunito Sans, JetBrains Mono
│   ├── img/                   # Logo, OG card, illustrations, project shots
│   └── cv/                    # Latest CV PDF (December 2026)
├── PROGRESS.md                # Timestamped build/work log for future sessions
└── .nojekyll                  # Serve assets as-is on GitHub Pages
```

## Local preview

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

Or open `index.html` directly in a browser.

## Deploy

The repo is intended for GitHub Pages from the repository root (`main` branch).

1. Push `main` to `ajihairi/hamzhya-portfolio-directory`.
2. In GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`**.
3. Site URL: `https://ajihairi.github.io/hamzhya-portfolio-directory/`

## Content sources

- Career summary, experience, education, recognition: latest CV PDF (`assets/cv/Hamzhya-Hairy-Technical-Product-Manager-CV.pdf`, December 2026).
- Project descriptions: README files / GitHub repositories for `internify-ai`, `figma-xml-to-ui`, `uteuk`, `gaung-landing-page`, `semanticnaming-propose`, `movie-swift`.
- Personal site: `https://hamzhya.hairy.web.id` (kept in directory even when temporarily unreachable).
- Brand logo: Figma `CV-Hamzhya` file, node `1571-354`; colors: blue `#1a75ce`, navy `#13132b`, cyan `#42c6f2`, lime `#c8f03e`.
- Illustrations: Humaaans flat assets (`standing-3.svg`, `sitting-2.svg`).

## Notes

- CV download uses the local PDF copy; Drive copy link points to the latest December 2026 file.
- AI experiment projects show landing-page links only; app code stays discreet.
- `movie-swift` is the only mobile project listed here.
- Portfolio Directory meta card removed from the public site per feedback.
- No em dashes in public content.
- Homepage has a Product craft section with three interactive case studies: Trakr ERP procure-to-pay, Kesia HIS back office, and BRI design system parity. Each shows a complete flow, UI screen schematic, and different interface states.
- Each project card links to its own HTML detail page under `projects/`; external repo/docs/live links remain as secondary links.
- `Let's talk` CTAs open WhatsApp (`wa.me/6285157623307`) with a preset English message.
- Dark mode is default (`data-theme="dark"` on `<html>`); light mode uses `#F4F4F6` base with cool gray derived shades (`#ECEEF2`, `#E2E5EC`) and white cards. Navbar has sun/moon icon toggle; preference persists in localStorage.
- Dark palette: navy `#0B1020` page, `#0F1629` section, `#121A31` card, `#070B16` deep band, light text `#F4F4F6`, bright blue accents `#53B9F5` / `#7BCBFA`, lime `#C8F03E`.
