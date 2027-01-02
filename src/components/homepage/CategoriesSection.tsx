import { useState, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { CategoryItem } from '../../types/store';

export interface CategoriesSectionProps {
  categories: CategoryItem[];
  loading?: boolean;
  onNavigate?: (href: string) => void;
}

function CategoryIllustration({
  variant,
}: {
  variant: NonNullable<CategoryItem['illustrationKey']>;
}) {
  if (variant === 'edible-oils') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#F4F5FA] p-6">
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[160px]" aria-hidden="true">
          <ellipse cx="80" cy="104" rx="44" ry="7" fill="#E8E8E8" />
          <rect x="64" y="18" width="16" height="10" rx="3" fill="#3438B8" />
          <path d="M62 28h20l6 16c6 8 8 18 8 30v20c0 6-5 10-12 10H60c-7 0-12-4-12-10V74c0-12 2-22 8-30l6-16z" fill="#FFF000" stroke="#202124" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="54" y="58" width="36" height="26" rx="4" fill="#FFFFFF" stroke="#E8E8E8" strokeWidth="1.5" />
          <circle cx="72" cy="71" r="6" fill="#3438B8" opacity="0.18" />
          <path d="M72 64c3 4 5 6.5 5 8.8a5 5 0 1 1-10 0c0-2.3 2-4.8 5-8.8z" fill="#3438B8" />
          <path d="M106 86c0-10 8-19 14-26 6 7 14 16 14 26a14 14 0 1 1-28 0z" fill="#FFF000" stroke="#202124" strokeWidth="2" />
          <circle cx="115" cy="83" r="3" fill="#FFFFFF" opacity="0.7" />
        </svg>
      </div>
    );
  }

  if (variant === 'personal-care') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#F4F5FA] p-6">
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[160px]" aria-hidden="true">
          <ellipse cx="80" cy="104" rx="48" ry="7" fill="#E8E8E8" />
          <path d="M58 22h16v12H58z" fill="#3438B8" />
          <path d="M52 20h26c2 0 4 1.5 4 3.5" stroke="#202124" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <rect x="44" y="34" width="44" height="68" rx="12" fill="#FFFFFF" stroke="#202124" strokeWidth="2.5" />
          <rect x="52" y="54" width="28" height="24" rx="4" fill="#FFF000" />
          <line x1="57" y1="62" x2="75" y2="62" stroke="#202124" strokeWidth="2" strokeLinecap="round" />
          <line x1="57" y1="69" x2="70" y2="69" stroke="#3438B8" strokeWidth="2" strokeLinecap="round" />
          <rect x="96" y="48" width="24" height="54" rx="6" fill="#3438B8" stroke="#202124" strokeWidth="2.5" />
          <rect x="102" y="38" width="12" height="10" rx="2" fill="#FFF000" stroke="#202124" strokeWidth="2" />
          <line x1="102" y1="68" x2="114" y2="68" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="102" y1="76" x2="110" y2="76" stroke="#FFF000" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (variant === 'beverages') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#F4F5FA] p-6">
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[160px]" aria-hidden="true">
          <ellipse cx="80" cy="104" rx="48" ry="7" fill="#E8E8E8" />
          <path d="M40 52h46v24c0 14-10 26-23 26s-23-12-23-26V52z" fill="#FFFFFF" stroke="#202124" strokeWidth="2.5" />
          <path d="M86 58h9a9 9 0 0 1 0 18h-9" fill="none" stroke="#202124" strokeWidth="2.5" />
          <path d="M46 60h34v15c0 10-7.5 18-17 18s-17-8-17-18V60z" fill="#FFF000" opacity="0.9" />
          <path d="M54 34c-2 4 2 7 0 11M64 30c-2 4 2 8 0 12M74 34c-2 4 2 7 0 11" stroke="#3438B8" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <rect x="104" y="42" width="22" height="60" rx="5" fill="#3438B8" stroke="#202124" strokeWidth="2.5" />
          <path d="M115 42l4-16 8-2" stroke="#202124" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <rect x="109" y="60" width="12" height="22" rx="2" fill="#FFFFFF" opacity="0.92" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#F4F5FA] p-6">
      <svg viewBox="0 0 160 120" className="h-full w-full max-w-[160px]" aria-hidden="true">
        <ellipse cx="80" cy="104" rx="48" ry="7" fill="#E8E8E8" />
        <path d="M52 24h24v12H52z" fill="#3438B8" stroke="#202124" strokeWidth="2" />
        <path d="M48 24h34l8 8H74l-4 6H52V24z" fill="#3438B8" stroke="#202124" strokeWidth="2" strokeLinejoin="round" />
        <path d="M48 38h24l12 22v34c0 5-4 8-9 8H45c-5 0-9-3-9-8V60l12-22z" fill="#FFFFFF" stroke="#202124" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="44" y="64" width="32" height="22" rx="4" fill="#FFF000" />
        <rect x="94" y="54" width="32" height="48" rx="6" fill="#FFFFFF" stroke="#202124" strokeWidth="2.5" />
        <rect x="94" y="46" width="32" height="10" rx="3" fill="#3438B8" stroke="#202124" strokeWidth="2" />
        <circle cx="110" cy="78" r="8" fill="#FFF000" stroke="#202124" strokeWidth="2" />
      </svg>
    </div>
  );
}

