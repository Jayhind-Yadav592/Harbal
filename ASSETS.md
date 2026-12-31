# Assets Inventory & Google Flow Production Plan

> **Brand Spelling:** **VANMOOL** (`V-A-N-M-O-O-L`)  
> **Policy:** Original or licensed assets only. Never hotlink or redistribute ThemeForest demo images.  
> **Google Flow Inventory Status:** `56` active assets integrated cleanly under `src/assets/` (`5` protected/shared showcase bottles + `40` category-wise rebranded catalog `.webp` files in `src/assets/products/`, `8` in `src/assets/editorial/`, `3` in `src/assets/backgrounds/`). Original `40` source PNGs under `C:\Users\admin\Pictures\harbal_rebranded` remain untouched.

---

## 1. Current Baseline Assets (Original SVGs — To Be Upgraded)

All 18 visual slots from **V1** (`7s–83s`) and **V2** (`0s–57s`) are currently rendered via original inline SVGs in [BotanicalVisuals.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/visuals/BotanicalVisuals.tsx) (`HerbaLeafIcon`, `SupplementBottleArtwork`, `BotanicalFoliageBackdrop`, `LifestyleWellnessArtwork`, `MortarHerbsArtwork`, `BlogThumbnailArtwork`, `TeamPortraitArtwork`, `PartnerBadgeIcon`).

---

## 2. Proposed Master Bottle Concept — VANMOOL SHILAJIT (`Shot B1`)

### 2.1 Reference Visual Anchors (`C:\Users\admin\Documents\PRC_SURGICAL`)
- **Primary Upright Bottle Reference**: `V2 @ 14s, 53s` & `V1 @ 19s` — Upright cylindrical bottle with rounded shoulders, thick glass base, vertical-ribbed screw cap, matte dark wraparound label, crisp left-shoulder vertical specular reflection, and soft grounded contact shadow on pale sage (`#ebf0ec`).
- **Hero / Tilted Lighting Reference**: `V2 @ 01s, 33.44s–34.16s` & `V1 @ 13s` — Rim-lit glass contour and smooth slide-up fade entrance (`~600–720ms` ease-out).

### 2.2 Front Label Specification (Strict Guardrails)
Centered on the front wraparound label in crisp, legible, well-spaced geometric typography:

```text
VANMOOL
SHILAJIT
60 Capsules
```

- **Pack Size Note**: `60 Capsules` is treated strictly as the **sample pack size** until confirmed by the user.
- **Zero Invented Claims**: Do **not** include dosage (`mg`), capsule weight, net weight (`g`/`oz`), purity claims, health benefits, or certification seals/badges on the label or in prompts.

### 2.3 Proposed Master Shot (`B1`) — Google Flow Parameters & Prompt

| Field | Specification |
| :--- | :--- |
| **Shot ID** | `B1` — Master Canonical Bottle (`VANMOOL SHILAJIT`) |
| **Target Placement** | Primary Product Card (`Wellness, Naturally Elevated`), `Single Product` showcase (`/products/:slug`), and master `--image` reference for all downstream bottle shots (`B2`–`B6`) |
| **Motion Requirement** | Static upright (`0°`) inside product cards (`~600ms` card rise at `V2 @ 54.02s–54.62s`); smooth **slide-up fade** entrance on Hero/Single Product (`opacity 0 -> 1`, `translateY(28px -> 0)`, `~650–720ms` ease-out) |
| **Flow Mode** | `flow-text-to-image` |
| **Model** | `--model nano-banana-pro` |
| **Aspect Ratio** | `--aspect-ratio 3:4` |
| **Estimated Quota** | `1` image generation (**Completed & Cleaned** — raw download `C:\Users\admin\Downloads\vanmool_b1\1 - Commercial studio product photography.png`, cleaned asset [vanmool-shilajit-master.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/products/vanmool-shilajit-master.png)) |

