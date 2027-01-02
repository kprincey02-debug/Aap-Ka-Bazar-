import { ArrowDown, ChevronRight } from 'lucide-react';
import { GALLERY_PAGE_INTRO } from '../../services/galleryService';

export interface GalleryHeroProps {
  onNavigate?: (href: string) => void;
  hasPreviewMedia?: boolean;
}

export function GalleryHero({ onNavigate, hasPreviewMedia }: GalleryHeroProps) {
  const handleExploreClick = () => {
    const target = document.getElementById('gallery-collections');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      aria-labelledby="gallery-hero-heading"
      className="relative overflow-hidden border-b border-akb-border bg-akb-surface"
    >
      {/* Subtle brand yellow & royal blue architectural accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-[360px] w-[360px] rounded-full bg-akb-yellow/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-[-4%] h-[280px] w-[280px] rounded-full bg-akb-blue/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-1.5 font-display text-[13px] font-medium text-akb-muted">
            <li>
              <a
                href="/"
                onClick={(event) => {
                  if (onNavigate) {
                    event.preventDefault();
                    onNavigate('/');
                  }
                }}
                className="transition-colors hover:text-akb-blue focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-blue"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true" className="text-akb-muted/70">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-akb-blue">
              {GALLERY_PAGE_INTRO.breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text Column */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-[3px] w-7 rounded-full bg-akb-yellow"
              />
              {GALLERY_PAGE_INTRO.eyebrow}
            </p>
            <h1
              id="gallery-hero-heading"
              className="mt-4 font-display text-[36px] leading-[1.12] font-bold tracking-[-0.02em] text-akb-blue sm:text-[46px] lg:text-[52px]"
            >
              {GALLERY_PAGE_INTRO.heading}
            </h1>
            <p className="mt-3 font-display text-[19px] font-semibold text-akb-text sm:text-[22px]">
              {GALLERY_PAGE_INTRO.subheading}
            </p>
            <p className="mt-4 max-w-[540px] font-body text-[15.5px] leading-[1.7] text-akb-muted sm:text-[16.5px]">
              {GALLERY_PAGE_INTRO.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExploreClick}
                className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white shadow-[0_8px_20px_rgba(52,56,184,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-akb-blue-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-blue"
              >
                Explore Gallery
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {hasPreviewMedia && (
              <p className="mt-5 max-w-[540px] border-l-[3px] border-akb-yellow pl-3.5 font-body text-[13px] leading-[1.55] text-akb-muted">
                Illustrative preview visuals are displayed below until genuine
                business-uploaded store photographs are connected via Firebase.
              </p>
            )}
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 h-full w-full rounded-[22px] bg-akb-yellow/80 sm:-right-4 sm:-bottom-4"
              />
              <div className="relative overflow-hidden rounded-[20px] border border-akb-border bg-akb-white shadow-[0_18px_48px_rgba(32,33,36,0.1)]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={GALLERY_PAGE_INTRO.heroImage}
                    alt={GALLERY_PAGE_INTRO.heroAlt}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/50 via-white/10 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
