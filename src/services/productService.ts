import type { ProductItem } from '../types/store';

export const STORE_ASSETS = {
  heroGrocery: '/src/assets/images/hero_grocery_editorial_1797861400621.jpg',
  supermarketInterior: '/src/assets/images/about_supermarket_interior_1797861401138.jpg',
  staplesGrains: '/src/assets/images/cat_staples_grains_1797861401328.jpg',
  spicesMasalas: '/src/assets/images/cat_spices_masalas_1797861401747.jpg',
  dryFruitsNuts: '/src/assets/images/cat_dryfruits_nuts_1797861402560.jpg',
  snacksEssentials: '/src/assets/images/cat_snacks_beverages_1797861401340.jpg',
} as const;

/**
 * Demonstration preview records shown only while live store data is not connected.
 * Marked explicitly with `isDemo: true` and `stockStatus: 'demo'` so callers never
 * present sample prices as live inventory.
 */
const DEMO_PRODUCTS: ProductItem[] = [
  {
    productId: 'demo-basmati-rice',
    name: 'Long-Grain Basmati Rice',
    slug: 'long-grain-basmati-rice',
    brand: 'Demo Preview',
    categoryId: 'atta-rice-dals',
    description: 'Sample staple product card layout for demonstration.',
    imageUrl: STORE_ASSETS.staplesGrains,
    weight: '5 kg',
    sellingPrice: 540,
    stockStatus: 'demo',
    featured: true,
    active: true,
    isDemo: true,
  },
  {
    productId: 'demo-whole-spices',
    name: 'Assorted Whole Spice Pack',
    slug: 'assorted-whole-spice-pack',
    brand: 'Demo Preview',
    categoryId: 'spices-masalas',
    description: 'Sample spice assortment card layout for demonstration.',
    imageUrl: STORE_ASSETS.spicesMasalas,
    weight: '500 g',
    sellingPrice: 285,
    stockStatus: 'demo',
    featured: true,
    active: true,
    isDemo: true,
  },
  {
    productId: 'demo-dryfruits-box',
    name: 'Premium Dry Fruits Mix',
    slug: 'premium-dry-fruits-mix',
    brand: 'Demo Preview',
    categoryId: 'dry-fruits-nuts',
    description: 'Sample dry fruits card layout for demonstration.',
    imageUrl: STORE_ASSETS.dryFruitsNuts,
    weight: '1 kg',
    sellingPrice: 890,
    stockStatus: 'demo',
    featured: true,
    active: true,
    isDemo: true,
  },
  {
    productId: 'demo-savory-snacks',
    name: 'Traditional Savory Snacks',
    slug: 'traditional-savory-snacks',
    brand: 'Demo Preview',
    categoryId: 'snacks-namkeen',
    description: 'Sample snacks card layout for demonstration.',
    imageUrl: STORE_ASSETS.snacksEssentials,
    weight: '400 g',
    sellingPrice: 175,
    stockStatus: 'demo',
    featured: true,
    active: true,
    isDemo: true,
  },
];

export interface ProductServiceResult {
  items: ProductItem[];
  isDemoData: boolean;
}

export async function fetchFeaturedProducts(): Promise<ProductServiceResult> {
  try {
    const { collection, getDocs, limit, query, where } = await import(
      'firebase/firestore'
    );
    const { db } = await import('../lib/firebase');
    const q = query(
      collection(db, 'products'),
      where('active', '==', true),
      limit(50),
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const items: ProductItem[] = snap.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          productId: docSnap.id,
          name: String(data.name ?? ''),
          slug: String(data.name ?? docSnap.id)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-'),
          brand: String(data.brand ?? 'Aap Ka Bazar'),
          categoryId: String(data.categoryId ?? 'atta-rice-dals'),
          description: String(data.description ?? ''),
          imageUrl: String(data.imageUrl ?? STORE_ASSETS.staplesGrains),
          weight: String(data.weight ?? ''),
          sellingPrice: Number(data.sellingPrice ?? 0),
          originalPrice:
            typeof data.originalPrice === 'number'
              ? data.originalPrice
              : undefined,
          stockStatus:
            data.stockStatus === 'out_of_stock' || data.stockStatus === 'demo'
              ? data.stockStatus
              : 'in_stock',
          featured: Boolean(data.featured),
          active: Boolean(data.active),
          isDemo: data.stockStatus === 'demo',
        };
      });
      return {
        items,
        isDemoData: false,
      };
    }
  } catch {
    // Fall back cleanly to preview products if Firestore is unavailable
  }

  return {
    items: DEMO_PRODUCTS.filter((item) => item.featured && item.active),
    isDemoData: true,
  };
}
