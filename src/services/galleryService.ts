import type { GalleryItem } from '../types/store';
import { isSafeMediaUrl, normalizeCategorySlug } from '../utils/galleryUtils';
import { STORE_ASSETS } from './productService';

/**
 * Extended gallery media paths combining shared store assets with
 * gallery-specific editorial visuals.
 */
export const GALLERY_MEDIA_ASSETS = {
  ...STORE_ASSETS,
  aboutHeroRetail: '/src/assets/images/about_hero_retail_store_1797861756799.jpg',
  aboutCommitment: '/src/assets/images/about_commitment_shopping_1797861758248.jpg',
  servicesHeroGrocery: '/src/assets/images/services_hero_grocery_1797929917405.jpg',
  servicesPersonalCare: '/src/assets/images/services_personal_care_1797929918683.jpg',
  servicesHomeEssentials: '/src/assets/images/services_home_essentials_1797929919374.jpg',
  servicesOnlineShopping: '/src/assets/images/services_online_shopping_1797929917906.jpg',
  servicesFoodBiscuits: '/src/assets/images/services_food_biscuits_tea_1797929920289.jpg',
  galleryDryFruitsDates: '/src/assets/images/gallery_dryfruits_dates_1797952499970.jpg',
  galleryStoreCheckout: '/src/assets/images/gallery_store_checkout_1797952505013.jpg',
} as const;

export type GalleryCategorySlug =
  | 'all'
  | 'store-interior'
  | 'grocery-products'
  | 'dry-fruits'
  | 'personal-care'
  | 'household'
  | 'shopping-experience';

export interface GalleryCategory {
  id: string;
  name: string;
  slug: GalleryCategorySlug;
  displayOrder: number;
  active: boolean;
}

export interface GalleryMediaItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  thumbnailUrl?: string;
  altText: string;
  category: Exclude<GalleryCategorySlug, 'all'>;
  tags: string[];
  aspectHint: 'wide' | 'standard' | 'tall' | 'square';
  featured: boolean;
  displayOrder: number;
  active: boolean;
  isPreview?: boolean;
  createdAt: string;
}

export interface GalleryVideoItem {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  durationLabel?: string;
  category: Exclude<GalleryCategorySlug, 'all'>;
  displayOrder: number;
  active: boolean;
  createdAt: string;
}

export const GALLERY_PAGE_INTRO = {
  breadcrumbLabel: 'Gallery',
  eyebrow: 'Explore Our Collection',
  heading: 'Our Gallery',
  subheading: 'A Glimpse of Aap Ka Bazar.',
  description:
    'Explore our world of groceries, everyday essentials, product collections and shopping experiences through our gallery.',
  heroImage: GALLERY_MEDIA_ASSETS.galleryStoreCheckout,
  heroAlt: 'Bright modern supermarket interior with organized produce and pantry shelves',
  introEyebrow: 'Our Visual Story',
  introHeading: 'Explore Our World.',
  introBody:
    'Take a closer look at Aap Ka Bazar through our collection of store photographs, grocery products, premium selections and shopping experiences.',
  introImage: GALLERY_MEDIA_ASSETS.aboutHeroRetail,
  introAlt: 'Curated modern retail grocery aisles representing everyday shopping convenience',
} as const;

const GALLERY_CATEGORIES: GalleryCategory[] = [
  { id: 'cat-all', name: 'All', slug: 'all', displayOrder: 0, active: true },
  {
    id: 'cat-store-interior',
    name: 'Store Interior',
    slug: 'store-interior',
    displayOrder: 1,
    active: true,
  },
  {
    id: 'cat-grocery-products',
    name: 'Grocery Products',
    slug: 'grocery-products',
    displayOrder: 2,
    active: true,
  },
  {
    id: 'cat-dry-fruits',
    name: 'Dry Fruits',
    slug: 'dry-fruits',
    displayOrder: 3,
    active: true,
  },
  {
    id: 'cat-personal-care',
    name: 'Personal Care',
    slug: 'personal-care',
    displayOrder: 4,
    active: true,
  },
  {
    id: 'cat-household',
    name: 'Household',
    slug: 'household',
    displayOrder: 5,
    active: true,
  },
  {
    id: 'cat-shopping-experience',
    name: 'Shopping Experience',
    slug: 'shopping-experience',
    displayOrder: 6,
    active: true,
  },
];

/**
 * Legacy homepage gallery list preserved verbatim for HomePage.tsx compatibility.
 */
