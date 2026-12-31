# Project Memory & Session Handoff

> **Last Updated:** 2026-12-31  
> **Brand Spelling Confirmed:** **VANMOOL** (`V-A-N-M-O-O-L`)  
> **User Communication Preference:** Hinglish (`"age se jabab hindlish me karna"`)  
> **Current Phase:** Phase 20 Complete — Homepage Hero Primary CTA Updated to `"Explore Catalog →"` (`/products`) With `ArrowRight` Icon (Header `"Order Now"` Untouched Per Request)

---

## 1. Confirmed Decisions

1. **Brand & Sample Product Brief**:
   - Exact brand spelling: **VANMOOL** (`V-A-N-M-O-O-L`).
   - Master bottle (`Shot B1`) centered front label:
     ```text
     VANMOOL
     SHILAJIT
     60 Capsules
     ```
   - `60 Capsules` is strictly a **sample pack size** until confirmed.
   - **Zero invented claims**: Do not invent or display dosage (`mg`), capsule weight, net weight (`g`/`oz`), purity claims, health benefits, or certifications.
2. **Tech Stack**: React + Vite + TypeScript + `react-router-dom` + `lucide-react`, styled via `--ds-*` CSS tokens (`ThemeProvider` + `siteConfig.ts`).
3. **Verified Reference Videos (Originals Untouched)**:
   - **V1**: `c:\Users\admin\Videos\Captures\Business Reply Draft (2) - Google Chrome 2026-12-26 17-46-44.mp4` (`83.24s`, `1376×736`, `~30.01fps`, `7s–83s` usable; `0s–6s` ChatGPT ignored).
   - **V2**: `C:\Users\admin\Documents\PRC_SURGICAL\Herba - Herbal Health & Wellness Elementor Template Kit Preview - ThemeForest - Google Chrome 2026-12-26 18-17-03.mp4` (`56.97s`, `1376×736`, `~30.09fps`, `0s–57s`).
4. **Bottle Strategy**:
   - Reference bottles use photorealistic studio photography + smooth slide-up fade (`~600–720ms`, `V2 @ 33.44s–34.16s`), with no 3D Y-axis rotation on scroll.
   - Generate **1 canonical master bottle (`B1`)** in Google Flow (`nano-banana-pro`, `3:4`) first, review with user, then chain `B1` via `--image` for all downstream bottle shots (`B2`–`B6`) to guarantee identical bottle shape, ribbed cap, glass material, and **VANMOOL** label consistency.
5. **Google Flow Status**: Bridge up (`v1.0.21`), Chrome extension connected (`v1.4.5`), logged in, `plan: "free"` (`0/70` used today), `grokVisible: false`. **Zero credits spent.**
6. **Process Governance**: Per [AGENTS.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/AGENTS.md), always propose the next task and wait for explicit user approval before editing code, generating assets, installing tools, or starting a new phase.

---

## 2. Approval Log

