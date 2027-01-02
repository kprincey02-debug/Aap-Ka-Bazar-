import { useReveal } from '../../hooks/useReveal';
import { GALLERY_PAGE_INTRO } from '../../services/galleryService';

export function GalleryIntroduction() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="gallery-intro-heading"
      className="reveal-section bg-akb-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
              {GALLERY_PAGE_INTRO.introEyebrow}
            </p>
            <h2
              id="gallery-intro-heading"
              className="mt-3 font-display text-[30px] leading-[1.18] font-bold tracking-[-0.015em] text-akb-text sm:text-[36px]"
            >
              {GALLERY_PAGE_INTRO.introHeading}
            </h2>
            <div
              aria-hidden="true"
              className="mt-4 h-1 w-14 rounded-full bg-akb-yellow"
            />
            <p className="mt-5 font-body text-[15.5px] leading-[1.75] text-akb-muted">
              {GALLERY_PAGE_INTRO.introBody}
            </p>
            <p className="mt-4 font-body text-[14.5px] leading-[1.7] text-akb-muted">
              Select any category below to filter the collection, or click any
              photograph to open a closer view with keyboard and touch
              navigation.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[22px] border border-akb-border bg-akb-surface shadow-[0_14px_40px_rgba(32,33,36,0.07)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={GALLERY_PAGE_INTRO.introImage}
                  alt={GALLERY_PAGE_INTRO.introAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
