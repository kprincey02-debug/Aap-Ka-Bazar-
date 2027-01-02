import type { MouseEvent } from 'react';
import { ArrowRight, Tag } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { OfferBannerConfig } from '../../types/store';

export interface OffersBannerProps {
  banner?: OfferBannerConfig;
  onNavigate?: (href: string) => void;
}

const DEFAULT_BANNER: OfferBannerConfig = {
  id: 'default-offers-banner',
  heading: 'Great Deals for Everyday Shopping!',
  description:
    'Explore available offers and discover great value on everyday shopping essentials.',
  ctaLabel: 'EXPLORE OFFERS',
  ctaHref: '/offers',
  active: true,
  displayOrder: 1,
};

export function OffersBanner({
  banner = DEFAULT_BANNER,
  onNavigate,
}: OffersBannerProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  if (!banner.active) {
    return null;
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(banner.ctaHref);
    }
  };

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="offers-heading"
      className="reveal-section w-full bg-akb-white py-8 md:py-12"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[20px] bg-akb-blue px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-akb-yellow/18"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-24 -bottom-20 h-44 w-44 rounded-full border-[18px] border-akb-yellow/25"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[600px]">
              <div className="inline-flex items-center gap-2 font-display text-[12px] font-medium tracking-[0.12em] text-akb-yellow">
                <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>SPECIAL OFFERS</span>
              </div>

              <h2
                id="offers-heading"
                className="mt-3 text-balance font-display text-[clamp(1.65rem,3vw,2.4rem)] font-bold leading-[1.16] text-akb-white"
              >
                {banner.heading}
              </h2>

              <p className="mt-3 font-body text-[15.5px] leading-[1.65] text-akb-white/90 md:text-[16.5px]">
                {banner.description}
              </p>
            </div>

            <a
              href={banner.ctaHref}
              onClick={handleClick}
              className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-akb-yellow px-7 font-display text-[14px] font-semibold text-akb-text shadow-[0_6px_18px_rgba(0,0,0,0.14)] transition-[transform,box-shadow,opacity] duration-150 hover:opacity-95 hover:shadow-[0_8px_22px_rgba(0,0,0,0.18)] active:scale-[0.99] whitespace-nowrap"
            >
              <span>{banner.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
