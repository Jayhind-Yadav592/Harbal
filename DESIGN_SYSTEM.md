# Design System Specification — Herba Reference

> **Reference Target:** Herba — Herbal Health & Wellness Elementor Template Kit (`63208111`)  
> **Primary Evidence:** **V1** (`83.24s`, `1376×736`, `~30.01 fps`) and **V2** (`56.97s`, `1376×736`, `~30.09 fps`), cropped below browser/Envato top chrome (`y >= 141px`).  
> **Rule:** Every specification strictly separates **Verified Observations (with timestamps)** from **Inferences / Unverified Items**.

---

## 1. Multi-Site Reusability Contract

- **CSS Custom Properties**: [tokens.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/design-system/tokens.css) and [motion.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/design-system/motion.css) expose `--ds-*` tokens for surfaces, ink, accents, typography, spacing, container width, radii, shadows, and motion.
- **Runtime Theme Overrides**: [theme.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/design-system/theme.tsx) (`ThemeProvider`, `applyThemeTokens`) enables instant reskinning across future client websites without modifying components.
- **Brand & Product Config**: [siteConfig.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/siteConfig.ts) and [herbaData.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/herbaData.ts) separate brand mark, copy, nav, products, team, testimonials, FAQs, and contact details from UI components.

---

## 2. Color System

### 2.1 Verified Colors (Sampled Directly from Recording Pixels)

| Role | CSS Token | Measured Hex | Verified Timestamps |
| :--- | :--- | :--- | :--- |
| Page Canvas | `--ds-color-bg-primary` | `#ffffff` / `#fefefe` | `V1 @ 17s, 26s, 33s, 35s`; `V2 @ 13s–24s` |
| Soft Neutral Pill | `--ds-color-bg-pill-neutral` | `#f5f6f5` / `#f2f5f3` | `V1 @ 20s`, `V2 @ 16s` (Partner marquee pills) |
| Soft Sage Card Surface | `--ds-color-bg-card-sage` | `#e0eae1` / `#e0e9e2` | `V1 @ 19s, 26s, 33s`; `V2 @ 14s, 19s, 22s, 53s` |
| Elevated Surface | `--ds-color-bg-surface` | `#ffffff` | `V1 @ 69s`, `V2 @ 43s, 51s` (Dropdown menu & benefit pills) |
| Dark Forest Base | `--ds-color-bg-inverse` | `#062118` / `#112312` *(Herba ref.)* | `V1 @ 08s, 13s, 22s, 30s, 37s, 74s`; `V2 @ 01s..53s`; upgraded to layered botanical forest-teal |
| Botanical Edge / Teal / Canopy | `--ds-color-bg-botanical-edge`, `--ds-color-bg-botanical-teal`, `--ds-color-bg-botanical-canopy` | `#03150e`, `#0b3d30`, `#12543d` | Reusable `BotanicalBackground` + `tokens.css` composite gradient (`--ds-gradient-botanical`) |
| Deep Emerald Feature Card | `--ds-color-bg-emerald` | `#073c26` / `#033c04` *(Herba ref.)* | `V1 @ 08s, 17s`, `V2 @ 13s, 51s` (Standards card, Contact form card, featured Pricing card) |
| Brand Logo Pill Fill | `--ds-color-bg-brand-pill` | `#184432` | `V1 @ 13s, 37s`, `V2 @ 01s, 26s` |
| Gold Primary Accent | `--ds-color-accent-primary` | `#f7bf0c` / `#f6bb08` / `#f1ba0f` | `V1 @ 13s, 26s, 37s, 74s`; `V2 @ 01s, 19s, 25s, 42s, 48s` |
| Gold Eyebrow / Icon Ink | `--ds-color-accent-eyebrow` | `#d89f08` (approx.) | `V1 @ 13s, 17s, 26s, 33s`; `V2 @ 13s, 23s, 42s` |
| Leaf Green Accent | `--ds-color-accent-leaf` | `#679d10` | Two-leaf eyebrow & logo mark throughout `V1` & `V2` |
| Primary Ink (Light Bg) | `--ds-color-text-primary` | `#112312` / `#142412` | Headings, card titles, FAQ questions |
| Muted Body Ink | `--ds-color-text-secondary` | `#5f725c` / `#636b64` | Subtitles, body paragraphs, blog metadata |
| Inverse Ink | `--ds-color-text-inverse` | `#ffffff` / `#fafbfa` | Headings & copy on dark forest shells |
| Inverse Muted Ink | `--ds-color-text-inverse-muted` | `#9fa89b` / `#c8d1c7` | Subtitles & footer links on dark forest shells |

