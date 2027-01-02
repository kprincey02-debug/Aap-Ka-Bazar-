import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Droplet,
  Flame,
  Package,
  Snowflake,
  Sun,
  Wheat,
} from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { ServicesPageContent } from '../../services/servicesPageService';

export interface GroceryServicesProps {
  content: ServicesPageContent['groceryServices'];
  onNavigate?: (href: string) => void;
}

function GroceryIcon({ iconKey }: { iconKey?: string }) {
  switch (iconKey) {
    case 'wheat':
      return <Wheat className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'flame':
      return <Flame className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'droplet':
      return <Droplet className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'sun':
      return <Sun className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'snowflake':
      return <Snowflake className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    default:
      return <Package className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function GroceryServices({
  content,
  onNavigate,
}: GroceryServicesProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [imgError, setImgError] = useState(false);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      id="grocery-services"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="grocery-services-heading"
      className="reveal-section w-full scroll-mt-16 bg-akb-white py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative order-2 lg:order-1">
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 h-24 w-24 rounded-[16px] bg-akb-yellow"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-akb-border bg-akb-surface shadow-[0_14px_38px_rgba(32,33,36,0.08)]">
            {imgError ? (
              <div className="flex h-full w-full items-center justify-center bg-akb-surface p-8 text-center">
                <span className="font-display text-[15px] font-medium text-akb-muted">
                  Everyday Grocery &amp; Kitchen Essentials
                </span>
              </div>
            ) : (
              <img
                src={content.imageUrl}
                alt={content.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
              />
            )}
          </div>
        </div>

        <div className="order-1 flex flex-col items-start lg:order-2">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            {content.eyebrow}
          </span>

          <h2
            id="grocery-services-heading"
            className="mt-2.5 text-balance font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold leading-[1.18] text-akb-blue"
          >
            {content.heading}
          </h2>

          <p className="mt-3 max-w-[52ch] font-body text-[15.5px] leading-[1.68] text-akb-muted">
            {content.description}
          </p>

          <div className="mt-7 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {content.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => handleClick(event, item.href)}
                className="group flex items-start gap-3 rounded-[14px] border border-akb-border bg-akb-surface p-3.5 transition-[border-color,background-color,box-shadow] duration-150 hover:border-akb-blue/35 hover:bg-akb-white hover:shadow-[0_6px_18px_rgba(32,33,36,0.05)]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-akb-yellow text-akb-blue">
                  <GroceryIcon iconKey={item.iconKey} />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-[14px] font-semibold text-akb-text group-hover:text-akb-blue">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-0.5 line-clamp-2 font-body text-[12.5px] leading-snug text-akb-muted">
                      {item.description}
                    </p>
                  )}
                </div>
              </a>
            ))}
          </div>

          <a
            href={content.ctaHref}
            onClick={(event) => handleClick(event, content.ctaHref)}
            className="mt-8 inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white transition-colors duration-150 hover:bg-akb-blue-hover whitespace-nowrap"
          >
            <span>{content.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
