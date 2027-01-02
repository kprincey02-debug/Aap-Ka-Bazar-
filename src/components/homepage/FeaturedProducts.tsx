import { useState, type MouseEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Heart,
  Minus,
  PackageOpen,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { ProductItem } from '../../types/store';

export interface FeaturedProductsProps {
  products: ProductItem[];
  isDemoData: boolean;
  loading: boolean;
  error: string | null;
  searchQuery?: string;
  onClearSearch?: () => void;
  getItemQuantity: (productId: string) => number;
  onAddToCart: (product: ProductItem) => void;
  onDecrementCart: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  onToggleWishlist: (productId: string) => void;
  onNavigate?: (href: string) => void;
}

function ProductCard({
  product,
  quantity,
  wishlisted,
  onAddToCart,
  onDecrementCart,
  onToggleWishlist,
}: {
  product: ProductItem;
  quantity: number;
  wishlisted: boolean;
  onAddToCart: (product: ProductItem) => void;
  onDecrementCart: (productId: string) => void;
  onToggleWishlist: (productId: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  const hasDiscount =
    Boolean(product.discountEnabled) &&
    typeof product.originalPrice === 'number' &&
    product.originalPrice > product.sellingPrice;

  const discountPct = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.sellingPrice) /
          product.originalPrice!) *
          100,
      )
    : 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-[16px] border border-akb-border bg-akb-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-akb-blue/30 hover:shadow-[0_12px_28px_rgba(32,33,36,0.07)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-akb-surface">
        {imgError ? (
          <div className="flex h-full w-full items-center justify-center bg-akb-surface p-4">
            <ShoppingBag className="h-8 w-8 text-akb-muted" aria-hidden="true" />
          </div>
        ) : (
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
        )}

        <button
          type="button"
          onClick={() => onToggleWishlist(product.productId)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className={`absolute top-2.5 right-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-akb-border bg-akb-white/95 shadow-[0_2px_8px_rgba(32,33,36,0.08)] transition-colors duration-150 ${
            wishlisted
              ? 'text-akb-blue border-akb-blue/40'
              : 'text-akb-text hover:text-akb-blue'
          }`}
        >
          <Heart
            className="h-[18px] w-[18px]"
            fill={wishlisted ? 'currentColor' : 'none'}
            strokeWidth={1.85}
            aria-hidden="true"
          />
        </button>

        {hasDiscount && (
          <span className="absolute top-2.5 left-2.5 rounded-[6px] bg-akb-yellow px-2 py-0.5 font-display text-[11px] font-semibold text-akb-text">
            {discountPct}% off
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-1.5 font-body text-[12px] text-akb-muted">
          <span className="truncate">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span className="shrink-0 tabular-nums">{product.weight}</span>
        </div>

        <h3 className="mt-1.5 line-clamp-2 min-h-[2.6em] font-display text-[15px] font-semibold leading-[1.3] text-akb-text">
          {product.name}
        </h3>

        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <span className="font-display text-[16.5px] font-bold text-akb-text tabular-nums">
            ₹{product.sellingPrice.toLocaleString('en-IN')}
          </span>
          {hasDiscount && (
            <span className="font-body text-[13px] text-akb-muted line-through tabular-nums">
              ₹{product.originalPrice!.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        <div className="mt-3.5">
          {quantity > 0 ? (
            <div className="flex h-[40px] w-full items-center justify-between rounded-[8px] border border-akb-blue bg-akb-surface px-1">
              <button
                type="button"
                onClick={() => onDecrementCart(product.productId)}
                aria-label={`Decrease quantity of ${product.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-akb-blue transition-colors duration-150 hover:bg-akb-white"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-display text-[14px] font-semibold text-akb-blue tabular-nums">
                {quantity} in cart
              </span>
              <button
                type="button"
                onClick={() => onAddToCart(product)}
                aria-label={`Increase quantity of ${product.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-akb-blue transition-colors duration-150 hover:bg-akb-white"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="inline-flex h-[40px] w-full items-center justify-center gap-2 rounded-[8px] bg-akb-blue px-4 font-display text-[13.5px] font-semibold text-akb-white transition-colors duration-150 hover:bg-akb-blue-hover active:scale-[0.99] whitespace-nowrap"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function FeaturedProducts({
  products,
  isDemoData,
  loading,
  error,
  searchQuery = '',
  onClearSearch,
  getItemQuantity,
  onAddToCart,
  onDecrementCart,
  isWishlisted,
  onToggleWishlist,
  onNavigate,
}: FeaturedProductsProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  const trimmedSearch = searchQuery.trim().toLowerCase();
  const visibleProducts = trimmedSearch
    ? products.filter(
        (item) =>
          item.name.toLowerCase().includes(trimmedSearch) ||
          item.categoryId.toLowerCase().includes(trimmedSearch) ||
          item.description.toLowerCase().includes(trimmedSearch),
      )
    : products;

  const handleExploreAll = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('/shop');
    }
  };

  return (
    <section
      id="featured-products"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="featured-products-heading"
      className="reveal-section w-full scroll-mt-16 border-t border-akb-border bg-akb-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
              HANDPICKED FOR YOU
            </span>
            <h2
              id="featured-products-heading"
              className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-akb-text"
            >
              Our Featured Products
            </h2>
            <p className="mt-2 max-w-[56ch] font-body text-[15.5px] leading-[1.6] text-akb-muted">
              Explore selected products for your everyday needs.
            </p>
            {isDemoData && !loading && !error && (
              <p className="mt-2 font-body text-[12.5px] text-akb-muted">
                Demonstration preview items shown · Not live store inventory or live pricing.
              </p>
            )}
          </div>

          <a
            href="/shop"
            onClick={handleExploreAll}
            className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 rounded-[8px] border border-akb-blue bg-akb-white px-5 font-display text-[13.5px] font-semibold text-akb-blue transition-colors duration-150 hover:bg-akb-blue hover:text-akb-white whitespace-nowrap"
          >
            <span>EXPLORE ALL PRODUCTS</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {trimmedSearch && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-akb-border bg-akb-surface px-4 py-3">
            <p className="font-body text-[14px] text-akb-text">
              Showing results for <strong className="font-semibold">“{searchQuery.trim()}”</strong>
            </p>
            {onClearSearch && (
              <button
                type="button"
                onClick={onClearSearch}
                className="font-display text-[13px] font-semibold text-akb-blue hover:underline"
              >
                Clear search
              </button>
            )}
          </div>
        )}

        <div className="mt-8">
          {loading ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-[16px] border border-akb-border bg-akb-white"
                >
                  <div className="aspect-[4/3] w-full animate-pulse bg-akb-surface" />
                  <div className="space-y-2.5 p-4">
                    <div className="h-3 w-1/2 animate-pulse rounded bg-akb-border" />
                    <div className="h-4 w-4/5 animate-pulse rounded bg-akb-border" />
                    <div className="h-5 w-1/3 animate-pulse rounded bg-akb-border" />
                    <div className="mt-3 h-10 w-full animate-pulse rounded-[8px] bg-akb-surface" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div
              role="alert"
              className="flex flex-col items-center justify-center rounded-[16px] border border-akb-border bg-akb-surface px-6 py-12 text-center"
            >
              <AlertCircle className="h-8 w-8 text-akb-blue" aria-hidden="true" />
              <p className="mt-3 font-display text-[15px] font-semibold text-akb-text">
                {error}
              </p>
              <p className="mt-1 font-body text-[14px] text-akb-muted">
                Please refresh the page or check back shortly.
              </p>
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[16px] border border-akb-border bg-akb-surface px-6 py-12 text-center">
              <PackageOpen className="h-9 w-9 text-akb-muted" aria-hidden="true" />
              <p className="mt-3 font-display text-[15px] font-semibold text-akb-text">
                {trimmedSearch
                  ? `No preview items match “${searchQuery.trim()}”`
                  : 'No featured products available yet'}
              </p>
              <p className="mt-1 max-w-[46ch] font-body text-[14px] text-akb-muted">
                Connect your live product catalogue to display verified inventory, pricing, and stock status.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.productId}
                  product={product}
                  quantity={getItemQuantity(product.productId)}
                  wishlisted={isWishlisted(product.productId)}
                  onAddToCart={onAddToCart}
                  onDecrementCart={onDecrementCart}
                  onToggleWishlist={onToggleWishlist}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
