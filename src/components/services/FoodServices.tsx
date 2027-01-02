import { useState, type MouseEvent } from 'react';
import { ArrowRight, Coffee, Cookie, Nut } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type {
  ServiceCategoryEntry,
  ServicesPageContent,
} from '../../services/servicesPageService';

export interface FoodServicesProps {
  content: ServicesPageContent['foodServices'];
  onNavigate?: (href: string) => void;
}

function FoodVisual({ item }: { item: ServiceCategoryEntry }) {
  const [imgError, setImgError] = useState(false);

  if (item.imageUrl && !imgError) {
    return (
      <img
        src={item.imageUrl}
        alt={item.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
      />
    );
  }

  const labelColor = '#3438B8';
  const Icon =
    item.iconKey === 'beverages'
      ? Coffee
      : item.iconKey === 'dates'
        ? Cookie
        : Nut;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4F5FA] p-5">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-akb-yellow/80 shadow-[0_6px_16px_rgba(32,33,36,0.06)] transition-transform duration-300 group-hover:scale-[1.06]">
        <Icon
          className="h-8 w-8"
          color={labelColor}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function FoodServices({ content, onNavigate }: FoodServicesProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      id="food-services"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="food-services-heading"
      className="reveal-section w-full scroll-mt-16 bg-akb-surface py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
              {content.eyebrow}
            </span>
            <h2
              id="food-services-heading"
              className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-akb-text"
            >
              {content.heading}
            </h2>
            <p className="mt-2 max-w-[58ch] font-body text-[15.5px] leading-[1.6] text-akb-muted">
              {content.description}
            </p>
          </div>

          <a
            href={content.ctaHref}
            onClick={(event) => handleLink(event, content.ctaHref)}
            className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 rounded-[8px] border border-akb-blue bg-akb-white px-5 font-display text-[13.5px] font-semibold text-akb-blue transition-colors duration-150 hover:bg-akb-blue hover:text-akb-white whitespace-nowrap"
          >
            <span>{content.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {content.items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-[16px] border border-akb-border bg-akb-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-akb-blue/35 hover:shadow-[0_12px_28px_rgba(32,33,36,0.07)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-akb-surface">
                <FoodVisual item={item} />
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-[15px] font-semibold text-akb-text group-hover:text-akb-blue">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-1.5 font-body text-[13px] leading-[1.55] text-akb-muted">
                    {item.description}
                  </p>
                )}

                <a
                  href={item.href}
                  onClick={(event) => handleLink(event, item.href)}
                  className="mt-auto inline-flex items-center gap-1 pt-3 font-display text-[12.5px] font-semibold text-akb-blue hover:text-akb-blue-hover"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
