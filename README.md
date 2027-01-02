# Military Wool

Domain: `https://militarywool.com` (GitHub Pages).

Open `index.html` in your browser. The published site is plain HTML, CSS, and JavaScript; no server runtime is required. Run the build below after editing source files. VS Code Live Server also works.

## Project structure

- `templates/index.html`: editable page shell, navigation containers, dialog, and asset links.
- `index.html` and `pages/`: generated HTML with rendered content and canonical metadata.
- `scripts/`: static-page generation and crawlability/regression checks.
- `sitemap.xml` and `robots.txt`: generated production crawl files.
- `Militarywool.html` opens the homepage. `Quartermaster.html` preserves old links. Both use `js/legacy-entry.js` to preserve the query string and section hash.
- `css/styles.css`: colors, typography, layouts, and responsive rules. The hero photo path is relative to this stylesheet (`../images/`).
- `js/catalog.js`: photo paths and credits, original market references, and all 50 coat records across nine countries. Photo paths are relative to the HTML page (`images/`).
- `js/identification.js`: U.S. stamp and label photographs, period sizing explanations, trouser notes, and source links. Loaded before `app.js`.
- `js/sales.js`: curated records of confirmed completed sales, loaded before `app.js`.
- `js/app.js`: country navigation, filters, chronological timeline, identification guides, fit tools, sales archive, About page, and browser storage.
- `images/`: catalog photographs, country-specific period hero photographs, and About-page images. Larger images are resized/recompressed for web delivery.

Load `catalog.js`, `identification.js`, and `sales.js` before `app.js`, after the page markup, as shown in the HTML. These are ordinary scripts, so they work when opening the HTML directly from disk.

## Editing the site

To change the appearance, edit `css/styles.css`. To change coat descriptions or add entries, edit the `records` collection in `js/catalog.js`. To change interactions or country introductions, edit `js/app.js`.

The catalog previews a Figma card design for the roll-collar overcoat, Heer M36 greatcoat, and RAF greatcoat (`designCards` in `js/app.js`), using supplied cutouts and flags in `images/`. These cards have no Save or Compare controls, and their titles, dates, materials, and prices are the Figma text, which differs from `js/catalog.js`; detail pages, filters, and sorting still use the catalog data. The cutouts' original sources and publication permissions are not yet verified. Titles and prices use the Cal Sans font under the SIL Open Font License, included in `css/fonts/`.

Each coat needs a unique numeric `coatId`. Keep existing IDs unchanged because garment URLs and guide examples refer to them. Include a country code (`us`, `uk`, `ca`, `de`, `su`, `au`, `fr`, `it`, or `jp`), photo keys, sorting year, and `materialCategory` (`shell` or `liner`). Add images to `images/` and their paths and source credits to `photos` in `catalog.js`.

Price ranges use an en dash, such as `65–150`. Use `null` when no reliable USD range is established; those entries show “Check listings” and are excluded from numeric budget limits. New entries have `sources` and `marketNote` fields. The selection is curated, not exhaustive; dealer attributions and era groupings do not establish combat use.

Add completed-sale records to `sales` in `js/sales.js` only when the source confirms a realized price. Use `status: "confirmed"`, a valid `coatId`, ISO sale date, amount, currency, source name and URL, and `match: "exact"` only when the listing supports that exact pattern. Use `related` for uncertain or neighboring patterns and explain the limitation in `notes`. The detail pages and country-filtered Sales archive keep related examples separate; price summaries require at least three exact-pattern sales. Do not copy auction photos into the site without permission. A locally hosted `image` may be a cleared listing photo or an explicitly labeled illustrative placeholder; use `imageAlt` and `imageCaption` to describe it accurately.

Country labels and introductions live in `countries`; visual guide comparisons live in `guidePairs`. Catalog photo entries map a local image path to its source URL and may include a visible attribution. Country hero images, crop positions, and source/license credits live in `heroPhotos` in `js/app.js`; “All countries” intentionally falls back to the U.S. hero. Keep image credits synchronized with `docs/image-rights.csv`. The original U.S. guide and sources remain in `usGuide()` and `usSources()`.

Hero photo credits appear in the footer. The About page uses supplied desktop and mobile hero artwork with outlined title text; its credit links to the supplied shipboard photograph. Notes on an earlier AI-generated hero and image rights are in `docs/about-hero-generation.md` and `docs/image-rights.csv`.

The About page includes an interactive coat feature. Its heading uses the locally served Breakline Signature font in `css/fonts/`; the site owner confirmed a license for its use.
The catalog shell uses shipboard, soldier, logo, and outlined title artwork supplied in the linked Figma Live Site Design. The original image rights and production permissions should be recorded before publication.
The three configuration illustrations below it come from the supplied Figma design; the site owner confirmed permission to publish them, though their original sources are not recorded. Card headings use Konkhmer Sleokchher under the SIL Open Font License, included alongside the font.
The British greatcoat section uses an image and outlined heading artwork supplied in a Figma design. It switches to the mobile layout at 1080px and below. Their original sources and publication permissions are not yet verified.
The following M36 section uses user-supplied coat, soldier, and outlined title artwork; their original sources and publication permissions are not yet verified.
The Wool Melton section uses user-supplied historical imagery, a coat cutout, outlined title artwork, and a mobile composite with the title and coat overlaid; their original sources and publication permissions are not yet verified. Its desktop banner slogans use the locally served Permanent Marker font under the Apache License 2.0, included alongside the font.

