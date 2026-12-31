# Animation & Motion Specification — Herba Reference & VANMOOL Bottle

> **Reference Target:** Herba — Herbal Health & Wellness Elementor Template Kit (`63208111`)  
> **Brand Target:** **VANMOOL** (`V-A-N-M-O-O-L`)  
> **Sources:** **V1** (`83.24s`, `~30.01 fps`) & **V2** (`56.97s`, `~30.09 fps`) under `C:\Users\admin\Documents\PRC_SURGICAL` & capture archive. Both allow full 30 fps frame-by-frame inspection.

---

## 1. Verified Motion Observations (30fps Frame-by-Frame)

| # | Target / Section | Trigger | Observed Motion & Direction | Measured Window & Duration | Source Reference |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Home Hero — Left Copy** | Page load / reload | Slides in from left + fades (`opacity 0 -> 1`, `translateX(-X -> 0)`) | `V1 @ 43.90s–44.65s` (**~750ms**); `V2 @ 33.32s–34.04s` (**~720ms**) | Verified in `burst_hero_load.jpg` & `burst_v2_hero_bottle.jpg` |
| 2 | **Home Hero — Right Bottle + Leaves** | Page load / reload | Smooth **slide-up fade** from bottom-right (`opacity 0 -> 1`, `translateY(+Y -> 0)`, fixed `-10°` tilt) | `V1 @ 44.05s–44.65s` (**~600ms**, `~150ms` stagger); `V2 @ 33.44s–34.16s` (**~720ms**, `~120ms` stagger) | Verified in `burst_hero_load.jpg` & `burst_v2_hero_bottle.jpg` |
| 3 | **`About Us` Page Hero** | Page load | Fade + vertical entrance inside dark rounded shell | `V1 @ 71.87s–73.00s` (**~1130ms** total page settle) | Verified via 30fps diff |
| 4 | **`Wellness, Naturally Elevated` 3 Product Cards** | Scroll-into-view | Cards rise upward & fade in across row (`translateY(+Y -> 0)`) | `V2 @ 54.02s–54.62s` (**~600ms**) | Verified in `burst_v2_products_reveal.jpg` |
| 5 | **`Crafted for Natural Living` Progress Meters** | Scroll-into-view | Counters count from `0%` upward while gold bars fill left-to-right to **`92%`**, **`90%`**, **`86%`** | Climb observed `V1 @ 55.40s–56.40s+` (`>1000ms`); final resting values **`92% / 90% / 86%`** observed at `V2 @ 42.0s` | Verified (`burst_counters.jpg` + `V2 @ 42s`) |
| 6 | **Header Nav & Dropdown Links** | Hover / Cursor move | Nav text turns `#ffffff -> #f7bf0c`; white dropdown opens flush under hairline (`~530ms`); hovered item (`Single Product`) turns gold | `V1 @ 68.54s–69.07s`; `V2 @ 43s, 51s–52s` | Verified (`sec_069.jpg`, `crop_v2_s51_contact_form.png`) |
| 7 | **`Powered by Nature's Best` Logo Strip** | Autoplay | Two horizontal rows of `#f5f6f5` partner pills shift horizontally | Position shift observed between `V1 @ 20s` and `V1 @ 53s` | Verified marquee movement (speed unverified) |

---

## 2. Bottle Motion & Scroll Behavior Audit (Frame-by-Frame at 30fps)

