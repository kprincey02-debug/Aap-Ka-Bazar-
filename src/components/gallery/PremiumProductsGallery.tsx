import { useReveal } from '../../hooks/useReveal';
import type { GallerySectionProps } from './StoreInteriorGallery';
import { GalleryImageCard } from './GalleryImageCard';

export function PremiumProductsGallery({
  items,
  onOpenImage,
}: GallerySectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  if (items.length === 0) {
    return null;
  }

  const [featured, ...supporting] = items;

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      id="premium-products-gallery"
      aria-labelledby="premium-products-heading"
      className="reveal-section bg-akb-surface py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[660px]">
          <p className="font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
            Premium Selection
          </p>
          <h2
            id="premium-products-heading"
            className="mt-2.5 font-display text-[28px] leading-[1.2] font-bold text-akb-text sm:text-[36px]"
          >
            Premium Products Collection.
          </h2>
          <p className="mt-3 font-body text-[15px] leading-[1.7] text-akb-muted">
            Discover our collection of dry fruits, nuts and selected premium
            food products.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {featured && (
            <div className="lg:col-span-7">
              <GalleryImageCard
                item={featured}
                aspectClassName="aspect-[4/3] lg:aspect-[16/11]"
                onOpen={onOpenImage}
                className="h-full"
              />
            </div>
          )}

          {supporting.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {supporting.map((item) => (
                <GalleryImageCard
                  key={item.id}
                  item={item}
                  aspectClassName="aspect-[16/10]"
                  onOpen={onOpenImage}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
