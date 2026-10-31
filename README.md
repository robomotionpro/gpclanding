# Insurance Pricing Platform: landing page

A single-page site: `index.html` at the root, with its fonts and images under `assets/`. No build step and no external requests (the font is self-hosted).

* Preview locally: `python3 -m http.server 8080` and open <http://localhost:8080>
* Publish: GitHub Pages (Settings → Pages → deploy from the `main` branch, `/ (root)`), or drop the folder on any static host.
* The screenshots are captures of the running application; the calculator reproduces the demo Workmen's Compensation tariff (sample rates only).

## Changelog

`releases.html` and the "latest release" banner and footer on the home page are all drawn from one file, `assets/releases.js`. To publish a version, add an entry at the top (below the `unreleased` one), move finished items out of `unreleased`, and commit. The file's header comment explains the fields. Keep the version in step with the application's own version.
