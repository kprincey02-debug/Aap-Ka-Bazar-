export type AdminRole = 'super_admin' | 'admin' | 'editor';

export type AdminTabId =
  | 'dashboard'
  | 'pages'
  | 'visual_editor'
  | 'header'
  | 'footer'
  | 'products'
  | 'categories'
  | 'inventory'
  | 'prices'
  | 'offers'
  | 'banners'
  | 'media'
  | 'videos'
  | 'branding'
  | 'theme'
  | 'typography'
  | 'sections'
  | 'orders'
  | 'customers'
  | 'carts'
  | 'coupons'
  | 'delivery'
  | 'payments'
  | 'contact'
  | 'enquiries'
  | 'seo'
  | 'settings'
  | 'backups'
  | 'profile'
  | 'text_content'
  | 'gallery'
  | 'services'
  | 'memberships';

export const PRODUCT_UNITS = [
  '100 g',
  '200 g',
  '250 g',
  '500 g',
  '1 kg',
  '2 kg',
  '5 kg',
  '10 kg',
  '500 ml',
  '1 L',
  '1 Piece',
  '1 Packet',
  '1 Box',
] as const;

export const INITIAL_GROCERY_CATEGORIES = [
  'Fruits & Vegetables',
  'Rice & Grains',
  'Atta, Flour & Pulses',
  'Dal & Beans',
  'Edible Oils & Ghee',
  'Spices & Masala',
  'Dairy Products',
  'Bread & Bakery',
  'Snacks & Namkeen',
  'Biscuits & Cookies',
  'Tea & Coffee',
  'Cold Drinks & Beverages',
  'Packaged Foods',
  'Personal Care',
  'Household Essentials',
  'Cleaning Products',
  'Baby Care',
  'Dry Fruits',
  'Frozen Foods',
  'Other Grocery Items',
] as const;

export const HEX_REGEX = /^#[0-9a-fA-F]{6}$/;

export function isValidHex(val: string): boolean {
  return HEX_REGEX.test(val.trim());
}

export function safeHex(val: unknown, fallback: string): string {
  return typeof val === 'string' && HEX_REGEX.test(val.trim())
    ? val.trim()
    : fallback;
}

export function safeHref(val: unknown, fallback = '/'): string {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  if (trimmed.startsWith('#')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:' ||
      parsed.protocol === 'tel:'
    ) {
      return trimmed;
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function safeMediaUrl(val: unknown, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim();
  if (!trimmed || trimmed.length > 800) return fallback;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
      ? trimmed
      : fallback;
  } catch {
    return fallback;
  }
}

export function toSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

export function sanitizeDocId(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 120);
  return cleaned || `item_${Date.now()}`;
}

export function parseEmbedVideoUrl(
  raw: string,
  sourceType: 'upload' | 'youtube' | 'vimeo',
): string | null {
  const clean = safeMediaUrl(raw, '');
  if (!clean) return null;
  if (sourceType === 'upload') return clean;
  try {
    const parsed = new URL(clean);
    if (sourceType === 'youtube') {
      const host = parsed.hostname.replace(/^www\./, '');
      if (host === 'youtu.be') {
        const id = parsed.pathname.slice(1).replace(/[^a-zA-Z0-9_-]/g, '');
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      if (host === 'youtube.com' || host === 'm.youtube.com') {
        const v = parsed.searchParams.get('v');
        if (v) return `https://www.youtube.com/embed/${v.replace(/[^a-zA-Z0-9_-]/g, '')}`;
        if (parsed.pathname.startsWith('/embed/')) return clean;
      }
      return null;
    }
    if (sourceType === 'vimeo') {
      const host = parsed.hostname.replace(/^www\./, '');
      if (host === 'vimeo.com') {
        const id = parsed.pathname.split('/').filter(Boolean).pop()?.replace(/\D/g, '');
        return id ? `https://player.vimeo.com/video/${id}` : null;
      }
      if (host === 'player.vimeo.com') return clean;
      return null;
    }
  } catch {
    return null;
  }
  return null;
}

export interface ProductVariant {
  id: string;
  label: string;
  unit: string;
  regularPrice: number;
  sellingPrice: number;
  stockQty: number;
}

export interface GroceryProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  barcode: string;
  brand: string;
  categoryId: string;
  subcategory: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  images: string[];
  weight: string;
  unit: string;
  regularPrice: number;
  sellingPrice: number;
  discountPercent: number;
  stockQty: number;
  reservedQty: number;
  soldQty: number;
  minStockAlert: number;
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock' | 'demo';
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  expiryDate: string;
  manufacturer: string;
  displayOrder: number;
  variants: ProductVariant[];
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
  createdBy?: string;
}

