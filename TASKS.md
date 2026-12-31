# Project Tasks & Acceptance Criteria

> **Brand Target:** **VANMOOL** (`V-A-N-M-O-O-L`)  
> **Workflow Rule (per `AGENTS.md`):** Do not start any code edit, dependency install, or Google Flow generation without explicit user approval. Execute one approved task at a time, verify build & desktop/mobile views, and update documentation.

---

## Completed Phase 1 (Structural Scaffold, Tokens & SVG Baseline)
- [x] **T0 — Scaffold & Baseline Architecture**: React + Vite + TypeScript setup, `--ds-*` tokens, `ThemeProvider`, and responsive routes.
- [x] **Task 1 — Hero, Header & Container Pixel Calibration**: Calibrated `1216px` inner width, `36px` desktop column gap, `96px` header height, `48px` CTA height, `0.5rem` shell inset, flush dropdown (`top: 100%`), and `61.92px` Hero H1.
- [x] **Task 2–6 — Structural Sections, Inner Pages & QA**: Polished Standards overlap, Product cards, Partner marquee, Rating card, smooth FAQ accordion, instant `ScrollToTop`, Legal pages, and verified `1440×900` + `390×844` with zero console errors or overflow.

---

## Proposed Phase 2 — VANMOOL Master Bottle, Flow Assets & Reference Sync

- [x] **Task A1 — Master Bottle Concept (`Shot B1`: VANMOOL SHILAJIT)**: Generated (`nano-banana-pro`, `3:4`), cleaned (`--mode delogo`), and integrated into Product Card 1 & `/products/vanmool-shilajit`.
- [x] **Task A0 — Sync Verified V2 Layout Details & VANMOOL Branding**: Updated `siteConfig.ts` & `herbaData.ts` to `VANMOOL` / `VANMOOL SHILAJIT` (`60 Capsules` sample pack), set `FORMULA_METRICS` to `92% / 90% / 86%` (`V2 @ 42s`), placed `First Name * | Last Name *` form + `Send Message` inside `/contact`'s emerald card (`V2 @ 48s, 51s`), aligned `Single Product` (`V2 @ 53s–57s`), and calibrated Hero bottle to smooth slide-up fade (`700ms`, `V2 @ 33.44s–34.16s`).

---

## Completed Phase 2 — VANMOOL 3D Flow Assets, Wiring & QA

- [x] **Task A2 — Generate & Clean Chained 3D Bottle Variants (`B2`, `B3`, `B6`) & Editorial Assets (`L1`, `E1`, `T1–T3`, `J1–J3`)**:
  - Chained `Shot B1` (`vanmool-shilajit-master.png`) via Google Flow (`nano-banana-pro`) to produce `vanmool-shilajit-hero.png` (`B2`), `vanmool-shilajit-standards.png` (`B3`), and `vanmool-shilajit-hand.png` (`B6`).
  - Generated 8 original editorial assets (`crafted-lifestyle.png`, `mortar-herbs.png`, `team-1..3.png`, `blog-1..3.png`), removed Flow watermarks cleanly (`delogo` / subpixel inverse-alpha unblending + 2px `INPAINT_TELEA`), and visually verified every corner.
- [x] **Task A3 — Integrate Flow Photography, Reference Animations & Browser Verification**:
  - Wired all 12 Flow assets across `HomePage.tsx`, `AboutPage.tsx`, `SubPages.tsx`, `SiteFooter.tsx`, `HerbaSections.tsx/.css`, and `herbaData.ts` (`PRODUCTS`, `TEAM_MEMBERS`, `BLOG_POSTS`, `PRICING_PLANS`) with zero invented claims and SVG fallbacks preserved for reuse.
  - Verified `npm run build` (`✓ built in 1.97s`) and `1440×900` + `390×844` browser QA across `/`, `/about`, `/team`, `/blog`, `/products/vanmool-shilajit`, `/contact` (`0` console errors, `0` horizontal overflow, `14/14` desktop & mobile Home images visible with clean framing).

---

## Completed Phase 3 — 11-Product VANMOOL Catalog, Unique 3D WebP Renders & INR Pricing

