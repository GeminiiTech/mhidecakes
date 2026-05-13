# MhideCakes UI Modernization — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Modernize the MhideCakes frontend from a generic warm-cafe template into a confident, lively, editorial bakery brand: vivid pink palette, ambient motion, WhatsApp-first ordering, refined typography.

**Spec:** [`docs/superpowers/specs/2026-05-13-ui-modernization-design.md`](../specs/2026-05-13-ui-modernization-design.md) — single source of truth. Anything ambiguous in this plan should be resolved against the spec.

**Architecture:** React 19 SPA in `frontend/` with React Router v7 routes. Tailwind CSS v4 (using `@theme` directive for design tokens), Vite 7 for tooling, zustand for state. Backend is FastAPI (Python) and is **not touched** in this redesign. All styling lives in `frontend/src/index.css` (tokens + utility classes + animation keyframes) and inline Tailwind classes in components. New components are added under `frontend/src/components/` and a new `frontend/src/utils/whatsapp.js` centralizes the WhatsApp deep-link URL builder.

**Tech Stack:** React 19, Vite 7, Tailwind CSS v4, react-router-dom v7, lucide-react (icons), zustand, axios. Adding: Vitest (for the one piece of testable pure logic, `whatsappUrl`).

**Verification model:** No frontend test framework currently exists. We add Vitest only for the `whatsappUrl` util. Every other task verifies via (a) `npm run lint`, (b) `npm run build`, and (c) opening the affected route in the dev server and confirming visual behavior. UI work cannot be honestly claimed "done" from a green build alone — the dev-server check is required.

**Branch strategy:** Create `feature/ui-modernization` at the start. Commit per task. PR back to `main` at the end.

---

## File Structure

### New files
| Path | Responsibility |
|------|----------------|
| `frontend/src/utils/whatsapp.js` | Pure function building WhatsApp deep-link URLs with safely encoded messages |
| `frontend/src/utils/whatsapp.test.js` | Vitest tests for `whatsappUrl()` |
| `frontend/src/components/DripDivider.jsx` | Animated SVG icing-drip divider |
| `frontend/src/components/OrderProcessMarquee.jsx` | 3-step "01 Scroll → 02 Pick → 03 DM us" running ticker |
| `frontend/src/components/BestSellerSpotlight.jsx` | Home-page "Best Seller of the Week" feature block |
| `frontend/src/components/CategoryIcons.jsx` | SVG icon set for categories (Birthday/Wedding/Anniversary/Cupcake/Custom/Women's Day) |
| `frontend/vitest.config.js` | Vitest config (jsdom env not needed — pure-function tests only) |

### Modified files
| Path | Change |
|------|--------|
| `frontend/index.html` | Replace Playfair+DM Sans link tag with Fraunces+Inter |
| `frontend/src/index.css` | Full rewrite: new tokens, new button utilities, animation keyframes, decorative classes |
| `frontend/src/components/Navbar.jsx` | New logo treatment, link styling, WhatsApp pill; cart icon never existed in this file but mobile drawer updates |
| `frontend/src/components/Footer.jsx` | Token swap, accent color refresh (rose-light → rose-hot for visibility on ink bg) |
| `frontend/src/components/HeroSection.jsx` | Full rewrite: circular cake + halo + sparkles + confetti + gradient italic accent |
| `frontend/src/components/CategoryScroll.jsx` | Replace photo tiles with illustrated `CategoryIcons` circles |
| `frontend/src/components/CakeCard.jsx` | Centered white card with "View details →" link (no Add-to-Cart) |
| `frontend/src/components/FeaturedCakes.jsx` | New centered section header + flavor tab control |
| `frontend/src/components/Testimonials.jsx` | Token + typography refresh |
| `frontend/src/components/FadeIn.jsx` | No code change — but new `reveal-slide` CSS class is supported via existing `animation` prop |
| `frontend/src/pages/Home.jsx` | Drop HowItWorks, insert `OrderProcessMarquee` + `DripDivider` + `BestSellerSpotlight`, refresh CTA copy |
| `frontend/src/pages/Cakes.jsx` | New header + illustrated category filter + product grid (uses new CakeCard) |
| `frontend/src/pages/CakeDetail.jsx` | Italic eyebrow + centralized WhatsApp util + circular halo image treatment |
| `frontend/src/pages/About.jsx` | Refresh styling to new tokens |
| `frontend/src/pages/Contact.jsx` | Refresh form + contact list styling |
| `frontend/src/pages/Login.jsx`, `Admin.jsx`, `Orders.jsx` | Pick up new tokens automatically; visual smoke-test only |
| `frontend/package.json` | Add `vitest` devDep + `"test": "vitest run"` script |

### Deleted files
| Path | Reason |
|------|--------|
| `frontend/src/components/HowItWorks.jsx` | Replaced by `OrderProcessMarquee` |

---

## Phase 0 — Foundation

### Task 1: Branch + Vitest setup

**Files:**
- Modify: `frontend/package.json`
- Create: `frontend/vitest.config.js`

- [ ] **Step 1: Create feature branch**

```bash
git checkout -b feature/ui-modernization
```

- [ ] **Step 2: Install Vitest**

```bash
cd frontend && npm install --save-dev vitest@^3 && cd ..
```

Expected: `vitest` added under `devDependencies` in `frontend/package.json`. Lockfile updates.

- [ ] **Step 3: Add the test script to `frontend/package.json`**

Open `frontend/package.json`. Inside the `"scripts"` block, add a `"test"` entry between `"lint"` and `"preview"`:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "eslint .",
  "test": "vitest run",
  "preview": "vite preview"
},
```

- [ ] **Step 4: Create `frontend/vitest.config.js`**

```js
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.{js,jsx}'],
  },
});
```

- [ ] **Step 5: Run the empty test suite to confirm Vitest works**

```bash
cd frontend && npm test
```

Expected: `No test files found, exiting with code 1` OR `0 passed`. Either is fine — confirms Vitest is wired up.

- [ ] **Step 6: Commit**

```bash
git add frontend/package.json frontend/package-lock.json frontend/vitest.config.js
git commit -m "Add Vitest for pure-function unit tests"
```

---

### Task 2: Replace Google Fonts in index.html

**Files:**
- Modify: `frontend/index.html`

- [ ] **Step 1: Swap the Google Fonts `<link>` tag**

Find this line in `frontend/index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
```

Replace it with:

```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

- [ ] **Step 2: Verify in browser**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173, open DevTools → Network → Font, refresh. Confirm Fraunces and Inter both load (200 status, no 404). Playfair / DM Sans should no longer be requested.

Stop the dev server (Ctrl+C).

- [ ] **Step 3: Commit**

```bash
git add frontend/index.html
git commit -m "Swap Playfair/DM Sans for Fraunces/Inter in index.html"
```

---

### Task 3: Rewrite `index.css` with new tokens and animations

**Files:**
- Modify: `frontend/src/index.css` (full replacement)

- [ ] **Step 1: Replace the entire contents of `frontend/src/index.css`**

