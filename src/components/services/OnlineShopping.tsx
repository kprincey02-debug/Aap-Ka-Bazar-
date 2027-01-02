import { useState, type MouseEvent } from 'react';
import { ArrowRight, Smartphone } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { ServicesPageContent } from '../../services/servicesPageService';

export interface OnlineShoppingProps {
  content: ServicesPageContent['onlineShopping'];
  onNavigate?: (href: string) => void;
}

export function OnlineShopping({ content, onNavigate }: OnlineShoppingProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [imgError, setImgError] = useState(false);

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="online-shopping-heading"
      className="reveal-section w-full bg-akb-white py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative order-2 lg:order-1">
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 h-24 w-24 rounded-[16px] bg-akb-yellow"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-akb-border bg-akb-surface shadow-[0_14px_38px_rgba(32,33,36,0.08)]">
            {imgError ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-akb-surface p-8 text-center">
                <Smartphone className="h-9 w-9 text-akb-blue" aria-hidden="true" />
                <span className="font-display text-[15px] font-medium text-akb-muted">
                  Online Grocery Shopping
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
            id="online-shopping-heading"
            className="mt-2.5 text-balance font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold leading-[1.18] text-akb-text"
          >
            {content.heading}
          </h2>
          <p className="mt-3 max-w-[52ch] font-body text-[15.5px] leading-[1.68] text-akb-muted">
            {content.description}
          </p>

          <ol className="mt-7 w-full space-y-4">
            {content.features.map((feature) => (
              <li
                key={feature.number}
                className="flex items-start gap-4 border-b border-akb-border pb-4 last:border-b-0 last:pb-0"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-akb-yellow font-display text-[12.5px] font-bold text-akb-blue tabular-nums">
                  {feature.number}
                </span>
                <div>
                  <h3 className="font-display text-[14.5px] font-semibold text-akb-text">
                    {feature.title}
                  </h3>
                  <p className="mt-0.5 font-body text-[13.5px] leading-[1.55] text-akb-muted">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <a
            href={content.ctaHref}
            onClick={(event) => handleLink(event, content.ctaHref)}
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
