import { useReveal } from '../../hooks/useReveal';
import type { GalleryMediaItem } from '../../services/galleryService';
import { GalleryImageCard } from './GalleryImageCard';

export interface GallerySectionProps {
  items: GalleryMediaItem[];
  onOpenImage: (
    item: GalleryMediaItem,
    triggerEl: HTMLButtonElement | null,
  ) => void;
}

export function StoreInteriorGallery({
  items,
  onOpenImage,
}: GallerySectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  if (items.length === 0) {
    return null;
  }

  const [lead, second, third, fourth, ...rest] = items;

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      id="store-interior-gallery"
      aria-labelledby="store-interior-heading"
      className="reveal-section bg-akb-surface py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[660px]">
          <p className="font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
            Inside Our Store
          </p>
          <h2
            id="store-interior-heading"
            className="mt-2.5 font-display text-[28px] leading-[1.2] font-bold text-akb-text sm:text-[36px]"
          >
            Inside Aap Ka Bazar.
          </h2>
          <p className="mt-3 font-body text-[15px] leading-[1.7] text-akb-muted">
            Explore the store environment, organized shelves and different
            shopping sections.
          </p>
        </div>

        {/* Asymmetric editorial masonry layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {lead && (
            <div className="lg:col-span-7">
              <GalleryImageCard
                item={lead}
                aspectClassName="aspect-[16/10]"
                onOpen={onOpenImage}
                className="h-full"
              />
            </div>
          )}

          {second && (
            <div className="lg:col-span-5">
              <GalleryImageCard
                item={second}
                aspectClassName="aspect-[4/3] lg:aspect-[11/10]"
                onOpen={onOpenImage}
                className="h-full"
              />
            </div>
          )}

          {third && (
            <div className="lg:col-span-5">
              <GalleryImageCard
                item={third}
                aspectClassName="aspect-[4/3] lg:aspect-[11/10]"
                onOpen={onOpenImage}
                className="h-full"
              />
            </div>
          )}

          {fourth && (
            <div className="lg:col-span-7">
              <GalleryImageCard
                item={fourth}
                aspectClassName="aspect-[16/10]"
                onOpen={onOpenImage}
                className="h-full"
              />
            </div>
          )}
        </div>

        {rest.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <GalleryImageCard
                key={item.id}
                item={item}
                aspectClassName="aspect-[4/3]"
                onOpen={onOpenImage}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