- [x] **Step 1 — Individual 3D Packaging Renders (`.webp`)**: Generated 11 distinct packaging renders (`Max M100 Juice`, `Shilajit Gold Resin`, `Shilajit Gold Cap.`, `Sperm Booster`, `Extra Shot`, `Max X7`, `Delay Spray`, `Her Wellness`, `Grow Pro`, `Liver Detox`, `Joint Care`) via Google Flow (`nano-banana-pro`, `3:4`), watermark-cleaned (subpixel inverse-alpha unblending + 2px `INPAINT_TELEA`), and optimized to `1200×1600` `.webp` files in `src/assets/products/`.
- [x] **Step 2 & 3 — Catalog Integration, INR Pricing, Curated Homepage & B2B Inquiry Flow**:
  - Extended `ProductItem` & added `formatInr()` + all 11 products in [herbaData.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/herbaData.ts) with zero scheme/`12+1` text and all existing `VANMOOL SHILAJIT` products preserved.
  - Updated [HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx) & [HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css) for curated Homepage 6-product selection + `View All Products (14)` CTA, strikethrough INR MRP + highlighted Wholesale Price.
  - Preserved & connected B2B `Wholesale Inquiry` flow from [SubPages.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/SubPages.tsx) to [ContactPage.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/ContactPage.tsx).
- [x] **Step 4 — Verification**: Verified `npm run build` (`✓ built in 1.93s`), zero `12+1`/Scheme text, `1440×900` & `390×844` responsive views, detail navigation, and pre-filled inquiry submission.

---

## Completed Phase 4 — Reusable Premium Botanical Background System & Full Multi-Viewport QA

- [x] **Step 1 — Reusable Botanical System**: Added deep forest-emerald & teal gradient tokens in [tokens.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/design-system/tokens.css) + [theme.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/design-system/theme.tsx) and created `<BotanicalBackground variant="hero | banner | canopy | card" />` ([BotanicalBackground.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/layout/BotanicalBackground.tsx), [BotanicalSurface.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/layout/BotanicalSurface.css)), exported via [index.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/design-system/index.ts).
- [x] **Step 2 — 3 Bespoke `16:9` Botanical Studio Assets (`.webp`)**: Generated `botanical-hero.webp`, `botanical-banner.webp`, and `botanical-canopy.webp` via Google Flow (`nano-banana-pro`), removed Gemini sparkles (`subpixel inverse-alpha + 2px INPAINT_TELEA`), and saved optimized `1920×1080` WebPs under `src/assets/backgrounds/`.
- [x] **Step 3 — Site-Wide Application & Refinement**: Applied `BotanicalBackground` + `.ds-botanical-surface` across `HomePage`, `PageHeroBanner` (`PageShell`), `PromoBannerSection`, `IngredientsSection`, `.hb-faq-cta-card`, `StoryTimelineSection`, `.hb-emerald-card`, and `SiteFooter` (Newsletter + Footer), plus refined bottle feather masks and inverse contrast.
- [x] **Step 4 — Final Multi-Device QA**: Verified `npm run build` (`✓ built in 2.03s`), zero console errors, zero broken images, zero horizontal overflow, and interactive controls across Desktop (`1440×900`), Laptop (`1280×720`), Tablet (`768×1024`), and Mobile (`390×844`) on all routes.

---

## Completed Phase 5 — Homepage Hero Deep-Green Bottle, 1px Border & 1.35s Entrance Polish

