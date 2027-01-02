import { useReveal } from '../../hooks/useReveal';
import type { GallerySectionProps } from './StoreInteriorGallery';
import { GalleryImageCard } from './GalleryImageCard';

export function EssentialsGallery({
  items,
  onOpenImage,
}: GallerySectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      id="essentials-gallery"
      aria-labelledby="essentials-gallery-heading"
      className="reveal-section bg-akb-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[640px]">
          <p className="font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
            Daily Lifestyle Essentials
          </p>
          <h2
            id="essentials-gallery-heading"
            className="mt-2.5 font-display text-[28px] leading-[1.2] font-bold text-akb-text sm:text-[36px]"
          >
            Everyday Essentials Collection.
          </h2>
          <p className="mt-3 font-body text-[15px] leading-[1.7] text-akb-muted">
            Personal care, beauty, hygiene, cleaning supplies, and practical
            household utilities organized for simple restocking.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item) => (
            <GalleryImageCard
              key={item.id}
              item={item}
              aspectClassName="aspect-[16/10]"
              onOpen={onOpenImage}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
