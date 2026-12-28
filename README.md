# MJ Dentistry website

Static site for MJ Dentistry, Pediatric & Family Dentistry, Pallikaranai, Chennai.

- `site/` is the live website (plain HTML, CSS and a little JavaScript; no build step). Edit `site/index.html`.
- `site/whatsapp.js` sets the WhatsApp number in one place, in the `data-wa-number` attribute on `<body>`.
- `design-drafts/` holds two earlier design options, not published.
- `brand/` holds the original logo. `PLAN.md` holds the plan and open questions.

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`: it checks that every local file the page uses exists,
then publishes `site/` to GitHub Pages.

Preview locally: `cd site && python3 -m http.server 8000`, then open http://localhost:8000.

The site uses no analytics and stores nothing; the enquiry form only opens WhatsApp.