const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'supermarket-aisle',
    title: 'Organised Supermarket Aisles',
    description: 'Bright, spacious retail shelves stocked with everyday grocery essentials.',
    imageUrl: STORE_ASSETS.supermarketInterior,
    displayOrder: 1,
    active: true,
    span: 'wide',
  },
  {
    id: 'fresh-grocery-selection',
    title: 'Fresh Produce & Everyday Picks',
    description: 'Colourful fruits, vegetables, nuts, and pantry staples prepared for daily shopping.',
    imageUrl: STORE_ASSETS.heroGrocery,
    displayOrder: 2,
    active: true,
    span: 'standard',
  },
  {
    id: 'dry-fruits-display',
    title: 'Dry Fruits & Nuts Collection',
    description: 'Selected almonds, cashews, pistachios, walnuts, raisins, and dates.',
    imageUrl: STORE_ASSETS.dryFruitsNuts,
    displayOrder: 3,
    active: true,
    span: 'standard',
  },
  {
    id: 'indian-spices',
    title: 'Whole Spices & Masalas',
    description: 'Vibrant everyday spices and aromatic whole blends for Indian kitchens.',
    imageUrl: STORE_ASSETS.spicesMasalas,
    displayOrder: 4,
    active: true,
    span: 'standard',
  },
  {
    id: 'staple-grains',
    title: 'Atta, Rice & Lentils',
    description: 'Essential household grains, basmati rice, and protein-rich dals.',
    imageUrl: STORE_ASSETS.staplesGrains,
    displayOrder: 5,
    active: true,
    span: 'standard',
  },
  {
    id: 'snacks-and-oils',
    title: 'Savory Snacks & Pantry Essentials',
    description: 'Crispy tea-time snacks, namkeen varieties, and cooking essentials.',
    imageUrl: STORE_ASSETS.snacksEssentials,
    displayOrder: 6,
    active: true,
    span: 'wide',
  },
];

/**
 * Curated illustrative gallery collection prepared for the Gallery page.
 * Records carry `isPreview: true` until real business-uploaded store photographs
 * are connected via a backend media library.
 */
