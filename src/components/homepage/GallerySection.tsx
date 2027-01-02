import { useEffect, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { GalleryItem } from '../../types/store';

export interface GallerySectionProps {
  items: GalleryItem[];
  onNavigate?: (href: string) => void;
}

export function GallerySection({ items, onNavigate }: GallerySectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, items.length]);

  const handleViewAll = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('/gallery');
    }
  };

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="gallery"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="gallery-heading"
      className="reveal-section w-full scroll-mt-16 bg-akb-surface py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
              INSIDE AAP KA BAZAR
            </span>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-akb-text"
            >
              A Glimpse of Aap Ka Bazar.
            </h2>
          </div>

          <a
            href="/gallery"
            onClick={handleViewAll}
            className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 rounded-[8px] border border-akb-blue bg-akb-white px-5 font-display text-[13.5px] font-semibold text-akb-blue transition-colors duration-150 hover:bg-akb-blue hover:text-akb-white whitespace-nowrap"
          >
            <span>VIEW FULL GALLERY</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {items.map((item, index) => {
            const isWide = item.span === 'wide';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image: ${item.title}`}
                className={`group relative overflow-hidden rounded-[16px] border border-akb-border bg-akb-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-blue ${
                  isWide
                    ? 'aspect-[16/10] sm:col-span-2 lg:aspect-auto lg:h-[270px]'
                    : 'aspect-[4/3] lg:aspect-auto lg:h-[270px]'
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100" />

                <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate font-display text-[14.5px] font-semibold text-akb-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 font-body text-[12.5px] text-akb-white/85">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-akb-white/90 text-akb-text transition-colors duration-150 group-hover:bg-akb-yellow">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex w-full max-w-[920px] flex-col overflow-hidden rounded-[20px] bg-akb-white shadow-[0_24px_64px_rgba(0,0,0,0.35)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full bg-akb-text sm:aspect-[16/10]">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery viewer"
                className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-akb-white text-akb-text shadow-md transition-colors duration-150 hover:bg-akb-yellow"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + items.length) % items.length,
                      )
                    }
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-akb-white/95 text-akb-text shadow-md transition-colors duration-150 hover:bg-akb-yellow"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % items.length)
                    }
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-akb-white/95 text-akb-text shadow-md transition-colors duration-150 hover:bg-akb-yellow"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-[16px] font-semibold text-akb-text">
                  {activeItem.title}
                </h3>
                <p className="mt-0.5 font-body text-[14px] text-akb-muted">
                  {activeItem.description}
                </p>
              </div>
              <span className="shrink-0 font-display text-[13px] font-medium text-akb-muted tabular-nums">
                {selectedIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