| Date | Request / Phase | Status | Notes |
| :--- | :--- | :--- | :--- |
| 2026-12-26 | Phase 1 (`T0` + `Tasks 1–6`) | **Approved & Done** | Baseline React + Vite structural site, calibrated pixels, 14+ routes verified |
| 2026-12-26 | 30fps video audit (`V1` + `V2`) & Flow plan (docs only) | **Approved & Done** | Reference findings & bottle audit documented |
| 2026-12-26 | Update docs & bottle brief for **VANMOOL SHILAJIT (`60 Capsules`)** without generating/coding yet | **Approved & Done** | Docs updated |
| 2026-12-27 | Task A1 — Generate & clean Master Bottle **Shot B1** (`VANMOOL / SHILAJIT / 60 Capsules`) | **Approved & Done** | Saved to [vanmool-shilajit-master.png](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/assets/products/vanmool-shilajit-master.png) |
| 2026-12-27 | Task A0 — Sync **VANMOOL** branding, `B1` image integration, `92%/90%/86%` meters, `/contact` form, `Single Product` & Hero slide-up fade | **Approved & Done** | Verified `npm run build` + browser QA |
| 2026-12-27 | Tasks A2–A3 — Chained Flow 3D bottles (`B2`, `B3`, `B6`) + 8 editorial images (`L1`, `E1`, `T1–T3`, `J1–J3`), watermark cleanup & full UI integration | **Approved & Done** | `npm run build` (`1.97s`) + `1440×900` / `390×844` QA passed (`0` errors/overflow) |
| 2026-12-27 | Phase 3 — Add 11 catalog products, 11 individual `.webp` Flow 3D renders, INR MRP/wholesale pricing, curated 6-product Homepage grid + `View All Products`, and B2B inquiry flow | **Approved & Done** | `npm run build` (`1.93s`) + Desktop/Mobile QA passed (`0` errors/overflow, `0` scheme/`12+1` text) |
| 2026-12-28 | Phase 4 — Reusable `BotanicalBackground` system + 3 unique Flow `16:9` `.webp` backgrounds (`hero`, `banner`, `canopy`), site-wide application, feather mask polish & 4-viewport QA | **Approved & Done** | `npm run build` (`2.03s`); Desktop (`1440×900`), Laptop (`1280×720`), Tablet (`768×1024`), Mobile (`390×844`) passed (`0` errors/overflow) |
| 2026-12-28 | Phase 5 — Homepage Hero deep forest-green bottle cutout (`vanmool-shilajit-hero-green.webp`), outer white outline removal, subtle `1px` green border & single-play `1350ms` bottom-up entrance animation | **Approved & Done** | `npm run build` (`1.65s`); Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`) passed (`0` errors/overflow, zero scroll jump) |
| 2026-12-28 | Phase 6 — Update header dropdown menus in `siteConfig.ts` (`Products`: `Products`, `Ingredients`; `Pages`: `FAQs`, `Blog`) without deleting any pages/routes | **Approved & Done** | Verified `npm run build` + Desktop/Mobile dropdowns & preserved `/404` route |
| 2026-12-28 | Phase 7 — Generate 6 fresh dark-emerald Flow `.webp` product packs (`Ashwagandha Capsules`, `Triphala Tablets`, `Moringa Capsules`, `Aloe Vera Juice`, `Amla Juice`, `Giloy Juice`) & add them in Preview Mode (`Packaging Under Confirmation`) across 2 categories | **Approved & Done** | `npm run build` (`2.79s`); Desktop (`1440×900`) & Mobile (`390×844`) QA passed (`0` errors/overflow) |
| 2026-12-31 | Phase 8 — Remove card bottle images strictly from `Premium Botanical Formula` and `Preview Mode · Upcoming Additions` on `/products` with compact alignment | **Approved & Done** | `npm run build` (`2.53s`); `0` card images on `/products`, `/` & `/products/:slug` images intact, Desktop (`1440×900`) & Mobile (`390×844`) `0` errors/overflow |
| 2026-12-31 | Phase 9 — Remove entire Preview Mode section from `/products` and display descriptions on the `14` compact no-image live product cards | **Approved & Done** | `npm run build` (`1.90s`); `/products` shows only `14` compact cards (`0` Preview strings/images), Promo/Standards/Home/Detail images intact, `0` errors/overflow |
| 2026-12-31 | Phase 10 — End-to-end deletion of Preview Mode (`6` products + CSS + `.webp`s), `/products` product grid, and `5` non-Homepage catalog `.webp`s while preserving `/` & active detail routes | **Approved & Done** | `npm run build` (`1.78s`); `/products` (`0` cards), `/` (curated `6` cards + Hero green bottle), `/products/max-m100-juice` & `/products/vanmool-shilajit` passed Desktop (`1440×900`) & Mobile (`390×844`) QA (`0` console errors, `0` failed requests, `0` overflow) |
| 2026-12-31 | Phase 11 — Complete removal of all `7` remaining old selling products (`6` `.webp` files deleted; `PRODUCTS`, `ProductGridSection`, `SingleProductPage`, `/products/:slug` route, old SKU refs removed; `vanmool-shilajit-master.png` preserved strictly for `TestimonialsSection`) | **Approved & Done** | `npm run build` (`2.17s`); `/` (all `6` protected bottle visuals intact, `0` cards), `/products` (`0` cards, Promo/Standards bottles intact), `/products/max-m100-juice` & `/products/vanmool-shilajit` (`404`), `/pricing`, `/about`, `/ingredients`, `/contact` passed Desktop (`1440×900`) & Mobile (`390×844`) QA (`0` errors, `0` overflow) |
| 2026-12-31 | Catalog Phase 1 & Phase 2 — Recursive audit of `C:\Users\admin\Pictures\harbal_rebranded` (`40` PNGs / `8` folders) & live `.webp` integration (`catalogData.ts`, 8-category filters, 40 `/products/:slug` galleries, Homepage quick-links, pre-filled `/contact?product=...` inquiries) | **Approved & Done** | `npm run build` (`2.07s`); `40/40` detail routes, `8/8` category filters (`40` total), all `6` protected showcase visuals, Batch 2 404 check, and Desktop (`1440×900`) & Mobile (`390×844`) QA passed (`0` errors, `0` overflow) |
| 2026-12-31 | Phase 13 — Category card compact pedestal & subtle bottle pop-out refinement (`HerbaSections.css` only) | **Approved & Done** | `npm run build` (`1.93s`); `7.75rem` feathered radial pedestal + `9.75rem` `object-fit: contain` pop-out verified on Desktop (`1440×900`) & Mobile (`390×844`) across all `8` cards (`0` overlap, `0` errors, `0` overflow) |
| 2026-12-31 | Phase 14 — Tight-cropped `40` `.webp` assets (staged + inspected), unboxed elevated `object-fit: contain` presentation, removed `01`–`08` badges & card quote buttons, restored `- / +` quantity selector on `/products/:slug` feeding `/contact?product=...&qty=...` | **Approved & Done** | `npm run build` (`1.85s`); `40/40` detail routes, `8` category filters (`40` total), `0` card quote buttons/badges, quantity -> pre-fill flow & Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`) QA passed (`0` errors, `0` overflow) |
| 2026-12-31 | Phase 15 — `/products` Sidebar Category Catalogue UI redesign (sticky left sidebar w/ category search, `All Products 40`, dark-green active highlight, 3-col/2-col/1-col responsive grid & mobile expandable category selector) | **Approved & Done** | `npm run build` (`1.64s`); category search, all `8` filters (`40` SKUs), `0` card quote buttons, detail & Homepage preservation verified on Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`) (`0` errors, `0` overflow) |
| 2026-12-31 | Phase 16 — Delete `/pricing` page (`PricingPage`, `PRICING_PLANS`, `/pricing` route, Footer link, Promo `"Get Offer"` redirect to `/contact`) | **Approved & Done** | `npm run build` (`1.91s`); `/pricing` renders `404` (`NotFoundPage`), `0` `/pricing` links on Desktop (`1440×900`) & Mobile (`390×844`), `0` console errors, `0` overflow |
| 2026-12-31 | Phase 17 — `/products` independent sidebar scroll container (`overflow-y: auto` + pinned search/header) & instant `history.pushState` / `popstate` + `overflow-anchor: none` category filtering fix | **Approved & Done** | `npm run build` (`1.65s`); all 8 transitions, deep-scroll clamp fix, Back/Forward, independent sidebar scroll (`1366×620`, mobile drawers), and 5 viewports (`1440×900`..`360×800`) passed (`0` errors, `0` overflow) |
| 2026-12-31 | Phase 18 — Promotional banner rebranding across `/`, `/products`, `/testimonials`, `/faqs` (`"Nature-Inspired Herbal Wellness"`, single green `"Explore Products ->"` CTA, reused `vanmool-shilajit-hero-green.webp` bottle cutout, single-play viewport entrance animations + `prefers-reduced-motion`) | **Approved & Done** | `npm run build` (`1.68s`); `0` stale `30%`/discount refs, all 4 banner routes verified, Hero & Footer untouched, Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`) passed (`0` errors, `0` overflow) |
| 2026-12-31 | Phase 19 — Remove `"Inside Our Botanical Extraction Lab"` card section from `/about` (`AboutPage.tsx`, unused `.hb-video-card` / `.hb-play-btn` CSS rules cleaned; `mortar-herbs.png` preserved for `FaqSection`) | **Approved & Done** | `npm run build` (`3.24s`); `/about` Desktop (`1440×900`) & Mobile (`390×844`) + Homepage `FaqSection` verified (`0` errors, `0` overflow) |
| 2026-12-31 | Phase 20 — Homepage Hero primary CTA updated from `"Order Today"` (`ShoppingCart`) to `"Explore Catalog"` (`ArrowRight`) -> `/products` (`HomePage.tsx` only; Header `"Order Now"` preserved untouched) | **Approved & Done** | `npm run build` (`1.90s`); Desktop (`1440×900`) & Mobile (`390×844`) Hero + `/products` navigation passed (`0` errors, `0` overflow) |

---

## 3. Open Questions / Confirmations Remaining

1. **Pack Size Confirmation**: Confirm whether `60 Capsules` sample pack size should stay for production or be updated later, along with any final approved dosage/weight copy.
2. **Optional Video / 3D Inspection (`Shot E2`)**: Let us know if you would like to add the `4s` Flow `omni-flash` video loop (`Shot E2`) in `/about` or a `Three.js` `360°` bottle viewer on `/products/:slug`.

---

## 4. Session Handoff Notes

- Vite dev server (`http://127.0.0.1:5173/`) running on `task-1319`; inspect via `manage_task` before starting a new instance.
- Extracted reference frames live outside the repo in conversation scratch (`scratch/herba-ref/` for V1, `scratch/herba-ref-2/` for V2).
- Original `.mp4` files under `C:\Users\admin\Documents\PRC_SURGICAL` remain untouched.
