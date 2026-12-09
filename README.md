# Khader Basha Catering – Website

Static HTML, CSS and vanilla JavaScript site. No build step, no dependencies. Works directly on GitHub Pages.

## Pages
index, about, menu, catering, contact, privacy-policy, terms, shipping (+ robots.txt, sitemap.xml)

## Deploy on GitHub Pages
1. Upload the contents of this folder to the repository root (replace old files).
2. Settings > Pages > Deploy from branch > `main` / root.
3. Site opens at https://rabiyulfahimhasim786.github.io/khaderbashacatering/

## Custom domain
Canonical URLs, sitemap, robots.txt and social previews currently use the GitHub Pages address above. If you connect a custom domain, replace that base URL in every `.html` file, `sitemap.xml` and `robots.txt` (search and replace `https://rabiyulfahimhasim786.github.io/khaderbashacatering/`).

## Things to edit
- **Phone/WhatsApp number:** search `919841998748` in the html files and `assets/js/script.js`.
- **Menu prices:** edit the numbers in `menu.html`. Order buttons update themselves.
- **Photos:** see `PHOTOS-TODO.md`. Keep the same filenames and they appear everywhere.
- **Open items for the owner:** see `BUSINESS-CONFIRMATIONS.md`.

## How ordering and forms work
Order buttons and both enquiry forms open WhatsApp with a pre-written message. Nothing is sent until the customer presses Send in WhatsApp, and the site only says WhatsApp is opening, never "sent". There is no backend.
