# Msakin Asbar (مساكن أسبار) Design System

**Asbar Residences / مساكن أسبار** — operated by شركة أسبار الموحدة التجارية (Aspar Unified Trading Company), Jeddah, KSA. The company provides and operates **worker accommodation for companies**, plus **transport, catering and facilities management** "through one partner". ISO 9001:2015, 45001:2018, 41001:2018. Tagline: **راحتهم مسؤوليتنا** — "Their comfort is our responsibility."

The only product surface is the bilingual marketing website **msakinasbar.com** (Arabic RTL primary at `/`, English LTR mirror at `/en/`), with a homepage, four service detail pages, a guide, and legal pages. Conversion = a 2-step quote flow that ends in a pre-filled WhatsApp message.

## In this repository
- This folder is the design system, checked into **younisoft/MsakinAsbar** at `design-system/`. Asset paths are root-absolute (`/assets/...`) and point at the site's own `assets/` folder; preview cards by serving the repo root.
- The live site loads `/tokens.css` (built from `tokens/` by `scripts/build-ds-tokens.py`) before every other stylesheet.
- This folder is not deployed.

## Sources
- GitHub: **https://github.com/younisoft/MsakinAsbar** (branch `main`) — static site. Key files: `index.html`, `styles.css` → `experience.css` → `refinement.css` (latest overrides win), `life.css`, `footer.css`, `typography.css`, `seo-pages.css`, `redesign.js`. Explore it further for exact values when building new pages.
- Uploads: Lyon Arabic Display (5 weights), three logo renders (red on white ×2, white on red) — copied to `assets/fonts/` and `assets/brand/`; and the Arabic company profile (`assets/aspar-profile.pdf`, 15 pages, 2026). The site's apple accent `#c7d92c` was sampled from this profile. Most of its text is outlined, so it could not be text-extracted.
- Repo README notes that photographs are **generated illustrative scenes**, not documentation of real facilities.

