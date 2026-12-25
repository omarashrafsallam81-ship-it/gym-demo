# حديد — gym landing page (demo)

A fictional gym in Zagazig, built as a work sample: Arabic RTL, mobile first, plain
HTML/CSS/JS, no build step, no frameworks.

Live: https://omarashrafsallam81-ship-it.github.io/gym-demo/

## What is on the page

- **Hero** — full-screen photograph of the training floor, headline, one button to the plans.
- **الباقات** — four plans set as oversized numerals with a one-line description each.
  Picking a plan highlights it and opens a bar at the bottom with the plan written out;
  the button there opens WhatsApp with that plan in the message.
- **الصالة الحرة** — full-bleed photograph with a caption bar over it.
- **جدول الحصص** — the week as a printed programme: every day is listed with its classes,
  time and coach, day names set sideways in the margin.
- **Pull quote** — one line of type, no image.
- **المدربين** — a strip of portraits that runs off the right edge, each with its caption over the photo.
- **من الجيم** — photographs full-bleed with captions, and a two-up pair.
- **المكان والمواعيد** — opening hours with today's row marked and a live "open now" line in
  Cairo time, an OpenStreetMap embed with a directions link, phone and WhatsApp, and two notes
  (first visit, freezing a membership).

## Files

| File | What it holds |
| --- | --- |
| `index.html` | all the content and markup |
| `styles.css` | the whole design (colours are CSS variables at the top) |
| `app.js` | WhatsApp links, the plan picker and bottom bar, the open-now line |
| `fonts/` | Alexandria (display and numerals) and IBM Plex Sans Arabic (body), self-hosted woff2, Arabic + Latin subsets |
| `img/` | photographs |

## What to change per client

1. **WhatsApp number** — `201000000000` appears in `index.html` (header CTA target, hero button,
   contact block, footer, the join bar's fallback href) and once in `app.js` (`var WA`).
2. **Phone number** — `010 0000 0000` and `tel:+201000000000` in the contact block and footer.
3. **Name and title** — `حديد`, the `<title>`, the meta description, the hero headline.
4. **Plans** — one `<li class="plan">` per plan. `data-plan` and `data-price` are what go into the
   WhatsApp message; the big numeral and the small line are plain text inside the item.
5. **Timetable** — one `<div class="tt__day">` per day, each with its `<span class="tt__label">`
   and its rows (time, class, coach).
6. **Coaches** — one `<li class="coach">` per trainer: photo, name, specialty.
7. **Hours** — the `HOURS` object in `app.js` (24h values, keyed 0 = Sunday … 6 = Saturday) and the
   matching rows in the hours list in `index.html`.
8. **Location** — the `bbox` and `marker` in the map iframe, and the coordinates in the
   Google Maps link, both in `index.html`.
9. **Notes** — the `.notes` block near the bottom (first visit, freezing).
10. **Photos** — drop replacements in `img/` with the same file names.

## Photos

All photos are from Pexels (free to use, no attribution required).