const PUBLISHED_GALLERY_MEDIA: GalleryMediaItem[] = [
  // Store Interior
  {
    id: 'interior-service-counter',
    title: 'Modern Produce & Service Zone',
    description:
      'An illustrative view of neatly organized wooden shelving, woven shopping baskets, fresh produce racks, and a calm checkout area.',
    imageUrl: GALLERY_MEDIA_ASSETS.galleryStoreCheckout,
    altText: 'Bright supermarket interior with wooden shelves, baskets, produce displays, and service counter',
    category: 'store-interior',
    tags: ['store', 'interior', 'produce', 'checkout'],
    aspectHint: 'wide',
    featured: true,
    displayOrder: 1,
    active: true,
    isPreview: true,
    createdAt: '2025-01-10T09:00:00.000Z',
  },
  {
    id: 'interior-organized-aisles',
    title: 'Spacious Everyday Aisles',
    description:
      'Well-lit, easy-to-browse retail aisles designed to make weekly and monthly family grocery trips straightforward.',
    imageUrl: GALLERY_MEDIA_ASSETS.supermarketInterior,
    altText: 'Wide supermarket aisle stocked with organized everyday grocery shelves',
    category: 'store-interior',
    tags: ['store', 'aisles', 'shelves'],
    aspectHint: 'standard',
    featured: true,
    displayOrder: 2,
    active: true,
    isPreview: true,
    createdAt: '2025-01-11T09:00:00.000Z',
  },
  {
    id: 'interior-retail-displays',
    title: 'Structured Product Displays',
    description:
      'Clear shelf presentation grouping staples, snacks, and packaged essentials so shoppers can find items quickly.',
    imageUrl: GALLERY_MEDIA_ASSETS.aboutHeroRetail,
    altText: 'Structured retail shelving inside a bright modern neighborhood grocery store',
    category: 'store-interior',
    tags: ['store', 'displays', 'retail'],
    aspectHint: 'tall',
    featured: false,
    displayOrder: 3,
    active: true,
    isPreview: true,
    createdAt: '2025-01-12T09:00:00.000Z',
  },
  {
    id: 'interior-grocery-sections',
    title: 'Dedicated Grocery Sections',
    description:
      'Category-focused shelving built to accommodate pantry staples, beverages, dry fruits, and home necessities under one roof.',
    imageUrl: GALLERY_MEDIA_ASSETS.servicesHeroGrocery,
    altText: 'Organized grocery section featuring everyday food items and pantry essentials',
    category: 'store-interior',
    tags: ['store', 'sections', 'pantry'],
    aspectHint: 'standard',
    featured: false,
    displayOrder: 4,
    active: true,
    isPreview: true,
    createdAt: '2025-01-13T09:00:00.000Z',
  },

  // Grocery Products
  {
    id: 'grocery-staples-grains',
    title: 'Atta, Rice & Everyday Grains',
    description:
      'Daily household staples including wheat flour, rice varieties, pulses, and dals suited for Indian kitchens.',
    imageUrl: GALLERY_MEDIA_ASSETS.staplesGrains,
    altText: 'Assortment of grains, rice, flour, and lentils arranged cleanly',
    category: 'grocery-products',
    tags: ['grains', 'atta', 'rice', 'dal'],
    aspectHint: 'standard',
    featured: true,
    displayOrder: 5,
    active: true,
    isPreview: true,
    createdAt: '2025-01-14T09:00:00.000Z',
  },
  {
    id: 'grocery-spices-masalas',
    title: 'Whole Spices & Masalas',
    description:
      'Essential whole spices and aromatic kitchen blends that bring depth and tradition to everyday home cooking.',
    imageUrl: GALLERY_MEDIA_ASSETS.spicesMasalas,
    altText: 'Colourful bowls of whole Indian spices and everyday cooking masalas',
    category: 'grocery-products',
    tags: ['spices', 'masalas', 'kitchen'],
    aspectHint: 'standard',
    featured: true,
    displayOrder: 6,
    active: true,
    isPreview: true,
    createdAt: '2025-01-15T09:00:00.000Z',
  },
  {
    id: 'grocery-snacks-beverages',
    title: 'Snacks & Savory Essentials',
    description:
      'Crunchy tea-time snacks, namkeen varieties, and pantry accompaniments for quick breaks and family gatherings.',
    imageUrl: GALLERY_MEDIA_ASSETS.snacksEssentials,
    altText: 'Selection of savory Indian snacks and everyday pantry packs',
    category: 'grocery-products',
    tags: ['snacks', 'namkeen', 'pantry'],
    aspectHint: 'standard',
    featured: false,
    displayOrder: 7,
    active: true,
    isPreview: true,
    createdAt: '2025-01-16T09:00:00.000Z',
  },
  {
    id: 'grocery-biscuits-tea',
    title: 'Biscuits, Tea & Coffee Range',
    description:
      'Everyday breakfast companions, tea leaves, coffee selections, and biscuits curated for morning and evening routines.',
    imageUrl: GALLERY_MEDIA_ASSETS.servicesFoodBiscuits,
    altText: 'Biscuits, tea, and warm beverage essentials styled neatly',
    category: 'grocery-products',
    tags: ['tea', 'coffee', 'biscuits', 'food'],
    aspectHint: 'standard',
    featured: false,
    displayOrder: 8,
    active: true,
    isPreview: true,
    createdAt: '2025-01-17T09:00:00.000Z',
  },

  // Dry Fruits
  {
    id: 'dryfruits-dates-figs',
    title: 'Dates, Figs, Raisins & Nuts',
    description:
      'An overhead visual of plump dates, dried figs, golden raisins, almonds, cashews, and pistachios arranged in ceramic bowls.',
    imageUrl: GALLERY_MEDIA_ASSETS.galleryDryFruitsDates,
    altText: 'Overhead arrangement of dates, dried figs, raisins, almonds, cashews, and pistachios in white bowls',
    category: 'dry-fruits',
    tags: ['dates', 'figs', 'almonds', 'cashews', 'pistachios'],
    aspectHint: 'wide',
    featured: true,
    displayOrder: 9,
    active: true,
    isPreview: true,
    createdAt: '2025-01-18T09:00:00.000Z',
  },
  {
    id: 'dryfruits-assortment',
    title: 'Everyday Dry Fruits & Nuts',
    description:
      'Almonds, cashews, walnuts, pistachios, and raisins suited for daily snacking, desserts, and festive kitchens.',
    imageUrl: GALLERY_MEDIA_ASSETS.dryFruitsNuts,
    altText: 'Assorted dry fruits and mixed nuts displayed in bright natural lighting',
    category: 'dry-fruits',
    tags: ['dry-fruits', 'nuts', 'almonds', 'walnuts'],
    aspectHint: 'standard',
    featured: true,
    displayOrder: 10,
    active: true,
    isPreview: true,
    createdAt: '2025-01-19T09:00:00.000Z',
  },
  {
    id: 'dryfruits-produce-pairing',
    title: 'Fresh Produce & Pantry Picks',
    description:
      'Balancing dry fruits and nuts with fresh everyday ingredients for complete family meal preparation.',
    imageUrl: GALLERY_MEDIA_ASSETS.heroGrocery,
    altText: 'Fresh fruits, vegetables, nuts, and kitchen staples styled together',
    category: 'dry-fruits',
    tags: ['produce', 'nutrition', 'pantry'],
    aspectHint: 'standard',
    featured: false,
    displayOrder: 11,
    active: true,
    isPreview: true,
    createdAt: '2025-01-20T09:00:00.000Z',
  },

  // Personal Care
  {
    id: 'personal-care-everyday',
    title: 'Personal Care & Beauty Shelf',
    description:
      'Daily grooming, skincare, haircare, and bath essentials organized cleanly for straightforward household restocking.',
    imageUrl: GALLERY_MEDIA_ASSETS.servicesPersonalCare,
    altText: 'Clean personal care, skincare, and bath essential bottles on a bright surface',
    category: 'personal-care',
    tags: ['personal-care', 'skincare', 'hygiene', 'beauty'],
    aspectHint: 'wide',
    featured: true,
    displayOrder: 12,
    active: true,
    isPreview: true,
    createdAt: '2025-01-21T09:00:00.000Z',
  },

  // Household
  {
    id: 'household-cleaning-supplies',
    title: 'Cleaning & Home Care Supplies',
    description:
      'Detergents, dishwashing liquids, surface cleaners, and everyday utility products that keep homes organized.',
    imageUrl: GALLERY_MEDIA_ASSETS.servicesHomeEssentials,
    altText: 'Household cleaning supplies and kitchen utility items neatly arranged',
    category: 'household',
    tags: ['household', 'cleaning', 'kitchen', 'utilities'],
    aspectHint: 'wide',
    featured: true,
    displayOrder: 13,
    active: true,
    isPreview: true,
    createdAt: '2025-01-22T09:00:00.000Z',
  },

  // Shopping Experience
  {
    id: 'experience-online-ordering',
    title: 'Online Ordering Convenience',
    description:
      'Browse grocery categories and everyday household items online alongside familiar in-store neighborhood shopping.',
    imageUrl: GALLERY_MEDIA_ASSETS.servicesOnlineShopping,
    altText: 'Online grocery shopping bag and fresh household essentials prepared for easy ordering',
    category: 'shopping-experience',
    tags: ['online', 'shopping', 'convenience'],
    aspectHint: 'wide',
    featured: true,
    displayOrder: 14,
    active: true,
    isPreview: true,
    createdAt: '2025-01-23T09:00:00.000Z',
  },
  {
    id: 'experience-everyday-baskets',
    title: 'Reliable Family Shopping',
    description:
      'Serving households with consistent availability across food staples, snacks, personal care, and home utilities since 2005.',
    imageUrl: GALLERY_MEDIA_ASSETS.aboutCommitment,
    altText: 'Carefully packed grocery essentials reflecting everyday supermarket convenience',
    category: 'shopping-experience',
    tags: ['experience', 'family', 'supermarket'],
    aspectHint: 'standard',
    featured: true,
    displayOrder: 15,
    active: true,
    isPreview: true,
    createdAt: '2025-01-24T09:00:00.000Z',
  },
];

