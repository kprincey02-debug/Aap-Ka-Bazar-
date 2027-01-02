import type { BrandItem } from '../types/store';

/**
 * Returns verified active brand entries configured for the store.
 * Intentionally empty until real partner brand logos are supplied.
 */
export async function fetchBrands(): Promise<BrandItem[]> {
  return [];
}
