# Page Layouts Specification — Herba Reference

> **Reference Target:** Herba — Herbal Health & Wellness Elementor Template Kit (`63208111`)  
> **Primary Evidence:** **V1** (`83.24s`, `7s–83s`) and **V2** (`56.97s`, `0s–57s`). ChatGPT (`V1 @ 0s–6s`) and Chrome/Envato bars (`y < 141px`) are excluded.

---

## 1. Verified Navigation & Site Map

Observed across Header & Dropdowns (`V1 @ 13s, 68.8s, 69s`; `V2 @ 43s, 51s–52s`) and Footer (`V1 @ 37s, 65s`; `V2 @ 25s–26s, 49s`):

| Nav Item | Route | Dropdown Items Observed | Recording Evidence & Status |
| :--- | :--- | :--- | :--- |
| `Home` | `/` | — | **Full 11 sections observed** (`V1 @ 13s–66s`; `V2 @ 01s–37s`) |
| `About Us` | `/about` | — | **Hero through Experts & Journal observed** (`V1 @ 72s–83s`; `V2 @ 38s–46s`) |
| `Products ▾` | `/products` | *(VANMOOL active nav)* `Products`, `Ingredients` *(Ref. `Single Product` route preserved at `/products/:slug`)* | **Dropdown observed** (`V1 @ 69s`, `V2 @ 51s`); **`Single Product` observed** (`V2 @ 53s–57s`); `Products` & `Ingredients` `[UNVERIFIED]` |
| `Pages ▾` | `/faqs` | *(VANMOOL active nav)* `FAQs`, `Blog` *(Ref. `Our Team`, `Pricing`, `Testimonials`, `Design Tokens`, `404` routes preserved)* | **Dropdown observed** (`V1 @ 69s`, `V2 @ 43s`); individual pages `[UNVERIFIED]` |
| `Contact` | `/contact` | — | **Hero + top split w/ form (`First Name * \| Last Name *`) + `Send Message` bottom observed** (`V1 @ 08s–11s`; `V2 @ 47s–52s`) |
| Footer Legal | `/legal/*` | `Terms & Conditions`, `Privacy Policy`, `FAQs` | **Links observed** (`V1 @ 37s, 65s`; `V2 @ 26s, 49s`) |

---

## 2. Verified Global Chrome

### 2.1 Header (`SiteHeader`)
- Integrated at top of dark `#112312` rounded shell above a `1px` light hairline (`y=96px`).
- Left: `#254622` pill (`HERBA` + two-leaf mark).
- Center: `Home`, `About Us`, `Products ▾`, `Pages ▾`, `Contact`; active/hovered link turns gold (`#f7bf0c`). White dropdown (`border-radius: 0 0 ~18px ~18px`) opens flush under the hairline (`V1 @ 69s`, `V2 @ 43s, 51s`); dropdown items highlight gold on hover (`Single Product` in `V2 @ 51s`).
- Right: 4 emerald rounded-square social icons (`f`, `ig`, `yt`, `twitter`) + `48px` gold `Order Now →` pill.
- **Mobile (`[UNVERIFIED — Not in V1 or V2]`)**: Responsive drawer built in `SiteHeader.tsx`.

### 2.2 Footer (`SiteFooter`)
- Dark `#112312` rounded container (`~28px` radius):
  - **Top Newsletter Band** (`V1 @ 37s, 64s–66s`; `V2 @ 25s–26s, 40s–41s, 49s`): `Subscribe Our Newsletter`, pill email input + gold `Subscribe` button, angled green bottle + softgels + leaves overflowing slightly above the right top edge of the footer (`V2 @ 25s, 40s, 49s`), hairline divider below.
  - **Middle 4-Column Grid**: Brand pill + description + 4 social squares; `Products` (4 gold circle-arrow links); `Quick Links` (4 gold circle-arrow links); `Visit Us` (Phone `+800-3374-4676`, Email `hola@dominantsite.`, Address `456 Creative District Ahmad Yani, Medan`).
  - **Bottom Legal Bar**: Hairline + `Herba, 2026 © All Rights Reserved Dex-Theme` left, `Terms & Conditions | Privacy Policy | FAQs` right.

---

## 3. Verified Page Section Sequences

