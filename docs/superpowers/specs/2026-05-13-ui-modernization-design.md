# MhideCakes UI Modernization — Design Spec

**Date:** 2026-05-13
**Status:** Approved (pending implementation plan)
**Scope:** All marketing surfaces of the frontend

## 1. Goal

Modernize MhideCakes's public-facing UI from its current warm-cafe template into a confident, playful, editorial bakery brand: vivid pink accents, animated touches, refined typography, WhatsApp-first ordering. The redesign should feel lively without being chaotic, and elegant without being precious.

## 2. Direction

**Refined Playful** — a grown-up version of the user-supplied reference image (sweet pink bakery with dripping icing, illustrated categories, centered headlines). It keeps that reference's spirit while:

- Replacing candy/magenta pink with vivid-but-refined rose
- Calming the typography (serif display + clean sans, not boxy fonts)
- Adding breathing room between sections
- Layering motion as a quiet undertone instead of decoration overload
- Routing every order to WhatsApp (no on-site cart, no checkout)

## 3. Design Tokens

### Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `canvas` | `#FFFCFA` | Main page background |
| `blush` | `#FFF0F2` | Hero / Best-Seller bands |
| `blush-deep` | `#FFE0E6` | Flavor-tab container, secondary cards |
| `rose` | `#EC4180` | Primary accent — eyebrows, section labels, category outlines, links |
| `rose-hot` | `#FF5C9C` | Highlight — gradient text, sparkles, the "second color" in the headline gradient |
| `rose-deep` | `#C9275F` | Hover state for rose |
| `rose-soft` | `#FFB3C8` | Subtle backgrounds, illustration tints |
| `ink` | `#2E1F1F` | Primary text |
| `muted` | `#7A6868` | Body-soft text, meta |
| `gold` | `#F2C14E` | Sparkle accents, "fresh" / award badges |
| `mint` | `#A8E4C9` | Confetti dot color (variety only — not a brand color) |
| `whatsapp` | `#25D366` | All order CTAs |
| `white` | `#FFFFFF` | Product cards |
| `rule` | `rgba(46,31,31,.09)` | Hairline borders |

