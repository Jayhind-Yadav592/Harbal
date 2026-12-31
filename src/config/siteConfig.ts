export interface NavChildItem {
  label: string;
  to: string;
  description?: string;
}

export interface NavItem {
  label: string;
  to: string;
  children?: NavChildItem[];
}

export interface FooterLink {
  label: string;
  to: string;
  external?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface SiteBrandConfig {
  name: string;
  markText: string;
  tagline: string;
  logoSrc?: string;
  logoAlt?: string;
}

export interface SiteSocialLink {
  id: 'facebook' | 'instagram' | 'youtube' | 'twitter';
  label: string;
  href: string;
}

export interface SiteContactInfo {
  phone: string;
  email: string;
  address: string;
}

export interface SiteConfig {
  brand: SiteBrandConfig;
  header: {
    sticky: boolean;
    transparentOverHero: boolean;
    navItems: NavItem[];
    socialLinks: SiteSocialLink[];
    cta?: {
      label: string;
      to: string;
    };
  };
  footer: {
    newsletterTitle: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    description: string;
    columns: FooterColumn[];
    contact: SiteContactInfo;
    legalLinks: FooterLink[];
    copyrightOwner: string;
    copyrightYear: string;
  };
}

/**
 * VANMOOL Brand & Navigation Configuration
 *
 * Swap brand name, nav items, social links, contact info, and footer columns
 * to reuse this component library across future websites.
 */
export const defaultSiteConfig: SiteConfig = {
  brand: {
    name: 'VANMOOL',
    markText: 'VM',
    tagline:
      'Clean botanical wellness presentation built on a configurable React design system.',
  },
  header: {
    sticky: false,
    transparentOverHero: true,
    navItems: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      {
        label: 'Products',
        to: '/products',
        children: [
          { label: 'Products', to: '/products' },
          { label: 'Ingredients', to: '/ingredients' },
        ],
      },
      {
        label: 'Pages',
        to: '/faqs',
        children: [
          { label: 'FAQs', to: '/faqs' },
          { label: 'Blog', to: '/blog' },
        ],
      },
      { label: 'Contact', to: '/contact' },
    ],
    socialLinks: [
      { id: 'facebook', label: 'Facebook', href: '#facebook' },
      { id: 'instagram', label: 'Instagram', href: '#instagram' },
      { id: 'youtube', label: 'YouTube', href: '#youtube' },
      { id: 'twitter', label: 'Twitter', href: '#twitter' },
    ],
    cta: {
      label: 'Order Now',
      to: '/products',
    },
  },
  footer: {
    newsletterTitle: 'Subscribe Our Newsletter',
    newsletterPlaceholder: 'Your email address',
    newsletterButton: 'Subscribe',
    description:
      'Botanical wellness presentation crafted on a reusable VANMOOL design system.',
    columns: [
      {
        heading: 'Explore',
        links: [
          { label: 'All Products', to: '/products' },
          { label: 'Ingredients', to: '/ingredients' },
          { label: 'Wellness Journal', to: '/blog' },
          { label: 'Contact Us', to: '/contact' },
        ],
      },
      {
        heading: 'Quick Links',
        links: [
          { label: 'About Us', to: '/about' },
          { label: 'Products', to: '/products' },
          { label: 'Our Team', to: '/team' },
          { label: 'Testimonials', to: '/testimonials' },
        ],
      },
    ],
    contact: {
      phone: '+800-3374-4676',
      email: 'hola@vanmool.example',
      address: '456 Creative District Ahmad Yani, Medan',
    },
    legalLinks: [
      { label: 'Terms & Conditions', to: '/legal/terms' },
      { label: 'Privacy Policy', to: '/legal/privacy' },
      { label: 'FAQs', to: '/faqs' },
    ],
    copyrightOwner: 'VANMOOL',
    copyrightYear: '2026',
  },
};