export interface GroceryCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  seoTitle: string;
  seoDescription: string;
  displayOrder: number;
  active: boolean;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  changeType: 'add' | 'reduce' | 'adjust' | 'purchase' | 'order' | 'return';
  quantityDelta: number;
  previousStock: number;
  newStock: number;
  reason: string;
  supplierName: string;
  orderId: string;
  actorUid: string;
  actorEmail: string;
  createdAt?: string;
}

export interface SupplierRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  active: boolean;
}

export type OfferType =
  | 'percentage'
  | 'flat'
  | 'bogo'
  | 'category'
  | 'product'
  | 'min_order'
  | 'festival'
  | 'seasonal';

export interface OfferRecord {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  offerType: OfferType;
  discountValue: number;
  minOrderValue: number;
  maxDiscount: number;
  couponCode: string;
  applicableIds: string;
  startDate: string;
  endDate: string;
  status: 'draft' | 'published' | 'scheduled' | 'expired';
  displayOrder: number;
}

export interface BannerRecord {
  id: string;
  title: string;
  subheading: string;
  description: string;
  placement: 'hero' | 'promo' | 'festival' | 'category' | 'offer';
  desktopImageUrl: string;
  mobileImageUrl: string;
  buttonText: string;
  buttonUrl: string;
  displayOrder: number;
  startDate: string;
  endDate: string;
  published: boolean;
}

export interface VideoRecord {
  id: string;
  title: string;
  description: string;
  sourceType: 'upload' | 'youtube' | 'vimeo';
  videoUrl: string;
  thumbnailUrl: string;
  assignedSection: string;
  published: boolean;
}

export interface CouponRecord {
  code: string;
  description: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minOrder: number;
  maxDiscount: number;
  startDate: string;
  expiryDate: string;
  usageLimit: number;
  usedCount: number;
  perCustomerLimit: number;
  applicableCategories: string;
  active: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  variantLabel?: string;
  weight: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  imageUrl?: string;
}

export type OrderStatus =
  | 'new'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerUid: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  pinCode: string;
  landmark: string;
  orderNotes: string;
  internalNotes: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode: string;
  deliveryCharge: number;
  total: number;
  paymentMethod: 'cod' | 'upi' | 'razorpay' | 'other';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  transactionRef: string;
  status: OrderStatus;
  createdAt: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  pinCode: string;
  landmark: string;
  totalOrders: number;
  totalSpent: number;
  status: 'active' | 'inactive' | 'blocked';
  notes: string;
  createdAt: string;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  enquiryType: 'contact' | 'membership';
  status: 'new' | 'contacted' | 'follow_up' | 'in_progress' | 'resolved' | 'closed' | 'reviewed';
  internalNotes: string;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  fileName: string;
  fileType: string;
  storagePath: string;
  downloadUrl: string;
  fileSize: number;
  category: string;
  title: string;
  altText: string;
  description: string;
  uploadedBy: string;
  createdAt: string;
}

export type CmsSectionType =
  | 'hero'
  | 'categories'
  | 'featured_products'
  | 'best_sellers'
  | 'new_arrivals'
  | 'offers'
  | 'product_grid'
  | 'why_choose_us'
  | 'about'
  | 'testimonials'
  | 'faq'
  | 'contact'
  | 'newsletter'
  | 'cta_banner'
  | 'custom_text';

export interface CmsSection {
  id: string;
  type: CmsSectionType;
  heading: string;
  subheading: string;
  body: string;
  imageUrl: string;
  buttonText: string;
  buttonUrl: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  paddingY: 'compact' | 'normal' | 'spacious';
  alignment: 'left' | 'center';
  showDesktop: boolean;
  showMobile: boolean;
  visible: boolean;
}

