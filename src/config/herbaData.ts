import team1Img from '../assets/editorial/team-1.png';
import team2Img from '../assets/editorial/team-2.png';
import team3Img from '../assets/editorial/team-3.png';
import blog1Img from '../assets/editorial/blog-1.png';
import blog2Img from '../assets/editorial/blog-2.png';
import blog3Img from '../assets/editorial/blog-3.png';

export const PARTNER_LOGOS = [
  { name: 'Naturebuty', tagline: 'Elevating Nature Beauty' },
  { name: 'Canamedi', tagline: 'Botanical Science' },
  { name: 'Verdanta', tagline: 'Pure Botanical Source' },
  { name: 'Herbapill', tagline: 'Clean Formulations' },
  { name: 'Greenova', tagline: 'Sustainable Herbal Innovation' },
  { name: 'Botanex', tagline: 'Organic Extraction' },
];

export const STANDARDS_PILLARS = [
  {
    icon: 'leaf' as const,
    title: 'Premium Botanical Extracts',
    description:
      'Carefully sourced plant extracts ensure purity, potency, and consistent daily wellness support.',
  },
  {
    icon: 'microscope' as const,
    title: 'Science-Backed Formula',
    description:
      'Advanced formulation enhances absorption, delivering effective results for optimal health performance daily.',
  },
  {
    icon: 'shield' as const,
    title: 'Clean & Safe Ingredients',
    description:
      'Free from harmful additives, ensuring pure, natural, and reliable health benefits for everyday use.',
  },
];

export const QUALITY_CHECKLIST = [
  'GMP Certified',
  'Non-GMO',
  'Gluten-Free',
  'No Artificial Additives',
];

export const WHO_WE_ARE_PILLARS = [
  {
    icon: 'leaf' as const,
    title: 'Natural Innovation',
    description: 'We combine natural botanicals and modern science for optimal wellness.',
  },
  {
    icon: 'mortar' as const,
    title: 'Clean Purity',
    description: 'Only high-quality plant-based ingredients ensuring safe and effective daily use.',
  },
  {
    icon: 'wellness' as const,
    title: 'Wellness First',
    description: 'Your health comes first with solutions supporting balance, energy, and immunity.',
  },
];

/**
 * Verified final counter percentages observed at V2 @ 42.0s.
 */
export const FORMULA_METRICS = [
  { label: 'Clinical-Grade Formula', targetPercent: 92 },
  { label: 'Botanical Potency', targetPercent: 90 },
  { label: 'Absorption Efficiency', targetPercent: 86 },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
  accentHue: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'lisa',
    quote:
      'I feel more energized and balanced daily. This herbal supplement truly supports my active lifestyle and recovery.',
    author: 'Lisa Rodriguez',
    role: 'Fitness Coach',
    initials: 'LR',
    accentHue: '#d8e6da',
  },
  {
    id: 'daniel',
    quote:
      "Since taking this, my focus and energy improved significantly. It's now part of my daily wellness routine always.",
    author: 'Daniel Carter',
    role: 'Entrepreneur',
    initials: 'DC',
    accentHue: '#dfe4d6',
  },
  {
    id: 'maya',
    quote:
      'Clean ingredients with zero afternoon crash. My digestion and morning stamina have noticeably steadied over the past month.',
    author: 'Maya Lin',
    role: 'Nutrition Specialist',
    initials: 'ML',
    accentHue: '#d7e3d4',
  },
  {
    id: 'arjun',
    quote:
      'Knowing every batch is GMP certified and standardized gives me total confidence recommending it to my wellness clients.',
    author: 'Arjun Patel',
    role: 'Holistic Practitioner',
    initials: 'AP',
    accentHue: '#e2ead9',
  },
];