/**
 * Intentionally empty until authentic, business-approved video files or embeds
 * are uploaded via a connected backend/admin system. No fake videos are fabricated.
 */
const PUBLISHED_VIDEOS: GalleryVideoItem[] = [];

export async function fetchGalleryItems(): Promise<GalleryItem[]> {
  try {
    const { collection, getDocs, limit, query, where } = await import(
      'firebase/firestore'
    );
    const { db } = await import('../lib/firebase');
    const q = query(
      collection(db, 'galleryItems'),
      where('isPublished', '==', true),
      limit(12),
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const liveItems: GalleryItem[] = snap.docs
        .map((docSnap) => {
          const data = docSnap.data();
          if (data.mediaType === 'video') {
            return null;
          }
          const imageUrl = String(data.imageUrl ?? '');
          if (!isSafeMediaUrl(imageUrl)) {
            return null;
          }
          return {
            id: docSnap.id,
            title: String(data.title ?? ''),
            description: String(data.description ?? ''),
            imageUrl,
            displayOrder: Number(data.displayOrder ?? 0),
            active: true,
            span: data.isFeatured ? 'wide' : 'standard',
          } as GalleryItem;
        })
        .filter((item): item is GalleryItem => item !== null)
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .slice(0, 6);

      if (liveItems.length > 0) {
        return liveItems;
      }
    }
  } catch {
    // Fall back cleanly to default homepage gallery items
  }

  return GALLERY_ITEMS.filter((item) => item.active).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
}