**Exact Google Flow Prompt (`B1`):**
> `Commercial studio product photography of a single sleek cylindrical dark-amber glass supplement bottle standing upright and front-facing centered on a clean pale sage-tinted studio background (#ebf0ec), realistic semi-translucent dark glass with subtle base thickness, tall matte dark charcoal vertical-ribbed screw cap, smooth matte deep forest-black wraparound front label with crisp centered readable typography reading exactly three lines: "VANMOOL" in refined tracked uppercase serif-sans display letters at top, "SHILAJIT" cleanly centered below it in medium weight, and "60 Capsules" in smaller clean lettering near the bottom center, no other text, no badges, no icons, no certification seals, no weight or dosage numbers, natural vertical studio softbox reflection along the left glass shoulder, subtle warm rim highlight on the right edge, soft grounded contact shadow beneath the bottle, ultra-sharp commercial packaging photography, 8k detail`

---

## 3. Generated & Integrated Flow Assets (`B2`, `B3`, `B6` + `L1`, `E1`, `T1–T3`, `J1–J3`)

All downstream bottle shots chained `B1` ([vanmool-shilajit-master.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/products/vanmool-shilajit-master.png)) via `--image` in `nano-banana-pro`:

| ID | Reference Timestamp | Local File (`src/assets/...`) | Placement | Watermark Cleanup & Status |
| :--- | :--- | :--- | :--- | :--- |
| **B1** | `V2 @ 14s, 53s` | [vanmool-shilajit-master.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/products/vanmool-shilajit-master.png) | Testimonials Rating Card (`TestimonialsSection`, preserved shared file; selling-product mapping removed in Phase 11) | `delogo` · Verified Clean & Live |
| **B2** | `V1 @ 13s, 37s`; `V2 @ 01s, 33.44s–34.16s` | [vanmool-shilajit-hero.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/products/vanmool-shilajit-hero.png) | Hero (`700ms` slide-up fade), `30% Off` Promo Banner, Footer Newsletter | OpenCV `INPAINT_TELEA` · Verified Clean & Live |
| **B3** | `V1 @ 17s`; `V2 @ 13s, 28s` | [vanmool-shilajit-standards.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/products/vanmool-shilajit-standards.png) | Standards Section (`Only the Best Botanicals`), Product Card 2 | `delogo` · Verified Clean & Live |
| **B6** | `V1 @ 28s–31s`; `V2 @ 20s–21s` | [vanmool-shilajit-hand.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/products/vanmool-shilajit-hand.png) | `Nature Inside Every Dose` center circle (`1:1`), Product Card 3 | `delogo` · Verified Clean & Live |
| **L1** | `V1 @ 24s`; `V2 @ 18s` | [crafted-lifestyle.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/editorial/crafted-lifestyle.png) | `Crafted for Natural Living` lifestyle portrait (`3:4`) | `delogo` · Verified Clean & Live |
| **E1** | `V1 @ 33s, 74s` | [mortar-herbs.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/editorial/mortar-herbs.png) | FAQ Support Card & About Showcase (`4:3`) | Subpixel Inverse-Alpha + 2px `TELEA` · Verified Clean & Live |
| **T1–T3** | `V1 @ 76s–78s` | [team-1.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/editorial/team-1.png), [team-2.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/editorial/team-2.png), [team-3.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/editorial/team-3.png) | `Experts Behind the Formula` (`/about`, `/team`) | `T1`: `delogo`; `T2`/`T3`: Subpixel Inverse-Alpha + 2px `TELEA` · Verified Clean & Live |
| **J1–J3** | `V1 @ 35s`; `V2 @ 24s` | [blog-1.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/editorial/blog-1.png), [blog-2.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/editorial/blog-2.png), [blog-3.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/editorial/blog-3.png) | `Stories & Herbal Research` (`/`, `/about`, `/blog`) | `J1`: `delogo`; `J2`: `TELEA`; `J3`: Subpixel Inverse-Alpha + 2px `TELEA` · Verified Clean & Live |
| **E2** *(Opt.)* | `V1 @ 74s` | *Optional Future Video Loop* | About Extraction Lab Video Loop (`flow-frame-to-video`, `omni-flash`, `4s`, `16:9`) | Not generated (awaiting optional approval) |

---

## 4. Phase 3 -> Phase 11 Archive — Deleted Selling Product `.webp` Renders

All selling product `.webp` files have now been permanently deleted from `src/assets/products/` (with `src/assets/products/` retaining only the `5` protected/shared Hero, Promo, Standards, Ingredients, and Testimonials visuals):

