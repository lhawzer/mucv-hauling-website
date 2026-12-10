# MUCV Hauling Services website

Redesigned website for [MUCV Hauling Services](https://www.mucv-haulingservices.com/): rigging, crane lifting, hauling, crating, machine relocation and heavy equipment rental in Cavite, Philippines.

## What's here

- `index.html`: the whole site (one page, no build step). Sections: services, projects gallery, about, service areas, FAQ, quote form, contact.
- `img/`: logo, project photos and client logos (WebP/PNG).

Built-in SEO: meta description, Open Graph tags, canonical URL, and JSON-LD schema (`LocalBusiness` + `MovingCompany`, `FAQPage`).

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Before going live

- Quote form: requests are emailed through FormSubmit (formsubmit.co) to mel.mucv@gmail.com. The first live request sends a one-time activation email to that inbox; click the link in it. To change the inbox, edit `TO` near `/* quote form */` in index.html. On any other host the form runs in preview mode and sends nothing.
- Replace photos with the original high-resolution files.
- Point `og:image` and `logo` URLs at the final domain.

## Hosting

Any static host works: Cloudflare Pages, GitHub Pages or Netlify. Upload the folder as-is.
