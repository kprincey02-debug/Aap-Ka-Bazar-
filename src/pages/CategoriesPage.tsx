import { useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { CategoriesSection } from '../components/homepage';
import { useCategories } from '../hooks/useCategories';

export interface CategoriesPageProps {
  onNavigate?: (href: string) => void;
}

const CATEGORIES_SEO_TITLE = 'Categories | Aap Ka Bazar';
const CATEGORIES_SEO_DESCRIPTION =
  'Browse everyday grocery, dry fruits, spices, snacks, beverages, personal care and household categories at Aap Ka Bazar.';

export function CategoriesPage({ onNavigate }: CategoriesPageProps) {
  const { categories, loading } = useCategories();

  useEffect(() => {
    document.title = CATEGORIES_SEO_TITLE;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', CATEGORIES_SEO_DESCRIPTION);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', CATEGORIES_SEO_TITLE);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', CATEGORIES_SEO_DESCRIPTION);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute('content', CATEGORIES_SEO_TITLE);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', CATEGORIES_SEO_DESCRIPTION);
  }, []);

  return (
    <main className="w-full overflow-x-clip bg-akb-white">
      <section className="border-b border-akb-border bg-akb-surface py-10 sm:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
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
                  className="transition-colors hover:text-akb-blue"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-akb-blue">
                Categories
              </li>
            </ol>
          </nav>

          <p className="inline-flex items-center gap-2 font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
            <span
              aria-hidden="true"
              className="inline-block h-[3px] w-7 rounded-full bg-akb-yellow"
            />
            Browse Aisles
          </p>
          <h1 className="mt-3 font-display text-[34px] leading-[1.15] font-bold text-akb-blue sm:text-[44px]">
            Our Categories
          </h1>
          <p className="mt-3 max-w-[580px] font-body text-[15.5px] leading-[1.7] text-akb-muted">
            Explore everyday groceries, kitchen staples, dry fruits, personal
            care and home essentials organized by category.
          </p>
        </div>
      </section>

      <CategoriesSection
        categories={categories}
        loading={loading}
        onNavigate={onNavigate}
      />
    </main>
  );
}