- [x] **Deep-Green Hero Bottle (`vanmool-shilajit-hero-green.webp`)**: Chained `Shot B1` (`nano-banana-pro`) to restyle the bottle with a deep emerald-green glass body, dark-green ribbed cap, and charcoal-pine label with muted gold border (`VANMOOL / SHILAJIT / 60 Capsules`), extracted to a clean transparent `696×1400` RGBA `.webp` (`91.9 KB`) with zero rectangular seams or white halo.
- [x] **Hero Border & Single-Play 1.35s Entrance Animation**: Removed outer white hero margin (`.hb-hero-shell-wrap`), added a subtle `1px` matching botanical-green border around `.hb-hero-shell`, removed Hero `<Parallax>`, added responsive `clamp` sizing + single-play CSS `@keyframes hb-hero-bottle-enter` (`1350ms` ease-out), and verified `npm run build` (`1.65s`) + Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`) Hero renders with zero scroll jump or overflow.

---

## Completed Phase 6 — Header Dropdown Menu Cleanup (`siteConfig.ts`)

- [x] **Updated Navigation Dropdowns**: Removed `Single Product` from `Products` dropdown (keeping `Products`, `Ingredients`) and removed `Our Team`, `Pricing`, `Testimonials`, `Design Tokens`, and `404 Page` from `Pages` dropdown (keeping `FAQs`, `Blog`). All actual pages, components, and direct routes (`/products/:slug`, `/team`, `/pricing`, `/testimonials`, `/tokens`, `/404`) remain intact. Verified `npm run build` + Desktop (`1440×900`) & Mobile (`390×844`) dropdown/drawer QA with `0` console errors.

---

## Completed Phase 7 — 6 New Herbal Products in Preview Mode (`Packaging Under Confirmation`)

- [x] **6 Individual Dark-Emerald Flow Renders**: Generated `ashwagandha-capsules.webp`, `triphala-tablets.webp`, `moringa-capsules.webp`, `aloe-vera-juice.webp`, `amla-juice.webp`, and `giloy-juice.webp` (`nano-banana-pro`, `3:4`, watermark-cleaned, `1200×1600`) with only `VANMOOL` + product name on each label (zero unconfirmed pack sizes/prices/claims).
- [x] **2-Category Preview Catalog Integration**: Added `PREVIEW_CATEGORIES` & `PREVIEW_PRODUCTS` in [herbaData.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/herbaData.ts), built `PreviewCatalogSection` ([HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx)) under **Herbal Capsules & Tablets** and **Herbal Juices**, and updated `ProductsPage` & `SingleProductPage` ([SubPages.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/SubPages.tsx)) with `"Packaging Under Confirmation"` badges and disabled cart purchase for preview items. Verified `npm run build` (`2.79s`) + Desktop (`1440×900`) and Mobile (`390×844`) UI.

---

## Completed Phase 8 — Remove Card Bottle Images on `/products` (`showImages={false}`)

- [x] **Scoped `/products` Image Removal & Compact Card Layout**: Added `showImages = true` prop to `ProductGridSection` & `PreviewCatalogSection` ([HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx)) and passed `showImages={false}` strictly in `ProductsPage` ([SubPages.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/SubPages.tsx)). Styled `.hb-product-card--no-media` and equal-height `.hb-products-grid > .ds-reveal` cards in [HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css) without modifying Homepage, Single Product detail pages, `PromoBannerSection`, `StandardsSection`, or `src/assets/products/`.
- [x] **Verification**: Verified `npm run build` (`2.53s`) and Desktop (`1440×900`) + Mobile (`390×844`) QA (`0` card images on `/products`, intact bottle images on `/`, `/products/:slug`, `30% Off` Promo, and `StandardsSection`, `0` console errors, `0` horizontal overflow).

---

## Completed Phase 9 — Remove Preview Mode Section from `/products` & Add Card Descriptions (`14` Live Cards Only)

- [x] **Removed Preview Mode Section from `/products`**: Removed `<PreviewCatalogSection showImages={false} />` from `ProductsPage` ([SubPages.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/SubPages.tsx)) so `/products` renders only the `14` existing live product cards under `Premium Botanical Formula`, followed directly by `PromoBannerSection` (`30% Off`) and `StandardsSection` (`Only the Best Botanicals`).
- [x] **Compact No-Image Live Cards With Descriptions**: Rendered `<p className="hb-product-card__desc">{product.description}</p>` when `showImages={false}` in [HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx) and refined `.hb-product-card--no-media` spacing in [HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css).
- [x] **Verification**: Verified `npm run build` (`✓ built in 1.90s`), Desktop (`1440×900`) & Mobile (`390×844`) `/products`.

---

## Completed Phase 10 — End-to-End Deletion of Preview Mode & `/products` Product Cards + Unused `.webp` Assets

- [x] **Removed Preview Mode & Non-Homepage Catalog Entries End-to-End**: Deleted `PREVIEW_CATEGORIES`, `PREVIEW_PRODUCTS`, `PreviewProductCategory`, `isPreview`, `confirmationStatus`, and `7` non-Homepage `PRODUCTS` entries from [herbaData.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/herbaData.ts) (leaving `7` active catalog items: the `6` curated Homepage items + `vanmool-shilajit`). Deleted `PreviewCatalogSection` ([HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx)) and `.hb-preview-*` / `.hb-product-card__desc` CSS rules ([HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css)).
- [x] **Removed `/products` Card Grid & Cleaned `11` Unused `.webp` Assets**: Removed `<ProductGridSection showImages={false} />` from `ProductsPage` ([SubPages.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/SubPages.tsx)) so `/products` renders only `PageHeroBanner`, `PromoBannerSection`, and `StandardsSection`. Deleted the `6` Preview Mode `.webp` files and `5` non-Homepage catalog `.webp` files from `src/assets/products/` (preserving all `11` active assets for Homepage, Hero, Promo, Standards, Ingredients, Testimonials, and active detail routes).
- [x] **Verification**: Verified `npm run build` (`✓ built in 1.78s`), Desktop (`1440×900`) & Mobile (`390×844`) across `/products` (`0` `.hb-product-card` elements, `0` Preview strings, Promo/Standards bottles intact), Homepage (`/`, curated `6` cards + `View All Products (7)` + Hero bottle intact), and `/products/max-m100-juice` + `/products/vanmool-shilajit` detail pages (`0` console errors, `0` failed requests, `0` horizontal overflow).

---

## Completed Phase 11 — Complete Removal of All Remaining Old Selling Products, Data, Routes & Images

- [x] **Permanently Deleted Remaining `6` Selling Product `.webp` Assets**: Removed `max-m100-juice.webp`, `shilajit-gold-resin.webp`, `sperm-booster.webp`, `delay-spray.webp`, `her-wellness.webp`, and `grow-pro.webp` from `src/assets/products/`. Preserved all `5` protected/shared showcase visuals (`vanmool-shilajit-hero-green.webp`, `vanmool-shilajit-hero.png`, `vanmool-shilajit-standards.png`, `vanmool-shilajit-hand.png`, and `vanmool-shilajit-master.png` strictly for `TestimonialsSection`).
- [x] **Removed All Old Selling Product Data, Components, Detail Routes & References**:
  - Removed all `PRODUCTS`, `ProductItem`, `formatInr`, and `BottleVariantId` product mappings and old `VANMOOL SHILAJIT · 60 Capsules` / `$48` pricing strings from [herbaData.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/herbaData.ts) (converting `PRICING_PLANS` to generic inquiry tiers); moved `BottleVariantId` into [BotanicalVisuals.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/visuals/BotanicalVisuals.tsx).
  - Removed `ProductGridSection` ([HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx)), `<ProductGridSection curatedOnly showViewAll />` ([HomePage.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/HomePage.tsx)), obsolete product-grid/price CSS ([HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css)), `SingleProductPage` ([SubPages.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/SubPages.tsx)), `/products/:slug` route ([App.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/App.tsx)), and `/products/vanmool-shilajit` / old SKU references from [siteConfig.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/siteConfig.ts) & [HomePage.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/HomePage.tsx).
- [x] **Verification**: Verified `npm run build` (`✓ built in 2.17s`), stale-reference scan, and Desktop (`1440×900`) & Mobile (`390×844`) QA across `/`, `/products`, removed `/products/max-m100-juice` & `/products/vanmool-shilajit` (`404`), `/pricing`, `/about`, `/ingredients`, `/contact`, and Footer (`0` console errors, `0` failed requests, `0` overflow).

---

## Completed Phase 12 (Catalog Phase 2) — Rebranded 8-Category / 40-Product VANMOOL Integration

- [x] **WebP Optimization (`40` Copies, Source Folder Preserved)**: Converted all `40` `1752×2336` PNGs from `C:\Users\admin\Pictures\harbal_rebranded` (`151.16 MB` left untouched) into `1200×1600` `.webp` (`1.81 MB` total) under `src/assets/products/<category-slug>/<slug>.webp`.
- [x] **8 Categories, 40 Products, Filterable `/products` & `/products/:slug` Gallery**: Implemented [catalogData.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/catalogData.ts), `CatalogProductCard`, `CatalogSection`, and Homepage `CategoryQuickLinksSection` ([HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx), [HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css)), plus `ProductDetailPage` ([SubPages.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/SubPages.tsx), [App.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/App.tsx)) displaying `"Inquire for Price"`, verified pack size & dosage form, gallery stage, and pre-filled `"Request Wholesale Quote"` CTAs to `/contact?product=PRODUCT_SLUG` ([ContactPage.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/ContactPage.tsx)).
- [x] **Protected Sections & Batch 2 Exclusion Preserved**: Added `CategoryQuickLinksSection` on [HomePage.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/HomePage.tsx) without altering Hero, Advertising/Promo, Standards, Ingredients, Testimonials, or Footer visuals; kept `7` pending Batch 2 SKUs (`#41–#47`) excluded and invented zero prices/claims/ingredients/certifications.
- [x] **Verification**: Verified `npm run build` (`✓ built in 2.07s`), all `40/40` `/products/:slug` routes, all `8/8` category filters (`5+2+8+4+3+11+4+3 = 40`), inquiry pre-fill flow (`/contact?product=shilajit-pure-resin`), Batch 2 404 exclusion (`/products/thyroid-care-capsules`), Desktop (`1440×900`) & Mobile (`390×844`) responsive views (`0` console errors, `0` failed requests, `0` horizontal overflow).

