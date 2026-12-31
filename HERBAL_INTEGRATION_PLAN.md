# Herbal Catalog Integration Plan (`Phase 2 Blueprint`)

> **Project:** VANMOOL Herbal Website (React + Vite + TypeScript)  
> **Phase:** Phase 1 — Planning Only *(Zero source edits until approved)*  
> **Catalog Scope:** `8` Categories · `40` Audited Products from `C:\Users\admin\Pictures\harbal_rebranded`

---

## 1. Existing Website Architecture Findings (Verified Post-Phase 11)

- **Router & Entry ([App.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/App.tsx)):** React Router routes `/`, `/products`, `/ingredients`, `/pricing`, `/faqs`, `/blog`, `/about`, `/contact`, `/tokens`, `/legal/:slug`, and `*` (`NotFoundPage`). Currently there is **no active `/products/:slug` route** (removed cleanly in Phase 11).
- **Navigation ([siteConfig.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/siteConfig.ts)):** Header dropdown `Products` links to `/products` and `/ingredients`; `Order Now` CTA links to `/products`.
- **Pages ([SubPages.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/SubPages.tsx)):**
  - `ProductsPage` (`/products`) currently displays `PageHeroBanner` -> `PromoBannerSection` -> `StandardsSection`.
  - No category filter bar, product listing grid, or image gallery viewer exists right now.
