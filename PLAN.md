# MJ Dentistry: website plan

Static marketing website for **MJ Dentistry**, a pediatric and family dental clinic in Pallikaranai, Chennai,
led by a specialist pediatric dentist (pedodontist). Its main job is to get WhatsApp enquiries and calls.

## 1. Clinic facts (from the owner, Dec 2026)

| Item | Value |
|---|---|
| Name | MJ Dentistry, Pediatric and Family Dentistry |
| Tagline | Your Smile, Our Priority |
| Dentist | Dr. P. Kirupashree, M.D.S, Pediatric and Preventive Dentist, Reg. No. 31512 |
| Address | 25A, Palandi Amman Koil St, Pallikaranai, Chennai, Tamil Nadu 600100 |
| Phone / WhatsApp | +91 77083 22021 (confirm it is on WhatsApp) |
| Hours | Mon–Sat 10 AM–1 PM and 5–9 PM; Sunday by prior appointment |
| Opened | 14 June 2025 (grand-opening poster) |
| Google | 5.0★ (confirm the review count) |
| Brand colours | Navy `#062a63`, teal `#0b93aa` (from the logo) |
| Photos | `site/assets/img/` (converted from the owner's HEIC/PNG files to WebP) |
| Treatments | 11 categories, based on the Apollo Dental treatment list |

## 2. What the top clinic websites do

| Site | Market | What to borrow |
|---|---|---|
| Clove Dental (clovedental.in) | India chain | "Book appointment" always visible, treatment cards with plain-language explanations, trust numbers (patients treated, dentists) |
| Apollo White Dental | India premium | Clean clinical look, specialist profiles with qualifications, treatment-by-concern navigation ("I have tooth pain") |
| Sabka Dentist | India value | Clear prices ("starting from ₹…"), local-language support, phone and WhatsApp in the header |
| Tend (hellotend.com) | US premium | Calm, design-led hero, short benefit statements, a strong photo of the space, very little text |
| Aspen Dental | US chain | Offer banners for new patients, "what to expect on your first visit", FAQ |
| US paediatric practices (e.g. Kids Dental Kare style) | US kids | Bright, friendly design, a "first visit for your child" guide, separate section for parents, cartoon or illustrated touches |

Common patterns across the best ones:
1. One clear action above the fold: **WhatsApp us / Call / Book**.
2. Trust shown early: rating, years, number of patients, real doctor photos.
3. Services organised by **patient problem**, not only by clinical name.
4. Doctor profiles with photo, degree, registration number, specialty.
5. Real clinic photos (reception, chair, equipment), not stock images.
6. Map, hours and address on every page footer.
7. Short FAQ (pain, cost, insurance, children).

## 3. Site structure (single page plus optional detail pages)

Phase 1 is a **single long page** (fast, easy to host, enough for a local clinic):

1. Header: logo, menu, Call button, WhatsApp button
2. Hero: headline, sub-line, WhatsApp CTA, rating badge, clinic photo
3. Trust bar: 4.8★ Google, open 7 days 9–10, in-house kids' dentist, digital X-ray
4. Services: General, Root canal, Implants, Braces / aligners, Cosmetic (whitening, veneers), Crowns and bridges, Extraction and wisdom teeth, Gum care, Dentures, **Kids' dentistry**
5. Kids' dentistry highlight: pedodontist, first-visit guide, fluoride, sealants, habit counselling
6. Our dentists: photo cards (owner to supply names, degrees, registration numbers)
7. Why choose us: painless, transparent pricing, explained step by step, sterilisation
8. Clinic gallery: owner photos
9. Patient reviews: from Google, with a link to all reviews
10. FAQ
11. Visit us: map, address, hours, directions button
12. Enquiry form that opens WhatsApp with the message filled in
13. Footer: contact, hours, privacy note
14. Floating WhatsApp button on every screen

Phase 2 (optional): one page per treatment for search ranking ("root canal Nerkundram",
"kids dentist Valasaravakkam / Koyambedu / Vadapalani"), Tamil language version, blog.

## 4. WhatsApp enquiry

- Floating green button, bottom right, always visible.
- Link format: `https://wa.me/919962466160?text=<pre-filled message>`.
- The enquiry form has no backend: it builds the message (name, concern, preferred time,
  for child or adult) and opens WhatsApp. No data is stored on the website, so no database
  and no privacy risk from the site itself.
- Header and hero also have WhatsApp buttons; mobile shows a sticky bottom bar
  with **Call** and **WhatsApp**.

## 5. Technical approach

- Plain HTML + CSS + a little JavaScript. No framework needed; loads fast on mobile data.
- Hosting: GitHub Pages or Netlify (free), custom domain (e.g. `mjdentalclinic.in`, to buy).
- SEO: `Dentist` schema (JSON-LD) with address, hours, phone, rating; Google Business Profile
  linked to the site; page titles with "Nerkundram, Chennai".
- Images: owner photos converted to WebP, lazy-loaded.
- Accessibility: good colour contrast, alt text, large tap targets.
- No analytics or tracking scripts (house rule). Google Maps embed is the only third-party content.
- Languages: English first, built so a Tamil version can be added.

## 6. What I need from the owner

1. A vector version of the logo (SVG or PDF) if one exists. The site uses a transparent cut-out of the supplied PNG (`site/assets/logo.webp`).
2. A professional photo of Dr. Kirupashree, plus a short bio: college and years of experience. (Languages confirmed: English and Tamil.)
3. Three Google reviews to quote, and the correct review count ("5,016" looks like "5.0 · 16").
4. Confirm the treatment list: remove anything the clinic does not offer (for example All-on-4 implants,
   jaw surgery, laser gum therapy), or note which treatments are done by visiting specialists.
5. Confirm the WhatsApp number, and the domain name you'd like.
6. Optional: photos of children being treated (with parents' written consent), a kids' play area, and the team.

## 7. Timeline

| Step | Time |
|---|---|
| Choose mockup and send content | Owner |
| Build full site with real photos and names | 1–2 days |
| Review and changes | 1 day |
| Domain, hosting, Google Business link | half a day |

## 8. Mockups

Open `index.html` to compare all three:

| # | File | Direction | Best if… |
|---|---|---|---|
| 1 | `mockups/1-clinical-calm.html` | Premium and calm: white, teal, serif headings (Tend / Apollo White feel) | You want to look high-end and specialist |
| 2 | `mockups/2-family-kids.html` | Warm and playful: coral, sunshine yellow, rounded shapes (US kids-practice feel) | The kids' dentist is the main draw |
| 3 | `mockups/3-local-trust.html` | Information-rich, conversion-first: navy and green, prices, offers (Clove / Sabka feel) | You want the most enquiries from local search |

Photos and doctor names in the mockups are placeholders. Reviews are quoted from the public Google listing.
