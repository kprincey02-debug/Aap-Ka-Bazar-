import { useRef, type MouseEvent } from 'react';
import { Menu, ShoppingBag, User } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SearchBar } from './SearchBar';
import type { SearchCatalogItem } from './types';

export interface MobileMenuProps {
  logoSrc?: string;
  activePath?: string;
  cartCount?: number;
  catalogItems?: SearchCatalogItem[];
  isDrawerOpen: boolean;
  isScrolled?: boolean;
  onOpenDrawer: (triggerEl: HTMLButtonElement | null) => void;
  onNavigate?: (href: string) => void;
  onSearch?: (query: string) => void;
  /** Render the sticky top row, the search row, or both together. */
  part?: 'top' | 'search' | 'all';
}

export function MobileMenu({
  logoSrc,
  activePath = '/',
  cartCount = 0,
  catalogItems = [],
  isDrawerOpen,
  isScrolled = false,
  onOpenDrawer,
  onNavigate,
  onSearch,
  part = 'all',
}: MobileMenuProps) {
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  const displayCount = cartCount > 99 ? '99+' : String(Math.max(0, cartCount));

  const topRow = (
    <div
      className={`sticky top-0 z-40 w-full border-b border-akb-border bg-akb-white transition-shadow duration-200 md:hidden ${
        isScrolled
          ? 'shadow-[0_4px_16px_rgba(32,33,36,0.08)]'
          : 'shadow-none'
      }`}
    >
      <div className="flex h-[70px] items-center justify-between gap-3 px-4">
        <BrandLogo
          logoSrc={logoSrc}
          onNavigate={onNavigate}
          variant="mobile"
        />

        <div className="flex shrink-0 items-center gap-1">
          <a
            href="/account"
            onClick={(event) => handleLinkClick(event, '/account')}
            aria-label="My Account"
            aria-current={activePath === '/account' ? 'page' : undefined}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[8px] transition-colors duration-150 hover:bg-akb-surface hover:text-akb-blue ${
              activePath === '/account' ? 'text-akb-blue' : 'text-akb-text'
            }`}
          >
            <User className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden="true" />
          </a>

          <a
            href="/cart"
            onClick={(event) => handleLinkClick(event, '/cart')}
            aria-label={`My Cart, ${cartCount} items`}
            aria-current={activePath === '/cart' ? 'page' : undefined}
            className={`relative inline-flex h-11 w-11 items-center justify-center rounded-[8px] transition-colors duration-150 hover:bg-akb-surface hover:text-akb-blue ${
              activePath === '/cart' ? 'text-akb-blue' : 'text-akb-text'
            }`}
          >
            <ShoppingBag className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden="true" />
            <span
              className="absolute top-1.5 right-1 inline-flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-akb-blue px-1 font-display text-[10px] font-semibold leading-none text-akb-white tabular-nums ring-2 ring-akb-white"
              aria-hidden="true"
            >
              {displayCount}
            </span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => onOpenDrawer(menuButtonRef.current)}
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
            aria-controls="akb-mobile-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] text-akb-text transition-colors duration-150 hover:bg-akb-surface hover:text-akb-blue"
          >
            <Menu className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );

  const searchRow = (
    <div className="border-b border-akb-border bg-akb-white px-4 py-2.5 md:hidden">
      <SearchBar
        catalogItems={catalogItems}
        onNavigate={onNavigate}
        onSearch={onSearch}
        compact
      />
    </div>
  );

  if (part === 'top') {
    return topRow;
  }

  if (part === 'search') {
    return searchRow;
  }

  return (
    <div className="w-full md:hidden">
      {topRow}
      {searchRow}
    </div>
  );
}