| Sequence | Timestamps | Observed Reference Bottle Material, Lighting, Shadow & Angle | Scroll Behavior (`V1` & `V2`) | VANMOOL Approach Decision |
| :--- | :--- | :--- | :--- | :--- |
| **Master Upright Bottle (`B1`)** | `V1 @ 19s`; `V2 @ 14s, 53s` | Cylindrical semi-translucent glass (`0°` upright), rounded shoulder, thick glass base, vertical-ribbed matte screw cap, matte wrap label, crisp vertical studio reflection on left shoulder, soft grounded contact shadow on `#ebf0ec` | Cards rise on scroll (`V2 @ 54.02s–54.62s`, `~600ms`); bottle stays fixed inside card | **Google Flow (`nano-banana-pro`)** photorealistic studio shot **B1** (`VANMOOL / SHILAJIT / 60 Capsules`) + CSS slide-up fade |
| **Hero / Banner / Rating / Footer Bottle (`B2`)** | `V1 @ 13s, 22s, 26s, 37s`; `V2 @ 01s, 10s–12s, 17s, 19s, 25s, 33s–35s` | Same glass bottle silhouette tilted `~-10°`, rim-lit against `#112312` dark foliage (`Hero`, `30% Off`, `Footer`) or centered on `#f6bb08` (`Rating Card`) | **Locked to Hero/Banner/Footer during scroll** (`V2 @ 10.5s–11.7s`, `V1 @ 15s–16s`); NO 3D Y-axis rotation or scroll-linked spin; **smooth slide-up fade on load** (`V2 @ 33.44s–34.16s`, `~720ms` ease-out) | **Google Flow** (`flow-image-to-image` chained from `B1`) + smooth slide-up fade (`translate3d(0, 28px, 0) -> 0`, `opacity 0 -> 1`, `~700ms` `cubic-bezier(0.22, 1, 0.36, 1)`) |
| **Standards Overlapping Bottle (`B3`)** | `V1 @ 17s–18s, 48s–49s`; `V2 @ 13s, 28s` | Upright (`0°`) bottle overlapping right edge of `#033c04` emerald card with backlit green leaves | Static during scroll | **Google Flow** (`flow-image-to-image` chained from `B1`) |
| **Ingredients Hand-Held Bottle (`B6`)** | `V1 @ 28s–31s, 59s–61s`; `V2 @ 20s–21s` | Human hand gripping bottle tilted `~-12°` inside circular tropical-leaf vignette over large watermark | Static relative to section during scroll | **Google Flow** (`flow-image-to-image` chained from `B1`) |
| **Single Product Detail Bottle** | `V2 @ 53s` | Upright (`0°`) bottle centered in `#ebf0ec` rounded card | Static on load (`fade-up` entrance); best optional candidate for interactive `360°` inspection | **Hybrid**: Photorealistic **Google Flow** `B1` render by default + optional interactive `Three.js` `360°` spin viewer on `/products/:slug` if approved |

### Implemented Entrance Spec for the VANMOOL Hero Bottle (`hb-hero-bottle-enter`)
- **Trigger**: Pure CSS initial-mount keyframe animation (`@keyframes hb-hero-bottle-enter` inside [HerbaSections.css](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/src/components/sections/HerbaSections.css)) — plays **once (`animation-iteration-count: 1`, `fill-mode: both`)** on initial load without scroll parallax or re-triggering on scroll/re-renders.
- **Transform & Opacity**: `opacity: 0 -> 1` combined with smooth upward movement `translate3d(0, 44px, 0) -> translate3d(0, 0, 0)` on `.hb-hero__bottle-entrance` (keeping the static `-7deg` tilt on inner `.hb-hero__photo` cleanly separated).
- **Duration & Delay**: **`1350ms` (`1.35s`)** duration + `120ms` stagger delay after the headline copy entrance.
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)` (smooth ease-out deceleration; no bounce, shake, or flash) with `@media (prefers-reduced-motion: reduce)` instant visibility fallback.

---

## 3. Unverified / Unmeasurable Animation Details

- Exact CSS `cubic-bezier(...)` curves (live DOM/CSS blocked by Cloudflare).
- Button, product card, and blog card hover easing/duration (no cursor hover on buttons/cards in `V1` or `V2`).
- Testimonial dot-click transition & autoplay speed, FAQ click animation speed (`240ms` CSS `grid-template-rows` implemented), and mobile drawer animation (`[UNVERIFIED — Not shown in V1 or V2]`).
