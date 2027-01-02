import { useState, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type {
  AboutCategoryCard,
  AboutPageContent,
} from '../../services/aboutService';

export interface ProductCategoriesProps {
  content: AboutPageContent['productCategories'];
  onNavigate?: (href: string) => void;
}

function CategoryIllustration({
  variant,
}: {
  variant: NonNullable<AboutCategoryCard['illustrationKey']>;
}) {
  if (variant === 'personal-care') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#F4F5FA] p-6">
        <svg viewBox="0 0 180 130" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="90" cy="112" rx="54" ry="8" fill="#E8E8E8" />
          <path d="M66 26h18v12H66z" fill="#3438B8" />
          <path d="M60 22h28c2 0 4 1.5 4 3.5" stroke="#202124" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <rect x="50" y="38" width="48" height="72" rx="12" fill="#FFFFFF" stroke="#202124" strokeWidth="2.5" />
          <rect x="60" y="58" width="28" height="26" rx="4" fill="#FFF000" />
          <line x1="65" y1="68" x2="83" y2="68" stroke="#202124" strokeWidth="2" strokeLinecap="round" />
          <line x1="65" y1="75" x2="77" y2="75" stroke="#3438B8" strokeWidth="2" strokeLinecap="round" />
          <rect x="108" y="52" width="26" height="58" rx="6" fill="#3438B8" stroke="#202124" strokeWidth="2.5" />
          <rect x="115" y="42" width="12" height="10" rx="2" fill="#FFF000" stroke="#202124" strokeWidth="2" />
          <line x1="115" y1="72" x2="127" y2="72" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (variant === 'home-essentials') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#F4F5FA] p-6">
        <svg viewBox="0 0 180 130" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="90" cy="112" rx="54" ry="8" fill="#E8E8E8" />
          <path d="M58 26h26v12H58z" fill="#3438B8" stroke="#202124" strokeWidth="2" />
          <path d="M52 26h38l9 8H79l-4 7H58V26z" fill="#3438B8" stroke="#202124" strokeWidth="2" strokeLinejoin="round" />
          <path d="M54 41h24l13 24v37c0 5-4 8-9 8H50c-5 0-9-3-9-8V65l13-24z" fill="#FFFFFF" stroke="#202124" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="49" y="68" width="34" height="24" rx="4" fill="#FFF000" />
          <rect x="104" y="56" width="34" height="54" rx="6" fill="#FFFFFF" stroke="#202124" strokeWidth="2.5" />
          <rect x="104" y="48" width="34" height="10" rx="3" fill="#3438B8" stroke="#202124" strokeWidth="2" />
          <circle cx="121" cy="83" r="9" fill="#FFF000" stroke="#202124" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#F4F5FA] p-6">
      <svg viewBox="0 0 180 130" className="h-full w-full max-w-[180px]" aria-hidden="true">
        <ellipse cx="90" cy="112" rx="56" ry="8" fill="#E8E8E8" />
        <rect x="44" y="56" width="60" height="44" rx="8" fill="#FFFFFF" stroke="#202124" strokeWidth="2.5" />
        <path d="M38 56h72" stroke="#3438B8" strokeWidth="4" strokeLinecap="round" />
        <path d="M64 46h20v10H64z" fill="#FFF000" stroke="#202124" strokeWidth="2" />
        <path d="M104 68h18c6 0 10 4 10 10s-4 10-10 10h-18" fill="none" stroke="#202124" strokeWidth="2.5" />
        <rect x="56" y="72" width="36" height="12" rx="3" fill="#FFF000" />
        <path d="M128 32v74" stroke="#3438B8" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="128" cy="36" rx="9" ry="13" fill="#3438B8" stroke="#202124" strokeWidth="2" />
      </svg>
    </div>
  );
}

function AboutCategoryItemCard({
  item,
  onNavigate,
}: {
  item: AboutCategoryCard;
  onNavigate?: (href: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(item.href);
    }
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-[18px] border border-akb-border bg-akb-white shadow-[0_6px_22px_rgba(32,33,36,0.04)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-akb-blue/35 hover:shadow-[0_14px_32px_rgba(32,33,36,0.08)]">
      <div className="aspect-[4/3] w-full overflow-hidden bg-akb-surface">
        {item.imageUrl && !imgError ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
        ) : (
          <CategoryIllustration
            variant={item.illustrationKey ?? 'kitchen-lifestyle'}
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[17px] font-semibold text-akb-text transition-colors duration-150 group-hover:text-akb-blue">
          {item.title}
        </h3>
        <p className="mt-2 font-body text-[14.5px] leading-[1.62] text-akb-muted">
          {item.description}
        </p>

        <a
          href={item.href}
          onClick={handleClick}
          className="mt-auto inline-flex items-center gap-1.5 pt-5 font-display text-[13.5px] font-semibold text-akb-blue transition-colors duration-150 hover:text-akb-blue-hover"
        >
          <span>Explore Products</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}

export function ProductCategories({
  content,
  onNavigate,
}: ProductCategoriesProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="about-categories-heading"
      className="reveal-section w-full bg-akb-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[640px] text-center">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            {content.eyebrow}
          </span>
          <h2
            id="about-categories-heading"
            className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold leading-tight text-akb-text"
          >
            {content.heading}
          </h2>
          <p className="mt-2.5 font-body text-[15.5px] leading-[1.62] text-akb-muted">
            {content.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {content.items.map((item) => (
            <AboutCategoryItemCard
              key={item.id}
              item={item}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
