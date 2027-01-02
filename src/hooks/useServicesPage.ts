import { useCallback, useEffect, useState } from 'react';
import {
  fetchServicesPageContent,
  type ServicesPageContent,
} from '../services/servicesPageService';

export function useServicesPage() {
  const [content, setContent] = useState<ServicesPageContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchServicesPageContent();
      setContent(data);
    } catch {
      setError('Unable to load services information right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { content, loading, error, retry: load };
}