export interface SeoEntry {
  title: string;
  description: string;
  focusKeyword: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  imageAlt: string;
}

export interface CmsPageDoc {
  pageId: string;
  pageName: string;
  slug: string;
  status: 'draft' | 'published';
  draftTitle: string;
  draftSubtitle: string;
  draftSections: CmsSection[];
  publishedTitle: string;
  publishedSubtitle: string;
  publishedSections: CmsSection[];
  seo: SeoEntry;
  versionNumber: number;
  hasUnpublishedChanges: boolean;
  updatedAt?: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface HeaderConfig {
  logoUrl: string;
  brandName: string;
  bgColor: string;
  textColor: string;
  showSearch: boolean;
  showCart: boolean;
  showAccount: boolean;
  showWhatsApp: boolean;
  sticky: boolean;
  visible: boolean;
  links: NavLinkItem[];
}

export interface FooterConfig {
  logoUrl: string;
  aboutText: string;
  address: string;
  phone: string;
  email: string;
  openingHours: string;
  copyrightText: string;
  bgColor: string;
  textColor: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  quickLinks: NavLinkItem[];
  categoryLinks: NavLinkItem[];
}

export interface ThemeConfig {
  activeOnPublicSite: boolean;
  primaryColor: string;
  darkPrimary: string;
  lightPrimary: string;
  backgroundColor: string;
  headerBg: string;
  footerBg: string;
  cardBg: string;
  headingColor: string;
  paragraphColor: string;
  linkColor: string;
  buttonBg: string;
  buttonText: string;
  buttonHover: string;
  borderColor: string;
  sectionBg: string;
  overlayColor: string;
}

export interface TypographyConfig {
  headingFont: string;
  bodyFont: string;
  h1Size: string;
  h2Size: string;
  h3Size: string;
  bodySize: string;
  buttonSize: string;
  headingWeight: string;
  lineHeight: string;
  letterSpacing: string;
}

export interface PinCodeRule {
  pinCode: string;
  area: string;
  charge: number;
  eta: string;
  active: boolean;
}

export interface DeliveryConfig {
  deliveryEnabled: boolean;
  defaultCharge: number;
  freeDeliveryThreshold: number;
  minOrderAmount: number;
  defaultEta: string;
  instructions: string;
  pinCodes: PinCodeRule[];
}

export interface PaymentConfig {
  codEnabled: boolean;
  upiEnabled: boolean;
  upiId: string;
  razorpayEnabled: boolean;
  razorpayKeyId: string;
  otherEnabled: boolean;
  otherInstructions: string;
}

export interface ContactConfig {
  storeName: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  openingHours: string;
  mapsUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
}

export interface BrandingConfig {
  mainLogoUrl: string;
  headerLogoUrl: string;
  footerLogoUrl: string;
  mobileLogoUrl: string;
  faviconUrl: string;
  brandName: string;
  tagline: string;
}

export interface WebsiteSettingsConfig {
  maintenanceMode: boolean;
  maintenanceMessage: string;
  currencySymbol: string;
  storeTimezone: string;
  allowGuestBrowsing: boolean;
  orderPrefix: string;
}

export interface PageRevision {
  id: string;
  pageId: string;
  pageName: string;
  versionNumber: number;
  updatedContentJson: string;
  summary: string;
  updatedByEmail: string;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  target: string;
  details: string;
  actorEmail: string;
  createdAt: string;
}

export interface BackupRecord {
  id: string;
  label: string;
  collectionsSummary: string;
  sizeBytes: number;
  createdByEmail: string;
  createdAt: string;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  displayName: string;
  role: AdminRole;
  active: boolean;
}

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  activeOnPublicSite: false,
  primaryColor: '#16803C',
  darkPrimary: '#10552B',
  lightPrimary: '#EAF7ED',
  backgroundColor: '#F8FAF8',
  headerBg: '#FFFFFF',
  footerBg: '#10552B',
  cardBg: '#FFFFFF',
  headingColor: '#202820',
  paragraphColor: '#556055',
  linkColor: '#16803C',
  buttonBg: '#16803C',
  buttonText: '#FFFFFF',
  buttonHover: '#10552B',
  borderColor: '#E5EAE5',
  sectionBg: '#F8FAF8',
  overlayColor: '#10552B',
};

