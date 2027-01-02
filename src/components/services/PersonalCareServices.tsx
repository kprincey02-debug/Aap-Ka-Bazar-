import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Baby,
  Brush,
  Droplets,
  Scissors,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { ServicesPageContent } from '../../services/servicesPageService';

export interface PersonalCareServicesProps {
  content: ServicesPageContent['personalCare'];
  onNavigate?: (href: string) => void;
}

function CareIcon({ iconKey }: { iconKey?: string }) {
  switch (iconKey) {
    case 'droplets':
      return <Droplets className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'brush':
      return <Brush className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'baby':
      return <Baby className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    default:
      return <Sparkles className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function PersonalCareServices({
  content,
  onNavigate,
}: PersonalCareServicesProps) {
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
      id="personal-care-services"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="personal-care-heading"
      className="reveal-section w-full scroll-mt-16 bg-akb-white py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="flex flex-col items-start">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            {content.eyebrow}
          </span>

          <h2
            id="personal-care-heading"
            className="mt-2.5 text-balance font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold leading-[1.18] text-akb-text"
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
                onClick={(event) => handleLink(event, item.href)}
                className="group flex items-start gap-3 rounded-[14px] border border-akb-border bg-akb-surface p-4 transition-[border-color,background-color,box-shadow] duration-150 hover:border-akb-blue/35 hover:bg-akb-white hover:shadow-[0_6px_18px_rgba(32,33,36,0.05)]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-akb-yellow text-akb-blue">
                  <CareIcon iconKey={item.iconKey} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[14px] font-semibold text-akb-text group-hover:text-akb-blue">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-0.5 font-body text-[12.5px] leading-snug text-akb-muted">
                      {item.description}
                    </p>
                  )}
                </div>
              </a>
            ))}
          </div>

          <a
            href={content.ctaHref}
            onClick={(event) => handleLink(event, content.ctaHref)}
            className="mt-8 inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white transition-colors duration-150 hover:bg-akb-blue-hover whitespace-nowrap"
          >
            <span>{content.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -right-2 -bottom-2 left-4 top-4 rounded-[20px] bg-akb-yellow/60 sm:-right-3 sm:-bottom-3"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-akb-border bg-akb-surface shadow-[0_14px_38px_rgba(32,33,36,0.08)]">
            {imgError ? (
              <div className="flex h-full w-full items-center justify-center bg-akb-surface p-8 text-center">
                <span className="font-display text-[15px] font-medium text-akb-muted">
                  Personal Care &amp; Beauty Essentials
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
      </div>
    </section>
  );
}
