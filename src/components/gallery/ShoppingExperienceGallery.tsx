import { useReveal } from '../../hooks/useReveal';
import type { GallerySectionProps } from './StoreInteriorGallery';
import { GalleryImageCard } from './GalleryImageCard';

export function ShoppingExperienceGallery({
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
      id="shopping-experience-gallery"
      aria-labelledby="shopping-experience-heading"
      className="reveal-section bg-akb-surface py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[640px]">
            <p className="font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
              Experience Aap Ka Bazar
            </p>
            <h2
              id="shopping-experience-heading"
              className="mt-2.5 font-display text-[28px] leading-[1.2] font-bold text-akb-text sm:text-[36px]"
            >
              A Better Shopping Experience.
            </h2>
          </div>
          <p className="max-w-[380px] font-body text-[14.5px] leading-[1.65] text-akb-muted">
            Discover the different aspects of grocery shopping, product
            arrangements and the everyday shopping environment.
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
