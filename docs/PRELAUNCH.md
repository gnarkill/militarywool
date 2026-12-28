# Pre-launch status

## Completed

- Added `index.html` as the standard static-host entry point and kept the old filename as a hash-preserving redirect.
- Added a site description, Open Graph title/description, theme color, SVG favicon, and JavaScript-disabled notice.
- Reframed the fixed fit data and coat advice as Reference profile No. 01. Measurements and case notes remain public reference content.
- Explained browser-local storage in the footer. The site has no account system, analytics script, or form submission endpoint. Hosting providers may still log normal page requests.
- Reduced total image bytes by about 25%, preserving photo credits.
- Checked syntax, local asset references, country views, galleries, reference-fit calculation, and unit conversion. These interaction checks use a simulated DOM.

## Unresolved before publishing

1. **Photo reuse rights:** `image-rights.csv` lists every catalog photograph, the hero photo, and the brand icon. All third-party photo permissions are marked unverified because no license or permission evidence is recorded in the project. For each photo, record applicable license terms, permission, or a documented public-domain basis; otherwise replace it with a cleared image or remove it. Do not infer permission from a dealer listing, a source credit, or the age of the depicted coat. No source owner has been contacted.
2. **Visual checks:** browser access was unavailable. Check desktop and narrow-screen country navigation, cards, dialog scrolling/close controls, keyboard focus, and the longer “Fit reference” tab. Verify Back/Forward, saved coats, and cross-country comparisons in a real browser.
3. **Hosted smoke test:** after choosing a host, verify HTTPS, the root homepage, image loading, old filename redirect with a route such as `#fr/guide`, and clipboard copying. Relative asset URLs support hosting in a subdirectory. No route rewrite is needed: canonical views are real HTML files in `pages/`, and old hash bookmarks remain supported.

Photograph copyright background: https://www.copyright.gov/engage/photographers/
The Navy policy page could not be retrieved during this pass; the hero photo remains unverified as well. This inventory is an evidence checklist, not a completed rights clearance.

## Deployment contents

Run `npm ci`, `npm run build`, and `npm test`; publish `dist/` at the site root. The existing GitHub Pages configuration publishes the root of `main`; the new workflow validates builds, tests, and generated files without changing that deployment configuration. It includes the generated `pages/` files, `sitemap.xml`, and `robots.txt`, as well as the existing runtime assets and custom domain. Generated files are also committed for branch/root publishing. See README.md for the full deployment and Search Console checks.

## Local recovery copy

Pre-change HTML/JavaScript/README and original versions of JPEGs processed during optimization were copied to `/tmp/quartermaster-prelaunch-backup`. This is a temporary recovery copy, not a permanent backup or a deployable folder.

## ID-guide draft

Added `js/identification.js`, loaded before the application script. New material covers Marine underarm stamps, Army contract labels, period size-code interpretation, and green wool trouser inspection. Marine S/M/L meanings are identified as collector interpretation pending a verified period fitting table. Source links accompany the claims. Four new third-party reference photographs remain unverified in `image-rights.csv`. Publication of the ID-guide update was authorized by the project owner. Photo permission statuses remain unverified.
