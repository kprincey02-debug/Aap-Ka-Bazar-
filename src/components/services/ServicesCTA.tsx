import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { ServicesPageContent } from '../../services/servicesPageService';

export interface ServicesCTAProps {
  content: ServicesPageContent['finalCTA'];
  onNavigate?: (href: string) => void;
}

export function ServicesCTA({ content, onNavigate }: ServicesCTAProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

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
      aria-labelledby="services-cta-heading"
      className="reveal-section relative w-full overflow-hidden bg-akb-blue py-16 md:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-akb-yellow/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full border-[18px] border-akb-yellow/20"
      />

      <div className="relative mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-[650px]">
          <h2
            id="services-cta-heading"
            className="text-balance font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.16] text-akb-white"
          >
            {content.heading}
          </h2>
          <p className="mt-3 font-body text-[16px] leading-[1.65] text-akb-white/90">
            {content.description}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <a
            href={content.primaryHref}
            onClick={(event) => handleLink(event, content.primaryHref)}
            className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-akb-yellow px-7 font-display text-[14px] font-semibold text-akb-text shadow-[0_6px_18px_rgba(0,0,0,0.16)] transition-[transform,opacity] duration-150 hover:opacity-95 active:scale-[0.99] whitespace-nowrap"
          >
            <span>{content.primaryLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href={content.secondaryHref}
            onClick={(event) => handleLink(event, content.secondaryHref)}
            className="inline-flex h-[48px] shrink-0 items-center justify-center rounded-[8px] border border-akb-white/40 bg-transparent px-7 font-display text-[14px] font-semibold text-akb-white transition-colors duration-150 hover:border-akb-white hover:bg-white/10 whitespace-nowrap"
          >
            {content.secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
