# Hamzhya Hairy — Portfolio Directory

A hand-built, zero-framework portfolio for **Hamzhya Salsatinnov Hairy** — Technical Product Manager, AI systems builder, and product engineer.

Built as a static site for GitHub Pages: HTML, CSS, and vanilla JS with no build step.

## Structure

```text
.
├── index.html                 # Single-page portfolio
├── assets/
│   ├── css/styles.css         # Editorial-technical notebook design system
│   ├── js/main.js             # Mobile nav, scroll reveal, active links, copy email
│   ├── fonts/                 # Self-hosted Instrument Serif, Manrope, JetBrains Mono
│   ├── img/favicon.svg
│   └── cv/                    # Latest CV PDF (download)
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

- Career summary, experience, education, recognition: latest CV PDF (`assets/cv/Hamzhya-Hairy-Technical-Product-Manager-CV.pdf`).
- Project descriptions: README files / GitHub repositories for `internify-ai`, `figma-xml-to-ui`, `uteuk`, `gaung-landing-page`, `semanticnaming-propose`, `movie-swift`.
- Personal site: `https://hamzhya.hairy.web.id`

## Notes

- CV download uses the local PDF copy; Drive copy link is included as fallback.
- AI experiment projects show landing-page links only; app code stays discreet.
- `movie-swift` is the only mobile project listed here.