---

## Completed Phase 13 — Category Card Compact Pedestal & Pop-Out Bottle Refinement (`HerbaSections.css`)

- [x] **CSS-Only Bottle Container & Elevation Polish**: Updated `.hb-category-quick-card__thumb-wrap`, `.hb-category-quick-card__thumb`, and its hover transition strictly inside [HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css) (`width: 76%`, compact `7.75rem` height with feathered radial glow backdrop, `overflow: visible`, `object-fit: contain` at `9.75rem` height extending `+32px` total vertically past the soft pedestal with soft elevation shadows and balanced clearance margins). Zero TSX, asset, data, typography, or layout changes.
- [x] **Verification**: Verified `npm run build` (`✓ built in 1.93s`) and Desktop (`1440×900`, hover state checked) + Mobile (`390×844`) bounding boxes (`0` top/bottom overlaps across all `8` cards, `0` clipping, `0` console errors, `0` failed requests, `0` horizontal overflow).

---

## Completed Phase 14 — Tight-Crop `.webp` Re-Optimization, Card/Detail Display Upgrade & Quantity Inquiry Flow

- [x] **Safe Tight-Crop `.webp` Generation (`40` SKUs)**: Generated tightly cropped `1200×1600` (`3:4`) `.webp` copies in staging directly from untouched `1752×2336` source PNGs under `C:\Users\admin\Pictures\harbal_rebranded`, visually inspected all `8` contact sheets (`40/40` caps, labels, bases, and contact shadows intact), and replaced `src/assets/products/<category>/<slug>.webp`.
- [x] **Clean Cards, Badge Removal & Unified Elevated Presentation**: Removed `01`–`08` numbering badges from `CategoryQuickLinksSection` and removed `"Request Wholesale Quote"` buttons from `CatalogProductCard` ([HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx)), leaving clickable image/title + `"Inquire for Price"` + `"View Details ->"`. Removed nested `#eaeded` media boxes and hard borders in [HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css) with larger `object-fit: contain` bottles and soft elevation shadows across Homepage category cards, `/products`, `/products/:slug` gallery, and Related Products.
- [x] **Product Detail Quantity Selector & Pre-Fill Inquiry**: Restored `- / +` `packCount` quantity controls inside `ProductDetailPage` ([SubPages.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/SubPages.tsx)) passing `&qty=<count>` to `/contact?product=<slug>&qty=<count>` and displaying pre-filled product + quantity inside [ContactPage.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/ContactPage.tsx).
- [x] **Final Multi-Viewport QA**: Verified `npm run build` (`✓ built in 1.85s`), Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`) across all `40/40` product routes, all `8` category filters (`40` total), `0` quote buttons in listing/related cards, `0` numbering badges, `0` console errors, and `0` horizontal overflow.

---

## Completed Phase 15 — `/products` Sidebar Category Catalogue UI Redesign

- [x] **Two-Column Sidebar Catalogue Layout (`HerbaSections.tsx`, `HerbaSections.css`)**: Replaced top pill filter bar in `CatalogSection` with a sticky left `.hb-catalog-sidebar` (`288px` desktop, `232px` tablet) featuring category search (`#hb-category-search-input` + clear control), `"All Products 40"`, and all `8` vertical herbal categories with exact counts and dark forest-green `.hb-sidebar-cat--active` highlight.
- [x] **Responsive Right Product Grid & Mobile Expandable Selector**: Configured right `.hb-catalog-main` with selected category heading, live count (`Showing X of 40 products`), and `.hb-catalog-products-grid` (`3` cols desktop, `2` cols tablet, `1` col mobile). On mobile (`< 768px`), `.hb-catalog-sidebar__mobile-trigger` provides a compact expandable category selector closing cleanly upon selection.
- [x] **Verification**: Verified `npm run build` (`✓ built in 1.64s`), category search (`"vit"` + clear), all `8` category filters (`5, 2, 8, 4, 3, 11, 4, 3` = `40`), `40/40` loaded card images, `0` card quote buttons, product detail quantity/inquiry navigation, Homepage protected sections, and Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`) zero overflow & zero console errors.

---

## Completed Phase 16 — Delete `/pricing` Page & Related References

- [x] **Removed `/pricing` Route, `PricingPage`, `PRICING_PLANS` & Links**: Deleted `<Route path="/pricing" ... />` ([App.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/App.tsx)), `PricingPage` ([SubPages.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/SubPages.tsx)), and `PRICING_PLANS` ([herbaData.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/herbaData.ts)); redirected `PromoBannerSection` `"Get Offer"` CTA to `/contact` ([HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx)) and replaced Footer `Pricing` link with `Wellness Journal` -> `/blog` ([siteConfig.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/siteConfig.ts)).
- [x] **Verification**: Verified `npm run build` (`✓ built in 1.91s`), `/pricing` returning `404` (`NotFoundPage`), `0` `/pricing` links on Desktop (`1440×900`) & Mobile (`390×844`), intact Footer/Promo links, `0` console errors, `0` failed requests, and `0` horizontal overflow.

---

## Completed Phase 17 — `/products` Independent Sidebar Scrolling & Zero-Jump Category Filtering Fix

- [x] **Root Cause Identified & Fixed ([HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx), [HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css))**:
  - Replaced React Router `setSearchParams` filtering with local `activeCategoryId` state + `window.history.pushState` / `popstate` sync (zero Router navigation cycle or scroll reset interference).
  - Disabled CSS scroll anchoring (`overflow-anchor: none`) on `.hb-catalog-layout` & `.hb-catalog-main`, and added a catalogue top-alignment guard when switching categories from deep grid scroll (`layoutTopBefore < -80`) so height collapse from `40` cards to `2` cards never clamps viewport scroll into `PromoBannerSection` or `SiteFooter`.
  - Pinned `"Herbal Categories"` header + search box inside `.hb-catalog-sidebar` (`max-height: calc(100vh - 2.5rem)`) while isolating internal vertical scrolling to `.hb-catalog-sidebar__list` (`max-height: calc(100vh - 11.5rem)` desktop/tablet; `min(50vh, 21rem)` mobile drawer, `overscroll-behavior-y: contain`, subtle forest-green scrollbar).
- [x] **Verification**: Verified `npm run build` (`✓ built in 1.65s`), all `8` sequential category transitions (`5, 2, 8, 4, 3, 11, 4, 40`, unique SKUs, `0` extra network requests), deep-scroll transition (`All 40 -> Diabetes 2`, `footerInViewport: false`, `layoutTopY: 24px`), browser Back/Forward (`popstate`), independent sidebar wheel scroll (`1366×620`, `390×844`, `360×800`), and Desktop (`1440×900`), Laptop (`1366×768`), Tablet (`768×1024`), Mobile (`390×844`), Small Mobile (`360×800`) zero console errors & zero horizontal overflow.

---

## Completed Phase 18 — Promotional Banner Rebranding, Green Bottle Integration & Staggered Entrance Animation

- [x] **Audited & Updated Shared `PromoBannerSection` ([HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx), [HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css))**:
  - Updated the single shared promotional banner rendered across `/`, `/products`, `/testimonials`, and `/faqs` to remove `"Enjoy 30% Off Herbal Essentials"` and all discount/pricing text.
  - Replaced copy with `"Nature-Inspired Herbal Wellness"`, `"Explore 40 VANMOOL herbal formulations across 8 wellness categories, crafted for your herbal wellness needs."`, and a single dark-forest-green CTA `"Explore Products ->"` pointing to `/products` (no yellow/duplicate buttons).
  - Replaced the amber bottle (`vanmool-shilajit-hero.png` on banner; preserved in Footer Newsletter) with `vanmool-shilajit-hero-green.webp` without extra box borders or radial-edge masks, styled with soft studio elevation shadow against the botanical backdrop.
  - Added single-play (`useReveal({ threshold: 0.2, once: true })`) viewport entrance animations (`bottle-wrap` bottom-up fade `950ms` + staggered headline/description/CTA fades + `prefers-reduced-motion` override).
- [x] **Verification**: Verified `npm run build` (`✓ built in 1.68s`), `0` stale `30%` / `Get Offer` / `/pricing` occurrences across `src/`, all `4` banner routes (`/`, `/products`, `/testimonials`, `/faqs`), animation persistence (`data-visible="true"` once), Hero & Footer preservation, CTA navigation to `/products`, and Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`) zero errors & zero overflow.

