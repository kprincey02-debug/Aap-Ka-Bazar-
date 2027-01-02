import type { MouseEvent } from 'react';
import { ShopOnlineButton } from './ShopOnlineButton';
import { PRIMARY_NAV_ITEMS, type NavItem } from './types';

export interface NavigationBarProps {
  items?: NavItem[];
  activePath?: string;
  onNavigate?: (href: string) => void;
  isScrolled?: boolean;
}

export function NavigationBar({
  items = PRIMARY_NAV_ITEMS,
  activePath = '/',
  onNavigate,
  isScrolled = false,
}: NavigationBarProps) {
  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <div
      className={`sticky top-0 z-40 hidden w-full border-t border-b border-akb-border bg-akb-white transition-shadow duration-200 md:block ${
        isScrolled
          ? 'shadow-[0_6px_20px_rgba(32,33,36,0.08)]'
          : 'shadow-none'
      }`}
    >
      <div className="mx-auto flex h-[54px] max-w-[1360px] items-center justify-between gap-6 px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className="flex h-full items-center gap-6 lg:gap-9"
        >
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
                className={`relative inline-flex h-full shrink-0 items-center whitespace-nowrap font-display text-[14.5px] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'font-semibold text-akb-blue'
                    : 'text-akb-text hover:text-akb-blue'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2.5px] rounded-t-full bg-akb-blue transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <ShopOnlineButton onNavigate={onNavigate} />
      </div>
    </div>
  );
}