- **Deleted in Phase 11 (`6` files):** `max-m100-juice.webp`, `shilajit-gold-resin.webp`, `sperm-booster.webp`, `delay-spray.webp`, `her-wellness.webp`, `grow-pro.webp` (along with all `PRODUCTS` data, `ProductGridSection`, and `/products/:slug` routes).
- **Previously Deleted in Phase 10 (`5` files):** `shilajit-gold-cap.webp`, `extra-shot.webp`, `max-x7.webp`, `liver-detox.webp`, `joint-care.webp`.

---

## 7. Phase 12 — Rebranded VANMOOL 40-Product Catalog (`.webp` Copies From `harbal_rebranded`)

Converted copies of all `40` `1752×2336` studio PNGs from `C:\Users\admin\Pictures\harbal_rebranded` (`151.16 MB` untouched source) into optimized **`1200×1600` `.webp`** (`quality=88`, `1.81 MB` total, `1.2%` of PNG weight) under category folders in `src/assets/products/` (complete table in [HERBAL_IMAGE_AUDIT.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/HERBAL_IMAGE_AUDIT.md) & [HERBAL_CATEGORY_MAPPING.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/HERBAL_CATEGORY_MAPPING.md)):

| Category Subfolder (`src/assets/products/...`) | Products (`#`) | Combined `.webp` Size |
| :--- | :---: | :--- |
| `joint-bone-ortho/` | `5` | `211.3 KB` |
| `diabetes-blood-sugar/` | `2` | `84.8 KB` |
| `weight-fitness/` | `8` | `398.5 KB` |
| `men-vitality/` | `4` | `248.4 KB` |
| `women-wellness/` | `3` | `135.1 KB` |
| `immunity-detox/` | `11` | `553.5 KB` |
| `organ-specialty/` | `4` | `141.2 KB` |
| `general-hair-specialty/` | `3` | `103.8 KB` |
| **Total Active Catalog WebPs** | **`40`** | **`1.81 MB`** |

---

## 5. Phase 4 — Reusable Premium Botanical Backgrounds (`flow-text-to-image`, `nano-banana-pro`, `16:9`)

Generated 3 distinct deep forest-green & dark botanical-teal backdrops (`C:\Users\admin\Downloads\vanmool_backgrounds\1..3.png`), watermark-cleaned (`subpixel inverse-alpha + 2px INPAINT_TELEA`), resized (`1920×1080` LANCZOS), and saved under `src/assets/backgrounds/`:

| Variant | File (`src/assets/backgrounds/`) | Size | Placement |
| :--- | :--- | :--- | :--- |
| `hero` | [botanical-hero.webp](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/backgrounds/botanical-hero.webp) | `93.3 KB` | Homepage Hero (`BotanicalBackground variant="hero"`) |
| `banner` | [botanical-banner.webp](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/backgrounds/botanical-banner.webp) | `34.0 KB` | Shared `PageHeroBanner` across all inner routes, `PromoBannerSection`, `.hb-faq-cta-card` (`card`) |
| `canopy` | [botanical-canopy.webp](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/backgrounds/botanical-canopy.webp) | `90.4 KB` | `IngredientsSection`, `StoryTimelineSection` (`/about`), and unified Newsletter + `SiteFooter` |
| `hero-green` | [vanmool-shilajit-hero-green.webp](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/products/vanmool-shilajit-hero-green.webp) | `91.9 KB` (`696×1400 RGBA`) | Homepage Hero deep forest-green glass bottle (`VANMOOL / SHILAJIT / 60 Capsules`) chained from `B1` via `flow-image-to-image` and alpha-cutout extracted cleanly |

---

## 6. Phase 7 -> Phase 10 Archive — Preview Mode & Catalog Cleanup

- **Removed End-to-End in Phase 10**: Deleted all `6` Phase 7 Preview Mode `.webp` files (`ashwagandha-capsules.webp`, `triphala-tablets.webp`, `moringa-capsules.webp`, `aloe-vera-juice.webp`, `amla-juice.webp`, `giloy-juice.webp`) and all `5` non-Homepage Phase 3 `.webp` files (`shilajit-gold-cap.webp`, `extra-shot.webp`, `max-x7.webp`, `liver-detox.webp`, `joint-care.webp`) from `src/assets/products/`, leaving `11` active assets in `src/assets/products/`.
