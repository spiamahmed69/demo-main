# SP Siam Ahmed — All Websites

A directory of every website built by SP Siam Ahmed, Full Stack Web Developer
and CEO of Nlith Agency. One hub, 66 links, with live search and group filters.

## Deployment target (not yet deployed)

**https://spsiamahmed.github.io/main/** — GitHub Pages site of the repo
`Spsiamahmed/main`. This folder is local only; it has NOT been uploaded or
deployed anywhere.

## IMPORTANT — Google Search Console verification

**No `google-site-verification` meta tag is present in this site, on purpose.**
The property `https://spsiamahmed.github.io/main/` belongs to a different
GitHub account (`Spsiamahmed`, not `spiamahmed69`) and uses a different
verification code than the shared `spiamahmed69` code used by the 30 project
sites. Do NOT copy the shared code `HESccmGz8hg_dftwj8ynqnFY2fNZpJ9VfKGwo3sAfIE`
onto these pages — it belongs to a different property and would not verify.

To verify later: add the property in Search Console under the account that
owns `spsiamahmed.github.io`, take the code it issues for this property, and
add that code's `<meta name="google-site-verification">` tag to the 5
indexable pages (index, features, how-to, faq, developer) before submitting
the sitemap.

## Contents

- `index.html` — the hub: hero, live search, group filters, all 66 website cards
- `features.html` — what the directory does
- `how-to.html` — how to use the directory
- `faq.html` — frequently asked questions (FAQPage JSON-LD)
- `developer.html` — honest bio of SP Siam Ahmed (Person JSON-LD)
- `404.html` — not-found page (noindex)
- `css/style.css`, `css/responsive.css` — styles (320px–1920px, no horizontal overflow)
- `js/app.js` — search, filters, result count, mobile nav, footer year
- `js/modules/sites.js` — single source of truth: all 66 links with group + verified flag
- `favicon.svg`, `manifest.json`, `robots.txt`, `sitemap.xml` (5 indexable pages)

## The 66 links

| Group | Count |
| --- | --- |
| SP Siam Ahmed Projects (30) | 31 links (30 projects + central portfolio) |
| Main Websites | 10 |
| Shops & TopUp | 13 |
| Tools & More | 7 |
| Portfolio & Agency | 5 |
| **Total** | **66** |

## Honesty note

Only the 30 SP Siam Ahmed Projects carry a “Verified live” badge — they were
checked live on 30 November 2026. Every other link is listed from the owner's
records and is NOT claimed as verified. The hub says this on the page itself.

## Stack

HTML5 + CSS3 + Vanilla JavaScript (ES6+) only. No framework, no build step,
no external network dependency, no tracking.

## How the cards are generated

`index.html` carries static cards (good for search engines and no-JS readers).
They are generated from `js/modules/sites.js` by the one-off script
`/tmp/gen-hub.mjs` — re-run it after editing the data file, then verify with
`node --check js/app.js js/modules/sites.js`.

## SEO

Per-page unique title, meta description, canonical, Open Graph, Twitter Card
and JSON-LD (WebSite + Person + Organization + BreadcrumbList; FAQPage on
faq.html). Canonical base: `https://spsiamahmed.github.io/main/`. No keyword
stuffing, no hidden text, no fake reviews or ratings.

## Credits

Developed by SP Siam Ahmed — Full Stack Web Developer, CEO Nlith Agency.
Project by Nlith Agency — https://nlith-agency.netlify.app/
