import type {
  GalleryCategory,
  GalleryCategorySlug,
} from '../../services/galleryService';

export interface GalleryFiltersProps {
  categories: GalleryCategory[];
  counts: Record<string, number>;
  activeCategory: GalleryCategorySlug;
  onSelectCategory: (slug: GalleryCategorySlug) => void;
}

export function GalleryFilters({
  categories,
  counts,
  activeCategory,
  onSelectCategory,
}: GalleryFiltersProps) {
  return (
    <section
      id="gallery-collections"
      aria-labelledby="gallery-filters-heading"
      className="scroll-mt-24 border-y border-akb-border bg-akb-surface/90 py-6"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <h2
          id="gallery-filters-heading"
          className="mb-4 text-center font-display text-[14px] font-semibold tracking-[0.06em] text-akb-text uppercase sm:text-[15px]"
        >
          Discover Our Collections
        </h2>
        <div
          role="tablist"
          aria-label="Filter gallery images by category"
          className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-0.5 lg:flex-wrap lg:justify-center lg:overflow-visible"
        >
          {categories.map((category, index) => {
            const isActive = activeCategory === category.slug;
            const count = counts[category.slug] ?? 0;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelectCategory(category.slug)}
                onKeyDown={(event) => {
                  const total = categories.length;
                  let nextIndex: number | null = null;
                  if (event.key === 'ArrowRight') {
                    nextIndex = (index + 1) % total;
                  } else if (event.key === 'ArrowLeft') {
                    nextIndex = (index - 1 + total) % total;
                  } else if (event.key === 'Home') {
                    nextIndex = 0;
                  } else if (event.key === 'End') {
                    nextIndex = total - 1;
                  }
                  if (nextIndex !== null) {
                    event.preventDefault();
                    const nextCategory = categories[nextIndex];
                    if (nextCategory) {
                      onSelectCategory(nextCategory.slug);
                    }
                    const tabButtons =
                      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                        '[role="tab"]',
                      );
                    tabButtons?.[nextIndex]?.focus();
                  }
                }}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[10px] border px-4 py-2.5 font-display text-[13.5px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-blue ${
                  isActive
                    ? 'border-akb-blue bg-akb-blue text-akb-white shadow-[0_6px_18px_rgba(52,56,184,0.22)]'
                    : 'border-akb-border bg-akb-white text-akb-text hover:border-akb-blue/50 hover:text-akb-blue'
                }`}
              >
                <span>{category.name}</span>
                <span
                  className={`inline-flex min-w-[22px] items-center justify-center rounded-md px-1.5 py-0.5 text-[11.5px] font-semibold ${
                    isActive
                      ? 'bg-akb-yellow text-akb-text'
                      : 'bg-akb-surface text-akb-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
