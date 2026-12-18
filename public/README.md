# Public Static Assets

Files placed in `/public` are served directly from the root path (`/`) by Vite during development and copied as-is into `/dist` for Firebase Hosting deployment.

## Recommended Folder Structure

- `/public/favicon.svg` — Brand monogram icon
- `/public/images/hero/` — Editorial campaign hero imagery
- `/public/images/fragrances/` — Local fallback bottle photography (production images can be hosted in Firebase Storage under `fragrances/`)
- `/public/images/editorial/` — Atelier craftsmanship & ingredient visuals