export const DEFAULT_TYPOGRAPHY_CONFIG: TypographyConfig = {
  headingFont: 'Poppins',
  bodyFont: 'Roboto',
  h1Size: '44px',
  h2Size: '32px',
  h3Size: '22px',
  bodySize: '15px',
  buttonSize: '14px',
  headingWeight: '700',
  lineHeight: '1.6',
  letterSpacing: '-0.01em',
};

export const DEFAULT_HEADER_CONFIG: HeaderConfig = {
  logoUrl: '/assets/aistudio/grocery_7eaea3c8.jpeg',
  brandName: 'AAPKA BAZAAR',
  bgColor: '#FFFFFF',
  textColor: '#202820',
  showSearch: true,
  showCart: true,
  showAccount: true,
  showWhatsApp: true,
  sticky: true,
  visible: true,
  links: [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'about', label: 'About Us', href: '/about' },
    { id: 'shop', label: 'Shop', href: '/products' },
    { id: 'categories', label: 'Categories', href: '/categories' },
    { id: 'offers', label: 'Offers', href: '/offers' },
    { id: 'contact', label: 'Contact Us', href: '/contact' },
  ],
};

export const DEFAULT_FOOTER_CONFIG: FooterConfig = {
  logoUrl: '/assets/aistudio/grocery_7eaea3c8.jpeg',
  aboutText:
    'Your trusted neighborhood Indian supermarket for everyday groceries, staples, dry fruits, and household essentials.',
  address: '[ENTER STORE ADDRESS]',
  phone: '+91-9150030303',
  email: 'support@aapkabazar.co',
  openingHours: '[ENTER OPENING HOURS]',
  copyrightText: 'Copyright © 2026 Aap Ka Bazar. All Rights Reserved.',
  bgColor: '#202124',
  textColor: '#FFFFFF',
  facebookUrl: '',
  instagramUrl: '',
  youtubeUrl: '',
  quickLinks: [
    { id: 'q1', label: 'Home', href: '/' },
    { id: 'q2', label: 'About Us', href: '/about' },
    { id: 'q3', label: 'Products', href: '/products' },
    { id: 'q4', label: 'Categories', href: '/categories' },
    { id: 'q5', label: 'Offers', href: '/offers' },
    { id: 'q6', label: 'Contact Us', href: '/contact' },
  ],
  categoryLinks: [
    { id: 'c1', label: 'Rice & Grains', href: '/categories' },
    { id: 'c2', label: 'Spices & Masala', href: '/categories' },
    { id: 'c3', label: 'Dry Fruits', href: '/categories' },
    { id: 'c4', label: 'Household Essentials', href: '/categories' },
  ],
};

export const DEFAULT_DELIVERY_CONFIG: DeliveryConfig = {
  deliveryEnabled: false,
  defaultCharge: 40,
  freeDeliveryThreshold: 500,
  minOrderAmount: 100,
  defaultEta: 'Same day / Next day',
  instructions: 'Delivery availability depends on your configured service PIN codes.',
  pinCodes: [],
};

export const DEFAULT_PAYMENT_CONFIG: PaymentConfig = {
  codEnabled: true,
  upiEnabled: false,
  upiId: '',
  razorpayEnabled: false,
  razorpayKeyId: '',
  otherEnabled: false,
  otherInstructions: '',
};

export const DEFAULT_CONTACT_CONFIG: ContactConfig = {
  storeName: 'AAPKA BAZAAR',
  address: '[ENTER STORE ADDRESS]',
  phone: '+91-9150030303',
  whatsappNumber: '919150030303',
  email: 'support@aapkabazar.co',
  openingHours: '[ENTER OPENING HOURS]',
  mapsUrl: '',
  facebookUrl: '',
  instagramUrl: '',
  youtubeUrl: '',
};

export const DEFAULT_BRANDING_CONFIG: BrandingConfig = {
  mainLogoUrl: '/assets/aistudio/grocery_7eaea3c8.jpeg',
  headerLogoUrl: '/assets/aistudio/grocery_7eaea3c8.jpeg',
  footerLogoUrl: '/assets/aistudio/grocery_7eaea3c8.jpeg',
  mobileLogoUrl: '/assets/aistudio/grocery_7eaea3c8.jpeg',
  faviconUrl: '/assets/aistudio/grocery_7eaea3c8.jpeg',
  brandName: 'AAPKA BAZAAR',
  tagline: 'Your Everyday Indian Supermarket',
};

