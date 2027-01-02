import { useRef, type MouseEvent } from 'react';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { BrandItem } from '../../types/store';

export interface PopularBrandsProps {
  brands: BrandItem[];
  loading?: boolean;
  onNavigate?: (href: string) => void;
}

export function PopularBrands({
  brands,
  loading = false,
  onNavigate,
}: PopularBrandsProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: 'left' | 'right') => {
    const node = trackRef.current;
    if (!node) {
      return;
    }
    const distance = Math.max(240, node.clientWidth * 0.7);
    node.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const handleBrandClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href?: string,
  ) => {
    if (href && onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="popular-brands-heading"
      className="reveal-section w-full border-t border-akb-border bg-akb-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
              OUR BRAND COLLECTION
            </span>
            <h2
              id="popular-brands-heading"
              className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-akb-text"
            >
              Brands You Know &amp; Trust.
            </h2>
            <p className="mt-2 max-w-[54ch] font-body text-[15.5px] leading-[1.6] text-akb-muted">
              Explore products from a variety of national and imported brands.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack('left')}
              aria-label="Scroll brands left"
              disabled={brands.length === 0}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-akb-border bg-akb-white text-akb-text transition-colors duration-150 hover:border-akb-blue hover:text-akb-blue disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('right')}
              aria-label="Scroll brands right"
              disabled={brands.length === 0}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-akb-border bg-akb-white text-akb-text transition-colors duration-150 hover:border-akb-blue hover:text-akb-blue disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="h-[104px] animate-pulse rounded-[14px] border border-akb-border bg-akb-surface"
                />
              ))}
            </div>
          ) : brands.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[16px] border border-akb-border bg-akb-surface px-6 py-10 text-center">
              <Award className="h-8 w-8 text-akb-blue" strokeWidth={1.75} aria-hidden="true" />
              <p className="mt-3 font-display text-[15px] font-semibold text-akb-text">
                Verified brand logos appear here once configured
              </p>
              <p className="mt-1 max-w-[52ch] font-body text-[14px] leading-[1.6] text-akb-muted">
                No placeholder or unverified partner logos are shown. Supply active brand entries to populate this carousel automatically.
              </p>
            </div>
          ) : (
            <div
              ref={trackRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
            >
              {brands.map((brand) => {
                const inner = (
                  <div className="flex h-[112px] w-[190px] shrink-0 snap-start items-center justify-center rounded-[14px] border border-akb-border bg-akb-white p-5 transition-[border-color,box-shadow] duration-150 hover:border-akb-blue/40 hover:shadow-[0_8px_20px_rgba(32,33,36,0.06)]">
                    <img
                      src={brand.logoUrl}
                      alt={brand.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                );

                return brand.href ? (
                  <a
                    key={brand.id}
                    href={brand.href}
                    onClick={(event) => handleBrandClick(event, brand.href)}
                    aria-label={brand.name}
                    className="shrink-0"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={brand.id} className="shrink-0">
                    {inner}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