- **Data Config ([herbaData.ts](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/config/herbaData.ts)):** Holds `PARTNER_LOGOS`, `STANDARDS_PILLARS`, `FAQS`, `BLOG_POSTS`, `STORY_MILESTONES`, `TEAM_MEMBERS`, and `PRICING_PLANS`. Old `PRODUCTS` entries were removed completely in Phase 11.
- **Protected Visuals (`src/assets/products/` — Must Remain Unchanged):**
  - `vanmool-shilajit-hero-green.webp` -> [HomePage.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/pages/HomePage.tsx) Hero
  - `vanmool-shilajit-hero.png` -> `PromoBannerSection` ([HerbaSections.tsx](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.tsx)) & `SiteFooter` ([SiteFooter.tsx](file:///C:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/layout/SiteFooter.tsx))
  - `vanmool-shilajit-standards.png` -> `StandardsSection` (`Only the Best Botanicals`)
  - `vanmool-shilajit-hand.png` -> `IngredientsSection` (`Nature Inside Every Dose`)
  - `vanmool-shilajit-master.png` -> `TestimonialsSection` rating card

---

## 2. Asset Optimization & Import Strategy

| Decision Area | Recommended Strategy |
| :--- | :--- |
| **Source Preservation** | Never modify, rename, or move files inside `C:\Users\admin\Pictures\harbal_rebranded`. Copy/convert strictly into the workspace. |
| **Format & Dimensions** | Convert all `40` `1752×2336` (`151.16 MB`) PNGs to `900×1200` (or `1200×1600`) **`.webp`** (`quality=88`, LANCZOS), preserving the exact **`3:4` aspect ratio** and cutting repo/bundle asset weight from ~`151 MB` to ~`3–5 MB`. |
| **Directory Structure** | Group optimized assets cleanly by category slug under `src/assets/products/<category-slug>/<product-slug>.webp` so all `5` existing `vanmool-shilajit-*` protected showcase files remain untouched at `src/assets/products/`. |
| **Gallery Extensibility** | If back/side/ingredient photos arrive later, store as `<product-slug>-front.webp`, `<product-slug>-back.webp`, `<product-slug>-side.webp`, `<product-slug>-ingredients.webp` inside each category folder. |
| **Bundler Loading** | Use typed static ES imports inside a dedicated catalog registry (`src/config/catalogData.ts`, re-exported if needed from `herbaData.ts`) with `loading="lazy"` on grid thumbnails and eager loading on detail hero frames. |

---

## 3. Proposed TypeScript Data Schema (`src/config/catalogData.ts`)

```ts
export type ProductCategoryId =
  | 'joint-bone-ortho'
  | 'diabetes-blood-sugar'
  | 'weight-fitness'
  | 'men-vitality'
  | 'women-wellness'
  | 'immunity-detox'
  | 'organ-specialty'
  | 'general-hair-specialty';

export interface ProductCategory {
  id: ProductCategoryId;
  code: string;         // e.g. '01'..'08'
  title: string;        // e.g. 'Joint, Bone & Ortho Care'
  shortLabel: string;   // Filter pill label
  description: string;  // Neutral non-medical summary
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  role: 'front' | 'back' | 'side' | 'ingredients';
  label: string;        // 'Front View', 'Back Label', etc.
}

export interface CatalogProduct {
  slug: string;
  categoryId: ProductCategoryId;
  name: string;
  subtitle: string;     // Verified printed label descriptor (e.g. 'Herbal Tablets')
  dosageForm: 'Capsules' | 'Tablets' | 'Powder' | 'Resin' | 'Oil' | 'Soft Gels';
  packSize: string;     // Printed pack size ('60 Capsules', '200g', '100 ml', etc.)
  mainImage: string;
  gallery: ProductGalleryImage[];
  summary: string;      // Neutral description derived strictly from verified label facts
}
```

---

## 4. Proposed UI Components & Route Architecture

### 4.1 Category-Wise Product Catalog (`/products` — `ProductsPage`)
Insert a dedicated catalog section right beneath `PageHeroBanner` (followed below by the protected `PromoBannerSection` and `StandardsSection`):
1. **Header & Filter Controls:**
   - Eyebrow (`Herbal Categories` + two-leaf mark) & Heading (`Explore VANMOOL Formulations`).
   - Horizontal scrollable / wrapping category pill bar: `All (40)` plus all `8` categories with live item counts, URL-synced via `?category=<id>` (`useSearchParams`).
   - Optional lightweight client-side keyword search input + result count (`Showing X of 40 products`).
2. **Product Listing Card (`CatalogProductCard`):**
   - Inherits `.hb-product-card` (`#e0eae1` soft sage surface, `1.375rem` radius, subtle hover lift) styled consistently with `--ds-*` tokens.
   - Top row: Product Title + Category/Dosage pill (`VANMOOL` / dosage form).
   - Center stage: Crisp `aspect-ratio: 3 / 4` studio thumbnail (`object-fit: cover`, matching `#e4e7e6–#eef0ef` studio ground cleanly) wrapped in `<Link to={`/products/${product.slug}`}>`.
   - Bottom row: `Pack Size` (`60 Capsules` / `200g` / `100 ml`) + `"View Details ->"` link/indicator (or `"Inquire"` status badge until pricing is supplied).

### 4.2 Product Detail Page (`/products/:slug` — `ProductDetailPage`)
Restore `/products/:slug` in `App.tsx` wired strictly to the **40 audited catalog items**:
1. **Breadcrumb Hero (`PageHeroBanner`):** Shows product name & `Home - Products - <Category> - <Product>`.
2. **2-Column Product Stage + Gallery:**
   - **Left (`CatalogGalleryViewer`):**
     - Large `3:4` framed main viewer (`rounded-2xl`, smooth crossfade on selection, optional subtle hover zoom).
     - Thumbnail selector bar below main stage (`gallery.map(...)`): supports `Front View`, `Back View`, `Side View`, `Ingredients` cleanly; when `gallery.length === 1` today, renders the active Front View thumbnail + a subtle verified note (`"Front studio view · Additional angle & back label images pending"`).
   - **Right (`ProductInfoPanel`):**
     - Category badge pill (links back to `/products?category=<categoryId>`), Product Title, verified Dosage Form & Pack Size pill, neutral botanical packaging summary, and non-medical specification list (`Brand: VANMOOL`, `Category`, `Pack Size`, `Packaging Finish`).
     - Primary CTA: **`Request Wholesale / Product Inquiry ->`** linking to `/contact?product=<name>&size=<packSize>` (pre-filling Contact Form cleanly).
3. **Related Category Products:** Up to `3` cards sharing `product.categoryId`, followed by protected `IngredientsSection` and `FaqSection`.

### 4.3 Navigation Integration (`siteConfig.ts`)
- Optionally add direct category deep-links inside the Footer or `Products` mega-list only if approved, while keeping the current top-bar item count clean (`Home`, `About Us`, `Products v`, `Pages v`, `Contact`).

---

## 5. Protected Areas (Untouched Across Phase 2)

During Phase 2 implementation, we will **NOT** modify or replace:
- Homepage Hero copy, `1px` botanical border, `1350ms` animation, or `vanmool-shilajit-hero-green.webp` *(unless the user later asks to add a category preview band below Standards)*.
- `PromoBannerSection` (`30% Off`) & `vanmool-shilajit-hero.png`.
- `SiteFooter` Newsletter bottle (`vanmool-shilajit-hero.png`) & layout.
- `StandardsSection` (`vanmool-shilajit-standards.png`), `IngredientsSection` (`vanmool-shilajit-hand.png`), `TestimonialsSection` (`vanmool-shilajit-master.png`).
- Partner logos, editorial photography, and botanical background layers.

---

## 6. Next Steps & Approvals Required Before Phase 2

Before copying images or writing code, please confirm:
1. **Asset Optimization Approval:** Approve converting copies of all `40` source PNGs (`151.16 MB`) into optimized `.webp` (`1200×1600` at quality `88`, `~4 MB` total) inside `src/assets/products/<category-slug>/` while leaving `C:\Users\admin\Pictures\harbal_rebranded` untouched.
2. **Pricing Display Mode:** Since the `40` SKUs have no verified prices yet, confirm displaying **`Inquire for Price` / `Wholesale Inquiry`** (linking directly to pre-filled `/contact`) vs holding until a price list is supplied.
3. **Homepage Placement:** Keep Homepage (`/`) completely untouched right now (putting all `40` products strictly under `/products` & `/products/:slug`), OR add a compact **8 Category Shortcuts** showcase band on Homepage?
4. **Category Grouping (`08_General_Hair_Specialty`):** Keep all `8` folders mirrored 1:1 as mapped in `HERBAL_CATEGORY_MAPPING.md`.
