import { useState, type MouseEvent } from 'react';
import { ArrowRight, ChevronDown, ShoppingBag } from 'lucide-react';
import { DEFAULT_SITE_SETTINGS } from '../../types/siteSettings';

export interface HeroSectionProps {
  onNavigate?: (href: string) => void;
  onExploreCategories?: () => void;
}

export function HeroSection({
  onNavigate,
  onExploreCategories,
}: HeroSectionProps) {
  const settings = DEFAULT_SITE_SETTINGS;
  const [imgError, setImgError] = useState(false);

  const handleShopClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('/shop');
    }
  };

  const handleExploreClick = () => {
    if (onExploreCategories) {
      onExploreCategories();
      return;
    }
    const target = document.getElementById('categories');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative w-full overflow-x-clip bg-akb-white"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 pt-8 pb-12 sm:px-6 md:pt-12 md:pb-16 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-16">
        <div className="flex flex-col items-start">
          <span className="font-display text-[12.5px] font-medium tracking-[0.12em] text-akb-blue uppercase">
            {settings.homeHeroEyebrow}
          </span>

          <h1
            id="hero-heading"
            className="mt-3 text-balance font-display text-[clamp(2.1rem,4.1vw,3.35rem)] font-bold leading-[1.12] tracking-[-0.02em] text-akb-text"
          >
            {settings.homeHeroTitle}
          </h1>

          <p className="mt-5 max-w-[52ch] font-body text-[16px] font-normal leading-[1.68] text-akb-muted md:text-[17px]">
            {settings.homeHeroSubtitle}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <a
              href="/shop"
              onClick={handleShopClick}
              className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[8px] bg-akb-blue px-7 font-display text-[14.5px] font-semibold text-akb-white shadow-[0_6px_18px_rgba(52,56,184,0.22)] transition-[background-color,box-shadow,transform] duration-150 hover:bg-akb-blue-hover hover:shadow-[0_8px_22px_rgba(52,56,184,0.28)] active:scale-[0.99] whitespace-nowrap"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleExploreClick}
              className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[8px] border border-akb-border bg-akb-white px-7 font-display text-[14.5px] font-semibold text-akb-text transition-[border-color,color,background-color] duration-150 hover:border-akb-blue hover:bg-akb-surface hover:text-akb-blue whitespace-nowrap"
            >
              <span>EXPLORE CATEGORIES</span>
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[13.5px] text-akb-muted">
            <span>Est. {settings.establishedYear}</span>
            <span aria-hidden="true">·</span>
            <span>Online Shopping Since {settings.onlineSinceYear}</span>
            <span aria-hidden="true">·</span>
            <span>{settings.companyName}</span>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -right-2 -bottom-2 left-4 top-4 rounded-[20px] bg-akb-yellow/80 sm:-right-3 sm:-bottom-3"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-akb-border bg-akb-surface shadow-[0_14px_40px_rgba(32,33,36,0.08)]">
            {imgError ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-akb-surface p-8 text-center">
                <ShoppingBag className="h-10 w-10 text-akb-blue" aria-hidden="true" />
                <p className="font-display text-[15px] font-medium text-akb-text">
                  Everyday groceries, fresh produce &amp; pantry essentials
                </p>
              </div>
            ) : (
              <img
                src={settings.homeHeroImage}
                alt={settings.homeHeroTitle}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
