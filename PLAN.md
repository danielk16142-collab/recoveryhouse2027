# Recovery House Medellín — 2027 website plan (DRAFT for approval)

Built with the Premium Site Kit (Astro + GSAP + Lenis), released to the **existing** Wix site
(recoveryhouseinmedellin.com) through Wix's "Go Headless" migration. Nothing changes on the live
site until the preview is approved.

---

## 1. Concept

**"Where healing takes flight."** A quiet-luxury residence, not a clinic: white space, soft
teal-mist light, slow motion, and the logo's **hummingbird** as the guiding thread. In Colombian
culture the hummingbird stands for healing, resilience and renewal, so it's the natural
signature for a recovery house.

**Personality:** luxurious · peaceful · trustworthy. **Not:** clinical.

**From the brand concept (brand/logo/brand-concept.pdf):** the hummingbird stands for joy, healing
and adaptability, and it is **drawn from a heart**, the "centro vital". The slogan is **"Un espacio con
amor"** (EN *"A space made with love"*, FR *"Un lieu empreint d'amour"*). The concept also uses
large, faded hummingbird outlines in pale teal as background decoration; we use that as a recurring
motif.

**Signature element: from heart to hummingbird.** In the hero entrance, a single teal line draws a
**heart that turns into the hummingbird** (the logo's own construction). A thin teal "flight line"
then travels down the page through the recovery journey (arrival → surgery day → recovery → going
home), with the bird resting at each step.

## 2. What we take from the references

| Reference | Takeaways |
|---|---|
| **Grand Hotel Vesuvio** | Logo centred in the header with links split left/right; a permanent **"Book" tab top-right**; thin, elegant serif capitals with **one handwritten script word** ("L'arte dell'*accoglienza*"); soft colour-block sections in a dusty tint; asymmetric photo collages at different sizes; very airy spacing. |
| **Casa Momo** (animations) | an intro where the name splits apart while the hero photo grows from a small rounded card to full screen; big statement paragraphs whose words brighten one by one as you scroll; arch-topped photos that grow into full-width images; 2-column cards with small icon specs (m², guests); a portrait "Hi, I'm…" section; floating cut-out objects drifting around a line of text ("Feel at home. Beautifully."); letters that roll on hover in the menu; a giant brand-name marquee in the footer; Lenis smooth scrolling. |
| **Hotel du Tasso** | Headlines mixing capitals with a script word in the middle ("WHERE *time* STOPS", "REFINED *alfresco* DINING"); an outlined "Book now" button; small floating photos around large type; slow, calm reveals; a short poetic tagline ("A poetic sense of place"). |

The script-word idea fits Recovery House especially well because **your logo is already a script**.
The script accents will echo the logo: "Your *recovery*, our care".

## 3. Palette: the logo colours only (client rule)

The reference sites guide style, layout and animation only. **No colour is taken from them.** The palette is the logo's teal and indigo, plus white and light tints of the two brand colours.

| Role | Colour | Use |
|---|---|---|
| Brand indigo | `#3E4987` (logo script) | headlines, primary buttons, dark sections |
| Brand teal | `#00BCBF` (hummingbird) | the hummingbird, hairlines, script words, icons, hover states. **Not for small text:** teal on white is about 2.3:1 contrast, below accessibility minimums |
| White | `#FFFFFF` | main background |
| Teal mist | very light tint of the teal, about `#EEF7F7` | Vesuvio-style colour-block sections (packages, journey) |

Mostly white, with one or two indigo sections (packages highlight, footer). Teal stays an accent,
never a big fill, which keeps it luxurious instead of "medical".

## 4. Typography: matched to the logo

The logo uses **Ruthligos** (brush-signature script, "Recovery House") and **Poppins Light**
(widely tracked geometric sans, "MEDELLÍN"). The site echoes both:

- **Body, labels, buttons: Poppins Light/Regular**, the logo's own sans. Small labels and buttons are tracked out like "M E D E L L Í N".
- **Script accent words:** *Mrs Saint Delafield*, a free brush-signature script very close to Ruthligos. **Client owns Ruthligos** (bought with the logo), so we use Ruthligos itself once the font file is supplied (the licence must allow web embedding); Mrs Saint Delafield is the fallback until then. One word per headline only.
- **Luxury display serif: Italiana (client choice, option B)** for headlines, package names and big statements. Because Italiana's numbers are old-style figures, **prices and other figures use Poppins** (clear lining numbers, tracked like the logo). Options that were shown, in `brand/font-options.png`:
  - **A · Antic Didone** (recommended): thin, high-contrast Didone, like Grand Hotel Vesuvio; calm and elegant, with very clear price numbers.
  - **B · Italiana**: the most delicate and fashion-like, but its numbers use old-style figures (less clear for prices).
  - **C · Gilda Display**: slightly stronger and more classic.
- The type scale is generated with `type_scale.py` and checked in FR and ES with `check_type.mjs`. Script descenders get extra space so they never touch the text below.

## 5. Languages

English (main, at `/`), French (`/fr/`), Spanish (`/es/`). The language switcher lands on the same
page, with hreflang tags. Prices and package names appear in all three languages.
*Who reviews the FR/ES copy?* (open question)

## 6. Sitemap (per language)

| Page | Purpose |
|---|---|
| **Home** | the overview, with packages visible from the first screen |
| **Packages** (`/packages`) | ★ the most important page: both packages, what's included, prices, transport rules, wellness add-ons, "Reserve on WhatsApp" |
| **The House** (`/the-house`) | El Poblado residence: rooms, gardens, terraces, dining, location, clinics nearby |
| **Care & Services** (`/care`) | 24/7 nursing, nutrition, laundry, transportation |
| **Wellness** (`/wellness`) | hyperbaric chamber + IV serums, **no prices shown** (special pricing given on request): "Ask for our special price on WhatsApp". Ready for the future wellness package |
| **Reviews** (`/reviews`) | Google reviews, with a link to your Google profile |
| **FAQ** (`/faq`) | prices, what to bring, how long to stay, payment, clinics nearby |
| **Blog** (`/blog`, `/post/...`) | your existing Wix blog posts, same URLs kept for SEO |
| **Contact** (`/contact`) | WhatsApp, email, "El Poblado, Medellín" only. **No street address and no map pin, for guests' security.** No form |
| **Legal** | **Same as today:** your current Policies & Conditions page carried over unchanged (translated to FR/ES) |

**Dropped:** the Laureles location, the contact form, Wix Chat, the hero video.

## 7. Navigation and the path to WhatsApp

- **Header:** logo centred, links split either side (*Packages · The House · Care* | *Wellness · Reviews · Blog*), language switcher, and a permanent **"Reserve" tab top-right** that opens WhatsApp (Vesuvio's booking tab).
- **Packages is always one click away:** first menu item, a hero button, a strip right under the hero, and a button at the end of every page.
- **Mobile:** a sticky bottom bar with **Packages · WhatsApp** on every page.
- **WhatsApp opens with the message already written,** in the visitor's language and naming the package they clicked. For example: *"Hi! I'm interested in the 20+ days package. My surgery date is: … Clinic: … Number of nights: …"*. People arrive on WhatsApp already informed, as you asked.
- **No stay planner or price selector** (client decision): packages show their prices and inclusions clearly, and each package has its own WhatsApp button with a prefilled message naming that package.

## 8. Section plan

**Home**
1. **Hero** (new, Casa Momo-style intro): the line draws the heart, which becomes the hummingbird. Then "RECOVERY" and "HOUSE" split apart as a rounded photo card grows from the centre into a full-screen slideshow (slow crossfade + Ken Burns, 01/05 counter), replacing the video. The headline reads "RECOVER IN *peace*" with "Post-operative recovery house in El Poblado, Medellín" underneath. Buttons: *See packages* · *WhatsApp*. Photos: the terrace with a patient, the garden, the lounge, the exterior with its pergola, and the terrace dining area.
2. **Packages strip** (new): the two packages as elegant cards right below the hero, prices visible.
3. **Statement** (new, Casa Momo): a large paragraph whose words brighten from pale teal to indigo as you scroll: *"Between surgery and home, a space made with love, where you can rest, heal and let go."* Below it, an arch-topped photo of the terrace grows into a full-width image.
3b. **Welcome** (restyle): short story, an asymmetric collage of 3 photos (Vesuvio), and the nearby clinics (El Tesoro, Interquirófanos, Intermédical, Quirófanos 2 Sur).
4. **Care** (new): the four services as a numbered list; the photo on the side swaps as you scroll.
5. **The recovery journey** (new, signature): the hummingbird flight line through Arrival → Surgery day → Recovering at the house → Follow-up visit → Going home.
6. **The House** (restyle): a horizontal draggable gallery of rooms, gardens and terraces, with a lightbox.
7. **Wellness** (new): split section with the hyperbaric chamber and IV photos.
8. **Reviews** (new): large quotes in the display serif, on stacked cards that slide over each other (Casa Momo), with the Google rating.
8b. **"Feel at home. Heal beautifully."** (new, Casa Momo): cut-outs from your own photos (the fruit "flower" plates, a pillow, a cup of soup, a plant) float and drift around the line as you scroll.
9. **FAQ** (reuse, restyled): animated accordion.
10. **Final call to action** (indigo section): "Your *recovery* starts here", with WhatsApp and Packages buttons.
11. **Footer** (indigo): logo, WhatsApp, email, Instagram, Facebook, legal links, and "Website by Dany Designs", with a giant slowly scrolling "Recovery House" marquee in teal (Casa Momo).

The other pages reuse these building blocks so that no two sections in a row share a layout.

## 9. Effects (motion level: **Signature**)

- [x] Smooth scrolling (Lenis)
- [x] **Casa Momo intro:** the name splits apart while the hero photo card grows to full screen
- [x] **Word brightening** on the statement paragraph as you scroll
- [x] **Arch photo grows** into a full-width image on scroll
- [x] **Letter-roll hover** on menu links and buttons
- [x] **Floating cut-out objects** around "Feel at home. Heal beautifully."
- [x] **Stacked review cards** sliding over each other
- [x] **Giant footer marquee** of the brand name
- [x] Hero: slow crossfade + Ken Burns slideshow (I6)
- [x] Hummingbird stroke-draw entrance (about 1.5s, once per visit, skippable, off with reduced motion)
- [x] Headline line reveals, with the script word fading in last
- [x] Image clip wipes and gentle parallax
- [x] Teal flight line drawn on scroll through the journey (signature)
- [x] Sticky swapping photo for the Care list (S4)
- [x] Horizontal draggable gallery + lightbox
- [x] Count-ups on real figures only (e.g. 24/7, minutes to the clinics)
- [x] Animated FAQ accordion, hover states, soft page transitions
- [ ] Preloader: **no** (the hero entrance is enough)

Prices and the WhatsApp buttons are never hidden behind an animation. Everything respects reduced motion.

## 10. SEO

- Keywords (to be validated with OpenSEO research): *recovery house Medellín*, *post-op recovery house Medellín*, *casa de recuperación Medellín*, *maison de convalescence Medellín*, *after plastic surgery recovery Colombia*, *hyperbaric chamber Medellín*.
- Schema: LodgingBusiness (amenities, area "El Poblado, Medellín" only, no street address) + FAQPage + Review markup; blog posts as Article.
- Redirects: `/policies-and-conditions` → `/terms`; blog URLs kept exactly as they are.
- Before launch: a GEO audit for AI search (ChatGPT, Perplexity, Google AI) scoring 68+, plus `llms.txt`.
- ⚠️ **The OpenSEO connector the kit requires is not connected yet.** Authorise it in claude.ai connector settings, or I'll fall back to manual research.

## 11. Legal and consent

**Client decision: the legal pages stay the same.** The current Policies & Conditions page is carried
over word for word (EN) and translated to FR/ES, at `/terms` (redirected from `/policies-and-conditions`).
No new legal text is added. A cookie banner is only needed if tracking tools (Analytics, Meta pixel)
are added later; none are planned now.

## 12. Wix setup (existing site, converted)

1. **You:** in the Recovery House Medellín dashboard, go to Settings → Headless → **Go Headless**, and send me the prompt/download link it gives you.
2. I build the site in this repo, preview it on a temporary Wix address, and you review it.
3. On your approval, I complete the migration. The new design then goes live on recoveryhouseinmedellin.com, with the same domain, Premium plan and blog.

| Wix module | Used for | What you manage in the Wix dashboard |
|---|---|---|
| **Blog** (already installed) | Blog pages | writing and editing posts |
| *(optional)* CMS | packages and reviews, editable without code | prices, package text, new reviews |
| Not used on the new site | Wix Chat, Forms, Hotels by HotelRunner, Pricing Plans | can be removed later |

## 13. Originality check

- **Brand-DNA moves:** the hummingbird draw and flight line (from the logo); script accent words (from the logo's lettering); teal mist sections (from the bird's colour); the garden-house photography as the hero (El Poblado's green terraces).
- **Different from the last builds:** no cream and gold (Vértice, Velaire); new fonts (Italiana/Gilda, Allura, Hanken Grotesk); a slideshow hero instead of a film, arch or framed card; a centred-logo split navigation.
- **New for the kit:** a **WhatsApp-first conversion pattern**: no forms anywhere; every package and service has its own prefilled WhatsApp message in the visitor's language, plus a persistent Reserve tab and a mobile WhatsApp bar.

## 14. Open questions

- ~~Fonts~~: resolved, Italiana + Poppins + brush script. Ruthligos is owned by the client. *Still needed:* the Ruthligos font file (.otf/.ttf/.woff).

0. ~~Team section~~: no (the team rotates). Original question: Casa Momo has a "Hi, I'm Moritz" portrait section. Do you want a "Meet your care team" section with a photo of the owner, nurses or team? If so, I need the photo(s).

1. **Go Headless** link from the Wix dashboard (required to start the Wix side).
2. **Google reviews:** the link or the reviews themselves. Note: the current site's Testimonials section has no review text, so Google will be the source.
3. ~~Wellness prices~~: resolved, no prices; ask on WhatsApp.
4. ~~Prices~~: confirmed, 390,000 COP/day (3–19 days) and 370,000 COP/day (20+ days). **COP only, no USD** (exchange rate too unstable).
5. ~~Address~~: resolved, "El Poblado, Medellín" only.
6. ~~Legal~~: resolved, keep the current Policies & Conditions as they are.
7. ~~Stay planner~~: no.
8. **Translations:** will someone review the French and Spanish copy, or should I handle it fully?
9. ~~Green~~: resolved, logo colours only.
10. ~~Butterfly logo~~: resolved, not used. Hummingbird only.

## Assets received

- `brand/logo/`: logo variations 01–07 (SVG + PNG): full colour, all indigo, all teal, black, white, white on teal, white on indigo. Also the original `.ai` file and `brand-concept.pdf`.
- Photos: 25 El Poblado photos from the current site, plus the house exterior, hyperbaric chamber and IV photos, plus the 3 Plastik Tour photos. The 10 Laureles photos are excluded.