### 2.2 Inferred / Unverified Colors
- **Button Hover States (`#e0ab06` gold hover, `#08390b` green hover)**: `[INFERRED]` — Recording cursors hovered nav links (`V1 @ 10s, 41s, 68.8s, 70s`; `V2 @ 36s, 43s, 51s–52s`) rather than CTA buttons.
- **Form Focus/Error Borders**: `[UNVERIFIED — Not shown in V1 or V2]`.

---

## 3. Typography

### 3.1 Verified Observations
- **Type Character**: Modern geometric grotesque sans-serif with tight negative display tracking, high x-height, Title Case eyebrows paired with a two-leaf icon, and sentence-case body text.
- **Measured Desktop Hero H1 (`V1 @ 13s`)**: 2-line display heading (`Nature, / Perfected Daily`) spans `y=259..396` (`74px` line 1 + `63px` line 2 -> `~60–64px` font size, bold/semibold weight).

### 3.2 Unverified Typography Details
- **Exact CSS `font-family` Name**: `[UNVERIFIED — Blocked DOM]` — Currently mapped to `'Plus Jakarta Sans', system-ui, sans-serif` as the closest visual match.
- **Mobile (`390×844`) Type Scale**: `[UNVERIFIED — Not in V1 or V2]`.

---

## 4. Layout, Spacing & Container Geometry

### 4.1 Verified Pixel Measurements (`1376px` Desktop Recording)
- **Dark Rounded Hero / Page Shell (`V1 @ 13s`)**: `1346px` wide (`x=7..1352` beside `15px` scrollbar), `~7–8px` outer white margin, `~28px` corner radius.
- **Header Bar (`V1 @ 13s`)**: Bottom hairline at `y=96–97px`; `Order Now →` CTA height = `48px` (`y=27..74`).
- **Inner Content Container (`V1 @ 19s`)**: Three product cards measure `381px` wide (`x=73..453`, `490..870`, `908..1288`), establishing **`1216px` inner content width** and **`36–37px` column gap**.

### 4.2 Unverified Spacing
- Exact section vertical padding (`px`) and mobile (`390×844`) spacing: `[UNVERIFIED — Not in V1 or V2]`.

---

## 5. Buttons, Cards & Product Imagery Quality

- **Buttons**: Pill (`9999px`) in Gold Primary (`#f7bf0c` bg, `#112312` ink) and Deep Emerald Secondary (`#033c04`/`#0b4d0f` bg, `#ffffff` ink), plus `8px`-radius emerald social squares.
- **Cards**:
  - **Product Cards (`V1 @ 19s`, `V2 @ 14s, 55s`)**: Tall `#ebf0ec` cards (`~381px` wide, `~20–24px` radius), title top-left, 2 stacked white benefit pills top-right, **photorealistic studio bottle + scattered capsules** centered, `Size / 60 Softgels` + benefit label bottom row.
  - **Testimonial Cards (`V1 @ 26s`, `V2 @ 19s`)**: `#e0eae1` cards with 5 gold stars, italic quote, circular photo avatar, name + gold role, outline `”` glyph; paired beside `#f6bb08` gold product rating card (`4.9 ★★★★★ Based on 2298 Review`).
  - **FAQ Cards (`V1 @ 33s`, `V2 @ 22s`)**: `#e0e9e2` rounded accordion items with gold `(-)` expanded and dark-green `(+)` collapsed badges.
  - **Blog Cards (`V1 @ 35s`, `V2 @ 24s`)**: `16:10` rounded photography, gold-icon meta row (`Author | Date | Category`), headline, excerpt, emerald `Learn more` pill.
- **Current Implementation Gap vs. Reference Quality**:
  - Task 1 already calibrated `tokens.css` to `1216px` inner width, `96px` header, `48px` CTAs, and `~62px` Hero H1.
  - **Visual Assets Gap**: Current `BotanicalVisuals.tsx` uses flat custom vector SVGs, whereas the Herba reference relies on **photorealistic studio product bottles, realistic foliage, and photographic lifestyle/editorial imagery**. See [ASSETS.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/ASSETS.md) for the Google Flow upgrade plan.