---

## Completed Phase 19 — Remove `"Inside Our Botanical Extraction Lab"` Section from `/about`

- [x] **Removed Video Showcase Card Only ([AboutPage.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/AboutPage.tsx), [HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css))**: Deleted the `.hb-video-card` section (`useState`, `Play`, `Reveal`, `Section`, `mortarHerbsImg` imports) and unused `.hb-video-card`, `.hb-play-btn`, `.hb-mortar-photo--wide` CSS rules, leaving `PageHeroBanner`, `CraftedLivingSection`, `StoryTimelineSection`, `TeamSection`, `BlogSection`, and `mortar-herbs.png` (`FaqSection`) completely intact.
- [x] **Verification**: Verified `npm run build` (`✓ built in 3.24s`), Desktop (`1440×900`) & Mobile (`390×844`) `/about` (`0` `.hb-video-card` / `.hb-play-btn`, all remaining sections intact), and Homepage `FaqSection` (`mortar-herbs.png` visible), with `0` console errors & `0` horizontal overflow.

---

## Completed Phase 20 — Homepage Hero CTA Update (`"Explore Catalog →"`)

- [x] **Updated Hero Primary CTA ([HomePage.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/HomePage.tsx#L40-L45))**: Replaced `"Order Today"` + `ShoppingCart` icon with **`"Explore Catalog"`** + `ArrowRight` icon linking to `/products`, paired cleanly beside `"Learn More ->"` (`/about`). Preserved all other buttons (`Header "Order Now"` untouched per instruction).
- [x] **Verification**: Verified `npm run build` (`✓ built in 1.90s`), Desktop (`1440×900`) & Mobile (`390×844`) Hero renders, `/products` click navigation, `0` `"Order Today"` / `ShoppingCart` hits, `0` console errors, and `0` horizontal overflow.

---

## Optional Future Enhancements (Requires Explicit Approval)
- [ ] **Shot E2 (`omni-flash` video loop)** for `/about` video card showcase or an optional `Three.js` `360°` interactive viewer on `/products/:slug`.
- [ ] **Confirmed Pack Sizes & Approved Product Specs** once the user finalizes pack weights/SKUs beyond the `60 Capsules` sample pack.
