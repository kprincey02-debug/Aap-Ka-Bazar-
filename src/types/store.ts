export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  href: string;
  imageUrl?: string;
  illustrationKey?: 'edible-oils' | 'personal-care' | 'beverages' | 'household';
  displayOrder: number;
  active: boolean;
}

export interface ProductItem {
  productId: string;
  name: string;
  slug: string;
  brand: string;
  categoryId: string;
  description: string;
  imageUrl: string;
  weight: string;
  sellingPrice: number;
  originalPrice?: number;
  discountEnabled?: boolean;
  stockStatus: 'in_stock' | 'out_of_stock' | 'demo';
  featured: boolean;
  active: boolean;
  isDemo?: boolean;
}

export interface BrandItem {
  id: string;
  name: string;
  logoUrl: string;
  displayOrder: number;
  active: boolean;
  href?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  displayOrder: number;
  active: boolean;
  span?: 'wide' | 'tall' | 'standard';
}

export interface OfferBannerConfig {
  id: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  active: boolean;
  displayOrder: number;
}

export interface CartEntry {
  productId: string;
  name: string;
  quantity: number;
  sellingPrice: number;
  imageUrl: string;
  weight: string;
  isDemo?: boolean;
}

export type EnquiryType = 'contact' | 'membership';

export interface EnquiryPayload {
  name: string;
  phone: string;
  email: string;
  message: string;
  enquiryType: EnquiryType;
}

export interface StoredEnquiry extends EnquiryPayload {
  id: string;
  status: 'new';
  createdAt: string;
}
