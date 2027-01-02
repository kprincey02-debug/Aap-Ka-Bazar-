import { useEffect, useState } from 'react';
import { fetchFeaturedProducts } from '../services/productService';
import type { ProductItem } from '../types/store';

export function useProducts() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [isDemoData, setIsDemoData] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchFeaturedProducts();
        if (active) {
          setProducts(result.items);
          setIsDemoData(result.isDemoData);
        }
      } catch {
        if (active) {
          setError('Unable to load featured products right now.');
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

  return { products, isDemoData, loading, error };
}
