import type { MouseEvent } from 'react';
import { Mail, Phone } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { safeHex, safeMediaUrl } from '../../types/cms';
import { DEFAULT_SITE_SETTINGS } from '../../types/siteSettings';
import { BrandLogo } from '../header/BrandLogo';

export interface FooterProps {
  onNavigate?: (href: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Categories', href: '/categories' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact' },
];

const SUPPORT_LINKS = [
  { label: 'FAQs', href: '/faqs' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Return Policy', href: '/returns' },
];

export function Footer({ onNavigate }: FooterProps) {
  const { footerConfig, brandingConfig, contactConfig } = useAppContext();
  const logoSrc =
    safeMediaUrl(brandingConfig.footerLogoUrl || footerConfig.logoUrl, DEFAULT_SITE_SETTINGS.logoUrl) ||
    DEFAULT_SITE_SETTINGS.logoUrl;
  const phone = contactConfig.phone || footerConfig.phone || DEFAULT_SITE_SETTINGS.supportPhone;
  const email = contactConfig.email || footerConfig.email || DEFAULT_SITE_SETTINGS.supportEmail;
  const aboutText = footerConfig.aboutText || DEFAULT_SITE_SETTINGS.footerDescription;
  const copyrightText = footerConfig.copyrightText || DEFAULT_SITE_SETTINGS.copyrightText;

  const handleClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith('/') && onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer
      className="w-full bg-akb-text text-akb-white"
      style={{
        backgroundColor: safeHex(footerConfig.bgColor, '#202124'),
        color: safeHex(footerConfig.textColor, '#FFFFFF'),
      }}
    >
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo
              onNavigate={onNavigate}
              logoSrc={logoSrc}
              variant="drawer"
            />
            <p className="max-w-[34ch] font-body text-[14px] leading-[1.65] text-white/75">
              {aboutText}
            </p>
            <p className="font-body text-[12.5px] text-white/60">
              {DEFAULT_SITE_SETTINGS.companyName} · Est.{' '}
              {DEFAULT_SITE_SETTINGS.establishedYear}
            </p>
          </div>

          <div>
            <h3 className="font-display text-[15px] font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => handleClick(event, link.href)}
                    className="font-body text-[14px] text-white/75 transition-colors duration-150 hover:text-akb-yellow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-[15px] font-semibold text-white">
              Customer Support
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => handleClick(event, link.href)}
                    className="font-body text-[14px] text-white/75 transition-colors duration-150 hover:text-akb-yellow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-[15px] font-semibold text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-2.5 font-body text-[14px] text-white/85 transition-colors duration-150 hover:text-akb-yellow"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-akb-yellow"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 font-body text-[14px] text-white/85 transition-colors duration-150 hover:text-akb-yellow"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-akb-yellow"
                    aria-hidden="true"
                  />
                  <span>{email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-center sm:flex sm:items-center sm:justify-between sm:text-left">
          <p className="font-body text-[13px] text-white/70">
            {copyrightText}
          </p>
          <p className="mt-2 font-body text-[12.5px] text-white/60 sm:mt-0">
            Online Shopping Since {DEFAULT_SITE_SETTINGS.onlineSinceYear}
          </p>
        </div>
      </div>
    </footer>
  );
}
