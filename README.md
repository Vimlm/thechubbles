# THE CHUBBLES — Landing Page

Round. Cute. Made by You.

Static landing page (HTML + CSS + JS, no build step) for THE CHUBBLES DIY crochet & amigurumi kits. Currently in the **Coming Soon** phase: purchases are disabled and visitors can join the waitlist.

## Structure

```
index.html        home page (all sections, both collections)
<slug>/index.html one page per character (e.g. leo-the-lion/), served at /leo-the-lion/
styles.css        styles
script.js         menu, modal, forms (see CONFIG at the top)
assets/img/       images (placeholders cut from the concept art)
assets/img/kits/  per-character images used by the cards and character pages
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

1. Add the image to `assets/img/kits/` (use a new file name: `/assets` is cached as immutable).
2. Copy one `<article class="product">` block in `#shop` (Starter Collection) or `#safari` (Little Safari Collection) and change image, name, text, link and `--tone`.
3. Copy one character folder (e.g. `leo-the-lion/`), rename it to the new slug and update its texts, image and meta tags.
4. Add the new card to the "Meet the Rest of the Family" list of the other pages and the URL to `sitemap.xml`.
