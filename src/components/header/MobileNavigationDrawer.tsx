import { useEffect, useRef, type MouseEvent } from 'react';
import { Heart, ShoppingBag, User, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ShopOnlineButton } from './ShopOnlineButton';
import { PRIMARY_NAV_ITEMS, type NavItem } from './types';

export interface MobileNavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  logoSrc?: string;
  items?: NavItem[];
  activePath?: string;
  cartCount?: number;
  onNavigate?: (href: string) => void;
}

export function MobileNavigationDrawer({
  isOpen,
  onClose,
  logoSrc,
  items = PRIMARY_NAV_ITEMS,
  activePath = '/',
  cartCount = 0,
  onNavigate,
}: MobileNavigationDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
    onClose();
  };

  const displayCount = cartCount > 99 ? '99+' : String(Math.max(0, cartCount));

  return (
    <div
      className={`fixed inset-0 z-50 md:hidden ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[#202124]/45 transition-opacity duration-200 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        id="akb-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className={`absolute top-0 bottom-0 left-0 flex w-[min(86vw,340px)] flex-col bg-akb-white shadow-[8px_0_32px_rgba(32,33,36,0.16)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-akb-border px-5 py-3.5">
          <BrandLogo
            logoSrc={logoSrc}
            onNavigate={(href) => {
              onNavigate?.(href);
              onClose();
            }}
            variant="drawer"
          />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] text-akb-text transition-colors duration-150 hover:bg-akb-surface hover:text-akb-blue"
          >
            <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <nav aria-label="Mobile navigation links" className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive =
                item.href === '/'
                  ? activePath === '/'
                  : activePath.startsWith(item.href);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleLinkClick(event, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[46px] items-center justify-between rounded-[8px] px-3.5 font-display text-[15px] transition-colors duration-150 ${
                    isActive
                      ? 'bg-akb-surface font-semibold text-akb-blue'
                      : 'font-medium text-akb-text hover:bg-akb-surface hover:text-akb-blue'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-4 rounded-full bg-akb-blue"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="my-4 border-t border-akb-border" />

          <div className="flex flex-col gap-1" aria-label="Customer links">
            <a
              href="/account"
              onClick={(event) => handleLinkClick(event, '/account')}
              aria-current={activePath === '/account' ? 'page' : undefined}
              className={`flex min-h-[46px] items-center gap-3 rounded-[8px] px-3.5 font-display text-[14.5px] font-medium transition-colors duration-150 hover:bg-akb-surface hover:text-akb-blue ${
                activePath === '/account' ? 'bg-akb-surface text-akb-blue' : 'text-akb-text'
              }`}
            >
              <User className="h-[19px] w-[19px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>My Account</span>
            </a>

            <a
              href="/wishlist"
              onClick={(event) => handleLinkClick(event, '/wishlist')}
              aria-current={activePath === '/wishlist' ? 'page' : undefined}
              className={`flex min-h-[46px] items-center gap-3 rounded-[8px] px-3.5 font-display text-[14.5px] font-medium transition-colors duration-150 hover:bg-akb-surface hover:text-akb-blue ${
                activePath === '/wishlist' ? 'bg-akb-surface text-akb-blue' : 'text-akb-text'
              }`}
            >
              <Heart className="h-[19px] w-[19px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Wishlist</span>
            </a>

            <a
              href="/cart"
              onClick={(event) => handleLinkClick(event, '/cart')}
              aria-current={activePath === '/cart' ? 'page' : undefined}
              className={`flex min-h-[46px] items-center justify-between gap-3 rounded-[8px] px-3.5 font-display text-[14.5px] font-medium transition-colors duration-150 hover:bg-akb-surface hover:text-akb-blue ${
                activePath === '/cart' ? 'bg-akb-surface text-akb-blue' : 'text-akb-text'
              }`}
            >
              <span className="flex items-center gap-3">
                <ShoppingBag
                  className="h-[19px] w-[19px] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>My Cart</span>
              </span>
              <span className="inline-flex h-[20px] min-w-[20px] items-center justify-center rounded-full bg-akb-blue px-1.5 font-display text-[11px] font-semibold leading-none text-akb-white tabular-nums">
                {displayCount}
              </span>
            </a>
          </div>
        </div>

        <div className="border-t border-akb-border bg-akb-surface p-4">
          <ShopOnlineButton
            fullWidth
            onNavigate={onNavigate}
            onAfterClick={onClose}
          />
        </div>
      </aside>
    </div>
  );
}
