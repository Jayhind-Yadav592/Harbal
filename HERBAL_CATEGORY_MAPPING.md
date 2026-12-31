# Herbal Category & Product Mapping Specification

> **Project:** VANMOOL Herbal Website  
> **Phase:** Phase 1 — Analysis & Planning Only *(Source files untouched)*  
> **Source Root:** `C:\Users\admin\Pictures\harbal_rebranded` (`8` categories · `40` verified products)

---

## 1. Main Category Folder -> Website Category Mapping

| Folder Code | Source Folder Name | Proposed Website Category Name | Proposed Category Slug (`categoryId`) | Website Filter Pill Label | Active Count | Batch 2 Pending (`report.txt`) |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| `01` | `01_Joint_Bone_Ortho` | Joint, Bone & Ortho Care | `joint-bone-ortho` | `Joint & Bone (5)` | `5` | `0` |
| `02` | `02_Diabetes_Blood_Sugar` | Diabetes & Metabolic Care | `diabetes-blood-sugar` | `Blood Sugar Care (2)` | `2` | `0` |
| `03` | `03_Weight_Fitness` | Weight Management & Fitness | `weight-fitness` | `Weight & Fitness (8)` | `8` | `0` |
| `04` | `04_Men_Vitality_Performance` | Men's Vitality & Endurance | `men-vitality` | `Men's Vitality (4)` | `4` | `0` |
| `05` | `05_Women_Wellness` | Women's Wellness | `women-wellness` | `Women's Wellness (3)` | `3` | `0` |
| `06` | `06_Immunity_Detox_Botanicals` | Immunity, Detox & Botanicals | `immunity-detox` | `Immunity & Detox (11)` | `11` | `2` |
| `07` | `07_Organ_Eye_Brain_Heart` | Organ, Eye, Brain & Heart Care | `organ-specialty` | `Organ Care (4)` | `4` | `4` |
| `08` | `08_General_Hair_Specialty` | Daily Essentials, Hair & Specialty | `general-hair-specialty` | `Hair & Daily Care (3)` | `3` | `1` |
| **Total** | **`8` Folders** | **`8` Categories** | — | **`All (40)`** | **`40`** | **`7`** |

> **Clarification Item for Approval (`08_General_Hair_Specialty` & `07_Organ_Eye_Brain_Heart`):**  
> Keeping the `8`-category folder mapping keeps a clean **1:1 mirror** between `C:\Users\admin\Pictures\harbal_rebranded`, `src/assets/products/<category-slug>/`, and website filters (so future Batch 2 products `#41–#47` slot directly into `06`, `07`, and `08` without reshuffling). Alternatively, `Multivitamin for Men` (`08`) could move into `04` (`Men's Vitality`) if preferred — confirm before Phase 2.

---

## 2. Complete 40-Product Source-to-Website Mapping

Every SKU below maps to:
- Listing Card: `/products?category=<categoryId>`
- Detail Page Gallery Route: `/products/<slug>`
- Target Optimized Website Asset *(proposed `.webp` copy in Phase 2)*: `src/assets/products/<categoryId>/<slug>.webp`

### `01_Joint_Bone_Ortho` -> `joint-bone-ortho` (`5` Products)

| # | Source PNG Filename | Product Title | Dosage Form | Printed Pack Size | Proposed Website `slug` | Proposed Target Web Asset Path |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `calcium-d3-tablets_vanmool.png` | Calcium D3 Tablets | Herbal Tablets | `60 Tablets` | `calcium-d3-tablets` | `src/assets/products/joint-bone-ortho/calcium-d3-tablets.webp` |
| 2 | `joint-care-capsules_vanmool.png` | Joint Care Capsules | Capsules | `60 Capsules` | `joint-care-capsules` | `src/assets/products/joint-bone-ortho/joint-care-capsules.webp` |
| 3 | `jointex-capsules_vanmool.png` | Jointex Capsules | Capsules | `30 Capsules` | `jointex-capsules` | `src/assets/products/joint-bone-ortho/jointex-capsules.webp` |
| 4 | `ortho-care-capsules_vanmool.png` | Ortho Care Capsules | Capsules | `60 Capsules` | `ortho-care-capsules` | `src/assets/products/joint-bone-ortho/ortho-care-capsules.webp` |
| 5 | `uric-acid-capsules_vanmool.png` | Uric Acid Capsules | Capsules | `60 Capsules` | `uric-acid-capsules` | `src/assets/products/joint-bone-ortho/uric-acid-capsules.webp` |

### `02_Diabetes_Blood_Sugar` -> `diabetes-blood-sugar` (`2` Products)

