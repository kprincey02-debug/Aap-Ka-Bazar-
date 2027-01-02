import { useState, type MouseEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import { STORE_ASSETS } from '../../services/productService';

export interface AboutPreviewProps {
  onNavigate?: (href: string) => void;
}

const KEY_HIGHLIGHTS = [
  'Established in 2005',
  'Online Shopping Since 2021',
  'Wide Product Selection',
  'Multiple National and Imported Brands',
];

export function AboutPreview({ onNavigate }: AboutPreviewProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [imgError, setImgError] = useState(false);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('/about');
    }
  };

  return (
    <section
      id="about"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="about-heading"
      className="reveal-section w-full bg-akb-white py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 h-28 w-28 rounded-[16px] bg-akb-yellow"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-akb-border bg-akb-surface shadow-[0_14px_38px_rgba(32,33,36,0.08)]">
            {imgError ? (
              <div className="flex h-full w-full items-center justify-center bg-akb-surface p-8 text-center">
                <span className="font-display text-[15px] font-medium text-akb-muted">
                  Aap Ka Bazar Supermarket Interior
                </span>
              </div>
            ) : (
              <img
                src={STORE_ASSETS.supermarketInterior}
                alt="Bright modern supermarket interior aisle with neatly stocked shelves at Aap Ka Bazar"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
              />
            )}
          </div>
        </div>

        <div className="flex flex-col items-start">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            ABOUT OUR BRAND
          </span>

          <h2
            id="about-heading"
            className="mt-2.5 text-balance font-display text-[clamp(1.7rem,2.8vw,2.35rem)] font-bold leading-[1.18] text-akb-text"
          >
            Your Trusted Destination for Everyday Shopping.
          </h2>

          <div className="mt-5 space-y-4 font-body text-[15.5px] leading-[1.7] text-akb-muted">
            <p>
              Aap Ka Bazar started its journey in 2005 with a vision to make
              everyday shopping convenient and accessible.
            </p>
            <p>
              Over the years, the brand has continued to serve everyday shopping
              needs with a wide selection of grocery products, household
              essentials and products from multiple national and imported brands.
            </p>
            <p>
              Since 2021, Aap Ka Bazar has also expanded into online grocery
              shopping, making it easier for customers to explore and shop for
              their everyday requirements.
            </p>
          </div>

          <ul className="mt-7 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {KEY_HIGHLIGHTS.map((highlight) => (
              <li
                key={highlight}
                className="flex items-center gap-2.5 font-display text-[13.5px] font-medium text-akb-text"
              >
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-akb-yellow text-akb-blue">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <a
            href="/about"
            onClick={handleClick}
            className="mt-8 inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white transition-colors duration-150 hover:bg-akb-blue-hover whitespace-nowrap"
          >
            <span>DISCOVER OUR STORY</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
