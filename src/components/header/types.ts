export interface NavItem {
  label: string;
  href: string;
}

export interface SearchCatalogItem {
  id: string;
  name: string;
  category?: string;
  href: string;
}

export interface HeaderProps {
  /** Active navigation pathname (defaults to "/"). */
  activePath?: string;
  /** Real shopping cart item count (defaults to 0). */
  cartCount?: number;
  /** Optional real catalogue items used to power live search suggestions. */
  catalogItems?: SearchCatalogItem[];
  /** Optional callback fired whenever a link is clicked. */
  onNavigate?: (href: string) => void;
  /** Optional callback fired when a search query is submitted. */
  onSearch?: (query: string) => void;
  /** Support phone number shown in the announcement bar. */
  supportPhone?: string;
  /** Optional path to override the logo asset. */
  logoSrc?: string;
}

export const DEFAULT_LOGO_SRC = '/assets/aistudio/grocery_7eaea3c8.jpeg';

export const DEFAULT_SUPPORT_PHONE = '+91-9150030303';

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact' },
];