| # | Source PNG Filename | Product Title | Dosage Form | Printed Pack Size | Proposed Website `slug` | Proposed Target Web Asset Path |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 6 | `diabetic-care-capsules_vanmool.png` | Diabetic Care Capsules | Herbal Formula | `60 Capsules` | `diabetic-care-capsules` | `src/assets/products/diabetes-blood-sugar/diabetic-care-capsules.webp` |
| 7 | `diabo-klin-plus-powder_vanmool.png` | Diabo Klin Plus Powder | Herbal Powder | `200g` | `diabo-klin-plus-powder` | `src/assets/products/diabetes-blood-sugar/diabo-klin-plus-powder.webp` |

### `03_Weight_Fitness` -> `weight-fitness` (`8` Products)

| # | Source PNG Filename | Product Title | Dosage Form | Printed Pack Size | Proposed Website `slug` | Proposed Target Web Asset Path |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 8 | `garcinia-mega-slim_vanmool.png` | Garcinia Mega Slim Capsules | Capsules | `60 Capsules` | `garcinia-mega-slim-capsules` | `src/assets/products/weight-fitness/garcinia-mega-slim-capsules.webp` |
| 9 | `green-tea-tablets_vanmool.png` | Green Tea Tablets | Tablets | `60 Tablets` | `green-tea-tablets` | `src/assets/products/weight-fitness/green-tea-tablets.webp` |
| 10 | `keto-weight-loss-capsules_vanmool.png` | Keto Weight Loss Capsules | Capsules | `30 Capsules` | `keto-weight-loss-capsules` | `src/assets/products/weight-fitness/keto-weight-loss-capsules.webp` |
| 11 | `life-slim-capsules_vanmool.png` | Life Slim Capsules | Capsules | `60 Capsules` | `life-slim-capsules` | `src/assets/products/weight-fitness/life-slim-capsules.webp` |
| 12 | `regain-capsules_vanmool.png` | Regain Weight Gain Capsules | Capsules | `60 Capsules` | `regain-capsules` | `src/assets/products/weight-fitness/regain-capsules.webp` |
| 13 | `slim-fit-plus-capsules_vanmool.png` | Slim Fit Plus Capsules | Capsules | `30 Capsules` | `slim-fit-plus-capsules` | `src/assets/products/weight-fitness/slim-fit-plus-capsules.webp` |
| 14 | `slim-fit-plus-powder_vanmool.png` | Slim Fit Plus Powder | Herbal Powder | `150g` | `slim-fit-plus-powder` | `src/assets/products/weight-fitness/slim-fit-plus-powder.webp` |
| 15 | `weight-gain-powder_vanmool.png` | Weight Gain Herbal Powder | Herbal Powder | `500g` | `weight-gain-powder` | `src/assets/products/weight-fitness/weight-gain-powder.webp` |

### `04_Men_Vitality_Performance` -> `men-vitality` (`4` Products)

| # | Source PNG Filename | Product Title | Dosage Form | Printed Pack Size | Proposed Website `slug` | Proposed Target Web Asset Path |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 16 | `ksm-66-ashwagandha_vanmool.png` | KSM-66 Ashwagandha Capsules | Capsules | `60 Capsules` | `ksm-66-ashwagandha-capsules` | `src/assets/products/men-vitality/ksm-66-ashwagandha-capsules.webp` |
| 17 | `night-gold-vitality-capsules_vanmool.png` | Night Gold Vitality Capsules | Herbal Vitality Capsules | `30 Capsules` | `night-gold-vitality-capsules` | `src/assets/products/men-vitality/night-gold-vitality-capsules.webp` |
| 18 | `shilajit-resin_vanmool.png` | Shilajit Pure Resin | Pure Resin | `20g` | `shilajit-pure-resin` | `src/assets/products/men-vitality/shilajit-pure-resin.webp` |
| 19 | `testosterone-booster_vanmool.png` | Testosterone Booster | 15-in-1 Botanical Blend | `60 Capsules` | `testosterone-booster` | `src/assets/products/men-vitality/testosterone-booster.webp` |

### `05_Women_Wellness` -> `women-wellness` (`3` Products)

| # | Source PNG Filename | Product Title | Dosage Form | Printed Pack Size | Proposed Website `slug` | Proposed Target Web Asset Path |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 20 | `femme-contour-capsules_vanmool.png` | Femme Contour Capsules | Herbal Wellness Capsules | `30 Capsules` | `femme-contour-capsules` | `src/assets/products/women-wellness/femme-contour-capsules.webp` |
| 21 | `multivitamin-for-women_vanmool.png` | Multivitamin for Women | Tablets | `60 Tablets` | `multivitamin-for-women` | `src/assets/products/women-wellness/multivitamin-for-women.webp` |
| 22 | `woman-power-capsules_vanmool.png` | Woman Power Capsules | Capsules | `60 Capsules` | `woman-power-capsules` | `src/assets/products/women-wellness/woman-power-capsules.webp` |

### `06_Immunity_Detox_Botanicals` -> `immunity-detox` (`11` Products)

