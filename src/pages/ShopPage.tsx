import { useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { FeaturedProducts } from '../components/homepage';
import { useProducts } from '../hooks/useProducts';
import type { ProductItem } from '../types/store';

export interface ShopPageProps {
  searchQuery?: string;
  onClearSearch?: () => void;
  onNavigate?: (href: string) => void;
  getItemQuantity: (productId: string) => number;
  onAddToCart: (product: ProductItem) => void;
  onDecrementCart: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  onToggleWishlist: (productId: string) => void;
}

const SHOP_SEO_TITLE = 'Shop Online | Aap Ka Bazar';
const SHOP_SEO_DESCRIPTION =
  'Browse groceries, staples, dry fruits, spices, snacks and everyday essentials online at Aap Ka Bazar.';

export function ShopPage({
  searchQuery = '',
  onClearSearch,
  onNavigate,
  getItemQuantity,
  onAddToCart,
  onDecrementCart,
  isWishlisted,
  onToggleWishlist,
}: ShopPageProps) {
  const { products, isDemoData, loading, error } = useProducts();

  useEffect(() => {
    document.title = SHOP_SEO_TITLE;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', SHOP_SEO_DESCRIPTION);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', SHOP_SEO_TITLE);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', SHOP_SEO_DESCRIPTION);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute('content', SHOP_SEO_TITLE);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', SHOP_SEO_DESCRIPTION);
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
                Shop
              </li>
            </ol>
          </nav>

          <p className="inline-flex items-center gap-2 font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
            <span
              aria-hidden="true"
              className="inline-block h-[3px] w-7 rounded-full bg-akb-yellow"
            />
            Online Store
          </p>
          <h1 className="mt-3 font-display text-[34px] leading-[1.15] font-bold text-akb-blue sm:text-[44px]">
            Shop Products
          </h1>
          <p className="mt-3 max-w-[580px] font-body text-[15.5px] leading-[1.7] text-akb-muted">
            Discover everyday groceries, household essentials and pantry picks
            from Aap Ka Bazar.
          </p>
        </div>
      </section>

      <FeaturedProducts
        products={products}
        isDemoData={isDemoData}
        loading={loading}
        error={error}
        searchQuery={searchQuery}
        onClearSearch={onClearSearch}
        getItemQuantity={getItemQuantity}
        onAddToCart={onAddToCart}
        onDecrementCart={onDecrementCart}
        isWishlisted={isWishlisted}
        onToggleWishlist={onToggleWishlist}
        onNavigate={onNavigate}
      />
    </main>
  );
}
