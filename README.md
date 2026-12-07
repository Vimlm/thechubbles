# THE CHUBBLES — Landing Page

Round. Cute. Made by You.

Static landing page (HTML + CSS + JS, no build step) for THE CHUBBLES DIY crochet & amigurumi kits. Currently in the **Coming Soon** phase: purchases are disabled and visitors can join the waitlist.

## Structure

```
index.html        page content (all sections)
styles.css        styles
script.js         menu, modal, forms (see CONFIG at the top)
assets/img/       images (placeholders cut from the concept art)
favicon.svg
robots.txt, sitemap.xml
vercel.json       cache and security headers
```

## Deploy on Vercel

Import the GitHub repository in Vercel. Framework preset: **Other**. No build command, output directory = root.

## Pending before launch

- **Forms:** set `FORM_ENDPOINT` in `script.js`. While it is empty, submissions show a success message but are not stored.
- **Domain:** replace `https://thechubbles.com/` in `index.html`, `robots.txt` and `sitemap.xml` with the real domain.
- **Photos:** replace the placeholders in `assets/img/` with real product photos (same file names).
- **Prices / store:** replace "Price coming soon" and set `STORE_OPEN = true` in `script.js` when the e-commerce is connected.
- **Links:** policy pages, social profiles and contact e-mail (`data-soon` links in the footer).

## Adding a new character

Copy one `<article class="product">` block in the `#shop` section, change the image, name, text and background tone (`--tone`).