| # | Source PNG Filename | Product Title | Dosage Form | Printed Pack Size | Proposed Website `slug` | Proposed Target Web Asset Path |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 23 | `blood-purifier-capsules_vanmool.png` | Blood Purifier Capsules | Herbal Blend | `60 Capsules` | `blood-purifier-capsules` | `src/assets/products/immunity-detox/blood-purifier-capsules.webp` |
| 24 | `curcumin-capsules_vanmool.png` | Curcumin Capsules | Capsules | `60 Capsules` | `curcumin-capsules` | `src/assets/products/immunity-detox/curcumin-capsules.webp` |
| 25 | `detox-tablets_vanmool.png` | Detox Tablets | Tablets | `30 Tablets` | `detox-tablets` | `src/assets/products/immunity-detox/detox-tablets.webp` |
| 26 | `double-stemcell-capsules_vanmool.png` | Double Stemcell Capsules | Capsules | `60 Capsules` | `double-stemcell-capsules` | `src/assets/products/immunity-detox/double-stemcell-capsules.webp` |
| 27 | `double-stemcell-plus-powder_vanmool.png` | Double Stemcell Plus Powder | Herbal Powder | `200g` | `double-stemcell-plus-powder` | `src/assets/products/immunity-detox/double-stemcell-plus-powder.webp` |
| 28 | `kalonji-gel-capsules_vanmool.png` | Kalonji Gel Capsules | Soft Gel Capsules | `30 Soft Gel Capsules` | `kalonji-gel-capsules` | `src/assets/products/immunity-detox/kalonji-gel-capsules.webp` |
| 29 | `moringa-capsules_vanmool.png` | Moringa Capsules | Capsules | `60 Capsules` | `moringa-capsules` | `src/assets/products/immunity-detox/moringa-capsules.webp` |
| 30 | `multi-rich-g-capsules_vanmool.png` | Multi Rich-G Capsules | Herbal Capsules | `60 Capsules` | `multi-rich-g-capsules` | `src/assets/products/immunity-detox/multi-rich-g-capsules.webp` |
| 31 | `nano-curcumin-bioperine_vanmool.png` | Nano Curcumin With Bioperine | Capsules | `30 Capsules` | `nano-curcumin-bioperine` | `src/assets/products/immunity-detox/nano-curcumin-bioperine.webp` |
| 32 | `ojas-ayu-capsules_vanmool.png` | Ojas Ayu Capsules | Capsules | `60 Capsules` | `ojas-ayu-capsules` | `src/assets/products/immunity-detox/ojas-ayu-capsules.webp` |
| 33 | `sea-buckthorn-capsules_vanmool.png` | Sea Buckthorn Capsules | Capsules | `60 Capsules` | `sea-buckthorn-capsules` | `src/assets/products/immunity-detox/sea-buckthorn-capsules.webp` |

### `07_Organ_Eye_Brain_Heart` -> `organ-specialty` (`4` Products)

| # | Source PNG Filename | Product Title | Dosage Form | Printed Pack Size | Proposed Website `slug` | Proposed Target Web Asset Path |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 34 | `eye-vision-capsules_vanmool.png` | Eye Vision Capsules | Capsules | `30 Capsules` | `eye-vision-capsules` | `src/assets/products/organ-specialty/eye-vision-capsules.webp` |
| 35 | `kidney-care-capsules_vanmool.png` | Kidney Care Capsules | Capsules | `60 Capsules` | `kidney-care-capsules` | `src/assets/products/organ-specialty/kidney-care-capsules.webp` |
| 36 | `piles-care-capsules_vanmool.png` | Piles Care Capsules | Capsules | `60 Capsules` | `piles-care-capsules` | `src/assets/products/organ-specialty/piles-care-capsules.webp` |
| 37 | `stone-care-capsules_vanmool.png` | Stone Care Capsules | Capsules | `30 Capsules` | `stone-care-capsules` | `src/assets/products/organ-specialty/stone-care-capsules.webp` |

### `08_General_Hair_Specialty` -> `general-hair-specialty` (`3` Products)

| # | Source PNG Filename | Product Title | Dosage Form | Printed Pack Size | Proposed Website `slug` | Proposed Target Web Asset Path |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 38 | `anti-addiction-tablets_vanmool.png` | Anti Addiction Tablets | Herbal Support Tablets | `60 Tablets` | `anti-addiction-tablets` | `src/assets/products/general-hair-specialty/anti-addiction-tablets.webp` |
| 39 | `men-hair-growth-oil_vanmool.png` | Men Hair Growth Oil | Botanical Oil Formula | `100 ml` | `men-hair-growth-oil` | `src/assets/products/general-hair-specialty/men-hair-growth-oil.webp` |
| 40 | `multivitamin-for-men_vanmool.png` | Multivitamin for Men | Tablets | `60 Tablets` | `multivitamin-for-men` | `src/assets/products/general-hair-specialty/multivitamin-for-men.webp` |
