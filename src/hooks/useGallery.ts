import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  fetchGalleryCategories,
  fetchPublishedGalleryMedia,
  fetchPublishedVideos,
  type GalleryCategory,
  type GalleryCategorySlug,
  type GalleryMediaItem,
  type GalleryVideoItem,
} from '../services/galleryService';
import { normalizeCategorySlug } from '../utils/galleryUtils';

const DEFAULT_PAGE_SIZE = 9;

export interface UseGalleryResult {
  categories: GalleryCategory[];
  allMedia: GalleryMediaItem[];
  filteredMedia: GalleryMediaItem[];
  visibleFilteredMedia: GalleryMediaItem[];
  videos: GalleryVideoItem[];
  categoryCounts: Record<string, number>;
  activeCategory: GalleryCategorySlug;
  setActiveCategory: (slug: GalleryCategorySlug) => void;
  hasMore: boolean;
  loadMore: () => void;
  loading: boolean;
  error: string | null;
  retry: () => Promise<void>;
  hasPreviewMedia: boolean;
}

export function useGallery(): UseGalleryResult {
  const [categories, setCategories] = useState<GalleryCategory[]>([]);
  const [allMedia, setAllMedia] = useState<GalleryMediaItem[]>([]);
  const [videos, setVideos] = useState<GalleryVideoItem[]>([]);
  const [activeCategory, setActiveCategoryState] =
    useState<GalleryCategorySlug>('all');
  const [visibleCount, setVisibleCount] = useState(DEFAULT_PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [fetchedCategories, fetchedMedia, fetchedVideos] =
        await Promise.all([
          fetchGalleryCategories(),
          fetchPublishedGalleryMedia('all'),
          fetchPublishedVideos(),
        ]);
      setCategories(fetchedCategories);
      setAllMedia(fetchedMedia);
      setVideos(fetchedVideos);
    } catch {
      setError('Unable to load the gallery right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const setActiveCategory = useCallback((slug: GalleryCategorySlug) => {
    setActiveCategoryState(slug);
    setVisibleCount(DEFAULT_PAGE_SIZE);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allMedia.length };
    for (const item of allMedia) {
      const key = normalizeCategorySlug(item.category);
      counts[key] = (counts[key] ?? 0) + 1;
    }
    return counts;
  }, [allMedia]);

  const filteredMedia = useMemo(() => {
    if (activeCategory === 'all') {
      return allMedia;
    }
    const target = normalizeCategorySlug(activeCategory);
    return allMedia.filter(
      (item) => normalizeCategorySlug(item.category) === target,
    );
  }, [allMedia, activeCategory]);

  const visibleFilteredMedia = useMemo(
    () => filteredMedia.slice(0, visibleCount),
    [filteredMedia, visibleCount],
  );

  const hasMore = visibleCount < filteredMedia.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => prev + DEFAULT_PAGE_SIZE);
  }, []);

  const hasPreviewMedia = useMemo(
    () => allMedia.some((item) => item.isPreview),
    [allMedia],
  );

  return {
    categories,
    allMedia,
    filteredMedia,
    visibleFilteredMedia,
    videos,
    categoryCounts,
    activeCategory,
    setActiveCategory,
    hasMore,
    loadMore,
    loading,
    error,
    retry: loadData,
    hasPreviewMedia,
  };
}