## Navigation and saved information

Country tabs scope the catalog, timeline, ID guide, sources, and sales archive. “All countries” combines the collection. The Sales archive opens to all countries from section navigation; choose a country tab to narrow it. Saved coats, comparison choices, fit measurements, units, and seller-message drafts are shared across countries and saved in this browser. They do not sync between devices. The fixed targets and field notes are presented as “Reference profile No. 01.” The original measurements remain visible as an anonymous reference case; relabeling does not remove them. The checker compares listings with that profile, not with a visitor’s body.

Static URLs such as `pages/uk-catalog.html` and `pages/garment-100.html` are shareable and indexable. Addresses such as `#uk/catalog`, `#all/guide`, `#fr/sources`, and `#all/sales` preserve the country and section. Sections are `catalog`, `timeline`, `guide`, `fit`, `saved`, `compare`, `sources`, `sales`, and `about`. Legacy links such as `#fit` still work with the U.S. context; old test-page links redirect to About.

The timeline groups entries by approximate sorting decade and can be scoped using the country tabs. It displays each record's own date wording and opens the existing coat details. A sorting year is not an exact production date. Flag markers include selected period variants (such as U.S. star counts and Canadian, German, and Italian flags), but this is not an exhaustive historical flag guide. Timeline photographs are surviving-coat references, not verified photos of coats in wartime theatres. Country hero photographs provide period context and do not prove a catalog coat's exact pattern or combat use; their source and license records are in `docs/image-rights.csv`.

Browser storage is local to the origin. Switching from local files to a hosted site starts a separate storage area. File-URL storage behavior varies by browser, so the move from Quartermaster.html to index.html may also start a fresh area. Existing storage keys and coat IDs are unchanged. Saving failures display a notice.

## Sharing and validation

Run `npm ci`, `npm run build`, and `npm test` (Node.js 22 or newer). Publish the contents of `dist/` as the site root. The build includes `index.html`, `Militarywool.html`, `Quartermaster.html`, `CNAME`, `pages/`, `css/`, `js/`, `images/`, `sitemap.xml`, `robots.txt`, and `.nojekyll`. Internal docs and build dependencies stay out of the deployment artifact.

GitHub Pages publishes the root of `main` using the existing branch publishing configuration. The workflow in `.github/workflows/pages.yml` validates builds, tests, and generated files on pushes and pull requests; it does not change Pages settings or create a second deployment. Generated `index.html`, `pages/`, `sitemap.xml`, and `robots.txt` are kept in the repository so the existing Pages deployment includes them. Regenerate and commit these files whenever content changes; edit `templates/index.html`, not the generated homepage.

The sitemap includes the homepage, all country-scoped catalog/timeline/guide/sources/sales views, the shared About/fit/saved/compare views, and every garment ID from the catalog (currently 105 URLs, including 50 garments). Browser-local saved and comparison selections are never included in generated HTML. The old `Quartermaster.html` redirect is intentionally excluded and remains `noindex`; every canonical public page is indexable. Hash aliases and filter states are not separate sitemap URLs. No invented modification dates or priorities are emitted.

After deployment, verify that `/sitemap.xml` returns HTTP 200 with an XML content type, `/robots.txt` returns HTTP 200 and references the HTTPS sitemap, and a garment URL loads directly. Resubmit `https://militarywool.com/sitemap.xml` in Search Console. Crawl access and sitemap validity make pages eligible for indexing; search engines decide whether and when to index them.

The pre-launch checks cover JavaScript syntax, all country views and galleries in a simulated DOM, profile fit verdicts, unit conversion, local asset references, and the compatibility redirect. Country hero switching, attribution, and local image loading were checked in the browser; broader responsive layout checks remain outstanding.

The image folder is approximately 18 MB, including the eight country hero photographs. The hero images were recompressed and downscaled to a maximum dimension of 1600 pixels where needed. Source and license records are maintained in `docs/image-rights.csv`.




The ID-guide draft adds Marine and Army marking examples. Numeric Marine sizing is explained cautiously, without an unsupported modern conversion chart. The photo permissions inventory includes the four additional reference photographs; they are not cleared merely by crediting their sources.

## External photo references

Every coat detail includes “More photos & references.” The section gathers and deduplicates existing photo-credit pages and research sources, keeping the images hosted locally unchanged. It also offers clearly labeled, uncurated image and museum searches. External links open in a new tab. Historical source URLs are reused, not guaranteed to remain available or to contain additional photographs.

For an additional curated link, add an `externalReferences` array to the coat record in `js/catalog.js`. Each entry accepts `url`, `label`, `note`, and `relationship` (for example, `Related variant` or `Pattern reference`). Explain what differs when linking a related pattern. Only claim an exact pattern match after checking the source; external links do not authenticate the pictured garment.

Reference cards now reuse a local photograph credited to that source when possible. Otherwise they show a labeled catalog preview. Failed thumbnails try the remaining photos of the same coat, then show a branded reference-link tile if none load. A preview does not confirm that an external page is still available, and fallback images are not presented as photographs from that source.