export const DEFAULT_WEBSITE_SETTINGS: WebsiteSettingsConfig = {
  maintenanceMode: false,
  maintenanceMessage:
    'We are updating our store catalog. Please check back shortly.',
  currencySymbol: '₹',
  storeTimezone: 'Asia/Kolkata',
  allowGuestBrowsing: true,
  orderPrefix: 'AKB',
};

export const DEFAULT_SEO_ENTRY: SeoEntry = {
  title: 'Aap Ka Bazar | Online Grocery Shopping & Everyday Essentials',
  description:
    'Shop fresh groceries, staples, spices, dry fruits, personal care and household essentials at Aap Ka Bazar.',
  focusKeyword: 'online grocery store',
  canonicalUrl: '',
  ogTitle: 'Aap Ka Bazar',
  ogDescription: 'Everyday Indian supermarket & online grocery store.',
  ogImage: '/assets/aistudio/grocery_7eaea3c8.jpeg',
  imageAlt: 'Aap Ka Bazar Logo',
};

export const MANAGED_PAGES = [
  { pageId: 'home', pageName: 'Home Page', slug: '/' },
  { pageId: 'about', pageName: 'About Us', slug: '/about' },
  { pageId: 'products', pageName: 'Products', slug: '/products' },
  { pageId: 'categories', pageName: 'Categories', slug: '/categories' },
  { pageId: 'offers', pageName: 'Offers', slug: '/offers' },
  { pageId: 'contact', pageName: 'Contact Us', slug: '/contact' },
] as const;

