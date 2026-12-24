# WebNexa Studio

A responsive, single-page website for WebNexa Studio. It uses plain HTML, CSS and JavaScript so it can be hosted as a static site without a build step or application server.

## Run locally

Open index.html directly, or serve the folder from a local static server. For example, with Python installed:

    python -m http.server 8000

Then open http://localhost:8000.

## Production

The GitHub Pages workflow in .github/workflows/pages.yml deploys the project root when changes are pushed to the main branch. In the GitHub repository settings, set Pages to use GitHub Actions as its publishing source. The site has no build command.

The project can also be uploaded to a static host such as Cloudflare Pages or Netlify, using the project root as the publish directory.

The supplied hero reference and logo live in assets/. Keep those paths intact when deploying.

## Updating business details

Edit site-config.js to change the brand details, social profile URLs, WhatsApp number, email address, portfolio URL or enquiry messages. The social, email and WhatsApp links in the page are initialized from this file.

Update the visible usernames and contact labels in index.html if a profile name changes. Check that the link and displayed name agree.

## Updating packages and content

Service descriptions, prices, package inclusions and the privacy policy are in index.html and privacy.html. Update both the price and package details together when the offer changes. The site currently presents the Professional Website and Premium 3D Website packages.

## Portfolio

The portfolio project is configured in site-config.js. The matching project preview and label are in the Portfolio section in index.html. The iframe loads the actual live demo when a visitor reaches that section; the adjacent button opens the project in a new tab.

## Contact

WhatsApp buttons use the three prefilled messages in site-config.js. Social profile links open in a new tab with noopener noreferrer; email links open the visitor's configured email application.
