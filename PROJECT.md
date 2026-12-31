# Project Overview — Herbal Products Design System & Website

> **Status:** Catalog Phase 2 Complete (`8` Approved Categories, `40` Rebranded `.webp` Products Live Across `/`, `/products`, `/products/:slug` & `/contact` With Protected Visuals Intact)  
> **Reference:** Herba — Herbal Health & Wellness Elementor Template Kit (`themeforest` item `63208111`; footer credit `Herba, 2026 © All Rights Reserved Dex-Theme`)

---

## 1. Goal & Scope

Build a **reusable React + Vite design system** and **photorealistic multi-page herbal health & wellness website** matching the Herba reference's visual quality, typography, layout rhythm, bottle studio renders, and motion behavior—while keeping branding, palette, copy, products, and motion configurable via CSS custom properties and TypeScript config for future websites.

### Scope Boundaries
- **Included**:
  - Reusable `--ds-*` design tokens, `ThemeProvider`, and configurable `siteConfig.ts` / `herbaData.ts`.
  - All observed Herba pages (`Home`, `About Us`, `Single Product`, `Contact`) and dropdown pages (`Products`, `Ingredients`, `Our Team`, `Pricing`, `Testimonials`, `FAQs`, `Blog`, `404`), plus `/tokens` inspector.
  - **Photorealistic Product & Editorial Upgrade Plan** via **Google Flow** (stills + optional video clip) and/or interactive 3D bottle inspection (pending explicit user approval before spending daily quota).
- **Explicitly Excluded**:
  - ChatGPT conversation window (`V1 @ 0s–6s`), Chrome browser tabs/address bar, and Envato Market top bar (`y < 141px`).
  - Any attempt to bypass Cloudflare verification on `preview.themeforest.net`.

---

## 2. Reference Recordings Found & Audited (Original Files Untouched)

| ID | File Path | Size | Resolution & Frame Rate | Duration / Frames | Coverage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **V1** | `c:\Users\admin\Videos\Captures\Business Reply Draft (2) - Google Chrome 2026-12-26 17-46-44.mp4` *(extracted to scratch)* | `54,050,778` bytes | `1376×736`, `~30.01 fps` (`60/1` timebase) | `83.24s` (`2498` frames) | `7s–83s`: `Contact` top, full `Home` (11 bands), `Pages ▾` dropdown, `About Us` (Hero through Experts & Journal) |
| **V2** | `C:\Users\admin\Documents\PRC_SURGICAL\Herba - Herbal Health & Wellness Elementor Template Kit Preview - ThemeForest - Google Chrome 2026-12-26 18-17-03.mp4` | `37,216,631` bytes | `1376×736`, `~30.09 fps` (`60/1` timebase) | `56.97s` (`1714` frames) | `0s–57s`: `Home` full scroll + reload (`32s–35s`), `About Us` w/ finished counters (`92%/90%/86%` at `42s`), `Pages ▾`, `Contact` w/ `First Name/Last Name` & `Send Message` (`47s–52s`), `Products ▾` & `Single Product` (`51s–57s`) |

- **Frame Rate Limitation Note**: Both recordings store a `60/1` container timebase (`r_frame_rate`) with effective average frame rate of **`~30.0–30.1 fps`** (`avg_frame_rate`), so full **30 fps** frame-by-frame review is supported across every second without frame-rate shortfall.
- **Unseen Views**: Neither recording captured a **mobile (`390×844`)** viewport or the remaining dropdown pages (`Our Team`, `Pricing`, `Testimonials`, `FAQs`, `Blog` index, `Ingredients`, `404`).

---

## 3. Current Stack & Google Flow Availability

- **Frontend Stack**: React `^19.3.1`, Vite `^8.4.6`, TypeScript `^7.1.2`, `react-router-dom` `^7.18.8`, `lucide-react` `^1.96.0`, CSS custom properties.
- **Google Flow Status (`flow_status` MCP check)**:
  - `bridge: "up"` (`v1.0.21`), `extensionConnected: true` (`v1.4.5`), `loggedIn: true`, `browser: "chrome"`, `plan: "free"`, `usedToday: 0` / `dailyLimit: 70` (`40` images, `30` videos).
  - **Constraint**: `grokVisible: false` right now and `plan: "free"` requires the Chrome Flow window visible on screen with the Flow Connector side panel open (1 prompt at a time). **Zero generations have been run.**

---

## 4. Current Status & Next Step

- **Current Status**: Rebranded VANMOOL catalog integration complete and verified (`npm run build`: `✓ built in 2.07s` + Desktop `1440×900` & Mobile `390×844` QA). All `40` audited PNGs (`151.16 MB`) were converted into optimized `1200×1600` `.webp` copies (`1.81 MB`) under `src/assets/products/<category>/`, powering `8` category quick-links on Homepage, filterable `/products`, `40` individual `/products/:slug` gallery detail pages (`"Inquire for Price"` + `"Request Wholesale Quote"` pre-filling `/contact?product=PRODUCT_SLUG`), while keeping `C:\Users\admin\Pictures\harbal_rebranded`, protected Hero/Promo/Standards/Ingredients/Testimonials/Footer visuals, and pending Batch 2 `#41–#47` exclusion completely intact.
- **Optional Future Enhancement**: Video loop `Shot E2` (`omni-flash` `4s` studio clip for `/about`) or an interactive `Three.js` `360°` viewer on `/products/:slug` (requires explicit user approval before spending extra quota or adding dependencies).
