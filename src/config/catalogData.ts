import calciumD3TabletsImg from '../assets/products/joint-bone-ortho/calcium-d3-tablets.webp';
import jointCareCapsulesImg from '../assets/products/joint-bone-ortho/joint-care-capsules.webp';
import jointexCapsulesImg from '../assets/products/joint-bone-ortho/jointex-capsules.webp';
import orthoCareCapsulesImg from '../assets/products/joint-bone-ortho/ortho-care-capsules.webp';
import uricAcidCapsulesImg from '../assets/products/joint-bone-ortho/uric-acid-capsules.webp';

import diabeticCareCapsulesImg from '../assets/products/diabetes-blood-sugar/diabetic-care-capsules.webp';
import diaboKlinPlusPowderImg from '../assets/products/diabetes-blood-sugar/diabo-klin-plus-powder.webp';

import garciniaMegaSlimImg from '../assets/products/weight-fitness/garcinia-mega-slim-capsules.webp';
import greenTeaTabletsImg from '../assets/products/weight-fitness/green-tea-tablets.webp';
import ketoWeightLossImg from '../assets/products/weight-fitness/keto-weight-loss-capsules.webp';
import lifeSlimCapsulesImg from '../assets/products/weight-fitness/life-slim-capsules.webp';
import regainCapsulesImg from '../assets/products/weight-fitness/regain-capsules.webp';
import slimFitPlusCapsulesImg from '../assets/products/weight-fitness/slim-fit-plus-capsules.webp';
import slimFitPlusPowderImg from '../assets/products/weight-fitness/slim-fit-plus-powder.webp';
import weightGainPowderImg from '../assets/products/weight-fitness/weight-gain-powder.webp';

import ksm66AshwagandhaImg from '../assets/products/men-vitality/ksm-66-ashwagandha-capsules.webp';
import nightGoldVitalityImg from '../assets/products/men-vitality/night-gold-vitality-capsules.webp';
import shilajitPureResinImg from '../assets/products/men-vitality/shilajit-pure-resin.webp';
import testosteroneBoosterImg from '../assets/products/men-vitality/testosterone-booster.webp';

import femmeContourCapsulesImg from '../assets/products/women-wellness/femme-contour-capsules.webp';
import multivitaminForWomenImg from '../assets/products/women-wellness/multivitamin-for-women.webp';
import womanPowerCapsulesImg from '../assets/products/women-wellness/woman-power-capsules.webp';

import bloodPurifierCapsulesImg from '../assets/products/immunity-detox/blood-purifier-capsules.webp';
import curcuminCapsulesImg from '../assets/products/immunity-detox/curcumin-capsules.webp';
import detoxTabletsImg from '../assets/products/immunity-detox/detox-tablets.webp';
import doubleStemcellCapsulesImg from '../assets/products/immunity-detox/double-stemcell-capsules.webp';
import doubleStemcellPlusPowderImg from '../assets/products/immunity-detox/double-stemcell-plus-powder.webp';
import kalonjiGelCapsulesImg from '../assets/products/immunity-detox/kalonji-gel-capsules.webp';
import moringaCapsulesImg from '../assets/products/immunity-detox/moringa-capsules.webp';
import multiRichGCapsulesImg from '../assets/products/immunity-detox/multi-rich-g-capsules.webp';
import nanoCurcuminBioperineImg from '../assets/products/immunity-detox/nano-curcumin-bioperine.webp';
import ojasAyuCapsulesImg from '../assets/products/immunity-detox/ojas-ayu-capsules.webp';
import seaBuckthornCapsulesImg from '../assets/products/immunity-detox/sea-buckthorn-capsules.webp';

import eyeVisionCapsulesImg from '../assets/products/organ-specialty/eye-vision-capsules.webp';
import kidneyCareCapsulesImg from '../assets/products/organ-specialty/kidney-care-capsules.webp';
import pilesCareCapsulesImg from '../assets/products/organ-specialty/piles-care-capsules.webp';
import stoneCareCapsulesImg from '../assets/products/organ-specialty/stone-care-capsules.webp';

import antiAddictionTabletsImg from '../assets/products/general-hair-specialty/anti-addiction-tablets.webp';
import menHairGrowthOilImg from '../assets/products/general-hair-specialty/men-hair-growth-oil.webp';
import multivitaminForMenImg from '../assets/products/general-hair-specialty/multivitamin-for-men.webp';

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
  code: string;
  title: string;
  shortLabel: string;
  description: string;
  previewImage: string;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  role: 'front' | 'back' | 'side' | 'ingredients';
  label: string;
}