export const INGREDIENTS_BREAKDOWN = {
  left: [
    {
      title: 'Turmeric Extract',
      description: 'Standardized 95% curcuminoids support anti-inflammatory and antioxidant benefits.',
    },
    {
      title: 'Ginger Root Extract',
      description: 'Contains 5% gingerols aiding digestion and inflammation reduction.',
    },
    {
      title: 'Moringa Leaf Extract',
      description: 'Concentrated 10:1 extract delivers vitamins and antioxidant support.',
    },
  ],
  right: [
    {
      title: 'Ashwagandha Extract',
      description: 'Standardized 5% withanolides support stress relief and balance.',
    },
    {
      title: 'Green Tea Extract',
      description: 'Contains 50% polyphenols providing antioxidant and metabolic support.',
    },
    {
      title: 'Black Pepper Extract',
      description: 'Standardized 95% piperine enhances nutrient absorption and bioavailability.',
    },
  ],
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is an herbal supplement?',
    answer:
      'Herbal supplements are products made from plant extracts designed to support overall health, immunity, and daily wellness naturally.',
  },
  {
    id: 'faq-2',
    question: 'Are herbal supplements safe to use daily?',
    answer:
      'Yes, our standardized botanical formulas are crafted in GMP-certified facilities without artificial fillers for safe everyday integration. Consult a physician if pregnant or taking prescription medication.',
  },
  {
    id: 'faq-3',
    question: 'How long does it take to see results?',
    answer:
      'Many customers report steadier energy and digestive comfort within 1–2 weeks, while adaptogenic and immune benefits deepen over 4–8 weeks of consistent daily use.',
  },
  {
    id: 'faq-4',
    question: 'Can I take herbal supplements with other vitamins?',
    answer:
      'In most cases, botanical extracts complement daily multivitamins, vitamin D, and omega fatty acids well. Check ingredient overlap or consult a healthcare provider for personalized guidance.',
  },
];

export interface BlogPostItem {
  slug: string;
  author: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  visualVariant: 'capsules' | 'tea' | 'roots';
  imageSrc?: string;
}

export const BLOG_POSTS: BlogPostItem[] = [
  {
    slug: 'plant-based-supplements-future-wellness',
    author: 'Arkhan',
    date: 'April 29, 2026',
    category: 'Wellness',
    title: 'Why Plant-Based Supplements Are the Future of Modern Wellness',
    excerpt:
      'Explore how standardized botanical extraction bridges centuries of traditional herbal wisdom with modern clinical purity.',
    visualVariant: 'capsules',
    imageSrc: blog1Img,
  },
  {
    slug: 'power-of-adaptogens-stress-relief',
    author: 'Arkhan',
    date: 'April 29, 2026',
    category: 'Stress',
    title: 'The Power of Adaptogens for Stress Relief and Mental Balance',
    excerpt:
      'Learn how adaptogenic roots help regulate daily cortisol rhythms and restore calm focus without synthetic stimulants.',
    visualVariant: 'tea',
    imageSrc: blog2Img,
  },
  {
    slug: 'herbal-supplements-energy-fatigue',
    author: 'Arkhan',
    date: 'April 29, 2026',
    category: 'Energy',
    title: 'How Herbal Supplements Support Energy and Reduce Daily Fatigue',
    excerpt:
      'Discover synergistic polyphenols, gingerols, and bioavailable plant nutrients that sustain cellular energy all day.',
    visualVariant: 'roots',
    imageSrc: blog3Img,
  },
];

export const STORY_MILESTONES = [
  {
    year: '1998',
    title: 'The Beginning',
    description:
      'Founded with a vision to create natural herbal solutions for better daily wellness.',
  },
  {
    year: '2008',
    title: 'Formula Innovation',
    description:
      'Developed advanced botanical blends combining traditional herbal knowledge with modern scientific research.',
  },
  {
    year: '2018',
    title: 'Global Expansion',
    description:
      'Expanded distribution internationally, reaching wider markets with trusted herbal health products worldwide.',
  },
  {
    year: '2024',
    title: 'Premium Evolution',
    description:
      'Introduced refined, high-quality formulations with enhanced absorption and clean, plant-based ingredients.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Dr. Abdul Husain',
    role: 'CEO',
    bio: 'Leads botanical research partnerships and GMP manufacturing excellence across every batch.',
    tone: '#cfd9d1',
    imageSrc: team1Img,
  },
  {
    name: 'Dr. Lisa Rodrigues',
    role: 'Chief Medical Officer',
    bio: 'Oversees clinical dosing standards, safety reviews, and bioavailability validation.',
    tone: '#dfd4cb',
    imageSrc: team2Img,
  },
  {
    name: 'Juliana Carter',
    role: 'Head of Herbal Research',
    bio: 'Specializes in standardized phytonutrient extraction and whole-plant synergy.',
    tone: '#d4dad0',
    imageSrc: team3Img,
  },
];
