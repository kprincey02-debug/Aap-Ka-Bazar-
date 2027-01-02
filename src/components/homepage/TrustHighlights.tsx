import { Award, Headset, ShoppingBasket, ShoppingCart } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';

const HIGHLIGHTS = [
  {
    title: 'Wide Product Selection',
    description:
      'Explore a variety of everyday grocery and household essentials.',
    icon: ShoppingBasket,
  },
  {
    title: 'Multiple National & Imported Brands',
    description:
      'Discover products from a range of national and international brands.',
    icon: Award,
  },
  {
    title: 'Convenient Online Shopping',
    description:
      'Explore grocery products through a convenient online shopping experience.',
    icon: ShoppingCart,
  },
  {
    title: 'Customer Support',
    description: 'Get assistance with your shopping-related queries.',
    icon: Headset,
  },
];

export function TrustHighlights() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-label="Key store highlights"
      className="reveal-section w-full border-t border-akb-border bg-akb-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex flex-col rounded-[16px] border border-akb-border bg-akb-white p-6 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-akb-blue/30 hover:shadow-[0_10px_28px_rgba(32,33,36,0.06)]"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-akb-yellow text-akb-blue transition-transform duration-200 group-hover:scale-[1.04]">
                  <Icon className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
                </div>

                <h2 className="mt-5 font-display text-[16px] font-semibold leading-snug text-akb-text">
                  {item.title}
                </h2>

                <p className="mt-2 font-body text-[14.5px] font-normal leading-[1.6] text-akb-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
