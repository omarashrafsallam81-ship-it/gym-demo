# حديد — gym landing page (demo)

A fictional gym in Al Yasmin, Riyadh, built as a work sample: Arabic RTL with an English
switch, mobile first, plain HTML/CSS/JS, no build step, no frameworks.

Live: https://omarashrafsallam81-ship-it.github.io/gym-demo/

## What is on the page

- **Hero** — full-bleed training photograph, the headline "الحديد / لا يكذب" set very large,
  one supporting line, two buttons (free trial on WhatsApp, jump to plans), and three figures
  under a hairline.
- **Diagonal band** — the free-trial offer, cut on a slant in the accent colour.
- **Numbers** — 1,840 members, 420 sqm, 38 classes a week, founded 2018, set oversized.
- **الباقات** — four memberships side by side (399 / 1,050 / 1,890 / 3,290 SAR). Choosing one
  fills the fixed bar at the bottom and builds the WhatsApp message with the plan name and price.
- **الحصص** — a seven-day timetable, two classes a day, 12 members per class.
- **المدربون** — four coaches with their certifications.
- **من الصالة** — a three-photo gallery.
- **كلام المشتركين** — two member quotes.
- **المكان والمواعيد** — hours with today's row marked and a live open/closed line computed in
  Cairo time, address, phone, WhatsApp, first-visit and freezing notes, and an OpenStreetMap embed.
- **Footer** — address, phone, hours, social, and the design credit.
- **EN switch** in the top bar flips the whole page to English, including the join bar, then back.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | all the content and markup |
| `styles.css` | the whole design; colours and spacing are CSS variables at the top |
| `app.js` | WhatsApp links, the plan picker and join bar, the open-now line, the AR/EN dictionary |
| `fonts/` | IBM Plex Sans Arabic, self-hosted woff2, Arabic + Latin subsets |
| `img/` | photographs |

## What to change per client

1. **WhatsApp number** — `966500000000` appears in `index.html` (top bar, hero, diagonal band,
   contact, footer) and once in `app.js` (`var WA`). Replace every one.
2. **Phone number** — `011 000 0000` and `tel:+966110000000` in the contact block and footer.
3. **Name** — `حديد` in the `<title>`, the meta description, the top bar, the footer, and as the
   `'حديد'` key in the English dictionary in `app.js`.
4. **Plans** — one `<article class="plan">` per membership: `data-plan` and `data-price` are what
   go into the WhatsApp message, `.plan__price` is what is shown, `.plan__what` is the one-line
   description. Add or remove cards freely; they scroll sideways on a phone.
5. **Timetable** — one `.tt__day` block per day, each with a `<b>` day name and a list of
   `class + time` spans.
6. **Coaches** — one `.coach` block per person: photo, name, certification, speciality.
7. **Hours** — the `HOURS` object in `app.js` (24-hour values, keyed 0 = Sunday … 6 = Saturday)
   and the matching rows in `index.html`.
8. **Location** — the `bbox` and `marker` in the map iframe and the coordinates in the Google Maps
   link, both in `index.html`.
9. **Photos** — replace files in `img/` keeping the same names (`i-hero.jpg` is the hero,
   `t1`–`t4` are the coaches, `g1`–`g3` the gallery).
10. **English** — `app.js` holds one dictionary, Arabic string to English string. Any Arabic text
    you change in `index.html` needs its entry updated there too, otherwise the switch leaves that
    line in Arabic. The lookup ignores punctuation and spacing, so small punctuation edits are safe.

## Photos and fonts

All photographs are from Pexels (free to use, no attribution required). Fonts are IBM Plex Sans
Arabic from Google Fonts, self-hosted so the page needs no third-party request.