```css
@import "tailwindcss";

@theme {
  --color-canvas: #FFFCFA;
  --color-blush: #FFF0F2;
  --color-blush-deep: #FFE0E6;
  --color-rose: #EC4180;
  --color-rose-hot: #FF5C9C;
  --color-rose-deep: #C9275F;
  --color-rose-soft: #FFB3C8;
  --color-ink: #2E1F1F;
  --color-muted: #7A6868;
  --color-gold: #F2C14E;
  --color-mint: #A8E4C9;
  --color-whatsapp: #25D366;
  --color-whatsapp-deep: #1FB855;
  --font-display: 'Fraunces', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  font-family: var(--font-body);
  background-color: var(--color-canvas);
  color: var(--color-ink);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display);
  font-weight: 500;
  letter-spacing: -0.01em;
}

/* ── Scroll-triggered animations (FadeIn component) ─────────── */
.fade-in {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.fade-in.visible { opacity: 1; transform: translateY(0); }

.slide-in-left {
  opacity: 0;
  transform: translateX(-30px);
  transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.slide-in-left.visible { opacity: 1; transform: translateX(0); }

.slide-in-right {
  opacity: 0;
  transform: translateX(30px);
  transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.slide-in-right.visible { opacity: 1; transform: translateX(0); }

.scale-up {
  opacity: 0;
  transform: scale(0.96);
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.scale-up.visible { opacity: 1; transform: scale(1); }

.reveal-slide { position: relative; overflow: hidden; }
.reveal-slide::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--color-canvas);
  transform-origin: left;
  transition: transform 1s cubic-bezier(0.7, 0, 0.3, 1);
  pointer-events: none;
  z-index: 2;
}
.reveal-slide.visible::after { transform: scaleX(0); }

/* ── Ambient animation keyframes ────────────────────────────── */
@keyframes float-y {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-10px); }
}
@keyframes float-rot {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50%      { transform: translateY(-8px) rotate(2deg); }
}
@keyframes pulse-halo {
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50%      { transform: scale(1.08); opacity: 0.9; }
}
@keyframes spin-slow {
  from { transform: rotate(0); }
  to   { transform: rotate(360deg); }
}
@keyframes sparkle {
  0%, 100% { transform: scale(0) rotate(0); opacity: 0; }
  50%      { transform: scale(1) rotate(180deg); opacity: 1; }
}
@keyframes wave-drip {
  0%, 100% { transform: translateX(0); }
  50%      { transform: translateX(-12px); }
}
@keyframes shine-sweep {
  0%   { transform: translateX(-120%); }
  100% { transform: translateX(220%); }
}
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@keyframes wobble {
  0%, 100% { transform: rotate(-4deg); }
  25%      { transform: rotate(4deg); }
  50%      { transform: rotate(-4deg); }
  75%      { transform: rotate(4deg); }
}
@keyframes confetti-rise {
  0%   { transform: translateY(20px); opacity: 0; }
  50%  { opacity: 1; }
  100% { transform: translateY(-30px); opacity: 0; }
}
@keyframes shimmer {
  0%   { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}

/* Animation utility classes */
.anim-float        { animation: float-y 4s ease-in-out infinite; }
.anim-float-rot    { animation: float-rot 6s ease-in-out infinite; }
.anim-halo         { animation: pulse-halo 3.4s ease-in-out infinite; }
.anim-spin-slow    { animation: spin-slow 12s linear infinite; }
.anim-sparkle      { animation: sparkle 2.4s ease-in-out infinite; }
.anim-wave-drip    { animation: wave-drip 7s ease-in-out infinite; }
.anim-marquee      { animation: marquee 18s linear infinite; }
.anim-wobble       { animation: wobble 5s ease-in-out infinite; }
.anim-confetti     { animation: confetti-rise 4s ease-in-out infinite; }
.anim-shimmer      { animation: shimmer 5s linear infinite alternate; }

/* Shine sweep — used as a ::before overlay on buttons */
.shine-sweep { position: relative; overflow: hidden; }
.shine-sweep::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%);
  animation: shine-sweep 3s ease-in-out infinite;
  pointer-events: none;
}

/* ── Glass navbar background ────────────────────────────────── */
.glass {
  background: rgba(255, 240, 242, 0.92);
  backdrop-filter: blur(20px) saturate(1.2);
  -webkit-backdrop-filter: blur(20px) saturate(1.2);
}

/* ── Selection + scrollbar ──────────────────────────────────── */
::selection { background: var(--color-rose); color: white; }
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(46, 31, 31, 0.14); border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: rgba(46, 31, 31, 0.28); }

/* ── Buttons ────────────────────────────────────────────────── */
.btn-whatsapp {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
  padding: 0.85rem 1.75rem;
  background: var(--color-whatsapp);
  color: white;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  border-radius: 9999px;
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 22px -6px rgba(37, 211, 102, 0.35);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
}
.btn-whatsapp:hover {
  background: var(--color-whatsapp-deep);
  transform: translateY(-2px);
  box-shadow: 0 14px 30px -8px rgba(37, 211, 102, 0.45);
}

.btn-primary {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
  padding: 0.85rem 1.75rem;
  background: var(--color-rose);
  color: white;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  border-radius: 9999px;
  border: none;
  cursor: pointer;
  box-shadow: 0 6px 18px -6px rgba(236, 65, 128, 0.35);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease, box-shadow 0.3s ease;
}
.btn-primary:hover {
  background: var(--color-rose-deep);
  transform: translateY(-2px);
  box-shadow: 0 14px 30px -8px rgba(236, 65, 128, 0.5);
}

.btn-outline {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
  padding: 0.8rem 1.75rem;
  background: transparent;
  color: var(--color-ink);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  border-radius: 9999px;
  border: 1px solid var(--color-ink);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.btn-outline:hover {
  background: var(--color-ink);
  color: white;
  transform: translateY(-2px);
}

.btn-link {
  display: inline-flex; align-items: center; gap: 0.4rem;
  font-family: var(--font-body);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-rose);
  border-bottom: 1px solid var(--color-rose);
  padding-bottom: 2px;
  transition: color 0.3s ease, border-color 0.3s ease;
}
.btn-link:hover {
  color: var(--color-rose-hot);
  border-color: var(--color-rose-hot);
}

/* ── Inputs ─────────────────────────────────────────────────── */
.input-field {
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(46, 31, 31, 0.12);
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--color-ink);
  background: white;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}
.input-field::placeholder { color: rgba(46, 31, 31, 0.3); }
.input-field:focus {
  outline: none;
  border-color: var(--color-rose);
  box-shadow: 0 0 0 3px rgba(236, 65, 128, 0.12);
}

/* ── Section labels & eyebrows ──────────────────────────────── */
.eyebrow {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 0.8125rem;
  color: var(--color-rose);
  display: inline-block;
}

.section-label {
  font-family: var(--font-body);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--color-rose);
}

/* ── Gradient text accent (hero italic word) ────────────────── */
.text-rose-gradient {
  background: linear-gradient(120deg, var(--color-rose) 0%, var(--color-rose-hot) 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

/* ── Reduced motion ─────────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .anim-float, .anim-float-rot, .anim-halo, .anim-spin-slow,
  .anim-sparkle, .anim-wave-drip, .anim-marquee, .anim-wobble,
  .anim-confetti, .anim-shimmer { animation: none !important; }
  .shine-sweep::before { animation: none !important; display: none; }
  .fade-in, .slide-in-left, .slide-in-right, .scale-up { opacity: 1; transform: none; transition: none; }
  .reveal-slide::after { display: none; }
}
```

- [ ] **Step 2: Run the build to catch CSS errors**

```bash
cd frontend && npm run build
```

Expected: build succeeds. If errors mention `bg-rose-50` / `text-chocolate` / `bg-cream` etc, those are residual class names in components — they'll be fixed in later tasks. **For this task, only require the CSS itself to compile**; if Vite reports unknown utility classes from existing JSX, note the warnings but accept them — those classes get rewritten in Tasks 9–22.

If the CSS file itself has a syntax error, fix it before continuing.

- [ ] **Step 3: Visual smoke-test in browser**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173. The page will look broken (old class names point to retired tokens) — that's expected. Confirm:

