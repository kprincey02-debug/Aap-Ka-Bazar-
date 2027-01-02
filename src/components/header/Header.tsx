import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { safeMediaUrl } from '../../types/cms';
import { AnnouncementBar } from './AnnouncementBar';
import { MainHeader } from './MainHeader';
import { MobileMenu } from './MobileMenu';
import { MobileNavigationDrawer } from './MobileNavigationDrawer';
import { NavigationBar } from './NavigationBar';
import {
  DEFAULT_LOGO_SRC,
  DEFAULT_SUPPORT_PHONE,
  type HeaderProps,
} from './types';

export function Header({
  activePath = '/',
  cartCount = 0,
  catalogItems = [],
  onNavigate,
  onSearch,
  supportPhone = DEFAULT_SUPPORT_PHONE,
  logoSrc = DEFAULT_LOGO_SRC,
}: HeaderProps) {
  const { brandingConfig, contactConfig, headerConfig } = useAppContext();
  const effectiveLogo =
    safeMediaUrl(brandingConfig.headerLogoUrl || headerConfig.logoUrl, logoSrc) || logoSrc;
  const effectivePhone = contactConfig.phone || supportPhone;

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const drawerTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenDrawer = useCallback((triggerEl: HTMLButtonElement | null) => {
    drawerTriggerRef.current = triggerEl;
    setIsDrawerOpen(true);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    window.setTimeout(() => {
      drawerTriggerRef.current?.focus();
    }, 20);
  }, []);

  if (!headerConfig.visible) {
    return null;
  }

  return (
    <>
      <header className="w-full bg-akb-white">
        <AnnouncementBar supportPhone={effectivePhone} />

        <MainHeader
          logoSrc={effectiveLogo}
          activePath={activePath}
          cartCount={cartCount}
          catalogItems={catalogItems}
          onNavigate={onNavigate}
          onSearch={onSearch}
        />
      </header>

      <MobileMenu
        part="top"
        logoSrc={effectiveLogo}
        activePath={activePath}
        cartCount={cartCount}
        catalogItems={catalogItems}
        isDrawerOpen={isDrawerOpen}
        isScrolled={isScrolled}
        onOpenDrawer={handleOpenDrawer}
        onNavigate={onNavigate}
        onSearch={onSearch}
      />

      <MobileMenu
        part="search"
        logoSrc={effectiveLogo}
        activePath={activePath}
        cartCount={cartCount}
        catalogItems={catalogItems}
        isDrawerOpen={isDrawerOpen}
        isScrolled={isScrolled}
        onOpenDrawer={handleOpenDrawer}
        onNavigate={onNavigate}
        onSearch={onSearch}
      />

      <NavigationBar
        activePath={activePath}
        onNavigate={onNavigate}
        isScrolled={isScrolled}
      />

      <MobileNavigationDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        logoSrc={effectiveLogo}
        activePath={activePath}
        cartCount={cartCount}
        onNavigate={onNavigate}
      />
    </>
  );
}
