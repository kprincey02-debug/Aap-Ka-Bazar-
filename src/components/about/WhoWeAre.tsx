import { useState } from 'react';
import { ArrowRight, Check, Store } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { AboutPageContent } from '../../services/aboutService';

export interface WhoWeAreProps {
  content: AboutPageContent['whoWeAre'];
}

export function WhoWeAre({ content }: WhoWeAreProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [imgError, setImgError] = useState(false);

  const handleDiscoverClick = () => {
    document.getElementById('our-journey')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="who-we-are-heading"
      className="reveal-section w-full border-t border-akb-border bg-akb-white py-16 md:py-24"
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
                <Store className="h-9 w-9 text-akb-blue" aria-hidden="true" />
                <span className="font-display text-[15px] font-medium text-akb-muted">
                  Aap Ka Bazar Retail Interior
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
            id="who-we-are-heading"
            className="mt-2.5 text-balance font-display text-[clamp(1.7rem,2.8vw,2.35rem)] font-bold leading-[1.18] text-akb-text"
          >
            {content.heading}
          </h2>

          <div className="mt-5 space-y-4 font-body text-[15.5px] leading-[1.72] text-akb-muted">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-7 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {content.highlights.map((highlight) => (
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

          <button
            type="button"
            onClick={handleDiscoverClick}
            className="mt-8 inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white transition-colors duration-150 hover:bg-akb-blue-hover whitespace-nowrap"
          >
            <span>{content.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
