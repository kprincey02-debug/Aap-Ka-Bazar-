import { useEffect, useState } from 'react';
import { fetchCategories } from '../services/categoryService';
import type { CategoryItem } from '../types/store';

export function useCategories() {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const items = await fetchCategories();
        if (active) {
          setCategories(items);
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

  return { categories, loading };
}
