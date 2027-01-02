import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  EssentialsGallery,
  GalleryCTA,
  GalleryFilters,
  GalleryGrid,
  GalleryHero,
  GalleryIntroduction,
  GroceryGallery,
  ImageLightbox,
  PremiumProductsGallery,
  ShoppingExperienceGallery,
  StoreInteriorGallery,
  VideoModal,
  VideoShowcase,
} from '../components/gallery';
import { useGallery } from '../hooks/useGallery';
import { fetchGalleryItemsCms } from '../services/groceryCmsService';
import type { GalleryCmsItem } from '../types/cms';
import { safeMediaUrl } from '../types/cms';
import type {
  GalleryMediaItem,
  GalleryVideoItem,
} from '../services/galleryService';

export interface GalleryPageProps {
  onNavigate?: (href: string) => void;
}

const GALLERY_SEO_TITLE =
  'Aap Ka Bazar Gallery | Store, Grocery & Product Collection';
const GALLERY_SEO_DESCRIPTION =
  'Explore the Aap Ka Bazar gallery featuring store interiors, grocery products, premium dry fruits, household essentials and shopping experiences.';

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const {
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
    retry,
    hasPreviewMedia,
  } = useGallery();

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<GalleryVideoItem | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [cmsGallery, setCmsGallery] = useState<GalleryCmsItem[]>([]);
  const lightboxTriggerRef = useRef<HTMLElement | null>(null);
  const videoTriggerRef = useRef<HTMLElement | null>(null);
  const loadMoreTimerRef = useRef<number | null>(null);

  useEffect(() => {
    void fetchGalleryItemsCms(true).then(setCmsGallery);
  }, []);

  useEffect(() => {
    return () => {
      if (loadMoreTimerRef.current !== null) {
        window.clearTimeout(loadMoreTimerRef.current);
      }
    };
  }, []);

  const handleLoadMore = useCallback(() => {
    if (loadMoreTimerRef.current !== null) {
      window.clearTimeout(loadMoreTimerRef.current);
    }
    setLoadingMore(true);
    loadMoreTimerRef.current = window.setTimeout(() => {
      loadMore();
      setLoadingMore(false);
      loadMoreTimerRef.current = null;
    }, 180);
  }, [loadMore]);

  useEffect(() => {
    document.title = GALLERY_SEO_TITLE;
    const descMeta = document.querySelector('meta[name="description"]');
    descMeta?.setAttribute('content', GALLERY_SEO_DESCRIPTION);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    ogTitle?.setAttribute('content', GALLERY_SEO_TITLE);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    ogDesc?.setAttribute('content', GALLERY_SEO_DESCRIPTION);
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    twitterTitle?.setAttribute('content', GALLERY_SEO_TITLE);
    const twitterDesc = document.querySelector(
      'meta[name="twitter:description"]',
    );
    twitterDesc?.setAttribute('content', GALLERY_SEO_DESCRIPTION);
  }, []);

  const lightboxCollection = useMemo(
    () => (activeCategory === 'all' ? allMedia : filteredMedia),
    [activeCategory, allMedia, filteredMedia],
  );

  const handleOpenImage = useCallback(
    (item: GalleryMediaItem, triggerEl: HTMLButtonElement | null) => {
      const idx = lightboxCollection.findIndex((entry) => entry.id === item.id);
      if (idx === -1) {
        return;
      }
      lightboxTriggerRef.current = triggerEl;
      setLightboxIndex(idx);
    },
    [lightboxCollection],
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePlayVideo = useCallback(
    (video: GalleryVideoItem, triggerEl: HTMLButtonElement | null) => {
      videoTriggerRef.current = triggerEl;
      setActiveVideo(video);
    },
    [],
  );

  const handleCloseVideo = useCallback(() => {
    setActiveVideo(null);
  }, []);

  const storeInteriorItems = useMemo(
    () => allMedia.filter((item) => item.category === 'store-interior'),
    [allMedia],
  );
  const groceryItems = useMemo(
    () => allMedia.filter((item) => item.category === 'grocery-products'),
    [allMedia],
  );
  const dryFruitsItems = useMemo(
    () => allMedia.filter((item) => item.category === 'dry-fruits'),
    [allMedia],
  );
  const essentialsItems = useMemo(
    () =>
      allMedia.filter(
        (item) =>
          item.category === 'personal-care' || item.category === 'household',
      ),
    [allMedia],
  );
  const shoppingExperienceItems = useMemo(
    () => allMedia.filter((item) => item.category === 'shopping-experience'),
    [allMedia],
  );

  const activeCategoryLabel = useMemo(() => {
    const match = categories.find((cat) => cat.slug === activeCategory);
    return match?.name ?? 'Gallery';
  }, [categories, activeCategory]);

  if (error) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="font-display text-[16px] font-semibold text-akb-text">
          {error}
        </p>
        <button
          type="button"
          onClick={() => void retry()}
          className="mt-4 inline-flex h-[44px] cursor-pointer items-center justify-center rounded-[8px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white hover:bg-akb-blue-hover"
        >
          Try Again
        </button>
      </main>
    );
  }

  if (loading) {
    return (
      <main
        aria-busy="true"
        className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-4 py-6">
            <div className="h-3 w-32 animate-pulse rounded bg-akb-border" />
            <div className="h-11 w-2/3 animate-pulse rounded bg-akb-border" />
            <div className="h-5 w-1/2 animate-pulse rounded bg-akb-border" />
            <div className="h-20 w-full animate-pulse rounded bg-akb-surface" />
          </div>
          <div className="aspect-[16/10] w-full animate-pulse rounded-[20px] bg-akb-surface" />
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[4/3] w-full animate-pulse rounded-[18px] bg-akb-surface"
            />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="w-full overflow-x-clip bg-akb-white">
      <GalleryHero onNavigate={onNavigate} hasPreviewMedia={hasPreviewMedia} />
      <GalleryIntroduction />
      <GalleryFilters
        categories={categories}
        counts={categoryCounts}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {activeCategory === 'all' ? (
        <>
          <StoreInteriorGallery
            items={storeInteriorItems}
            onOpenImage={handleOpenImage}
          />
          <GroceryGallery
            items={groceryItems}
            onOpenImage={handleOpenImage}
          />
          <PremiumProductsGallery
            items={dryFruitsItems}
            onOpenImage={handleOpenImage}
          />
          <EssentialsGallery
            items={essentialsItems}
            onOpenImage={handleOpenImage}
          />
          <ShoppingExperienceGallery
            items={shoppingExperienceItems}
            onOpenImage={handleOpenImage}
          />
        </>
      ) : (
        <GalleryGrid
          items={visibleFilteredMedia}
          totalCount={filteredMedia.length}
          categoryLabel={activeCategoryLabel}
          hasMore={hasMore}
          loadingMore={loadingMore}
          onLoadMore={handleLoadMore}
          onResetFilter={() => setActiveCategory('all')}
          onOpenImage={handleOpenImage}
        />
      )}

      {cmsGallery.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-[24px] font-bold text-akb-text">
            Latest Store Updates
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cmsGallery.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-[16px] border border-akb-border bg-white shadow-xs">
                <img
                  src={safeMediaUrl(item.imageUrl, '')}
                  alt={item.altText || item.title}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-display text-[15px] font-bold text-akb-text">{item.title}</p>
                  {item.description && (
                    <p className="mt-1 font-body text-[13px] text-akb-muted">{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <VideoShowcase videos={videos} onPlayVideo={handlePlayVideo} />
      <GalleryCTA onNavigate={onNavigate} />

      <ImageLightbox
        items={lightboxCollection}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={handleCloseLightbox}
        restoreFocusRef={lightboxTriggerRef}
      />

      <VideoModal
        video={activeVideo}
        onClose={handleCloseVideo}
        restoreFocusRef={videoTriggerRef}
      />
    </main>
  );
}
