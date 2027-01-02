import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Heart,
  Home,
  Package,
  ShoppingBasket,
} from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type {
  ServiceOverviewItem,
  ServicesPageContent,
} from '../../services/servicesPageService';

export interface ServicesOverviewProps {
  content: ServicesPageContent['serviceOverview'];
  onNavigate?: (href: string) => void;
}

function OverviewIcon({ type }: { type: ServiceOverviewItem['icon'] }) {
  switch (type) {
    case 'basket':
      return <ShoppingBasket className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'package':
      return <Package className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'heart':
      return <Heart className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'home':
      return <Home className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
  }
}

function OverviewCard({
  item,
  onNavigate,
}: {
  item: ServiceOverviewItem;
  onNavigate?: (href: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (item.href.startsWith('#')) {
      event.preventDefault();
      document.getElementById(item.href.slice(1))?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      return;
    }
    if (onNavigate) {
      event.preventDefault();
      onNavigate(item.href);
    }
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-[18px] border border-akb-border bg-akb-white shadow-[0_6px_22px_rgba(32,33,36,0.04)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-akb-blue/35 hover:shadow-[0_14px_30px_rgba(32,33,36,0.08)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-akb-surface">
        {imgError ? (
          <div className="flex h-full w-full items-center justify-center bg-akb-surface text-akb-blue">
            <OverviewIcon type={item.icon} />
          </div>
        ) : (
          <img
            src={item.imageUrl}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-akb-yellow text-akb-blue">
          <OverviewIcon type={item.icon} />
        </div>

        <h3 className="mt-4 font-display text-[16.5px] font-semibold text-akb-text transition-colors duration-150 group-hover:text-akb-blue">
          {item.title}
        </h3>

        <p className="mt-2 font-body text-[14px] leading-[1.6] text-akb-muted">
          {item.description}
        </p>

        <a
          href={item.href}
          onClick={handleClick}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 font-display text-[13.5px] font-semibold text-akb-blue transition-colors duration-150 hover:text-akb-blue-hover"
        >
          <span>Explore</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}

export function ServicesOverview({
  content,
  onNavigate,
}: ServicesOverviewProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  const items = content.items
    .filter((item) => item.visible)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section
      id="services-overview"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="services-overview-heading"
      className="reveal-section w-full scroll-mt-16 border-t border-akb-border bg-akb-surface py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[660px] text-center">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            {content.eyebrow}
          </span>
          <h2
            id="services-overview-heading"
            className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold leading-tight text-akb-text"
          >
            {content.heading}
          </h2>
          <p className="mt-2.5 font-body text-[15.5px] leading-[1.64] text-akb-muted">
            {content.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <OverviewCard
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
