import type { CategoryItem } from '../types/store';
import { STORE_ASSETS } from './productService';

const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    id: 'atta-rice-dals',
    name: 'Atta, Rice & Dals',
    slug: 'atta-rice-dals',
    href: '/categories/atta-rice-dals',
    imageUrl: STORE_ASSETS.staplesGrains,
    displayOrder: 1,
    active: true,
  },
  {
    id: 'spices-masalas',
    name: 'Spices & Masalas',
    slug: 'spices-masalas',
    href: '/categories/spices-masalas',
    imageUrl: STORE_ASSETS.spicesMasalas,
    displayOrder: 2,
    active: true,
  },
  {
    id: 'dry-fruits-nuts',
    name: 'Dry Fruits & Nuts',
    slug: 'dry-fruits-nuts',
    href: '/categories/dry-fruits-nuts',
    imageUrl: STORE_ASSETS.dryFruitsNuts,
    displayOrder: 3,
    active: true,
  },
  {
    id: 'snacks-namkeen',
    name: 'Snacks & Namkeen',
    slug: 'snacks-namkeen',
    href: '/categories/snacks-namkeen',
    imageUrl: STORE_ASSETS.snacksEssentials,
    displayOrder: 4,
    active: true,
  },
  {
    id: 'edible-oils',
    name: 'Edible Oils',
    slug: 'edible-oils',
    href: '/categories/edible-oils',
    illustrationKey: 'edible-oils',
    displayOrder: 5,
    active: true,
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    slug: 'personal-care',
    href: '/categories/personal-care',
    illustrationKey: 'personal-care',
    displayOrder: 6,
    active: true,
  },
  {
    id: 'beverages',
    name: 'Beverages',
    slug: 'beverages',
    href: '/categories/beverages',
    illustrationKey: 'beverages',
    displayOrder: 7,
    active: true,
  },
  {
    id: 'household-essentials',
    name: 'Household Essentials',
    slug: 'household-essentials',
    href: '/categories/household-essentials',
    illustrationKey: 'household',
    displayOrder: 8,
    active: true,
  },
];

export async function fetchCategories(): Promise<CategoryItem[]> {
  try {
    const { fetchPublishedCategories } = await import('./groceryCmsService');
    const live = await fetchPublishedCategories();
    if (live.length > 0) {
      return live.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        href: `/categories/${c.slug}`,
        imageUrl: c.imageUrl || undefined,
        displayOrder: c.displayOrder,
        active: c.active,
      }));
    }
  } catch {
    // Fall back to existing default categories when Firestore has none yet
  }
  return DEFAULT_CATEGORIES.filter((item) => item.active).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
}
