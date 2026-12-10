# MUCV Hauling Services website

Redesigned website for [MUCV Hauling Services](https://www.mucv-haulingservices.com/): rigging, crane lifting, hauling, crating, machine relocation and heavy equipment rental in Cavite, Philippines.

## What's here

- `index.html`: the whole site (one page, no build step). Sections: services, projects gallery, about, service areas, FAQ, quote form, contact.
- `img/`: logo, project photos and client logos (WebP/PNG).

Built-in SEO: meta description, Open Graph tags, canonical URL, and JSON-LD schema (`LocalBusiness` + `MovingCompany`, `FAQPage`).

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Before going live

- Confirm the main business address (the old site lists both Dasmariñas City and General Trias City) and update it in the page and the JSON-LD.
- Connect the quote form to a form service or backend; it currently only validates input.
- Replace photos with the original high-resolution files.
- Point `og:image` and `logo` URLs at the final domain.

## Hosting

Any static host works: Cloudflare Pages, GitHub Pages or Netlify. Upload the folder as-is.
