# WebNexa Studio

A responsive, single-page website for WebNexa Studio. It uses plain HTML, CSS and JavaScript so it can be hosted as a static site without a build step or application server.

## Run locally

Open index.html directly, or serve the folder from a local static server. For example, with Python installed:

    python -m http.server 8000

Then open http://localhost:8000.

## Production

The GitHub Pages workflow in .github/workflows/pages.yml deploys the project root when changes are pushed to the main branch. In the GitHub repository settings, set Pages to use GitHub Actions as its publishing source. The site has no build command.

The project can also be uploaded to a static host such as Cloudflare Pages or Netlify, using the project root as the publish directory.

The supplied hero reference and logo live in `assets/`. The hero uses `assets/webnexa-hero-clean.png`, a lossless cleaned version of the supplied 1280×720 reference with the five baked-in service badges removed so the animated HTML badges are the only copies. The image stays close to its source size on desktop and scales proportionally on smaller screens.

## Updating business details

Edit site-config.js to change the brand details, social profile URLs, WhatsApp number, email address, portfolio URL or enquiry messages. The social, email and WhatsApp links in the page are initialized from this file.

Update the visible usernames and contact labels in index.html if a profile name changes. Check that the link and displayed name agree.

## Updating packages and content

Service descriptions, prices and package inclusions are in index.html. The package enquiry details and message templates are in site-config.js. Update both together when an offer changes. The site currently presents the Professional Website and Premium 3D Website packages.

## Portfolio

The live demonstration URL is configured in site-config.js. The Portfolio section uses a branded static preview so the demo's separate project branding does not appear in the page; its Explore Live Demo button opens the configured demonstration in a new tab.

## Contact

General WhatsApp buttons use the prefilled message in site-config.js. Pricing buttons open a package-aware enquiry dialog with the email and WhatsApp drafts for the selected package. Social profile links open in a new tab with noopener noreferrer; email links open the visitor's configured email application.
