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

1. Add the image to `assets/img/kits/` as `<name>-toy-hd.webp` (800×800, transparent background) plus `<name>-toy-hd.jpg` (same image on the character's tone color, used for og:image). Use a new file name when replacing an image: `/assets` is cached as immutable.
2. Home (`index.html`):
   - add a link to the hero lineup (`<nav class="family">`);
   - copy one `<article class="kit">` block into `#shop` (Starter Collection) or `#safari` (Little Safari Collection) and change image, name, text, links, `data-notify` and the `--tone` color of the disc.
3. Copy one character folder (e.g. `leo-the-lion/`), rename it to the new slug and update texts, images, meta tags and JSON-LD. The kit box picture (`.char-package`) is optional.
4. Add the new character to the "Meet the rest of the family" list (`<nav class="relatives">`) of the other pages and its URL to `sitemap.xml`.

## Design notes

- Brand kit: cream `#FFF9F0`, chocolate brown `#6B3A1E`, hot pink `#FF2D8B` (buttons use `#D81B72` for contrast), sky `#36C5FF`, yellow `#FFD332`; Fredoka for headings, Atkinson Hyperlegible Next for text.
- Characters always sit on a round disc (`.disc`) in their tone color: no cards.
- The pink yarn strand (`.yarn` in the hero, the line in "How it works", the bow in the waitlist) is the one signature element: don't repeat it elsewhere.
