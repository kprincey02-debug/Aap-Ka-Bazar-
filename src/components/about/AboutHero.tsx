import { useState, type MouseEvent } from 'react';
import { ArrowRight, ChevronRight, Store } from 'lucide-react';
import type { AboutPageContent } from '../../services/aboutService';

export interface AboutHeroProps {
  content: AboutPageContent['hero'];
  onNavigate?: (href: string) => void;
  onExploreJourney?: () => void;
}

export function AboutHero({
  content,
  onNavigate,
  onExploreJourney,
}: AboutHeroProps) {
  const [imgError, setImgError] = useState(false);

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  const handleJourneyClick = () => {
    if (onExploreJourney) {
      onExploreJourney();
      return;
    }
    document.getElementById('our-journey')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative w-full overflow-x-clip bg-akb-white"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 pt-6 pb-14 sm:px-6 md:pt-10 md:pb-18 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-16">
        <div className="flex flex-col items-start">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-1.5 font-body text-[13.5px] text-akb-muted">
              <li>
                <a
                  href="/"
                  onClick={(event) => handleLink(event, '/')}
                  className="transition-colors duration-150 hover:text-akb-blue"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-akb-muted" />
              </li>
              <li aria-current="page" className="font-medium text-akb-text">
                About Us
              </li>
            </ol>
          </nav>

          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            {content.eyebrow}
          </span>

          <h1
            id="about-hero-heading"
            className="mt-2.5 text-balance font-display text-[clamp(2.15rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.02em] text-akb-text"
          >
            {content.heading}
          </h1>

          <p className="mt-3 font-display text-[clamp(1.1rem,1.8vw,1.35rem)] font-semibold leading-snug text-akb-blue">
            {content.subheading}
          </p>

          <p className="mt-4 max-w-[50ch] font-body text-[16px] font-normal leading-[1.68] text-akb-muted md:text-[17px]">
            {content.description}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={handleJourneyClick}
              className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[8px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white shadow-[0_6px_18px_rgba(52,56,184,0.22)] transition-[background-color,box-shadow,transform] duration-150 hover:bg-akb-blue-hover active:scale-[0.99] whitespace-nowrap"
            >
              <span>{content.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href={content.secondaryCtaHref}
              onClick={(event) => handleLink(event, content.secondaryCtaHref)}
              className="inline-flex h-[48px] items-center justify-center rounded-[8px] border border-akb-border bg-akb-white px-6 font-display text-[14px] font-semibold text-akb-text transition-[border-color,color,background-color] duration-150 hover:border-akb-blue hover:bg-akb-surface hover:text-akb-blue whitespace-nowrap"
            >
              {content.secondaryCtaLabel}
            </a>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -right-2 -bottom-2 left-4 top-4 rounded-[20px] bg-akb-yellow/80 sm:-right-3 sm:-bottom-3"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-akb-border bg-akb-surface shadow-[0_14px_40px_rgba(32,33,36,0.08)]">
            {imgError ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-akb-surface p-8 text-center">
                <Store className="h-10 w-10 text-akb-blue" aria-hidden="true" />
                <span className="font-display text-[15px] font-medium text-akb-text">
                  Aap Ka Bazar Supermarket
                </span>
              </div>
            ) : (
              <img
                src={content.imageUrl}
                alt={content.imageAlt}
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