export interface CatalogProduct {
  slug: string;
  categoryId: ProductCategoryId;
  name: string;
  labelSubtitle: string;
  dosageForm: 'Capsules' | 'Tablets' | 'Powder' | 'Resin' | 'Oil' | 'Soft Gels';
  packSize: string;
  mainImage: string;
  gallery: ProductGalleryImage[];
  summary: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'joint-bone-ortho',
    code: '01',
    title: 'Joint, Bone & Ortho Care',
    shortLabel: 'Joint & Bone',
    description: 'VANMOOL herbal tablet and capsule formulations organized for joint, bone, and ortho care.',
    previewImage: jointexCapsulesImg,
  },
  {
    id: 'diabetes-blood-sugar',
    code: '02',
    title: 'Diabetes & Metabolic Care',
    shortLabel: 'Blood Sugar Care',
    description: 'VANMOOL herbal capsule and powder formulations categorized under metabolic wellness.',
    previewImage: diabeticCareCapsulesImg,
  },
  {
    id: 'weight-fitness',
    code: '03',
    title: 'Weight Management & Fitness',
    shortLabel: 'Weight & Fitness',
    description: 'VANMOOL capsules, tablets, and powders structured for weight and fitness support.',
    previewImage: greenTeaTabletsImg,
  },
  {
    id: 'men-vitality',
    code: '04',
    title: "Men's Vitality & Endurance",
    shortLabel: "Men's Vitality",
    description: "VANMOOL botanical resin and capsule formulations curated for men's vitality.",
    previewImage: shilajitPureResinImg,
  },
  {
    id: 'women-wellness',
    code: '05',
    title: "Women's Wellness",
    shortLabel: "Women's Wellness",
    description: "VANMOOL daily tablet and capsule formulations designed for women's wellness.",
    previewImage: femmeContourCapsulesImg,
  },
  {
    id: 'immunity-detox',
    code: '06',
    title: 'Immunity, Detox & Botanicals',
    shortLabel: 'Immunity & Detox',
    description: 'VANMOOL botanical capsules, soft gels, tablets, and powders for daily wellness.',
    previewImage: moringaCapsulesImg,
  },
  {
    id: 'organ-specialty',
    code: '07',
    title: 'Organ, Eye, Brain & Heart Care',
    shortLabel: 'Organ Care',
    description: 'VANMOOL targeted capsule formulations grouped under specialty organ wellness.',
    previewImage: kidneyCareCapsulesImg,
  },
  {
    id: 'general-hair-specialty',
    code: '08',
    title: 'Daily Essentials, Hair & Specialty',
    shortLabel: 'Hair & Daily Care',
    description: 'VANMOOL botanical hair oil, daily tablets, and specialty wellness formulations.',
    previewImage: menHairGrowthOilImg,
  },
];

function buildProduct(
  entry: Omit<CatalogProduct, 'gallery' | 'summary'> & { categoryTitle: string }
): CatalogProduct {
  const { categoryTitle, ...rest } = entry;
  return {
    ...rest,
    gallery: [
      {
        src: entry.mainImage,
        alt: `VANMOOL ${entry.name} (${entry.packSize}) front packaging`,
        role: 'front',
        label: 'Front View',
      },
    ],
    summary: `VANMOOL ${entry.name} packaged in ${entry.packSize} (${entry.labelSubtitle}) under ${categoryTitle}. Verified pricing and full specifications available on wholesale inquiry.`,
  };
}

const CATEGORY_TITLE_MAP: Record<ProductCategoryId, string> = {
  'joint-bone-ortho': 'Joint, Bone & Ortho Care',
  'diabetes-blood-sugar': 'Diabetes & Metabolic Care',
  'weight-fitness': 'Weight Management & Fitness',
  'men-vitality': "Men's Vitality & Endurance",
  'women-wellness': "Women's Wellness",
  'immunity-detox': 'Immunity, Detox & Botanicals',
  'organ-specialty': 'Organ, Eye, Brain & Heart Care',
  'general-hair-specialty': 'Daily Essentials, Hair & Specialty',
};