function CategoryCard({
  category,
  onNavigate,
}: {
  category: CategoryItem;
  onNavigate?: (href: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(category.href);
    }
  };

  return (
    <a
      href={category.href}
      onClick={handleClick}
      className="group flex flex-col overflow-hidden rounded-[16px] border border-akb-border bg-akb-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-akb-blue/35 hover:shadow-[0_12px_30px_rgba(32,33,36,0.08)]"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-akb-surface">
        {category.imageUrl && !imgError ? (
          <img
            src={category.imageUrl}
            alt={category.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        ) : (
          <CategoryIllustration
            variant={category.illustrationKey ?? 'household'}
          />
        )}
      </div>

      <div className="flex flex-1 items-center justify-between gap-2 px-4 py-4">
        <h3 className="min-w-0 truncate font-display text-[14.5px] font-semibold text-akb-text transition-colors duration-150 group-hover:text-akb-blue sm:text-[15px]">
          {category.name}
        </h3>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-akb-surface text-akb-text transition-colors duration-150 group-hover:bg-akb-blue group-hover:text-akb-white">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}

export function CategoriesSection({
  categories,
  loading = false,
  onNavigate,
}: CategoriesSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  const handleViewAll = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('/categories');
    }
  };

  return (
    <section
      id="categories"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="categories-heading"
      className="reveal-section w-full scroll-mt-16 bg-akb-surface py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
              EXPLORE OUR COLLECTION
            </span>
            <h2
              id="categories-heading"
              className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-akb-text"
            >
              Shop By Categories
            </h2>
            <p className="mt-2 max-w-[54ch] font-body text-[15.5px] leading-[1.6] text-akb-muted">
              Explore a wide variety of everyday essentials and grocery products.
            </p>
          </div>

          <a
            href="/categories"
            onClick={handleViewAll}
            className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 rounded-[8px] border border-akb-blue bg-akb-white px-5 font-display text-[13.5px] font-semibold text-akb-blue transition-colors duration-150 hover:bg-akb-blue hover:text-akb-white whitespace-nowrap"
          >
            <span>VIEW ALL CATEGORIES</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-[16px] border border-akb-border bg-akb-white"
                >
                  <div className="aspect-[4/3] w-full animate-pulse bg-akb-surface" />
                  <div className="px-4 py-4">
                    <div className="h-4 w-2/3 animate-pulse rounded bg-akb-border" />
                  </div>
                </div>
              ))
            : categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onNavigate={onNavigate}
                />
              ))}
        </div>
      </div>
    </section>
  );
}