export async function fetchGalleryCategories(): Promise<GalleryCategory[]> {
  return GALLERY_CATEGORIES.filter((cat) => cat.active).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
}

export async function fetchPublishedGalleryMedia(
  categorySlug?: GalleryCategorySlug,
): Promise<GalleryMediaItem[]> {
  const normalizedFilter = categorySlug
    ? normalizeCategorySlug(categorySlug)
    : 'all';

  try {
    const { collection, getDocs, limit, query, where } = await import(
      'firebase/firestore'
    );
    const { db } = await import('../lib/firebase');
    const q = query(
      collection(db, 'galleryItems'),
      where('isPublished', '==', true),
      limit(100),
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const liveItems: GalleryMediaItem[] = snap.docs
        .map((docSnap) => {
          const data = docSnap.data();
          if (data.mediaType === 'video') {
            return null;
          }
          const imageUrl = String(data.imageUrl ?? '');
          if (!isSafeMediaUrl(imageUrl)) {
            return null;
          }
          return {
            id: docSnap.id,
            title: String(data.title ?? ''),
            description: String(data.description ?? ''),
            imageUrl,
            altText: String(data.altText ?? data.title ?? ''),
            category: (data.category ??
              'store-interior') as Exclude<GalleryCategorySlug, 'all'>,
            tags: [],
            aspectHint: data.isFeatured ? 'wide' : 'standard',
            featured: Boolean(data.isFeatured),
            displayOrder: Number(data.displayOrder ?? 0),
            active: true,
            isPreview: false,
            createdAt: new Date().toISOString(),
          } as GalleryMediaItem;
        })
        .filter((item): item is GalleryMediaItem => item !== null)
        .filter((item) =>
          normalizedFilter === 'all'
            ? true
            : normalizeCategorySlug(item.category) === normalizedFilter,
        )
        .sort((a, b) => a.displayOrder - b.displayOrder);

      if (liveItems.length > 0 || normalizedFilter !== 'all') {
        return liveItems;
      }
    }
  } catch {
    // Fall back cleanly to preview collection if Firestore is unavailable
  }

  return PUBLISHED_GALLERY_MEDIA.filter((item) => {
    if (!item.active || !isSafeMediaUrl(item.imageUrl)) {
      return false;
    }
    if (normalizedFilter === 'all') {
      return true;
    }
    return normalizeCategorySlug(item.category) === normalizedFilter;
  }).sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function fetchPublishedVideos(): Promise<GalleryVideoItem[]> {
  try {
    const { collection, getDocs, limit, query, where } = await import(
      'firebase/firestore'
    );
    const { db } = await import('../lib/firebase');
    const q = query(
      collection(db, 'galleryItems'),
      where('isPublished', '==', true),
      limit(100),
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs
        .map((docSnap) => {
          const data = docSnap.data();
          if (data.mediaType !== 'video') {
            return null;
          }
          const videoUrl = String(data.videoUrl ?? '');
          const thumbnailUrl = String(data.imageUrl ?? '');
          if (!isSafeMediaUrl(videoUrl)) {
            return null;
          }
          return {
            id: docSnap.id,
            title: String(data.title ?? ''),
            description: String(data.description ?? ''),
            videoUrl,
            thumbnailUrl,
            category: (data.category ??
              'store-interior') as Exclude<GalleryCategorySlug, 'all'>,
            displayOrder: Number(data.displayOrder ?? 0),
            active: true,
            createdAt: new Date().toISOString(),
          } as GalleryVideoItem;
        })
        .filter((item): item is GalleryVideoItem => item !== null)
        .sort((a, b) => a.displayOrder - b.displayOrder);
    }
  } catch {
    // Fall back to empty list
  }

  return PUBLISHED_VIDEOS.filter(
    (video) => video.active && isSafeMediaUrl(video.videoUrl),
  ).sort((a, b) => a.displayOrder - b.displayOrder);
}
