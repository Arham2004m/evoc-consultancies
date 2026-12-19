# EVOC Consultancies website

One-page marketing site for a gym consultancy, built with Next.js (App Router) and TypeScript.

## Run it

Needs Node 22.18 or newer.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build && npm start
npm test && npm run typecheck
```

## Change the content

All text and contact details are in `content/site.ts`.

## Before going live

- [ ] Add phone, email and WhatsApp number (`site.contact`). Empty values stay hidden.
- [ ] Replace the sections marked DRAFT with the final copy.
- [ ] **Replace the invented `testimonials` and `reviews` in `content/site.ts` with real, permitted ones**, then set `sample: false` on each. Or empty both lists: the sections and their menu links disappear.
- [ ] Replace `app/opengraph-image.jpg` (the link preview, a screenshot of the hero) if the hero changes.
- [ ] Confirm the member counts, and that you may show the gym brands and people in the photos.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the live address before building (in `.env.local`, or in the host's settings). Without it, link previews and the sitemap point to localhost.
- [ ] Connect the enquiry form, and publish a privacy notice before it collects anything.

## Connect the enquiry form

Set `NEXT_PUBLIC_LEAD_ENDPOINT` to a URL that accepts a JSON `POST`, then rebuild.
Until then, the form validates input and tells visitors the enquiry was not sent.
The receiving server must validate the data again and limit repeated requests.
To add a field, update `Lead` in `lib/lead.ts` and `fields` in `components/ContactForm.tsx`.

## Test preview on GitHub Pages

`npm run build:preview` writes a static copy to `out/`, which is published from the `gh-pages` branch.
It is hidden from search engines and serves full-size images, so judge speed on the normal build.

## Layout

| Folder | Holds |
|---|---|
| `app/` | Page, metadata, sitemap, robots, global styles |
| `components/` | One component and stylesheet per section |
| `content/` | Text and contact details |
| `lib/` | Form validation and submission, with tests |
| `assets/` | Photos (resized, location data removed). `gym-interior-stock.jpg` and `clients/` are from Unsplash. `evoc-logo.png` and `evoc-wordmark.png` are the original logo files |
