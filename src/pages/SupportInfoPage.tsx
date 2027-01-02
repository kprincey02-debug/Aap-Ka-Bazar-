import { useEffect } from 'react';
import { ChevronRight, Mail, Phone } from 'lucide-react';
import { DEFAULT_SITE_SETTINGS } from '../types/siteSettings';

export interface SupportInfoPageProps {
  title: string;
  description: string;
  onNavigate?: (href: string) => void;
}

export function SupportInfoPage({
  title,
  description,
  onNavigate,
}: SupportInfoPageProps) {
  useEffect(() => {
    const seoTitle = `${title} | ${DEFAULT_SITE_SETTINGS.brandName}`;
    document.title = seoTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', seoTitle);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute('content', seoTitle);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', description);
  }, [title, description]);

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
                {title}
              </li>
            </ol>
          </nav>

          <h1 className="font-display text-[34px] leading-[1.15] font-bold text-akb-blue sm:text-[42px]">
            {title}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[920px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="rounded-[20px] border border-akb-border bg-akb-surface p-8 sm:p-10">
          <p className="font-body text-[15.5px] leading-[1.75] text-akb-muted">
            {description}
          </p>
          <p className="mt-4 font-body text-[14.5px] leading-[1.7] text-akb-muted">
            For immediate assistance, please contact our customer support team
            directly:
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href={`tel:${DEFAULT_SITE_SETTINGS.supportPhone.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-2 rounded-[10px] border border-akb-border bg-akb-white px-5 py-3 font-display text-[14px] font-semibold text-akb-text transition-colors hover:border-akb-blue hover:text-akb-blue"
            >
              <Phone className="h-4 w-4 text-akb-blue" aria-hidden="true" />
              <span className="tabular-nums">
                {DEFAULT_SITE_SETTINGS.supportPhone}
              </span>
            </a>
            <a
              href={`mailto:${DEFAULT_SITE_SETTINGS.supportEmail}`}
              className="inline-flex items-center gap-2 rounded-[10px] border border-akb-border bg-akb-white px-5 py-3 font-display text-[14px] font-semibold text-akb-text transition-colors hover:border-akb-blue hover:text-akb-blue"
            >
              <Mail className="h-4 w-4 text-akb-blue" aria-hidden="true" />
              <span>{DEFAULT_SITE_SETTINGS.supportEmail}</span>
            </a>
          </div>

          <div className="mt-8">
            <a
              href="/contact"
              onClick={(event) => {
                if (onNavigate) {
                  event.preventDefault();
                  onNavigate('/contact');
                }
              }}
              className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white transition-colors hover:bg-akb-blue-hover"
            >
              Go to Contact Page
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
