import { useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { ContactPreview } from '../components/homepage';

export interface ContactPageProps {
  onNavigate?: (href: string) => void;
}

const CONTACT_SEO_TITLE = 'Contact Us | Aap Ka Bazar';
const CONTACT_SEO_DESCRIPTION =
  'Get in touch with Aap Ka Bazar Tradeweb LLP for customer assistance, store enquiries and shopping support.';

export function ContactPage({ onNavigate }: ContactPageProps) {
  useEffect(() => {
    document.title = CONTACT_SEO_TITLE;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', CONTACT_SEO_DESCRIPTION);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', CONTACT_SEO_TITLE);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', CONTACT_SEO_DESCRIPTION);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute('content', CONTACT_SEO_TITLE);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', CONTACT_SEO_DESCRIPTION);
  }, []);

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
                Contact Us
              </li>
            </ol>
          </nav>

          <p className="inline-flex items-center gap-2 font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
            <span
              aria-hidden="true"
              className="inline-block h-[3px] w-7 rounded-full bg-akb-yellow"
            />
            Customer Support
          </p>
          <h1 className="mt-3 font-display text-[34px] leading-[1.15] font-bold text-akb-blue sm:text-[44px]">
            Contact Us
          </h1>
          <p className="mt-3 max-w-[560px] font-body text-[15.5px] leading-[1.7] text-akb-muted">
            Reach out to Aap Ka Bazar Tradeweb LLP for product enquiries,
            shopping assistance or customer support.
          </p>
        </div>
      </section>

      <ContactPreview />
    </main>
  );
}