export function createEmptySection(type: CmsSectionType = 'custom_text'): CmsSection {
  return {
    id: `sec_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    type,
    heading: type === 'hero' ? 'Fresh Groceries Delivered Daily' : 'New Section Heading',
    subheading: '',
    body: '',
    imageUrl: '',
    buttonText: type === 'cta_banner' || type === 'hero' ? 'Shop Now' : '',
    buttonUrl: type === 'cta_banner' || type === 'hero' ? '/products' : '',
    bgColor: '#FFFFFF',
    textColor: '#202820',
    accentColor: '#16803C',
    paddingY: 'normal',
    alignment: 'left',
    showDesktop: true,
    showMobile: true,
    visible: true,
  };
}

export function formatIsoDate(value: unknown): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  if (
    typeof value === 'object' &&
    value !== null &&
    'toDate' in value &&
    typeof (value as { toDate: () => Date }).toDate === 'function'
  ) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return '';
}

export function computeStockStatus(
  stockQty: number,
  minStockAlert: number,
): 'in_stock' | 'low_stock' | 'out_of_stock' {
  if (stockQty <= 0) return 'out_of_stock';
  if (stockQty <= minStockAlert) return 'low_stock';
  return 'in_stock';
}

// --- Gallery, Services, Memberships & Rich Text CMS Types ---
export interface GalleryCmsItem {
  id: string;
  title: string;
  description: string;
  category:
    | 'store-interior'
    | 'grocery-products'
    | 'dry-fruits'
    | 'personal-care'
    | 'household'
    | 'shopping-experience';
  mediaType: 'image' | 'video';
  imageUrl: string;
  videoUrl: string;
  altText: string;
  displayOrder: number;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt?: string;
}

export interface ServiceItemRecord {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  buttonText: string;
  buttonLink: string;
  displayOrder: number;
  published: boolean;
}

export interface MembershipPlanRecord {
  id: string;
  name: string;
  duration: string;
  regularPrice: number;
  promoPrice: number;
  description: string;
  benefits: string[];
  featured: boolean;
  published: boolean;
  displayOrder: number;
}

export const DEFAULT_SERVICES_LIST: ServiceItemRecord[] = [
  {
    id: 'srv-grocery',
    name: 'Everyday Grocery Shopping',
    description: 'Daily staples, atta, rice, dals, pulses, and packaged foods stocked fresh.',
    imageUrl: '',
    category: 'Groceries',
    buttonText: 'Explore Shop',
    buttonLink: '/products',
    displayOrder: 1,
    published: true,
  },
  {
    id: 'srv-spices',
    name: 'Spices, Oils & Masalas',
    description: 'Whole spices, blended masalas, pure ghee, and cooking oils from trusted brands.',
    imageUrl: '',
    category: 'Kitchen',
    buttonText: 'View Categories',
    buttonLink: '/categories',
    displayOrder: 2,
    published: true,
  },
  {
    id: 'srv-dryfruits',
    name: 'Dry Fruits & Festive Packs',
    description: 'Selected almonds, cashews, raisins, dates, and giftable assortments.',
    imageUrl: '',
    category: 'Premium',
    buttonText: 'Browse Dry Fruits',
    buttonLink: '/products?q=Dry%20Fruits',
    displayOrder: 3,
    published: true,
  },
  {
    id: 'srv-household',
    name: 'Personal Care & Home Essentials',
    description: 'Soaps, shampoos, detergents, and household cleaning supplies under one roof.',
    imageUrl: '',
    category: 'Home',
    buttonText: 'Shop Essentials',
    buttonLink: '/categories',
    displayOrder: 4,
    published: true,
  },
];

export const DEFAULT_MEMBERSHIP_PLANS: MembershipPlanRecord[] = [];

export const THEME_PRESETS: { name: string; subtitle: string; theme: ThemeConfig }[] = [
  {
    name: 'AAP KA BAZAAR Gold & Black',
    subtitle: 'Signature Yellow #FFDE00 + Deep Black #080808',
    theme: {
      activeOnPublicSite: true,
      primaryColor: '#FFDE00',
      darkPrimary: '#080808',
      lightPrimary: '#191919',
      backgroundColor: '#080808',
      headerBg: '#111111',
      footerBg: '#080808',
      cardBg: '#191919',
      headingColor: '#FFFFFF',
      paragraphColor: '#B8B8B8',
      linkColor: '#FFDE00',
      buttonBg: '#FFDE00',
      buttonText: '#080808',
      buttonHover: '#E5C700',
      borderColor: '#2A2A2A',
      sectionBg: '#111111',
      overlayColor: '#080808',
    },
  },
  {
    name: 'AAP KA BAZAAR Classic Yellow & Blue',
    subtitle: 'Brand Yellow #FFF000 + Royal Blue #3438B8',
    theme: {
      activeOnPublicSite: true,
      primaryColor: '#3438B8',
      darkPrimary: '#262A96',
      lightPrimary: '#FFF000',
      backgroundColor: '#F8F9FC',
      headerBg: '#FFFFFF',
      footerBg: '#202124',
      cardBg: '#FFFFFF',
      headingColor: '#202124',
      paragraphColor: '#5F6368',
      linkColor: '#3438B8',
      buttonBg: '#3438B8',
      buttonText: '#FFFFFF',
      buttonHover: '#262A96',
      borderColor: '#E5E7EB',
      sectionBg: '#F8F9FC',
      overlayColor: '#202124',
    },
  },
  {
    name: 'Fresh Grocery Green',
    subtitle: 'Primary Green #16803C + Crisp White',
    theme: {
      activeOnPublicSite: true,
      primaryColor: '#16803C',
      darkPrimary: '#10552B',
      lightPrimary: '#EAF7ED',
      backgroundColor: '#F8FAF8',
      headerBg: '#FFFFFF',
      footerBg: '#10552B',
      cardBg: '#FFFFFF',
      headingColor: '#202820',
      paragraphColor: '#556055',
      linkColor: '#16803C',
      buttonBg: '#16803C',
      buttonText: '#FFFFFF',
      buttonHover: '#10552B',
      borderColor: '#E5EAE5',
      sectionBg: '#F8FAF8',
      overlayColor: '#10552B',
    },
  },
];

export interface RichTextContentBlock {
  align: 'left' | 'center' | 'right';
  bold: boolean;
  italic: boolean;
  underline: boolean;
  fontSize: '14px' | '16px' | '18px' | '22px';
  fontWeight: '400' | '600' | '700';
  textColor: string;
  highlightColor: string;
  listType: 'none' | 'bullet' | 'number';
  body: string;
}

