import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Flame,
  Gift,
  Home,
  PawPrint,
  PenTool,
  SprayCan,
  Utensils,
} from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { ServicesPageContent } from '../../services/servicesPageService';

export interface HomeEssentialsProps {
  content: ServicesPageContent['homeEssentials'];
  onNavigate?: (href: string) => void;
}

function HomeIcon({ iconKey }: { iconKey?: string }) {
  switch (iconKey) {
    case 'spray':
      return <SprayCan className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'home':
      return <Home className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'flame':
      return <Flame className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'pen':
      return <PenTool className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'paw':
      return <PawPrint className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    case 'gift':
      return <Gift className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
    default:
      return <Home className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function HomeEssentials({ content, onNavigate }: HomeEssentialsProps) {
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
      id="home-essentials-services"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="home-essentials-heading"
      className="reveal-section w-full scroll-mt-16 bg-akb-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-akb-border bg-akb-white shadow-[0_14px_38px_rgba(32,33,36,0.08)]">
              {imgError ? (
                <div className="flex h-full w-full items-center justify-center bg-akb-white p-8 text-center">
                  <span className="font-display text-[15px] font-medium text-akb-muted">
                    Household &amp; Kitchen Essentials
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

          <div className="lg:col-span-7">
            <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
              {content.eyebrow}
            </span>
            <h2
              id="home-essentials-heading"
              className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold leading-tight text-akb-text"
            >
              {content.heading}
            </h2>
            <p className="mt-2.5 max-w-[56ch] font-body text-[15.5px] leading-[1.64] text-akb-muted">
              {content.description}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {content.items.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => handleLink(event, item.href)}
                  className="group flex flex-col rounded-[14px] border border-akb-border bg-akb-white p-4 transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-akb-blue/35 hover:shadow-[0_10px_24px_rgba(32,33,36,0.06)]"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-akb-yellow text-akb-blue">
                    <HomeIcon iconKey={item.iconKey} />
                  </span>
                  <h3 className="mt-3 font-display text-[14px] font-semibold leading-snug text-akb-text group-hover:text-akb-blue">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-1 font-body text-[12.5px] leading-[1.5] text-akb-muted">
                      {item.description}
                    </p>
                  )}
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
        </div>
      </div>
    </section>
  );
}
