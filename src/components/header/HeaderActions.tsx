import type { MouseEvent } from 'react';
import { Heart, ShoppingBag, User } from 'lucide-react';

export interface HeaderActionsProps {
  cartCount?: number;
  activePath?: string;
  onNavigate?: (href: string) => void;
}

export function HeaderActions({
  cartCount = 0,
  activePath = '/',
  onNavigate,
}: HeaderActionsProps) {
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

  return (
    <div
      className="flex shrink-0 items-center gap-2 lg:gap-4"
      aria-label="Customer actions"
    >
      <a
        href="/account"
        onClick={(event) => handleLinkClick(event, '/account')}
        aria-current={activePath === '/account' ? 'page' : undefined}
        className={`group flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-[8px] px-2.5 py-1.5 transition-colors duration-150 hover:bg-akb-surface hover:text-akb-blue ${
          activePath === '/account' ? 'text-akb-blue' : 'text-akb-text'
        }`}
      >
        <User
          className="h-[22px] w-[22px] shrink-0 transition-colors duration-150 group-hover:text-akb-blue"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="whitespace-nowrap font-display text-[12px] font-medium leading-none">
          My Account
        </span>
      </a>

      <a
        href="/wishlist"
        onClick={(event) => handleLinkClick(event, '/wishlist')}
        aria-current={activePath === '/wishlist' ? 'page' : undefined}
        className={`group flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-[8px] px-2.5 py-1.5 transition-colors duration-150 hover:bg-akb-surface hover:text-akb-blue ${
          activePath === '/wishlist' ? 'text-akb-blue' : 'text-akb-text'
        }`}
      >
        <Heart
          className="h-[22px] w-[22px] shrink-0 transition-colors duration-150 group-hover:text-akb-blue"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="whitespace-nowrap font-display text-[12px] font-medium leading-none">
          Wishlist
        </span>
      </a>

      <a
        href="/cart"
        onClick={(event) => handleLinkClick(event, '/cart')}
        aria-current={activePath === '/cart' ? 'page' : undefined}
        aria-label={`My Cart, ${cartCount} items`}
        className={`group flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-[8px] px-2.5 py-1.5 transition-colors duration-150 hover:bg-akb-surface hover:text-akb-blue ${
          activePath === '/cart' ? 'text-akb-blue' : 'text-akb-text'
        }`}
      >
        <span className="relative inline-flex items-center justify-center">
          <ShoppingBag
            className="h-[22px] w-[22px] shrink-0 transition-colors duration-150 group-hover:text-akb-blue"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span
            className="absolute -top-1.5 -right-2.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-akb-blue px-1 font-display text-[10px] font-semibold leading-none text-akb-white tabular-nums ring-2 ring-akb-white"
            aria-hidden="true"
          >
            {displayCount}
          </span>
        </span>
        <span className="whitespace-nowrap font-display text-[12px] font-medium leading-none">
          My Cart
        </span>
      </a>
    </div>
  );
}
