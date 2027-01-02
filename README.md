# Global Mix

The public site is [www.globalmix.network](https://www.globalmix.network/). Keep the main page for each person or business at the root of main. A folder change should never require reprinting a QR code for a landing page.

## Adding a site

1. Choose a lowercase slug such as `cristhian-gassmann`. Add `<slug>.html` at the root. Keep existing spellings and aliases.
2. Store images in `images/<slug>/`. Put additional pages under `<slug>/`, downloads in `downloads/<slug>/` and dedicated code in `css/<slug>/` and `js/<slug>/`. Use root-relative paths from subpages.
3. Keep shared icons, CNAME and .nojekyll at the root. Preserve the established Julio, Say Less and Casa Campo design archives. Avoid changing external media URLs when moving local files.
4. Stage changes and run `node scripts/check-links.js`. It checks tracked HTML and CSS, local fragments, extensionless pages and the Cristhian gallery. Bare # controls are counted separately. Review them manually, especially social, privacy and purchase links. Test remote media, external sites, JS navigation and forms in a browser.
5. Check the short URL and the original .html link after deployment. Direct links to moved asset files need updating wherever shared outside the repo.

## Travel

Run `npm ci` before building locally. The scheduled workflow uses build.js and trip-template.html to generate travel/<region>/<trip>/index.html from Notion. Edit the source or template to avoid losing changes on regeneration. Keep credentials in Actions secrets.

## Inquiry routing

| Pages | Delivery and checks |
| --- | --- |
| travelantarctic | Google Apps Script. Test row confirmed in Antarctic Leads. The opaque browser response alone cannot verify delivery. |
| faena, azulik, casakristal, villashunanhill | Google Apps Script. Live tests showed errors and no matching rows. Check deployments and bound sheets. Email fallback provided. |
| kristaljungle | Live page reported success without a matching row. Require a readable HTTP response and offer email while investigating. |
| reservas | Fran Driver Apps Script. Destination unverified. |
| travel, casacampo/suites, casacampo/gastronomy | Email drafts. Visitors must send them. No spreadsheet write. |
| arcehospitality, arcehospitality/apply | Email request and resume fallback. Application endpoint is empty. |
| ecmultimarcas, marianelapesoa | WhatsApp handoff. |
| miamixtravel | WhatsApp wizard. The separate contact form only displays an alert. |
| aeropuertofederal, guion, seriecg | Simulation or local confirmation only. No lead capture. |

For an approved test, use a unique synthetic label and verify one matching row in the intended sheet. Do not publish customer data, private sheet links or credentials here. An HTTP success code alone does not prove a row was saved.