Existing tokens to retire: `cream` (#FAF7F4), `cream-dark`, `warm`, `chocolate` (replaced by `ink`), `chocolate-light`, `rose` (#C4727F — replaced by new vivid #EC4180), `rose-light`, `rose-dark`, `rose-50`, `gold` (#C9A96E — replaced by new #F2C14E), `gold-light`, `green`, `green-light`, `red`, `red-light`.

### Typography

| Role | Font | Notes |
|------|------|-------|
| Display | Fraunces (variable) | Modern characterful serif. Italic variants carry playful warmth without sacrificing editorial weight. |
| Body | Inter | Geometric humanist sans. Replaces DM Sans. |

Both loaded from Google Fonts. Local fallback stacks: `'Fraunces', Georgia, serif` and `'Inter', system-ui, sans-serif`.

Retire: Playfair Display, DM Sans.

**Type scale** (mobile-first):

| Class | Mobile | Desktop | Weight | Family |
|-------|--------|---------|--------|--------|
| h1 (hero) | 40px / 1.0 | 54px / 1.0 | 500 | Fraunces |
| h2 (section) | 28px / 1.05 | 34px / 1.05 | 500 | Fraunces |
| h3 (card / sub-section) | 18px / 1.15 | 22px / 1.15 | 500 | Fraunces |
| Body | 14px / 1.6 | 15px / 1.6 | 400 | Inter |
| Body small | 12px / 1.55 | 13px / 1.55 | 400 | Inter |
| Eyebrow (italic serif) | 12px | 13px | 400 italic | Fraunces |
| Micro label (uppercase tracked) | 10px / .22em | 11px / .22em | 600 | Inter |

The hero h1 uses an italic accent word with a `linear-gradient(120deg, #EC4180 0%, #FF5C9C 100%)` background-clip text fill, with shimmer animation.

### Spacing & radius

- Base unit: 4px (Tailwind default)
- Card radius: 14px (was 16-24px)
- Pill / button radius: 999px (full pill)
- Section padding: 80px / 112px (mobile / desktop) vertical
- Container max width: stay at `max-w-6xl` (current)

### Shadows

- Card resting: `0 4px 14px rgba(0,0,0,.04)`
- Card hover: `0 20px 40px -10px rgba(236, 65, 128, .18)` (rose-tinted)
- Hero cake: `0 30px 60px -20px rgba(236, 65, 128, .35)`
- WhatsApp CTA: `0 8px 22px -6px rgba(37, 211, 102, .35)`

## 4. Home Page Structure

Sections, top to bottom:

1. **Navbar** — fixed, blush-tinted glass background. Logo (Fraunces) + 4 links + WhatsApp pill (`💬 Order`). Cart icon REMOVED.
2. **Hero band** (blush background)
   - Left column: italic eyebrow ("— Handcrafted with love"), h1 with gradient italic accent ("made with love"), body paragraph, two CTAs (WhatsApp green primary + outline secondary)
   - Right column: circular cake illustration / image with radial halo glow, animated floating, 4 sparkle stars positioned around it
   - Background: 6 confetti dots rising behind the band
3. **Drip divider** — animated SVG wave path from blush band to canvas, sways left-right
4. **Order-process marquee** — rose background, italic Fraunces text, 3 steps repeated:
   - *01* Scroll through the page
   - *02* Pick a cake of your choice
   - *03* Send us a DM on WhatsApp
   - Arrow (→) separators, 18s linear loop
5. **Cake Collection** (categories)
   - Centered section header: italic eyebrow ("Discover our") + h3 ("Cake Collection")
   - Row of 4-5 illustrated line-icon category circles (Women's Day / Birthday / Anniversary / Cupcake / Custom). Rose ring outlines on white. Hover: fill rose + wobble + lift.
6. **Birthday Cakes** (featured grid)
   - Centered section header with italic eyebrow ("Explore exquisite flavours of") + h3 ("Birthday Cakes")
   - Pill flavor-tab row in blush-deep container: Vanilla / Chocolate / Strawberry / Blueberry
   - 3-column product grid. Cards: white, 14px radius, square photo, centered serif name, body description, "View details →" rose underlined link. Hover: lift + zoom + rose shadow.
7. **Best Seller of the Week** (NEW spotlight)
   - Blush gradient block, 24px radius, max-width to container
   - Left: large circular cake image with halo + float animation
   - Right: italic eyebrow ("Taste the") + h3 ("Best Seller of the Week") + serif cake name (rose) + paragraph + WhatsApp green CTA ("💬 Order this cake")
8. **Testimonials** — 3 customer quote cards (refined version of current Testimonials.jsx). White cards with quote mark, star row (gold), italic body quote, attribution row.
9. **Final CTA section** — blush band with centered h2 and WhatsApp CTA (replaces current chocolate-block CTA)

**REMOVED from current Home:** `HowItWorks.jsx` (Simple as 1,2,3,4). The marquee covers this.

## 5. Other Pages

### `/cakes` (Cakes listing)
- Same navbar + drip pattern
- Page-title block: italic eyebrow ("Our") + h1 ("Cake Collection")
- Category filter row using the new illustrated category icons (selectable, syncs with `category` query param — existing behavior)
- Product grid (same product card as Home), 3 columns desktop / 2 tablet / 1 mobile
- Loading state: italic serif "Baking up the gallery…" (replaces current "Loading…")
- Empty state: italic serif "No cakes match — try another category."

Flavor tabs live only on the Home `FeaturedCakes` strip — adding flavor filtering to `/cakes` requires a backend `flavor` field that doesn't exist yet, and is out of scope.

### `/cake/:id` (Cake detail)
- 2-column layout (mobile stacks): large square image (with halo wash background) + content
- Content: micro-label (category), h1 (cake name), italic short description, paragraph long description, divider, large WhatsApp CTA pre-filled with cake name (`?text=Hi! I'd like to order the {cake_name}`), outline "Back to all cakes" link
- Below: "You might also like" carousel of 3 related cakes (same product card)

### `/about`
- Editorial single-column. Italic eyebrow + h1 ("Our Story"), large image, alternating paragraph + image blocks (image-left / text-right and vice versa), pull-quote block in blush, closing CTA panel.

### `/contact`
- 2-column on desktop. Left: italic eyebrow + h1, body, contact details list (phone/email/address with rose icons), social row.
- Right: refined form (rose-bordered inputs, label above input, WhatsApp green submit). Maintain existing form behavior.

### `/login`, `/admin`
- Only the design tokens (colors, fonts, button styles, input styles) carry over. No structural redesign. These remain utility surfaces.

## 6. Components

### Buttons
- `.btn-whatsapp` — bg `#25D366`, white text, pill, 12-14px padding, `shine-sweep` highlight animation
- `.btn-primary` — bg `rose`, white text, pill. Hover: bg `rose-deep`, lift +2px
- `.btn-outline` — transparent, ink border + text, pill. Hover: bg `ink`, white text
- `.btn-link` — uppercase 11px tracked, rose color, underline bottom-1px, padding-bottom-2px

### Product card
```
+-------------------+
|  [square image]   |   1:1 aspect, radial pink gradient bg (placeholder for cake photo)
|  [badge top-left] |   "Featured" / "New" pill — wobble animation
+-------------------+
|     Cake Name     |   Fraunces 17/22, centered
|  Short description|   Inter 12, muted, 1-2 lines, centered
|   View details →  |   Inter 11 uppercase, rose, underlined
+-------------------+
```
Hover: card lifts 4px, image scales 1.08, shadow becomes rose-tinted.
Whole card is a `<Link>` to `/cake/:id`.

### Category icon
```
   ╭───────╮
   │  svg  │      76x76 circle, 1.5px rose dashed ring (rotating spin-slow when ambient)
   │       │      Hover/active: filled rose, white icon, lift 3px, rose shadow
   ╰───────╯
   Category
```
SVG icons drawn line-style at 30x30. Categories: Women's Day (star), Birthday (cake-with-candle), Wedding (tiered cake), Anniversary (heart), Cupcake (cupcake), Custom (plus circle).

### Section header (centered)
```
        ─ Discover our ─       (Fraunces italic, 13px, rose)
        Cake Collection         (Fraunces, 32px, ink)
```

### Marquee strip
- Full-width, rose background, 14px vertical padding
- Italic Fraunces 16px, white text with 70% opacity numbers
- Items repeated 2x (seamless loop); arrow `→` between via `::after`
- `marquee 18s linear infinite` keyframe

### Drip divider
- Inline SVG path with multiple Q curves, ~36px tall
- Fill: blush (`#FFF0F2`)
- `wave-drip 6-8s ease-in-out infinite` translates horizontally ±12px

### Hero cake art (circular)
- Container: 1:1 aspect ratio
- Halo: full-size radial gradient `var(--rose-glow)` → transparent, `pulse-halo 3.4s` (scale 1↔1.08)
- Cake: inset 8%, radial gradient (light pink → rose-hot → rose-deep), `float-rot 6s` (translateY ±8px + rotate ±2deg)
- Sparkles: 4 4-pointed star SVGs absolutely-positioned, `sparkle 2.4s` staggered (delays 0 / 0.8 / 1.1 / 1.5)

Implementation note: until real cake photography is curated, the hero "cake" can be either (a) a square `object-cover` Unsplash image clipped to a circle via `border-radius: 50%` inside the 1:1 container, or (b) a pure CSS radial-gradient circle (as shown in the mockups) if no fitting Unsplash image is found. The halo + sparkle overlay treatment is identical either way. Default to (a) with a hand-picked image; fall back to (b) only if image curation lags.

### Confetti
- 6 bits absolutely-positioned in hero band, `confetti-rise 4s` with staggered delays. Mixed rose/gold/rose-hot/mint colors, alternating circle/square shape.

### Navbar
- Fixed top, blush-tint glass `rgba(255, 240, 242, 0.92)` + `backdrop-blur(20px)`
- Logo: `Mhide` (rose) + `Cakes` (ink), Fraunces 500/24
- Links: Inter 11/uppercase/.12em-tracked, ink
- WhatsApp pill at right with shine-sweep
- Mobile: hamburger toggles a blush-tinted drawer with link list + bottom WhatsApp CTA
- Cart icon REMOVED

### Footer
- Background: ink (`#2E1F1F`)
- 4 columns: brand+description / Navigate / Get in Touch / Follow (Instagram + TikTok + WhatsApp icons)
- All accent text shifts from rose-light to `rose-hot` for visibility on dark
- Bottom rule + copyright (current pattern)

## 7. Motion

### Ambient (always running)
| Name | Element | Duration | Notes |
|------|---------|----------|-------|
| `float-rot` | Hero cake, Best Seller cake | 6s | translateY ±8px + rotate ±2deg |
| `pulse-halo` | Halo behind cakes | 3.4s | scale 1↔1.08, opacity .6↔.9 |
| `sparkle` | Star icons | 2.4s, staggered | scale 0→1, rotate 0→180, fade |
| `confetti-rise` | Hero band dots | 4s, staggered | translateY 20→-30, opacity fade |
| `wave-drip` | Drip SVG | 6-8s | translateX ±12px |
| `marquee` | Order-process strip | 18s linear | translateX 0 → -50% |
| `shine-sweep` | WhatsApp + primary CTAs | 3s | highlight gradient slides across |
| `shimmer` | Hero gradient italic word | 5s alternate | background-position 0% ↔ 100% |
| `wobble` | "Featured" / "Best Seller" badges | 5s | rotate ±4deg, four times |
| `spin-slow` | Dashed ring behind cat icons | 12s linear | full rotation |

### Hover (response only)
| Element | Response |
|---------|----------|
| Product card | translateY(-4px), image scale(1.08), shadow rose-tinted |
| Category icon | ring fills rose, lift 3px, icon wobble once |
| WhatsApp / primary CTA | translateY(-2px), shadow deeper |
| Outline CTA | bg → ink, text → white |
| Link (`viewlink`) | underline brightens to rose-hot |

### Scroll-triggered (`useInView` hook, existing pattern)
- `fade-in` — opacity + translateY 24px (already exists)
- `slide-in-left` / `slide-in-right` (existing)
- `scale-up` (existing)
- NEW: `reveal-slide` — canvas-color panel slides off left-to-right when entering view, used on hero image + Best Seller image

### Principles
- Layered, not loud: 4-6 ambient loops on screen at once but each subtle
- Slow timing: nothing faster than 2.4s, most 4-6s+
- Sparkles + confetti restricted to the Hero band only
- Hover always lifts (never inverts shadow)
- Honor `prefers-reduced-motion: reduce` — ambient animations pause to static, hover reduces to color-only

## 8. Photography

Curate **8–12 cohesive cake images** from Unsplash with these properties:
- Warm-lit, soft daylight (avoid harsh studio flash)
- Neutral or pink-leaning backgrounds (no green or blue surroundings)
- Single cake hero composition (not lifestyle clutter)
- High resolution, vertical or square crop

Pre-set image URLs in code so they survive Unsplash URL changes; reference image IDs as constants.

Existing Unsplash URLs in code (`HeroSection.jsx`, `CategoryScroll.jsx`, `FeaturedCakes.jsx` fallback list) can stay but should be re-curated for tonal consistency. Cake hero gets a square image instead of 4:5.

## 9. WhatsApp Integration Pattern

Every order CTA opens a pre-formatted WhatsApp message:

- Generic (navbar, hero): `https://wa.me/2348116354898?text=Hi!%20I'd%20like%20to%20order%20a%20cake`
- Per-cake (detail page, Best Seller, product hover): `?text=Hi!%20I'd%20like%20to%20order%20the%20{cake_name}`
- Contact form submit: also generates a WhatsApp link with the form fields embedded in the message, opening in a new tab (current Contact form behavior to be reviewed during implementation)

Centralize the WhatsApp URL builder in a single util (e.g., `src/utils/whatsapp.js`) to avoid the duplicated `WHATSAPP_URL` constants currently scattered through Home / HeroSection / FeaturedCakes / Footer.

## 10. Out of Scope

- **Cart, checkout, Stripe**: existing files (`cartStore.js`, `CartDrawer.jsx`, `Checkout.jsx`, `Shop.jsx`, Stripe deps in `package.json`) remain in the repo but get no UI surfaces in the new design. Optional cleanup in a follow-up PR.
- **Backend changes**: the FastAPI backend stays as-is. Frontend talks to existing endpoints (`getProducts`, etc.).
- **Login / Admin / Orders pages**: pick up token + font changes only. No new layout.
- **Real photography**: out of scope for this redesign; curated stock placeholder for now.

## 11. Implementation Surfaces

Files that change:

**Tokens & globals**
- `frontend/src/index.css` — full rewrite of `@theme` block, button utilities, animation keyframes, decorative SVG support
- `frontend/index.html` — add Google Fonts preconnect + Fraunces/Inter `<link>`

**Components**
- `frontend/src/components/Navbar.jsx` — logo treatment, link styling, WhatsApp pill, no cart icon
- `frontend/src/components/Footer.jsx` — rose-hot accent for ink background, no other structural change
- `frontend/src/components/HeroSection.jsx` — rewrite: italic eyebrow, gradient h1, circular cake + halo + sparkles + confetti
- `frontend/src/components/CategoryScroll.jsx` — replace photo tiles with illustrated line-icon circles; add SVG icon set
- `frontend/src/components/FeaturedCakes.jsx` — flavor tab control, new product card layout, section header with italic eyebrow
- `frontend/src/components/CakeCard.jsx` — refactor to new white card with centered text + "View details →" link
- `frontend/src/components/Testimonials.jsx` — refresh styling to new tokens; keep structure
- `frontend/src/components/HowItWorks.jsx` — DELETE
- `frontend/src/components/FadeIn.jsx` — keep; possibly add `reveal-slide` variant
- NEW `frontend/src/components/OrderProcessMarquee.jsx` — the 3-step rose marquee
- NEW `frontend/src/components/BestSellerSpotlight.jsx` — Best Seller of the Week block
- NEW `frontend/src/components/DripDivider.jsx` — animated SVG wave
- NEW `frontend/src/components/CategoryIcons.jsx` (or inline SVGs in `CategoryScroll`) — illustrated line icons

**Pages**
- `frontend/src/pages/Home.jsx` — drop `HowItWorks`, insert `OrderProcessMarquee` after hero/drip, insert `BestSellerSpotlight` after `FeaturedCakes`
- `frontend/src/pages/Cakes.jsx` — apply new header pattern, category filter, flavor tabs, product grid (uses updated `CakeCard`)
- `frontend/src/pages/CakeDetail.jsx` — 2-column hero, pre-filled WhatsApp CTA, related-cakes carousel
- `frontend/src/pages/About.jsx` — editorial single-column treatment
- `frontend/src/pages/Contact.jsx` — 2-column with contact list + refined form
- `frontend/src/pages/Login.jsx`, `Admin.jsx`, `Orders.jsx` — pick up token changes only
- `frontend/src/pages/Shop.jsx`, `Checkout.jsx`, `Register.jsx`, `ProductDetail.jsx` — not touched (out of scope). They are present in the repo but are not currently mounted in `App.jsx`'s router, so no further action needed.

**Utilities (NEW)**
- `frontend/src/utils/whatsapp.js` — centralized WhatsApp URL builder (`whatsappUrl(message?: string)`)

**Logo asset**
- Existing favicon stays (cake icon)
- Wordmark logo lives in JSX (`<span>` style), so no asset swap needed

## 12. Risks & Open Questions

1. **Motion budget on low-power devices** — 10+ simultaneous CSS animations on the hero could chug on older phones. Mitigation: confine all decorative motion to GPU-transforms (translate / scale / rotate / opacity), monitor on a low-end test device, use `will-change` sparingly. Reduced-motion users get static.
2. **Curated stock cohesion** — the bigger risk than design execution. The chosen stock images must read as one bakery, not five. Plan to pick the set together before final implementation.
3. **WhatsApp pre-fill character handling** — non-ASCII cake names (₦, &, accented chars) must be `encodeURIComponent`'d in the URL builder.
4. **Existing cart code in repo** — `Shop.jsx`, `Checkout.jsx`, `ProductDetail.jsx`, `Register.jsx`, `cartStore.js`, `CartDrawer.jsx` stay in the repo but no UI surface or route mounts them. Verified by reading `App.jsx`. A follow-up PR can prune them.
5. **Backend product model `is_featured` field** — used by `FeaturedCakes`. New Best Seller spotlight needs a way to pick *the* best seller — could be a new boolean (`is_bestseller`), reuse `is_featured` for now, or just hard-pick the first featured cake. Default to "use first featured cake until backend changes" in implementation, noted as a small follow-up.
6. **Fraunces & Inter loading cost** — both are heavy. Use `font-display: swap` + preload, and limit to the weights actually used (400, 500, 600 italic+roman for Fraunces; 400, 500, 600, 700 for Inter).

## 13. Decision Log

- **Direction:** Pivoted from Editorial Luxe / Warm Artisan → Refined Playful after the user shared a candy-pink bakery reference. Locked at "Mostly this style, but more refined".
- **Background brightness:** Lightened from #FAF5F1 to #FFFCFA at user request ("too dark").
- **E-commerce:** Removed entirely. WhatsApp-first ordering. (User: "im not doing anything that deals with cart, transactions are taken place on whatsapp")
- **Pink intensity:** Brightened from dusty #D9486C to vivid #EC4180 (with #FF5C9C gradient highlight) at user request ("make the pink more bright").
- **Animations:** Added at user request ("add some nice animations to make the page more lively"). Twelve motions, layered subtly.
- **Marquee content:** User asked for the order process to be the marquee text — 01 Scroll / 02 Pick / 03 DM us on WhatsApp.
- **HowItWorks section:** Dropped, marquee replaces it.
- **Scope:** All marketing pages (Home, Cakes, Cake Detail, About, Contact). Login/Admin pick up tokens only.

---

*This spec is the source of truth for the implementation plan. Changes after this point require updating this document.*
