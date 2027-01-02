import { useEffect, useState } from 'react';
import { fetchBrands } from '../services/brandService';
import type { BrandItem } from '../types/store';

export function useBrands() {
  const [brands, setBrands] = useState<BrandItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const items = await fetchBrands();
        if (active) {
          setBrands(items);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  return { brands, loading };
}