## Index
- `styles.css` — entry; imports only.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css` (layout, radii, shadows, motion), `base.css`.
- `components/components.css` — all component classes (`ma-*`).
- `components/` — React primitives (see list below), one card per group.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand).
- `ui_kits/website/` — interactive recreation of the home page + service detail page: `index.html` (Arabic, RTL) and `index-en.html` (English, LTR — the `/en/` mirror). Same JSX; copy switches on `<html lang>`.
- `assets/` — logo (`logo-transparent.webp/.png`, `brand/*`), favicon, hero 3D illustration, interior renders, social share image, fonts.
- `SKILL.md` — Agent Skill entry.

## Components
Namespace: `window.MsakinAsbarDesignSystem_adf259`.
- **brand/** — `Icon` (site's stroke icon set), `Logo`, `IsoMark`
- **actions/** — `Button`, `TextLink`, `IconButton`
- **content/** — `Eyebrow`, `Tag`, `StepPill`, `ResidentCard`, `JourneyStep`, `FaqItem`
- **forms/** — `Field`, `PlanChoice`, `ServiceCheck`
- **navigation/** — `SiteHeader`, `ServiceTab`, `LifeStop`, `SiteFooter`

The source has no formal component library; this inventory is every repeated UI pattern in the site's HTML/CSS. **Intentional additions:** `Icon` (wraps the inline SVG paths the site repeats in markup) and `Logo` (wraps the raster lockup).

---

## Bilingual / LTR rules
- Arabic is primary (`<html lang="ar" dir="rtl">`); English pages are a mirror (`lang="en" dir="ltr"`), same fonts (Lyon Arabic Display has Latin).
- English needs shorter line-heights: body 1.6, h1–h3 1.12 with -0.015em tracking (built into `tokens/base.css` under `html[lang="en"]`).
- Forward arrows flip: Button/TextLink arrows auto-mirror under `[dir=ltr]`; use `arrow-right` for "next" in LTR, ↗/↘ instead of ↖/↙.
- `SiteFooter lang="en"`, `Field optionalLabel="(optional)"`, `LifeStop arrow="↗"`, `SiteHeader` links/ctaLabel/langLabel props carry the English copy.
- English voice keeps the two-sentence rhythm: "Your team at ease. / Your work on track." · "Many details. / One partner."

## CONTENT FUNDAMENTALS
- **Language:** Arabic first (Modern Standard with a light Saudi conversational touch in FAQs — "وش تحتاجون لعرض السعر؟", "أقدر أختار الخدمات؟", "خلّنا نجهّز عرضك"). English mirror is a faithful, plain translation.
- **Rhythm — the signature:** headlines are **two very short sentences, each ending in a period, split across two lines**; the second line is the payoff and is coloured red. "راحة فريقك. / بداية نجاحك." · "تفاصيل كثيرة. / وشريك واحد." · "ركّز على أعمالك. / والسكن علينا." · "إدارة واحدة. / وراحة أكبر."
- **Address:** speaks to the client company as **you (singular, informal "ك")** — فريقك، مشروعك، احتياجك. Refers to workers in the third person plural (راحتهم، يومهم) — warm and protective. Company voice is **we** (نوفّر، نجهّز، نتابع).
- **Tone:** calm, caring, operational. Promises are concrete and modest; constant hedge "التجهيزات بحسب الموقع والباقة" (equipment depends on site and package). No hype, no superlatives, no prices.
- **CTAs:** imperative + possessive: "اطلب عرضك", "جهّز سكن فريقك", "أكمل طلبك", "أضف لطلبك", "اكتشف خدماتنا".
- **Microcopy:** short noun phrases for chips ("غرف مجهّزة", "توافق مع الورديات"); body sentences ≤ ~15 words.
- **Numbers:** sections are numbered "01 /" … "06 /" (Latin digits, LTR); counters "01 / 04". Phone numbers shown LTR "+966 50 055 8677".
- **No emoji.** Unicode arrows (← ↖ ↙ ↗) and "+ / −" appear as typographic marks only.

## VISUAL FOUNDATIONS
- **Colour:** Asbar red `#f43229` is the brand signal — CTAs, the payoff word, section numbers, active nodes. Text is a green-black **ink `#1d2927`** on warm **paper `#f8f8f3`** / **cream `#f5f3eb`**. A second accent, **apple `#c7d92c`** (sampled from the company profile), appears only on dark grounds or as a highlighter stroke under the hero payoff. Large areas are tinted **sage/olive** (`#e9eddc`, `#edf0e7`, `#f1f3ea`) — never grey. Amenity cards use four fixed bg/fg pairs (sage, lime, peach, red).
- **Type:** Lyon Arabic Display everywhere; headings 900 (H2 800), body 500, controls 700. Digits are swapped to **Alexandria** via `unicode-range` ("Aspar Numerals"), tabular lining. Line-heights are tall (1.5 for H1, 1.9–2.1 for body) because of Arabic ascenders. Size steps are the site's odd 1.1× values (12, 13, 14.2, 15.3, 16.5, 17.7, 18.9, 21.2…) — keep them exact.
- **Backgrounds:** flat colour fields; the only gradients are a soft radial in the orbit disc (`#eef2d9→#e7ebcf`) and bottom-protection gradients on photos (`transparent → #15221dd9`). No patterns or textures. Footer carries a 7%-opacity red logo watermark.
- **Imagery:** warm, soft-lit generated interior renders (beds with red bedding, kitchen, corridors) and one glossy 3D illustration (hi-vis vest + helmet orbited by building, bus, cloche). Warm, clean, no grain. Photos sit in **arch / leaf shapes**: `150px 150px 24px 24px` or `18px 18px 18px 94px` with an offset hairline outline.
- **Corners:** generous and soft — inputs 9, choice tiles 11, tabs 14, notes 16, cards 20, header 22, showcase 24, bands 26–28. Buttons and chips are full pills.
- **Cards:** white or tinted, 1px sage hairline (`#e5e9df`), almost invisible shadow (`0 15px 40px #28351b06`). Floating stickers (orbit note, life stamp) are rotated −4° to −11°.
- **Shadows:** always very low alpha and tinted with ink/olive; the only coloured shadow is the red glow on the hero CTA.
- **Borders/dividers:** 1px hairlines in sage (`#dde2d8`, `#d5decb`); journey steps sit on a rule with a 9px red node.
- **Layout:** 5.5–6% side gutters, 94px section padding, max ~1450px. Header floats inset 4% with 22px radius, sticky, 95% white + blur. Two-column splits (.85/1.15, 1/1.4) dominate; dark care band and sage plan panel are inset "islands" with large radii.
- **Transparency/blur:** header (`#fffffff2` + blur 18px), mobile dock, zoom labels and the dialog backdrop (`#10221de0` + blur 5px). Nowhere else.
- **Motion:** easing `cubic-bezier(.22,1,.36,1)`. Entrances fade up 24px over .8s, staggered 70ms. Panel switches fade-up 12px in .55s. Hero illustration "arrives" then floats gently (9.6s). All motion is disabled under `prefers-reduced-motion`.
- **Hover:** buttons lift −3px, darken (`#d72b22` / `#354440`) and the arrow nudges 4px forward; text-link rule grows 24→34px; cards lift −5/−8px with a soft shadow; nav gets a red underline growing from the start edge; round buttons fill with life-green.
- **Press/selected:** no shrink. Selected tiles go olive-tinted (`#f1f4dc` / border `#aaba5f`); selected checks in the quote form go red-tinted; active tabs invert to ink with apple accents. Focus ring: 3px `#536626`, offset 5px.

## ICONOGRAPHY
- Hand-authored **inline SVG stroke icons** on a 24px grid, `stroke-width 1.6`, round caps/joins, `fill:none`, `currentColor`. No icon font, no sprite, no PNG icons. The set is small and literal: house (housing), bus (transport), cloche (catering), shield-check (facilities/care), check, arrows, expand, close, locker, bed, sofa, plus social glyphs (LinkedIn, X, Instagram, TikTok) drawn in the same style.
- `components/brand/Icon.jsx` contains these paths **copied verbatim** from the site markup — use `<Icon name="…"/>`; don't substitute Lucide etc. If you need a glyph that doesn't exist, Lucide is the closest match in weight (flag it).
- Larger 48px variants with stroke 1.7 sit in rounded-square tiles in the about illustration.
- Arrows: in RTL the forward arrow points **left** (`arrow-left`). Unicode ← ↖ ↙ ↗ are used for small inline links. No emoji.
- Logo: raster only (`assets/logo-transparent.webp`), red; render white with `filter:brightness(0) invert(1)` on red/ink. Never redraw.

## Fonts
- Lyon Arabic Display (300/400/500/700/900) — from repo/uploads, `.otf`.
- Alexandria (400–900, OFL) — digits only.
- Fallback "Thmanyah Serif Display" is loaded remotely by the site (framerusercontent); not bundled here — falls back to Tahoma.
