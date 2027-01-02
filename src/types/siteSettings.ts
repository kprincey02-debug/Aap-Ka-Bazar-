export const ADMIN_OWNER_EMAIL = 'kprincey02@gmail.com';

export const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;

export const FIELD_LIMITS = {
  brandName: 80,
  companyName: 120,
  tagline: 160,
  url: 600,
  announcementText: 200,
  supportPhone: 40,
  supportEmail: 160,
  year: 10,
  footerDescription: 500,
  copyrightText: 160,
  heroEyebrow: 80,
  heroTitle: 160,
  heroSubtitle: 400,
  productName: 160,
  productBrand: 80,
  categoryId: 80,
  weight: 40,
  description: 500,
  altText: 240,
  galleryTitle: 140,
  enquiryName: 120,
  enquiryPhone: 30,
  enquiryMessage: 1000,
} as const;

export interface SiteSettings {
  brandName: string;
  companyName: string;
  tagline: string;
  logoUrl: string;
  announcementText: string;
  supportPhone: string;
  supportEmail: string;
  establishedYear: string;
  onlineSinceYear: string;
  footerDescription: string;
  copyrightText: string;
  primaryBlue: string;
  primaryBlueHover: string;
  accentYellow: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  mutedColor: string;
  borderColor: string;
  homeHeroEyebrow: string;
  homeHeroTitle: string;
  homeHeroSubtitle: string;
  homeHeroImage: string;
  galleryHeroTitle: string;
  galleryHeroSubtitle: string;
  galleryHeroDescription: string;
  galleryHeroImage: string;
  aboutHeroTitle: string;
  aboutHeroSubtitle: string;
  aboutHeroImage: string;
  servicesHeroTitle: string;
  servicesHeroSubtitle: string;
  servicesHeroImage: string;
  updatedAt?: unknown;
  updatedBy?: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: 'AAP KA BAZAR',
  companyName: 'Aap Ka Bazar Tradeweb LLP',
  tagline: 'Your Everyday Indian Supermarket',
  logoUrl: '/assets/aistudio/grocery_7eaea3c8.jpeg',
  announcementText: 'Free delivery available on eligible orders · Shop online today!',
  supportPhone: '+91-9150030303',
  supportEmail: 'support@aapkabazar.co',
  establishedYear: '2005',
  onlineSinceYear: '2021',
  footerDescription:
    'Aap Ka Bazar is an Indian supermarket and online grocery shopping brand focused on everyday essentials, grocery products and convenient shopping experiences.',
  copyrightText: 'Copyright © 2026 Aap Ka Bazar. All Rights Reserved.',
  primaryBlue: '#3438b8',
  primaryBlueHover: '#292c9a',
  accentYellow: '#fff000',
  backgroundColor: '#ffffff',
  surfaceColor: '#f8f9fc',
  textColor: '#202124',
  mutedColor: '#666666',
  borderColor: '#e8e8e8',
  homeHeroEyebrow: 'Serving Families Since 2005',
  homeHeroTitle: 'Your Trusted Everyday Supermarket.',
  homeHeroSubtitle:
    'Discover fresh groceries, dry fruits, spices, snacks, personal care and household essentials all in one place.',
  homeHeroImage: '/src/assets/images/hero_grocery_editorial_1797861400621.jpg',
  galleryHeroTitle: 'Our Gallery',
  galleryHeroSubtitle: 'A Glimpse of Aap Ka Bazar.',
  galleryHeroDescription:
    'Explore our world of groceries, everyday essentials, product collections and shopping experiences through our gallery.',
  galleryHeroImage: '/src/assets/images/gallery_store_checkout_1797952505013.jpg',
  aboutHeroTitle: 'About Aap Ka Bazar',
  aboutHeroSubtitle:
    'An established Indian supermarket and online grocery shopping brand committed to everyday convenience since 2005.',
  aboutHeroImage: '/src/assets/images/about_hero_retail_store_1797861756799.jpg',
  servicesHeroTitle: 'Our Services',
  servicesHeroSubtitle:
    'Everyday groceries, food essentials, dry fruits, personal care, household supplies and convenient online shopping.',
  servicesHeroImage: '/src/assets/images/services_hero_grocery_1797929917405.jpg',
};

export const PRESET_SITE_IMAGES = [
  { label: 'Fresh Produce Hero', url: '/src/assets/images/hero_grocery_editorial_1797861400621.jpg' },
  { label: 'Store Checkout & Shelves', url: '/src/assets/images/gallery_store_checkout_1797952505013.jpg' },
  { label: 'Supermarket Interior', url: '/src/assets/images/about_supermarket_interior_1797861401138.jpg' },
  { label: 'Retail Store Aisles', url: '/src/assets/images/about_hero_retail_store_1797861756799.jpg' },
  { label: 'Staples & Grains', url: '/src/assets/images/cat_staples_grains_1797861401328.jpg' },
  { label: 'Spices & Masalas', url: '/src/assets/images/cat_spices_masalas_1797861401747.jpg' },
  { label: 'Dry Fruits & Nuts', url: '/src/assets/images/cat_dryfruits_nuts_1797861402560.jpg' },
  { label: 'Dates, Figs & Nuts Bowls', url: '/src/assets/images/gallery_dryfruits_dates_1797952499970.jpg' },
  { label: 'Snacks & Namkeen', url: '/src/assets/images/cat_snacks_beverages_1797861401340.jpg' },
  { label: 'Biscuits, Tea & Coffee', url: '/src/assets/images/services_food_biscuits_tea_1797929920289.jpg' },
  { label: 'Personal Care Shelf', url: '/src/assets/images/services_personal_care_1797929918683.jpg' },
  { label: 'Home Cleaning Essentials', url: '/src/assets/images/services_home_essentials_1797929919374.jpg' },
  { label: 'Online Grocery Shopping', url: '/src/assets/images/services_online_shopping_1797929917906.jpg' },
  { label: 'Shopping Experience', url: '/src/assets/images/about_commitment_shopping_1797861758248.jpg' },
  { label: 'Original AKB Logo', url: '/assets/aistudio/grocery_7eaea3c8.jpeg' },
] as const;

export function isValidHexColor(value: string): boolean {
  return HEX_COLOR_PATTERN.test(value.trim());
}

export function isSafeAssetUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > FIELD_LIMITS.url) {
    return false;
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeHexOrFallback(value: unknown, fallback: string): string {
  return typeof value === 'string' && HEX_COLOR_PATTERN.test(value.trim())
    ? value.trim()
    : fallback;
}