### 3.1 Home (`/`) — 11 Observed Sections (`V1 @ 13s–66s`, `V2 @ 01s–37s`)
1. **Hero** (`V1 @ 13s`, `V2 @ 01s`): Dark `#112312` rounded shell; left (`Prestige Herbal Care`, `Nature, Perfected Daily`, subtitle, gold `Order Today` w/ cart + emerald `Learn More →`); right (`Botanical Vitality Complex™` tilted green bottle + foliage).
2. **Standards (`Only the Best Botanicals`)** (`V1 @ 17s`, `V2 @ 13s, 28s`): Left `#033c04` emerald card (3 pillars w/ gold icons) overlapped by upright green bottle + leaves; right (`Clean & Trusted Formula`, H2, copy, `Trusted Quality Standards` + `GMP Certified`, `Non-GMO`, `Gluten-Free`, `No Artificial Additives`).
3. **Featured Products (`Wellness, Naturally Elevated`)** (`V1 @ 19s`, `V2 @ 14s–15s, 54s–57s`): Centered heading + 3 tall `#ebf0ec` cards (`Pure Botanical Complex`, `Ashwagandha Extract`, `Ginger Root Extract`) with 2 white pills top-right, central bottle + capsules, `Size: 60 Softgels` + category bottom row.
4. **Partner Marquee (`Powered by Nature's Best`)** (`V1 @ 20s, 53s`; `V2 @ 15s–16s`): Centered H2 + 2-row horizontal marquee of `#f5f6f5` partner pills.
5. **Promo Banner (`Enjoy 30% Off Herbal Essentials`)** (`V1 @ 22s`, `V2 @ 16s–17s, 27s`): Dark `#112312` rounded card w/ gold `30% Off`, dual CTAs (`Get Offer`, `Discover More →`), angled bottle overflowing top/bottom on right.
6. **Who We Are (`Crafted for Natural Living`)** (`V1 @ 24s, 55s`, `V2 @ 18s, 42s`): Left rounded portrait w/ floating leaves; right (`Who We Are`, H2, mission + 3 pillars left + 3 animated meters right: **`Clinical-Grade Formula 92%`**, **`Botanical Potency 90%`**, **`Absorption Efficiency 86%`** verified at `V2 @ 42s`!).
7. **Testimonials & Rating (`Proven by Experience`)** (`V1 @ 26s`, `V2 @ 19s`): Centered heading; 2 `#e0eae1` testimonial cards + 3 dots beside `#f6bb08` gold rating card (`4.9 ★★★★★ Based on 2298 Review`) with tilted bottle.
8. **Ingredients (`Nature Inside Every Dose`)** (`V1 @ 28s–31s`, `V2 @ 20s–21s`): Dark `#112312` rounded container, `HERBA` watermark, central circular leaf vignette + hand holding bottle, 6 botanical callouts.
9. **FAQ (`Everything You Need to Know` / `General Questions`)** (`V1 @ 33s`, `V2 @ 21s–22s`): Left intro + dark `"Still Curious? Ask Us Anything"` card w/ mortar & herbs; right `#e0e9e2` accordion list.
10. **Blog / Journal** (`V1 @ 35s`, `V2 @ 23s–24s`): 3-column article grid (`Arkhan | April 29, 2026 | Wellness/Stress/Energy`, emerald `Learn more` pill).
11. **Newsletter & Footer** (`V1 @ 37s, 65s`, `V2 @ 25s–26s`).

### 3.2 About Us (`/about`) — Observed in `V1 @ 72s–83s` & `V2 @ 38s–46s`
1. Dark rounded Page Hero (`About Us`, `Home – About us`).
2. `Crafted for Natural Living` (w/ `92% / 90% / 86%` meters verified at `V2 @ 42s`) + Full-Width Mortar Video Preview Card (`V1 @ 74s`).
3. `Our Story — From Nature to Wellness` (`V1 @ 74s–75s`): Dark rounded shell w/ 4-milestone timeline (`1998`, `2008`, `2018`, `2004`).
4. `Experts Behind the Formula` (`V1 @ 76s–77s`): 3-column team portraits (`Dr. Abdul Husain`, `Dr. Lisa Rodrigues`, `Juliana Carter`).
5. Journal cards (`V1 @ 78s–83s`, `V2 @ 40s–41s`) + Footer.

### 3.3 Single Product (`/products/single-product`) — Observed in `V2 @ 53s–57s`
1. Dark rounded Page Hero (`Single Product`, `Home – Single Products`).
2. 2-column detail band (`V2 @ 53s–54s`): Left light `#ebf0ec` rounded frame with upright `Botanical Vitality Complex™` green bottle; Right `Pure Botanical Complex`, gold `Dietary Supplement` subtitle, `About Products:` description/list ending in `Green Tea Extract (Polyphenols)`. *(Middle of detail section scrolled quickly between `53s` and `54s` — pricing/cart button in this block `[UNVERIFIED]`.)*
3. `Wellness, Naturally Elevated` 3-card product grid (`V2 @ 54s–57s`).

### 3.4 Contact (`/contact`) — Observed in `V1 @ 08s–11s` & `V2 @ 47s–52s`
1. Dark rounded Page Hero (`Contact`, `Home – Contact`).
2. Top 2-column row (`V2 @ 47s, 51s`): Left `Clean & Trusted Formula` / `Only the Best Botanicals` + `Visit Us — 456 Creative District Ahmad Yani, Medan` (`V2 @ 48s`); Right dark emerald `#033c04` rounded card `Let's Get in Touch` containing a multi-field contact form (`First Name *`, `Last Name *`, etc. at `V2 @ 51s`, and gold `Send Message` submit button at `V2 @ 48s`). *(Middle rows of the form scrolled quickly between `47s` and `48s`.)*

---

## 4. Remaining Unverified Pages / Views
- **Mobile (`390×844`)** layout across all pages (`[UNVERIFIED — Not in V1 or V2]`).
- **Unvisited Dropdown Pages**: `/products`, `/ingredients`, `/team`, `/pricing`, `/testimonials`, `/faqs`, `/blog` index, `/404`, and `/legal/*`.