function makeItem(
  slug: string,
  categoryId: ProductCategoryId,
  name: string,
  labelSubtitle: string,
  dosageForm: CatalogProduct['dosageForm'],
  packSize: string,
  mainImage: string
): CatalogProduct {
  return buildProduct({
    slug,
    categoryId,
    name,
    labelSubtitle,
    dosageForm,
    packSize,
    mainImage,
    categoryTitle: CATEGORY_TITLE_MAP[categoryId],
  });
}

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  // 01_Joint_Bone_Ortho (5)
  makeItem('calcium-d3-tablets', 'joint-bone-ortho', 'Calcium D3 Tablets', 'Herbal Tablets', 'Tablets', '60 Tablets', calciumD3TabletsImg),
  makeItem('joint-care-capsules', 'joint-bone-ortho', 'Joint Care Capsules', 'Capsules', 'Capsules', '60 Capsules', jointCareCapsulesImg),
  makeItem('jointex-capsules', 'joint-bone-ortho', 'Jointex Capsules', 'Capsules', 'Capsules', '30 Capsules', jointexCapsulesImg),
  makeItem('ortho-care-capsules', 'joint-bone-ortho', 'Ortho Care Capsules', 'Capsules', 'Capsules', '60 Capsules', orthoCareCapsulesImg),
  makeItem('uric-acid-capsules', 'joint-bone-ortho', 'Uric Acid Capsules', 'Capsules', 'Capsules', '60 Capsules', uricAcidCapsulesImg),

  // 02_Diabetes_Blood_Sugar (2)
  makeItem('diabetic-care-capsules', 'diabetes-blood-sugar', 'Diabetic Care Capsules', 'Herbal Formula', 'Capsules', '60 Capsules', diabeticCareCapsulesImg),
  makeItem('diabo-klin-plus-powder', 'diabetes-blood-sugar', 'Diabo Klin Plus Powder', 'Herbal Powder', 'Powder', '200g', diaboKlinPlusPowderImg),

  // 03_Weight_Fitness (8)
  makeItem('garcinia-mega-slim-capsules', 'weight-fitness', 'Garcinia Mega Slim Capsules', 'Capsules', 'Capsules', '60 Capsules', garciniaMegaSlimImg),
  makeItem('green-tea-tablets', 'weight-fitness', 'Green Tea Tablets', 'Tablets', 'Tablets', '60 Tablets', greenTeaTabletsImg),
  makeItem('keto-weight-loss-capsules', 'weight-fitness', 'Keto Weight Loss Capsules', 'Capsules', 'Capsules', '30 Capsules', ketoWeightLossImg),
  makeItem('life-slim-capsules', 'weight-fitness', 'Life Slim Capsules', 'Capsules', 'Capsules', '60 Capsules', lifeSlimCapsulesImg),
  makeItem('regain-capsules', 'weight-fitness', 'Regain Weight Gain Capsules', 'Capsules', 'Capsules', '60 Capsules', regainCapsulesImg),
  makeItem('slim-fit-plus-capsules', 'weight-fitness', 'Slim Fit Plus Capsules', 'Capsules', 'Capsules', '30 Capsules', slimFitPlusCapsulesImg),
  makeItem('slim-fit-plus-powder', 'weight-fitness', 'Slim Fit Plus Powder', 'Herbal Powder', 'Powder', '150g', slimFitPlusPowderImg),
  makeItem('weight-gain-powder', 'weight-fitness', 'Weight Gain Herbal Powder', 'Herbal Powder', 'Powder', '500g', weightGainPowderImg),

  // 04_Men_Vitality_Performance (4)
  makeItem('ksm-66-ashwagandha-capsules', 'men-vitality', 'KSM-66 Ashwagandha Capsules', 'Capsules', 'Capsules', '60 Capsules', ksm66AshwagandhaImg),
  makeItem('night-gold-vitality-capsules', 'men-vitality', 'Night Gold Vitality Capsules', 'Herbal Vitality Capsules', 'Capsules', '30 Capsules', nightGoldVitalityImg),
  makeItem('shilajit-pure-resin', 'men-vitality', 'Shilajit Pure Resin', 'Pure Resin', 'Resin', '20g', shilajitPureResinImg),
  makeItem('testosterone-booster', 'men-vitality', 'Testosterone Booster', '15-in-1 Botanical Blend', 'Capsules', '60 Capsules', testosteroneBoosterImg),

  // 05_Women_Wellness (3)
  makeItem('femme-contour-capsules', 'women-wellness', 'Femme Contour Capsules', 'Herbal Wellness Capsules', 'Capsules', '30 Capsules', femmeContourCapsulesImg),
  makeItem('multivitamin-for-women', 'women-wellness', 'Multivitamin for Women', 'Tablets', 'Tablets', '60 Tablets', multivitaminForWomenImg),
  makeItem('woman-power-capsules', 'women-wellness', 'Woman Power Capsules', 'Capsules', 'Capsules', '60 Capsules', womanPowerCapsulesImg),

  // 06_Immunity_Detox_Botanicals (11)
  makeItem('blood-purifier-capsules', 'immunity-detox', 'Blood Purifier Capsules', 'Herbal Blend', 'Capsules', '60 Capsules', bloodPurifierCapsulesImg),
  makeItem('curcumin-capsules', 'immunity-detox', 'Curcumin Capsules', 'Capsules', 'Capsules', '60 Capsules', curcuminCapsulesImg),
  makeItem('detox-tablets', 'immunity-detox', 'Detox Tablets', 'Tablets', 'Tablets', '30 Tablets', detoxTabletsImg),
  makeItem('double-stemcell-capsules', 'immunity-detox', 'Double Stemcell Capsules', 'Capsules', 'Capsules', '60 Capsules', doubleStemcellCapsulesImg),
  makeItem('double-stemcell-plus-powder', 'immunity-detox', 'Double Stemcell Plus Powder', 'Herbal Powder', 'Powder', '200g', doubleStemcellPlusPowderImg),
  makeItem('kalonji-gel-capsules', 'immunity-detox', 'Kalonji Gel Capsules', 'Soft Gel Capsules', 'Soft Gels', '30 Soft Gel Capsules', kalonjiGelCapsulesImg),
  makeItem('moringa-capsules', 'immunity-detox', 'Moringa Capsules', 'Capsules', 'Capsules', '60 Capsules', moringaCapsulesImg),
  makeItem('multi-rich-g-capsules', 'immunity-detox', 'Multi Rich-G Capsules', 'Herbal Capsules', 'Capsules', '60 Capsules', multiRichGCapsulesImg),
  makeItem('nano-curcumin-bioperine', 'immunity-detox', 'Nano Curcumin With Bioperine', 'Capsules', 'Capsules', '30 Capsules', nanoCurcuminBioperineImg),
  makeItem('ojas-ayu-capsules', 'immunity-detox', 'Ojas Ayu Capsules', 'Capsules', 'Capsules', '60 Capsules', ojasAyuCapsulesImg),
  makeItem('sea-buckthorn-capsules', 'immunity-detox', 'Sea Buckthorn Capsules', 'Capsules', 'Capsules', '60 Capsules', seaBuckthornCapsulesImg),

  // 07_Organ_Eye_Brain_Heart (4)
  makeItem('eye-vision-capsules', 'organ-specialty', 'Eye Vision Capsules', 'Capsules', 'Capsules', '30 Capsules', eyeVisionCapsulesImg),
  makeItem('kidney-care-capsules', 'organ-specialty', 'Kidney Care Capsules', 'Capsules', 'Capsules', '60 Capsules', kidneyCareCapsulesImg),
  makeItem('piles-care-capsules', 'organ-specialty', 'Piles Care Capsules', 'Capsules', 'Capsules', '60 Capsules', pilesCareCapsulesImg),
  makeItem('stone-care-capsules', 'organ-specialty', 'Stone Care Capsules', 'Capsules', 'Capsules', '30 Capsules', stoneCareCapsulesImg),

  // 08_General_Hair_Specialty (3)
  makeItem('anti-addiction-tablets', 'general-hair-specialty', 'Anti Addiction Tablets', 'Herbal Support Tablets', 'Tablets', '60 Tablets', antiAddictionTabletsImg),
  makeItem('men-hair-growth-oil', 'general-hair-specialty', 'Men Hair Growth Oil', 'Botanical Oil Formula', 'Oil', '100 ml', menHairGrowthOilImg),
  makeItem('multivitamin-for-men', 'general-hair-specialty', 'Multivitamin for Men', 'Tablets', 'Tablets', '60 Tablets', multivitaminForMenImg),
];

export function isValidCategoryId(value: string | null): value is ProductCategoryId {
  return PRODUCT_CATEGORIES.some((cat) => cat.id === value);
}

export function getCategoryById(id: ProductCategoryId): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((cat) => cat.id === id);
}

export function getProductsByCategory(id: ProductCategoryId): CatalogProduct[] {
  return CATALOG_PRODUCTS.filter((item) => item.categoryId === id);
}

export function getCatalogProductBySlug(slug: string): CatalogProduct | undefined {
  return CATALOG_PRODUCTS.find((item) => item.slug === slug);
}
