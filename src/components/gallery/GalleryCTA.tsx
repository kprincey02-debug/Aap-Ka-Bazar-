import { ArrowRight, Phone } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';

export interface GalleryCTAProps {
  onNavigate?: (href: string) => void;
}

export function GalleryCTA({ onNavigate }: GalleryCTAProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  const handleLink = (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="gallery-cta-heading"
      className="reveal-section relative overflow-hidden bg-akb-blue py-16 text-akb-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-akb-yellow/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 text-center sm:px-6 lg:px-8">
        <p className="font-display text-[12px] font-semibold tracking-[0.14em] text-akb-yellow uppercase">
          Aap Ka Bazar Tradeweb LLP
        </p>
        <h2
          id="gallery-cta-heading"
          className="mx-auto mt-3 max-w-[680px] font-display text-[30px] leading-[1.18] font-bold sm:text-[38px]"
        >
          Explore More at Aap Ka Bazar!
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] font-body text-[15.5px] leading-[1.7] text-white/85">
          Discover our products and experience the convenience of everyday
          shopping.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <a
            href="/shop"
            onClick={handleLink('/shop')}
            className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-akb-yellow px-7 font-display text-[14.5px] font-semibold text-akb-text transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-yellow sm:w-auto"
          >
            Explore Products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/contact"
            onClick={handleLink('/contact')}
            className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[10px] border border-white/40 bg-white/10 px-7 font-display text-[14.5px] font-semibold text-akb-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
