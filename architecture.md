## ⚙️ COMPOSE_SITE IDs (use these EXACT values)

When you call `compose_site`, pass these IDs as-is:
- `paletteId`: `"smoke-ember"`
- `typographyId`: `"bricolage-inter"`

DO NOT invent new IDs from the font names — the bank only knows the registered IDs. If you pass anything other than `"smoke-ember"` / `"bricolage-inter"`, compose_site will reject the call.

---

# Project architecture

> Generated automatically by Sviluppiamo.dev — deterministic, not written by an LLM.

## User request

Build the website for 'Officina Visiva' creative brand-design agency in Milan Porta Romana with editorial hero, portfolio, services, team, process, testimonials, and contact form.

## Agreed plan

Single-page editorial, motion-driven site with navbar, kinetic hero, portfolio grid of 6 case studies, services list, team section, 4-step process, testimonials, contact form, and dense footer including socials, newsletter, and address.

## Design system (HARD LOCK — do not invent alternatives)

```
paletteId:    "smoke-ember"
typographyId: "bricolage-inter"
```

### Colour palette — Smoke Ember (dark)

| Token | Value | Usage |
|---|---|---|
| `primary` | `#DC2626` | primary colour, CTAs |
| `accent` | `#F59E0B` | accent, highlights |
| `bg` | `#121010` | page background |
| `surface` | `#1C1818` | card and section background |
| `ink` | `#F5EDE6` | primary text |
| `inkMuted` | `#A89082` | secondary text, captions |
| `line` | `#2A2320` | borders and dividers |

### Typography — Bricolage × Inter

- **Headings:** Bricolage Grotesque
- **Body:** Inter

Load these fonts from Google Fonts in index.html.

## How to use it

1. Pass the two IDs above to `compose_site` exactly as written.
2. Import `@/styles/bundle` and use `BUNDLE.*` for every element you hand-write.
3. Do not introduce any colour or font outside this table.

---


🎨 DESIGN MOOD: BRUTALIST
Bold, loud, no shadows. Oversized typography, harsh borders, high-contrast. Like a manifesto.
Inspiration: Gumroad, Linear (early), Figma marketing, Vercel

DESIGN TOKENS TO USE:
- Border radius: rounded-none
- Typography: "Space Grotesk" (headings, weight 900) + "JetBrains Mono" (body)
- Heading style: uppercase-tracking
- Background: pure-dark
- Accent style: outline-only
- Spacing rhythm: loose
- Animation personality: technical (entrance delay: 0s)
- Hero style: offset

VISUAL RULES FOR THIS MOOD:

- OVERSIZED typography. h1 should be text-7xl or text-8xl.
- UPPERCASE TRACKING-WIDEST for headings.
- 3-4px solid borders, HARSH box-shadows (box-shadow: 6px 6px 0 currentColor).
- Pure black (#000) backgrounds. High contrast neon accents.
- NO rounded corners. Square everything.
- Text labels instead of icons.
- Grid-breaking layouts — elements don't align neatly.




AVOID (makes site look AI-generated):
- ❌ Default violet/slate Tailwind palette
- ❌ Generic "fade-up on scroll" animations on everything
- ❌ Symmetric 3-column card grids everywhere
- ❌ text-4xl or text-5xl for every heading
- ❌ Centered text alignment by default



🎨 STYLE BUNDLE: BRUTALIST BOLD
Hard edges, thick borders, box shadows offset. Loud and confident.

USE `BUNDLE` FROM "@/styles/bundle" FOR EVERY MICRO-ELEMENT:
```tsx
import { BUNDLE } from "@/styles/bundle";

// Buttons
<button className={BUNDLE.buttonPrimary}>Inizia ora</button>
<button className={BUNDLE.buttonSecondary}>Scopri</button>
<a className={BUNDLE.buttonGhost}>Leggi di più →</a>

// Cards
<div className={BUNDLE.card}>...</div>
<div className={BUNDLE.cardHover}>hover me</div>
<div className={BUNDLE.cardFeatured}>highlighted plan</div>

// Headings
<h1 className={BUNDLE.hero}>{title}</h1>
<h2 className={BUNDLE.sectionHeading}>{section}</h2>
<h3 className={BUNDLE.cardHeading}>{card}</h3>
<span className={BUNDLE.eyebrow}>BADGE / LABEL</span>

// Body text
<p className={BUNDLE.bodyLead}>{intro}</p>
<p className={BUNDLE.body}>{body}</p>
<p className={BUNDLE.bodyMuted}>{caption}</p>

// Icons
<div className={BUNDLE.iconWrap}><CheckIcon className="size-5" /></div>

// Badges
<span className={BUNDLE.badge}>Nuovo</span>
<span className={BUNDLE.badgeAccent}>Hot</span>

// Section backgrounds
<section className={BUNDLE.sectionBg}>...</section>
<div className={BUNDLE.divider} />

// Forms
<label className={BUNDLE.label}>Email</label>
<input className={BUNDLE.input} />
```

CRITICAL RULES:
- DO use `BUNDLE` for every button, card, heading, icon wrap, badge, input, divider
- DO NOT hardcode classes like `className="rounded-xl bg-violet-600 px-6 py-3"` — use `BUNDLE.buttonPrimary`
- DO NOT mix bundles — use the ONE bundle chosen for this project consistently
- Icons inside `BUNDLE.iconWrap` should be `size-5` (standard size)
- Pre-built sections (HeroSection, FeaturesSection) already use their own styles — don't force BUNDLE on them. Use BUNDLE for CUSTOM elements in App.tsx.

This bundle is why this site looks different from other sites. Respect it.

