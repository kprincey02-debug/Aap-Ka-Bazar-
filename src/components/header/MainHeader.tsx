import { BrandLogo } from './BrandLogo';
import { HeaderActions } from './HeaderActions';
import { SearchBar } from './SearchBar';
import type { SearchCatalogItem } from './types';

export interface MainHeaderProps {
  logoSrc?: string;
  activePath?: string;
  cartCount?: number;
  catalogItems?: SearchCatalogItem[];
  onNavigate?: (href: string) => void;
  onSearch?: (query: string) => void;
}

export function MainHeader({
  logoSrc,
  activePath = '/',
  cartCount = 0,
  catalogItems = [],
  onNavigate,
  onSearch,
}: MainHeaderProps) {
  return (
    <div className="hidden w-full bg-akb-white md:block">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-6 py-3.5 lg:gap-10 lg:px-8 lg:py-4">
        <div className="shrink-0">
          <div className="hidden lg:block">
            <BrandLogo
              logoSrc={logoSrc}
              onNavigate={onNavigate}
              showTagline
              variant="desktop"
            />
          </div>
          <div className="block lg:hidden">
            <BrandLogo
              logoSrc={logoSrc}
              onNavigate={onNavigate}
              showTagline={false}
              variant="drawer"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1 max-w-[640px]">
          <SearchBar
            catalogItems={catalogItems}
            onNavigate={onNavigate}
            onSearch={onSearch}
          />
        </div>

        <HeaderActions
          cartCount={cartCount}
          activePath={activePath}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}