- Body font has changed (now Inter, was DM Sans — letterforms different)
- The page background is near-white (#FFFCFA), not the warm cream

Stop the dev server.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/index.css
git commit -m "Rewrite index.css with new design tokens, animations, utilities"
```

---

### Task 4: WhatsApp URL utility (TDD)

**Files:**
- Create: `frontend/src/utils/whatsapp.js`
- Test: `frontend/src/utils/whatsapp.test.js`

- [ ] **Step 1: Write the failing test**

Create `frontend/src/utils/whatsapp.test.js`:

```js
import { describe, it, expect } from 'vitest';
import { whatsappUrl, WHATSAPP_PHONE } from './whatsapp.js';

describe('whatsappUrl', () => {
  it('returns the default generic order message when no message is passed', () => {
    expect(whatsappUrl()).toBe(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hi! I'd like to order a cake")}`
    );
  });

  it('uses the provided message verbatim, properly URL-encoded', () => {
    const url = whatsappUrl("Hi! I'd like the Rose Velvet Dream");
    expect(url).toBe(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hi! I'd like the Rose Velvet Dream")}`
    );
  });

  it('encodes Naira symbol, ampersands, and accented characters safely', () => {
    const url = whatsappUrl('₦15,000 cake & extras — café');
    expect(url).toBe(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('₦15,000 cake & extras — café')}`
    );
    // sanity: must not contain raw & or unencoded multibyte
    const queryPart = url.split('?text=')[1];
    expect(queryPart).not.toContain(' ');
    expect(queryPart).not.toContain('&');
  });

  it('exports a single phone number constant matching the existing site number', () => {
    expect(WHATSAPP_PHONE).toBe('2348116354898');
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

```bash
cd frontend && npm test
```

Expected: tests fail with module-not-found / import error.

- [ ] **Step 3: Implement `frontend/src/utils/whatsapp.js`**

```js
export const WHATSAPP_PHONE = '2348116354898';

/**
 * Builds a WhatsApp deep-link URL with a pre-filled message.
 * @param {string} [message] - Message text. Defaults to a generic order message.
 * @returns {string} Full https://wa.me/... URL
 */
export function whatsappUrl(message = "Hi! I'd like to order a cake") {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
```

- [ ] **Step 4: Run the tests, expect all green**

```bash
cd frontend && npm test
```

Expected: 4 tests pass.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/utils/whatsapp.js frontend/src/utils/whatsapp.test.js
git commit -m "Add whatsappUrl util with encoded-message tests"
```

---

## Phase 1 — Shared components

### Task 5: DripDivider component

**Files:**
- Create: `frontend/src/components/DripDivider.jsx`

- [ ] **Step 1: Create the component**

```jsx
export default function DripDivider({ fill = 'var(--color-blush)', flip = false, className = '' }) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 800 36"
        preserveAspectRatio="none"
        className="block w-[110%] -ml-[5%] h-9 anim-wave-drip"
        style={{ transform: flip ? 'scaleY(-1)' : undefined }}
      >
        <path
          d="M0,0 L0,6 Q20,30 40,8 Q60,28 80,10 Q100,30 120,8 Q140,26 160,12 Q180,30 200,8 Q220,28 240,12 Q260,26 280,8 Q300,30 320,10 Q340,26 360,12 Q380,30 400,8 Q420,28 440,10 Q460,30 480,8 Q500,26 520,12 Q540,30 560,8 Q580,28 600,12 Q620,30 640,8 Q660,26 680,10 Q700,30 720,8 Q740,28 760,12 Q780,30 800,8 L800,0 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

Expected: no errors in `DripDivider.jsx`.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/DripDivider.jsx
git commit -m "Add DripDivider with animated icing wave SVG"
```

---

### Task 6: OrderProcessMarquee component

**Files:**
- Create: `frontend/src/components/OrderProcessMarquee.jsx`

- [ ] **Step 1: Create the component**

```jsx
const STEPS = [
  { num: '01', label: 'Scroll through the page' },
  { num: '02', label: 'Pick a cake of your choice' },
  { num: '03', label: 'Send us a DM on WhatsApp' },
];

export default function OrderProcessMarquee() {
  // Render the steps twice so the marquee can loop seamlessly via translateX -50%
  const loop = [...STEPS, ...STEPS];

  return (
    <div
      className="w-full overflow-hidden bg-rose text-white py-4"
      aria-label="How to order: scroll, pick, message us on WhatsApp"
    >
      <div className="anim-marquee flex whitespace-nowrap gap-12 pl-12 font-display italic text-base sm:text-lg">
        {loop.map((step, i) => (
          <span key={i} className="inline-flex items-center gap-12">
            <span className="inline-flex items-center gap-3">
              <em className="opacity-70 not-italic font-medium">{step.num}</em>
              {step.label}
            </span>
            <span className="text-white/65 not-italic text-xl">→</span>
          </span>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/OrderProcessMarquee.jsx
git commit -m "Add OrderProcessMarquee — 01 Scroll / 02 Pick / 03 DM us"
```

---

### Task 7: CategoryIcons SVG library

**Files:**
- Create: `frontend/src/components/CategoryIcons.jsx`

- [ ] **Step 1: Create the component**

```jsx
const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function BirthdayIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M5 22h14v-7H5z" />
      <path d="M5 15c0-3 3-3 3-6 0-1.5-1-2.5-1-2.5M17 15c0-3-3-3-3-6 0-1.5 1-2.5 1-2.5M12 15c0-3 3-3 3-6 0-1.5-1-2.5-1-2.5" />
      <line x1="12" y1="2" x2="12" y2="4" />
      <line x1="8" y1="2" x2="8" y2="4" />
      <line x1="16" y1="2" x2="16" y2="4" />
    </svg>
  );
}

export function WeddingIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M6 21V11a6 6 0 0112 0v10" />
      <path d="M4 21h16" />
      <path d="M8 11V8a4 4 0 018 0v3" />
      <path d="M12 3V1" />
      <circle cx="12" cy="6" r="1" />
    </svg>
  );
}

export function AnniversaryIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M12 21s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 11c0 5.5-7 10-7 10z" />
    </svg>
  );
}

export function CupcakeIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M7 13h10l-1 8H8z" />
      <path d="M9 13V10a3 3 0 016 0v3" />
      <path d="M12 4V2" />
      <circle cx="12" cy="7" r="0.8" />
    </svg>
  );
}

export function CustomIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

export function WomensDayIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M12 3l1.7 4 4.3.5-3.1 3 .8 4.3L12 12.8 8.3 14.8l.8-4.3-3.1-3 4.3-.5L12 3z" />
    </svg>
  );
}

/** Pick an icon component by category name (case-insensitive, falls back to CustomIcon). */
export function iconForCategory(name) {
  const n = (name || '').toLowerCase();
  if (n.includes('birthday')) return BirthdayIcon;
  if (n.includes('wedding')) return WeddingIcon;
  if (n.includes('anniversary')) return AnniversaryIcon;
  if (n.includes('cupcake') || n.includes('pastr')) return CupcakeIcon;
  if (n.includes('women')) return WomensDayIcon;
  return CustomIcon;
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/CategoryIcons.jsx
git commit -m "Add CategoryIcons SVG library + iconForCategory dispatcher"
```

---

## Phase 2 — Sitewide chrome

### Task 8: Rebuild Navbar

**Files:**
- Modify: `frontend/src/components/Navbar.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/components/Navbar.jsx`**

```jsx
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { whatsappUrl } from '../utils/whatsapp.js';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/cakes', label: 'Cakes' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isActive = (path) => pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[68px]">
          <Link to="/" className="font-display text-xl sm:text-2xl font-semibold text-ink tracking-tight">
            <span className="text-rose">Mhide</span>Cakes
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 ${
                  isActive(link.to) ? 'text-rose' : 'text-ink/70 hover:text-rose'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-whatsapp shine-sweep text-xs py-2.5 px-5"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2} />
            Order
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2 rounded-full hover:bg-rose/10 transition-colors duration-300"
          >
            {menuOpen
              ? <X className="w-5 h-5 text-ink/70" strokeWidth={1.75} />
              : <Menu className="w-5 h-5 text-ink/70" strokeWidth={1.75} />
            }
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-5 space-y-1 border-t border-ink/5 pt-3">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                  isActive(link.to)
                    ? 'text-rose bg-blush'
                    : 'text-ink/80 hover:text-rose hover:bg-blush'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 mx-3 btn-whatsapp shine-sweep w-[calc(100%-1.5rem)] py-3 text-sm"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2} />
              Order via WhatsApp
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Visual check**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173. Confirm:
- Logo reads "**Mhide**Cakes" (Mhide in vivid pink #EC4180, Cakes in dark ink)
- Nav links are uppercase, tracked, dark
- Right-side has a green WhatsApp pill with a shimmering highlight passing across it every ~3s
- Resize to mobile width: nav collapses to hamburger, drawer toggles open
- The page below the navbar still looks broken (HeroSection etc not yet updated) — that is expected

Stop dev server.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/components/Navbar.jsx
git commit -m "Rebuild Navbar: rose Mhide wordmark, WhatsApp pill, uppercase links"
```

---

### Task 9: Refresh Footer

**Files:**
- Modify: `frontend/src/components/Footer.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/components/Footer.jsx`**

```jsx
import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, MapPin, Music2 } from 'lucide-react';
import { whatsappUrl } from '../utils/whatsapp.js';

export default function Footer() {
  return (
    <footer className="bg-ink text-white/55">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display text-2xl font-semibold text-white mb-3">
              <span className="text-rose-hot">Mhide</span>Cakes
            </p>
            <p className="text-sm leading-relaxed text-white/45 max-w-xs">
              Premium handcrafted cakes made fresh to order for every celebration.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/65 mb-5">Navigate</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-rose-hot transition-colors duration-300">Home</Link></li>
              <li><Link to="/cakes" className="hover:text-rose-hot transition-colors duration-300">Cakes</Link></li>
              <li><Link to="/about" className="hover:text-rose-hot transition-colors duration-300">About</Link></li>
              <li><Link to="/contact" className="hover:text-rose-hot transition-colors duration-300">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/65 mb-5">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5"><Phone className="w-3.5 h-3.5 text-rose-hot" strokeWidth={1.5} /> 0811 635 4898</li>
              <li className="flex items-center gap-2.5"><Mail className="w-3.5 h-3.5 text-rose-hot" strokeWidth={1.5} /> hello@mhidecakes.com</li>
              <li className="flex items-center gap-2.5"><MapPin className="w-3.5 h-3.5 text-rose-hot" strokeWidth={1.5} /> 123 Baker St, Sweet City</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/65 mb-5">Follow</h4>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/irem41779?igsh=NGdtdDg4d2p3MDVt" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-rose-hot/15 hover:border-rose-hot/40 transition-all duration-300" aria-label="Instagram">
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a href="https://www.tiktok.com/@mhidescakesandsuprise1?_r=1&_t=ZS-95E1LRrwOii" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-rose-hot/15 hover:border-rose-hot/40 transition-all duration-300" aria-label="TikTok">
                <Music2 className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-rose-hot/15 hover:border-rose-hot/40 transition-all duration-300" aria-label="WhatsApp">
                <Phone className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-6 text-center text-[11px] text-white/25 tracking-[0.12em]">
          © {new Date().getFullYear()} MhideCakesandMore. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Visual check**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173, scroll to footer. Confirm:
- Background is near-black ink
- "Mhide" is rose-hot pink, "Cakes" is white
- Section headers are tracked uppercase white
- Phone/Mail/Pin icons are rose-hot
- Social pills are circular with hover-fill rose-hot tint

Stop dev server.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/components/Footer.jsx
git commit -m "Refresh Footer with new tokens and rose-hot social accents"
```

---

## Phase 3 — Home page

### Task 10: Rebuild HeroSection

**Files:**
- Modify: `frontend/src/components/HeroSection.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/components/HeroSection.jsx`**

```jsx
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../utils/whatsapp.js';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85';

const SPARKLE_PATH = 'M12 1l1.5 7.5L21 10l-7.5 1.5L12 19l-1.5-7.5L3 10l7.5-1.5L12 1z';
const SPARKLES = [
  { top: '6%',   right: '10%', delay: '0s',    color: 'text-rose',     size: 'w-5 h-5'   },
  { top: '35%',  left: '-2%',  delay: '0.5s',  color: 'text-rose-hot', size: 'w-4 h-4'   },
  { bottom: '20%', left: '6%', delay: '1s',    color: 'text-gold',     size: 'w-6 h-6'   },
  { bottom: '8%',  right: '20%', delay: '1.6s', color: 'text-gold',    size: 'w-4 h-4'   },
];

const CONFETTI = [
  { left: '5%',  delay: '0s',   color: 'bg-rose',     shape: 'rounded-full' },
  { left: '18%', delay: '0.6s', color: 'bg-gold',     shape: 'rounded-sm'   },
  { left: '32%', delay: '1.2s', color: 'bg-rose-hot', shape: 'rounded-full' },
  { left: '70%', delay: '1.8s', color: 'bg-mint',     shape: 'rounded-sm'   },
  { left: '85%', delay: '2.4s', color: 'bg-rose',     shape: 'rounded-full' },
  { left: '94%', delay: '3s',   color: 'bg-gold',     shape: 'rounded-sm'   },
];

export default function HeroSection() {
  return (
    <section className="relative bg-blush overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            className={`absolute bottom-0 w-1.5 h-1.5 ${c.color} ${c.shape} anim-confetti opacity-80`}
            style={{ left: c.left, animationDelay: c.delay }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-20 sm:pt-36 sm:pb-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-lg">
            <p className="eyebrow mb-5">— Handcrafted with love</p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.02] text-ink mb-6 tracking-[-0.02em]">
              Freshly baked
              <br />
              cakes <em className="text-rose-gradient anim-shimmer not-italic font-medium" style={{ fontStyle: 'italic' }}>made with love.</em>
            </h1>

            <p className="text-base text-muted leading-relaxed mb-10 max-w-md">
              Custom cakes shaped by hand, baked to order with premium ingredients.
              From birthdays to weddings — and every reason in between.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp shine-sweep px-7 py-3.5"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2} />
                Order via WhatsApp
              </a>
              <Link to="/cakes" className="btn-outline px-7 py-3.5">
                View Cakes
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px] aspect-square">
              <div
                className="absolute inset-0 rounded-full anim-halo"
                style={{ background: 'radial-gradient(circle, rgba(236,65,128,0.4) 0%, transparent 65%)' }}
                aria-hidden="true"
              />

              <div className="absolute inset-[8%] rounded-full overflow-hidden anim-float-rot shadow-[0_30px_60px_-20px_rgba(236,65,128,0.35)]">
                <img
                  src={HERO_IMAGE}
                  alt="A freshly baked celebration cake"
                  className="w-full h-full object-cover"
                />
              </div>

              {SPARKLES.map((s, i) => (
                <span
                  key={i}
                  className={`absolute ${s.color} ${s.size} anim-sparkle`}
                  style={{
                    top: s.top, bottom: s.bottom, left: s.left, right: s.right,
                    animationDelay: s.delay,
                  }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                    <path d={SPARKLE_PATH} />
                  </svg>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Visual check**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173. Confirm:
- Hero section background is blush pink
- Left column: italic eyebrow, large serif headline with the italic "made with love" rendering in shimmering pink gradient
- Right column: circular cake image with a glowing halo behind it, gently rising and rotating
- 4 sparkle stars around the cake fading and rotating at staggered intervals
- 6 confetti dots rising in the background
- Two CTAs visible: green WhatsApp pill (with shine sweep) and black outline "View Cakes" button

Stop dev server.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/components/HeroSection.jsx
git commit -m "Rebuild HeroSection with halo, sparkles, confetti, gradient italic"
```

---

### Task 11: Rebuild CategoryScroll with illustrated icons

**Files:**
- Modify: `frontend/src/components/CategoryScroll.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/components/CategoryScroll.jsx`**

```jsx
import { Link } from 'react-router-dom';
import FadeIn from './FadeIn';
import { BirthdayIcon, WeddingIcon, AnniversaryIcon, CupcakeIcon, CustomIcon, WomensDayIcon } from './CategoryIcons';

const CATEGORIES = [
  { id: 1, name: "Women's Day", Icon: WomensDayIcon },
  { id: 2, name: 'Birthday',    Icon: BirthdayIcon    },
  { id: 3, name: 'Wedding',     Icon: WeddingIcon     },
  { id: 4, name: 'Anniversary', Icon: AnniversaryIcon },
  { id: 5, name: 'Cupcakes',    Icon: CupcakeIcon     },
  { id: 6, name: 'Custom',      Icon: CustomIcon      },
];

export default function CategoryScroll() {
  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto">
      <FadeIn>
        <div className="text-center mb-12">
          <p className="eyebrow mb-2">Discover our</p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink">
            Cake Collection
          </h2>
        </div>
      </FadeIn>

      <FadeIn>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/cakes?category=${cat.id}`}
              className="group flex flex-col items-center gap-3"
            >
              <span className="relative flex items-center justify-center w-[88px] h-[88px]">
                <span className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-rose/60 anim-spin-slow group-hover:border-rose" aria-hidden="true" />
                <span className="relative w-[72px] h-[72px] rounded-full border-[1.5px] border-rose bg-white flex items-center justify-center text-rose transition-all duration-300 group-hover:bg-rose group-hover:text-white group-hover:-translate-y-1 group-hover:shadow-[0_12px_24px_-8px_rgba(236,65,128,0.45)]">
                  <cat.Icon className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />
                </span>
              </span>
              <span className="text-xs sm:text-sm font-medium text-ink">{cat.name}</span>
            </Link>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Visual check**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173. Scroll past hero. Confirm:
- Centered italic eyebrow "Discover our" + serif h2 "Cake Collection"
- Row of 6 circular illustrated category icons (rose outline on white)
- Each icon has a slowly rotating dashed ring behind it
- Hover any icon: it fills rose, lifts, casts rose shadow

Stop dev server.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/components/CategoryScroll.jsx
git commit -m "Rebuild CategoryScroll with illustrated icons and rotating ring"
```

---

### Task 12: Rebuild CakeCard

**Files:**
- Modify: `frontend/src/components/CakeCard.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/components/CakeCard.jsx`**

```jsx
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CakeCard({ cake }) {
  return (
    <Link
      to={`/cake/${cake.id}`}
      className="group block bg-white border border-ink/8 rounded-2xl overflow-hidden transition-all duration-400 shadow-[0_4px_14px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(236,65,128,0.18)]"
    >
      <div className="relative overflow-hidden aspect-square bg-blush">
        <img
          src={cake.image_url}
          alt={cake.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
        />
        {cake.is_featured && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 text-rose text-[10px] font-semibold tracking-[0.18em] uppercase rounded-full anim-wobble origin-center">
            ★ Featured
          </span>
        )}
      </div>
      <div className="p-5 text-center">
        <h3 className="font-display text-lg font-medium text-ink mb-1.5">{cake.name}</h3>
        <p className="text-xs text-muted line-clamp-2 leading-relaxed mb-3">{cake.description}</p>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-rose border-b border-rose pb-0.5 group-hover:text-rose-hot group-hover:border-rose-hot transition-colors">
          View details
          <ArrowRight className="w-3 h-3" strokeWidth={2} />
        </span>
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/CakeCard.jsx
git commit -m "Rebuild CakeCard: centered text, View details link, rose hover shadow"
```

---

### Task 13: Rebuild FeaturedCakes with flavor tabs

**Files:**
- Modify: `frontend/src/components/FeaturedCakes.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/components/FeaturedCakes.jsx`**

```jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getProducts } from '../api';
import CakeCard from './CakeCard';
import FadeIn from './FadeIn';

const FLAVORS = ['Vanilla', 'Chocolate', 'Strawberry', 'Blueberry'];

const fallbackCakes = [
  { id: 1, name: 'Rose Velvet Dream',       description: 'A luxurious red velvet cake layered with rose-infused cream cheese frosting.', image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', is_featured: true },
  { id: 2, name: 'Chocolate Truffle Tower', description: 'Rich dark chocolate sponge with Belgian truffle ganache.',                       image_url: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600', is_featured: true },
  { id: 3, name: 'Caramel Macchiato Cake',  description: 'Coffee-infused layers with salted caramel buttercream.',                          image_url: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600', is_featured: true },
  { id: 4, name: 'Strawberry Cloud',        description: 'Light vanilla sponge with fresh strawberry compote.',                             image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600', is_featured: true },
];

export default function FeaturedCakes() {
  const [cakes, setCakes] = useState([]);
  const [activeFlavor, setActiveFlavor] = useState(FLAVORS[0]);

  useEffect(() => {
    getProducts({ featured: true })
      .then(({ data }) => setCakes(Array.isArray(data) && data.length ? data.slice(0, 4) : fallbackCakes))
      .catch(() => setCakes(fallbackCakes));
  }, []);

  // Flavor tabs are presentational on the Home strip (filtering requires a backend `flavor` field that
  // doesn't exist yet — out of scope per spec §5). The active flavor styles the tab; cakes shown stay the same.
  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 bg-canvas">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-8">
            <p className="eyebrow mb-2">Explore exquisite flavours of</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink">
              Birthday Cakes
            </h2>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="flex justify-center mb-12">
            <div className="inline-flex gap-1 p-1.5 bg-blush-deep rounded-full">
              {FLAVORS.map((flavor) => (
                <button
                  key={flavor}
                  onClick={() => setActiveFlavor(flavor)}
                  className={`px-4 sm:px-5 py-2 text-xs font-semibold rounded-full transition-all duration-300 ${
                    activeFlavor === flavor
                      ? 'bg-white text-rose shadow-sm'
                      : 'text-ink/65 hover:text-rose'
                  }`}
                >
                  {flavor}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {cakes.map((cake, i) => (
            <FadeIn key={cake.id} delay={i * 0.08}>
              <CakeCard cake={cake} />
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="text-center mt-12">
            <Link to="/cakes" className="btn-outline px-7 py-3.5 group">
              View All Cakes
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/FeaturedCakes.jsx
git commit -m "Rebuild FeaturedCakes with eyebrow header and flavor tabs"
```

---

### Task 14: BestSellerSpotlight component

**Files:**
- Create: `frontend/src/components/BestSellerSpotlight.jsx`

- [ ] **Step 1: Create the component**

```jsx
import { useEffect, useState } from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api';
import { whatsappUrl } from '../utils/whatsapp.js';
import FadeIn from './FadeIn';

const FALLBACK = {
  id: 1,
  name: 'Fruit Tart Chocolate',
  description: "Layers of dark chocolate sponge with fresh seasonal fruit and a thin chocolate ganache. Made fresh on Saturdays.",
  image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900&q=85',
};

export default function BestSellerSpotlight() {
  const [cake, setCake] = useState(FALLBACK);

  useEffect(() => {
    // No dedicated "is_bestseller" flag on the backend yet — pick the first featured cake as a stand-in.
    getProducts({ featured: true })
      .then(({ data }) => {
        if (Array.isArray(data) && data.length) setCake(data[0]);
      })
      .catch(() => {});
  }, []);

  const orderMessage = `Hi! I'd like to order the ${cake.name}`;

  return (
    <section className="py-12 sm:py-16 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="bg-gradient-to-br from-blush to-blush-deep rounded-3xl p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative aspect-square max-w-[420px] mx-auto w-full">
              <div
                className="absolute inset-0 rounded-full anim-halo"
                style={{ background: 'radial-gradient(circle, rgba(236,65,128,0.35) 0%, transparent 65%)' }}
                aria-hidden="true"
              />
              <div className="absolute inset-[6%] rounded-full overflow-hidden anim-float-rot shadow-[0_30px_60px_-20px_rgba(236,65,128,0.35)]">
                <img src={cake.image_url} alt={cake.name} className="w-full h-full object-cover" />
              </div>
            </div>

            <div>
              <p className="eyebrow mb-2">Taste the</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink mb-2 tracking-[-0.01em]">
                Best Seller of the Week
              </h2>
              <p className="font-display text-xl sm:text-2xl text-rose font-medium mb-5">
                {cake.name}
              </p>
              <p className="text-sm text-muted leading-relaxed mb-7 max-w-md">
                {cake.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp shine-sweep px-6 py-3.5"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={2} />
                  Order this cake
                </a>
                <Link to={`/cake/${cake.id}`} className="btn-outline px-6 py-3.5">
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/BestSellerSpotlight.jsx
git commit -m "Add BestSellerSpotlight with halo, float, prefilled WhatsApp CTA"
```

---

### Task 15: Refresh Testimonials styling

**Files:**
- Modify: `frontend/src/components/Testimonials.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/components/Testimonials.jsx`**

```jsx
import { Star, Quote } from 'lucide-react';
import FadeIn from './FadeIn';

const TESTIMONIALS = [
  { name: 'Sarah Mitchell',  role: 'Birthday Party',   rating: 5, text: "The Rose Velvet Dream was absolutely stunning! Every bite was pure heaven. My guests couldn't stop talking about it.", avatar: 'S' },
  { name: 'James Chen',      role: 'Wedding Cake',     rating: 5, text: 'MhideCakes made our wedding cake dreams come true. The attention to detail made our special day even more memorable.', avatar: 'J' },
  { name: 'Emily Rodriguez', role: 'Regular Customer', rating: 5, text: "I've tried every bakery in town and nothing compares. The Caramel Macchiato Cake is my absolute favorite.",            avatar: 'E' },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 bg-blush">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="eyebrow mb-2">From our</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink">
              Happy Customers
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="p-7 rounded-2xl bg-white border border-ink/8 shadow-[0_4px_14px_rgba(0,0,0,0.03)]">
                <Quote className="w-8 h-8 text-rose/30 mb-4" strokeWidth={1.5} />
                <div className="flex gap-0.5 mb-4">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className={`w-3.5 h-3.5 ${star <= t.rating ? 'text-gold fill-gold' : 'text-ink/10'}`} />
                  ))}
                </div>
                <p className="text-muted leading-relaxed text-sm mb-6 italic font-display">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-5 border-t border-ink/8">
                  <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center text-rose font-display font-semibold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-ink text-sm">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/Testimonials.jsx
git commit -m "Refresh Testimonials: blush bg, Fraunces quote text, ink avatars"
```

---

### Task 16: Rewrite Home page

**Files:**
- Modify: `frontend/src/pages/Home.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/pages/Home.jsx`**

```jsx
import HeroSection from '../components/HeroSection';
import DripDivider from '../components/DripDivider';
import OrderProcessMarquee from '../components/OrderProcessMarquee';
import CategoryScroll from '../components/CategoryScroll';
import FeaturedCakes from '../components/FeaturedCakes';
import BestSellerSpotlight from '../components/BestSellerSpotlight';
import Testimonials from '../components/Testimonials';
import FadeIn from '../components/FadeIn';
import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../utils/whatsapp.js';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <DripDivider fill="var(--color-blush)" />
      <OrderProcessMarquee />

      <CategoryScroll />
      <FeaturedCakes />
      <BestSellerSpotlight />
      <Testimonials />

      <FadeIn>
        <section className="py-20 sm:py-24 px-5 sm:px-8">
          <div className="max-w-3xl mx-auto text-center bg-blush rounded-3xl px-8 py-16 sm:px-16 sm:py-20">
            <p className="eyebrow mb-3">— One more thing</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink mb-4 tracking-[-0.01em]">
              Ready to order your dream cake?
            </h2>
            <p className="text-muted mb-9 max-w-md mx-auto text-sm leading-relaxed">
              Whether it's a birthday, wedding, or just because — we'll make it unforgettable.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp shine-sweep inline-flex px-8 py-3.5"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2} />
              Order via WhatsApp
            </a>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Visual check — full Home page top to bottom**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173. Walk top to bottom and confirm:

1. **Hero** — pink band, circular cake with halo + sparkles + floating, gradient italic "made with love", confetti rising
2. **Drip divider** — wavy pink icing dripping into white below, sways side-to-side
3. **Marquee** — rose strip with italic "01 Scroll through the page → 02 Pick a cake of your choice → 03 Send us a DM on WhatsApp →" scrolling
4. **Cake Collection** — centered eyebrow + title, 6 illustrated category icons with rotating dashed rings
5. **Birthday Cakes** — flavor tab row (Vanilla / Chocolate / Strawberry / Blueberry), 4 product cards in a grid, "View All Cakes" button below
6. **Best Seller of the Week** — gradient blush block, circular cake halo, italic "Taste the" + serif heading + cake name in rose + WhatsApp green CTA
7. **Happy Customers** — blush band, 3 testimonial cards with italic serif quotes
8. **Final CTA panel** — blush block with WhatsApp green pill

Stop dev server.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/pages/Home.jsx
git commit -m "Rewrite Home page: hero→drip→marquee→categories→featured→bestseller→reviews→CTA"
```

---

### Task 17: Delete HowItWorks

**Files:**
- Delete: `frontend/src/components/HowItWorks.jsx`

- [ ] **Step 1: Confirm nothing else imports it**

```bash
cd frontend && grep -r "HowItWorks" src
```

Expected output: empty (Home.jsx was the only importer; it's already updated).

If anything else still references it, fix that file first before deletion.

- [ ] **Step 2: Delete the file**

```bash
cd frontend && rm src/components/HowItWorks.jsx
```

- [ ] **Step 3: Verify build still passes**

```bash
cd frontend && npm run build
```

- [ ] **Step 4: Commit**

```bash
git add -u
git commit -m "Remove HowItWorks (replaced by OrderProcessMarquee)"
```

---

## Phase 4 — Other pages

### Task 18: Rewrite Cakes listing

**Files:**
- Modify: `frontend/src/pages/Cakes.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/pages/Cakes.jsx`**

```jsx
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getCategories } from '../api';
import CakeCard from '../components/CakeCard';
import FadeIn from '../components/FadeIn';
import { iconForCategory } from '../components/CategoryIcons';

const fallbackCakes = [
  { id: 1, name: 'Rose Velvet Dream',       description: 'Luxurious red velvet with rose-infused cream cheese frosting.',           image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', is_featured: true  },
  { id: 2, name: 'Chocolate Truffle Tower', description: 'Rich dark chocolate sponge with Belgian truffle ganache.',                image_url: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600', is_featured: true  },
  { id: 3, name: 'Caramel Macchiato Cake',  description: 'Coffee-infused layers with salted caramel buttercream.',                   image_url: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600', is_featured: true  },
  { id: 4, name: 'Strawberry Cloud',        description: 'Light vanilla sponge with fresh strawberry compote.',                      image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600', is_featured: true  },
  { id: 5, name: 'Lemon Bliss',             description: 'Zesty lemon cake with vanilla bean Swiss meringue buttercream.',           image_url: 'https://images.unsplash.com/photo-1519869325930-281384f7f724?w=600', is_featured: false },
  { id: 6, name: 'Tiramisu Layer Cake',     description: 'Classic Italian tiramisu reimagined as a stunning layered cake.',          image_url: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600', is_featured: false },
];

const fallbackCategories = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Birthday' },
  { id: 2, name: 'Wedding' },
  { id: 3, name: 'Cupcakes' },
  { id: 4, name: 'Pastries' },
  { id: 5, name: 'Custom' },
];

export default function Cakes() {
  const [cakes, setCakes] = useState([]);
  const [categories, setCategories] = useState(fallbackCategories);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = parseInt(searchParams.get('category') || '0', 10);

  useEffect(() => {
    getCategories()
      .then(({ data }) => setCategories(Array.isArray(data) ? [{ id: 0, name: 'All' }, ...data] : fallbackCategories))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = activeCategory ? { category_id: activeCategory } : {};
    getProducts(params)
      .then(({ data }) => setCakes(Array.isArray(data) && data.length ? data : fallbackCakes))
      .catch(() => setCakes(fallbackCakes))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const handleCategory = (id) => {
    if (id === 0) setSearchParams({});
    else setSearchParams({ category: id.toString() });
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="eyebrow mb-2">Our</p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-ink mb-4 tracking-[-0.02em]">
              Cake Collection
            </h1>
            <p className="text-muted text-sm max-w-md mx-auto leading-relaxed">
              Each cake is handcrafted with premium ingredients and decorated with care.
              Browse the collection and tap one for full details.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-5 mb-14">
            {categories.map((cat) => {
              const Icon = cat.id === 0 ? null : iconForCategory(cat.name);
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategory(cat.id)}
                  className={`group flex flex-col items-center gap-2 transition-transform duration-300 hover:-translate-y-1`}
                >
                  <span className={`w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full border-[1.5px] flex items-center justify-center transition-all duration-300 ${
                    active
                      ? 'bg-rose text-white border-rose shadow-[0_12px_24px_-8px_rgba(236,65,128,0.45)]'
                      : 'bg-white text-rose border-rose/60 hover:border-rose'
                  }`}>
                    {Icon
                      ? <Icon className="w-7 h-7" />
                      : <span className="font-display text-base font-medium">All</span>
                    }
                  </span>
                  <span className={`text-[11px] font-semibold tracking-[0.12em] uppercase ${active ? 'text-rose' : 'text-ink/60'}`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeIn>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-muted font-display italic text-lg animate-pulse">Baking up the gallery…</p>
          </div>
        ) : cakes.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted font-display italic text-base">No cakes match — try another category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {cakes.map((cake, i) => (
              <FadeIn key={cake.id} delay={i * 0.06}>
                <CakeCard cake={cake} />
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Visual check**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173/cakes. Confirm:
- Italic "Our" + serif "Cake Collection" centered header
- Row of category circles using illustrated icons (All / Birthday / Wedding / Cupcakes / Pastries / Custom)
- Active category fills rose; clicking changes the URL (`?category=N`) and reloads the grid
- Product grid uses the new CakeCard with centered text + "View details →"
- Loading state shows italic "Baking up the gallery…"

Stop dev server.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/pages/Cakes.jsx
git commit -m "Rewrite Cakes page with illustrated category filter and new card grid"
```

---

### Task 19: Rewrite CakeDetail

**Files:**
- Modify: `frontend/src/pages/CakeDetail.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/pages/CakeDetail.jsx`**

```jsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { getProduct } from '../api';
import { whatsappUrl } from '../utils/whatsapp.js';
import FadeIn from '../components/FadeIn';

const fallbackCake = {
  id: 1,
  name: 'Rose Velvet Dream',
  description: "A luxurious red velvet cake layered with rose-infused cream cheese frosting. Three layers of moist red velvet sponge, filled with delicate rose cream cheese, and finished with elegant piped rosettes. Perfect for birthdays, anniversaries, or any occasion that calls for something truly special.",
  image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85',
  sizes: '6-inch,8-inch,10-inch',
  flavors: 'Vanilla,Chocolate,Red Velvet',
  is_featured: true,
};

export default function CakeDetail() {
  const { id } = useParams();
  const [cake, setCake] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    getProduct(id)
      .then(({ data }) => setCake(data))
      .catch(() => setCake(fallbackCake))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="pt-32 min-h-screen flex items-center justify-center">
        <p className="text-muted font-display italic text-lg animate-pulse">Plating the cake…</p>
      </div>
    );
  }

  if (!cake) return null;

  const sizes = cake.sizes ? cake.sizes.split(',') : [];
  const flavors = cake.flavors ? cake.flavors.split(',') : [];
  const orderMsg = `Hi! I'd like to order the ${cake.name}`;

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <Link to="/cakes" className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-muted hover:text-rose transition-colors duration-300 mb-10">
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
            Back to collection
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <FadeIn animation="reveal-slide">
            <div className="relative aspect-square">
              <div
                className="absolute inset-0 rounded-full anim-halo"
                style={{ background: 'radial-gradient(circle, rgba(236,65,128,0.30) 0%, transparent 65%)' }}
                aria-hidden="true"
              />
              <div className="absolute inset-[4%] rounded-3xl overflow-hidden bg-blush shadow-[0_30px_60px_-20px_rgba(236,65,128,0.30)]">
                <img src={cake.image_url} alt={cake.name} className="w-full h-full object-cover" />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="py-4">
              {cake.is_featured && (
                <span className="inline-block px-2.5 py-1 bg-blush text-rose text-[10px] font-semibold tracking-[0.18em] uppercase rounded-full mb-5">
                  ★ Featured
                </span>
              )}

              <p className="eyebrow mb-2">— Made fresh to order</p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-ink mb-5 tracking-[-0.02em]">
                {cake.name}
              </h1>

              <p className="text-muted leading-relaxed mb-8">
                {cake.description}
              </p>

              {sizes.length > 0 && (
                <div className="mb-6">
                  <p className="text-[11px] font-semibold text-muted/70 uppercase tracking-[0.2em] mb-3">Available Sizes</p>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map((size) => (
                      <span key={size} className="px-4 py-2 text-sm rounded-full border border-ink/15 text-ink">
                        {size.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {flavors.length > 0 && (
                <div className="mb-10">
                  <p className="text-[11px] font-semibold text-muted/70 uppercase tracking-[0.2em] mb-3">Available Flavors</p>
                  <div className="flex flex-wrap gap-2">
                    {flavors.map((flavor) => (
                      <span key={flavor} className="px-4 py-2 text-sm rounded-full border border-ink/15 text-ink">
                        {flavor.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <a
                href={whatsappUrl(orderMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp shine-sweep w-full sm:w-auto px-9 py-4 text-sm"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2} />
                Order via WhatsApp
              </a>

              <p className="text-xs text-muted/55 mt-4 max-w-md">
                Tap above and we'll pick up the conversation on WhatsApp — sizing, flavors, pickup details all sorted there.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Visual check**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173/cake/1. Confirm:
- "Back to collection" link, uppercase, top-left
- 2-column layout: large image with halo behind it on left, content on right
- Eyebrow + h1, body, size pills, flavor pills
- WhatsApp pill with shine, text says "Order via WhatsApp"
- Right-click the WhatsApp link → Copy link → URL contains `text=Hi!%20I'd%20like%20to%20order%20the%20Rose%20Velvet%20Dream` (or whatever cake.name is)

Stop dev server.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/pages/CakeDetail.jsx
git commit -m "Rewrite CakeDetail with halo image, eyebrow, prefilled WhatsApp"
```

---

### Task 20: Rewrite About

**Files:**
- Modify: `frontend/src/pages/About.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/pages/About.jsx`**

```jsx
import FadeIn from '../components/FadeIn';
import { Heart, Award, Leaf } from 'lucide-react';

const VALUES = [
  { Icon: Heart,  title: 'Made with Love',   description: 'Every cake is crafted with passion and attention to detail, ensuring each bite is a memorable experience.' },
  { Icon: Award,  title: 'Premium Quality',  description: 'We use only the finest ingredients sourced from trusted suppliers to create our signature flavors.' },
  { Icon: Leaf,   title: 'Fresh & Natural',  description: 'No artificial preservatives or flavors. Everything is baked fresh for your special occasion.' },
];

export default function About() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="eyebrow mb-2">— Our Story</p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-ink mb-4 tracking-[-0.02em]">
              About <span className="text-rose">MhideCakes</span>
            </h1>
            <p className="text-muted max-w-lg mx-auto leading-relaxed">
              A passion for baking turned into a dream of creating beautiful, delicious cakes
              for every celebration.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          <FadeIn animation="slide-in-left">
            <div className="relative aspect-[4/3]">
              <div
                className="absolute inset-0 rounded-3xl"
                style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(236,65,128,0.2) 0%, transparent 70%)' }}
                aria-hidden="true"
              />
              <div className="relative rounded-3xl overflow-hidden h-full bg-blush shadow-[0_30px_60px_-20px_rgba(236,65,128,0.20)]">
                <img
                  src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=900&q=85"
                  alt="A baker decorating a cake"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn animation="slide-in-right">
            <div>
              <p className="eyebrow mb-2">Since day one</p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink mb-6 tracking-[-0.01em]">
                Crafting sweet memories, one cake at a time.
              </h2>
              <div className="space-y-4 text-muted leading-relaxed text-sm sm:text-base">
                <p>
                  MhideCakes started from a simple love of baking — experimenting with recipes in a home kitchen,
                  perfecting flavors, and sharing creations with family and friends.
                </p>
                <p>
                  What began as a hobby quickly grew into something more. The joy on people's faces when they
                  saw and tasted our cakes inspired us to turn this passion into a business.
                </p>
                <p>
                  Today, we specialize in custom cakes for birthdays, weddings, and all of life's special moments.
                  Every order is made from scratch with premium ingredients and decorated with care.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {VALUES.map((v, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="text-center p-8 rounded-2xl bg-white border border-ink/8 shadow-[0_4px_14px_rgba(0,0,0,0.03)]">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blush flex items-center justify-center">
                  <v.Icon className="w-6 h-6 text-rose" strokeWidth={1.5} />
                </div>
                <h3 className="font-display font-semibold text-lg text-ink mb-2">{v.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{v.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Visual check**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173/about. Confirm:
- Italic eyebrow + serif h1 with "MhideCakes" in rose
- 2-column section: baker image (left, with subtle rose halo) + story (right) with eyebrow + h2
- 3 value cards below using blush-circle icons

Stop dev server.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/pages/About.jsx
git commit -m "Rewrite About page with eyebrow, halo image, refined value cards"
```

---

### Task 21: Rewrite Contact

**Files:**
- Modify: `frontend/src/pages/Contact.jsx` (full replacement)

- [ ] **Step 1: Replace `frontend/src/pages/Contact.jsx`**

```jsx
import { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Send, Music2, MessageCircle } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { whatsappUrl } from '../utils/whatsapp.js';

const WA_INQUIRE = whatsappUrl("Hi! I'd like to inquire about a cake");

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="eyebrow mb-2">— Get in Touch</p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-ink mb-4 tracking-[-0.02em]">
              Contact Us
            </h1>
            <p className="text-muted max-w-md mx-auto leading-relaxed">
              Have a question or want to place an order? We'd love to hear from you.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <FadeIn>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-medium text-ink mb-8">
                Reach out anytime
              </h2>

              <div className="space-y-6 mb-10">
                <a href={WA_INQUIRE} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-full bg-whatsapp/15 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-whatsapp" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-sm mb-0.5 group-hover:text-rose transition-colors">WhatsApp</p>
                    <p className="text-muted text-sm">0811 635 4898</p>
                    <p className="text-xs text-muted/55 mt-1">Fastest way to reach us</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-blush flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-rose" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-sm mb-0.5">Email</p>
                    <p className="text-muted text-sm">hello@mhidecakes.com</p>
                  </div>
                </div>

                <a href="https://www.instagram.com/irem41779?igsh=NGdtdDg4d2p3MDVt" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-full bg-blush flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-5 h-5 text-rose" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-sm mb-0.5 group-hover:text-rose transition-colors">Instagram</p>
                    <p className="text-muted text-sm">@mhidecakes</p>
                  </div>
                </a>

                <a href="https://www.tiktok.com/@mhidescakesandsuprise1?_r=1&_t=ZS-95E1LRrwOii" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-full bg-blush flex items-center justify-center flex-shrink-0">
                    <Music2 className="w-5 h-5 text-rose" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-sm mb-0.5 group-hover:text-rose transition-colors">TikTok</p>
                    <p className="text-muted text-sm">@mhidescakesandsuprise1</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-sm mb-0.5">Location</p>
                    <p className="text-muted text-sm">123 Baker St, Sweet City</p>
                  </div>
                </div>
              </div>

              <a href={WA_INQUIRE} target="_blank" rel="noopener noreferrer" className="btn-whatsapp shine-sweep px-8 py-3.5">
                <MessageCircle className="w-4 h-4" strokeWidth={2} />
                Message on WhatsApp
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-ink/8 shadow-[0_4px_14px_rgba(0,0,0,0.03)]">
              <h3 className="font-display font-medium text-xl text-ink mb-6">Send a Message</h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-whatsapp/15 flex items-center justify-center">
                    <Send className="w-6 h-6 text-whatsapp" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-display font-medium text-ink mb-2 text-lg">Message Sent!</h4>
                  <p className="text-sm text-muted">We'll get back to you as soon as possible.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                    className="text-rose text-sm font-semibold mt-5 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-[11px] font-semibold text-muted uppercase tracking-[0.18em] mb-2 block">Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-muted uppercase tracking-[0.18em] mb-2 block">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-field"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-muted uppercase tracking-[0.18em] mb-2 block">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="input-field resize-none"
                      placeholder="Tell us about your cake idea…"
                      rows={5}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full py-3.5">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Lint passes**

```bash
cd frontend && npm run lint
```

- [ ] **Step 3: Visual check**

```bash
cd frontend && npm run dev
```

Open http://localhost:5173/contact. Confirm:
- Header with eyebrow + h1
- Left: contact list with circular icons (WhatsApp green, others blush/rose, location gold tint), Message on WhatsApp pill at bottom
- Right: white form card with rose-bordered focus states, primary submit button

Stop dev server.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/pages/Contact.jsx
git commit -m "Rewrite Contact with refined list icons and form styling"
```

---

## Phase 5 — Verification & cleanup

### Task 22: Verify Login & Admin pick up new tokens

**Files:** None modified. This is a visual pass.

- [ ] **Step 1: Start dev server**

```bash
cd frontend && npm run dev
```

- [ ] **Step 2: Visit `/login`**

http://localhost:5173/login

Confirm:
- Background uses canvas (#FFFCFA), not warm cream
- Any "rose" or "chocolate" class usage from before now resolves to the new vivid rose / ink colors
- Form inputs use new `input-field` styles (rose focus ring)
- No console errors

If the page looks visually broken in a way that can't be ignored (e.g., a class that no longer exists silently fails), make the minimal token-replacement edits inline and note them in the commit message.

- [ ] **Step 3: Visit `/admin`**

http://localhost:5173/admin

Same check. The admin is a utility page — visual polish is not required, but it should not be broken.

- [ ] **Step 4: Stop dev server**

- [ ] **Step 5: Commit (only if you made changes)**

```bash
git add -u
git commit -m "Token-only refresh for Login/Admin utility pages"
```

If you made no changes, skip the commit.

---

### Task 23: Final lint + build + full-site visual review

- [ ] **Step 1: Run the test suite**

```bash
cd frontend && npm test
```

Expected: 4 passing (whatsappUrl util tests).

- [ ] **Step 2: Run lint**

```bash
cd frontend && npm run lint
```

Expected: zero errors. If there are errors, fix them before continuing.

- [ ] **Step 3: Run the production build**

```bash
cd frontend && npm run build
```

Expected: build succeeds. Output bundle written to `frontend/dist/`.

- [ ] **Step 4: Run the dev server and walk every page**

```bash
cd frontend && npm run dev
```

Visit and confirm visually:

1. http://localhost:5173/ — full Home flow (hero / drip / marquee / collection / featured / best-seller / testimonials / CTA)
2. http://localhost:5173/cakes — illustrated category filter, product grid
3. http://localhost:5173/cake/1 — detail page with halo image, prefilled WhatsApp link
4. http://localhost:5173/about — story page with halo image
5. http://localhost:5173/contact — contact list + form
6. http://localhost:5173/login — not broken (utility look acceptable)
7. http://localhost:5173/admin — not broken (utility look acceptable)

Test the mobile breakpoint by resizing the browser to ~390px. Confirm:
- Navbar collapses to hamburger
- All hero / sections stack vertically
- No horizontal scrollbars (sometimes the marquee or hero cake overflow can introduce one — if so, add `overflow-x: hidden` to the offending section)

Test `prefers-reduced-motion` (DevTools → Rendering → Emulate CSS media feature → prefers-reduced-motion: reduce):
- Ambient animations stop
- Shine sweeps stop
- Scroll fades are immediate
- Page is still legible and complete

Stop dev server.

- [ ] **Step 5: Commit any fixups**

If steps 1-4 surfaced any issues you patched:

```bash
git add -u
git commit -m "Final fixups from full-site review"
```

- [ ] **Step 6: Push the branch and open PR**

```bash
git push -u origin feature/ui-modernization
gh pr create --title "Modernize UI: Refined Playful direction with motion + WhatsApp-first ordering" --body "$(cat <<'EOF'
## Summary
- New design system: vivid rose palette, Fraunces + Inter, ambient animations (float / sparkle / halo / marquee / drip / confetti / shine).
- Home page restructured: hero → drip → 3-step order marquee → category icons → featured grid with flavor tabs → Best Seller of the Week → testimonials → final CTA. HowItWorks section removed.
- All marketing pages (Home, Cakes, Cake Detail, About, Contact) rebuilt against the new tokens.
- Every order CTA routes to WhatsApp via centralized `whatsappUrl()` util; cart/checkout surfaces stay un-mounted.

Spec: docs/superpowers/specs/2026-05-13-ui-modernization-design.md
Plan: docs/superpowers/plans/2026-05-13-ui-modernization.md

## Test plan
- [ ] Vitest passes (whatsappUrl encoding tests)
- [ ] `npm run lint` clean
- [ ] `npm run build` succeeds
- [ ] Home: hero animations running, marquee scrolling, CTAs open WhatsApp
- [ ] Cakes: category filter changes URL + grid
- [ ] Cake Detail: WhatsApp link includes the cake name in the prefilled message
- [ ] About / Contact render with new tokens
- [ ] Mobile breakpoint (≤390px) has no horizontal scroll
- [ ] `prefers-reduced-motion: reduce` quiets all ambient animation
EOF
)"
```

---

## Self-Review Notes

After drafting this plan, I checked it against the spec:

**Coverage:**
- Tokens (palette + type + spacing + shadows) → Task 3
- Fonts swap → Task 2
- WhatsApp util → Task 4
- Marquee, DripDivider, BestSellerSpotlight, CategoryIcons → Tasks 5/6/7/14
- Navbar + Footer → Tasks 8/9
- HeroSection + CategoryScroll + CakeCard + FeaturedCakes + Testimonials → Tasks 10/11/12/13/15
- Home rewrite + HowItWorks deletion → Tasks 16/17
- Cakes / CakeDetail / About / Contact → Tasks 18/19/20/21
- Login/Admin token pickup → Task 22
- Lint/build/full review → Task 23

**Out-of-scope items (per spec §10) are not in the plan, intentionally:**
- Cart/Stripe code stays untouched
- Backend (FastAPI) untouched
- Best Seller backend flag — using "first featured cake" as documented in Task 14

**Open risks carried from spec into implementation:**
- Motion budget — Task 23 dev-server walk should test on at least one slower device if possible
- Stock photo cohesion — current per-component fallback URLs stay; curation is a follow-up, not blocking
- Backend flag for Best Seller — `getProducts({ featured: true })[0]` is the documented default (Task 14)
