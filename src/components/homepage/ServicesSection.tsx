import {
  Headset,
  LayoutGrid,
  ShoppingCart,
  Truck,
} from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';

const SERVICES = [
  {
    number: '01',
    title: 'Online Grocery Shopping',
    description:
      'Explore grocery products through a convenient online shopping experience.',
    icon: ShoppingCart,
  },
  {
    number: '02',
    title: 'Wide Product Selection',
    description:
      'Discover everyday essentials across a variety of grocery categories.',
    icon: LayoutGrid,
  },
  {
    number: '03',
    title: 'Delivery Services',
    description:
      'Learn about available delivery options and service areas.',
    icon: Truck,
  },
  {
    number: '04',
    title: 'Customer Assistance',
    description:
      'Get support and assistance for your shopping-related questions.',
    icon: Headset,
  },
];

export function ServicesSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="services-heading"
      className="reveal-section w-full scroll-mt-16 bg-akb-surface py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[600px]">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            WHAT WE OFFER
          </span>
          <h2
            id="services-heading"
            className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-akb-text"
          >
            Shopping Made Convenient.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group flex flex-col rounded-[16px] border border-akb-border bg-akb-white p-6 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-akb-blue/30 hover:shadow-[0_12px_28px_rgba(32,33,36,0.07)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-akb-surface text-akb-blue transition-colors duration-200 group-hover:bg-akb-blue group-hover:text-akb-white">
                    <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <span className="font-display text-[13px] font-semibold text-akb-muted tabular-nums">
                    {service.number}.
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[16px] font-semibold leading-snug text-akb-text">
                  {service.title}
                </h3>

                <p className="mt-2.5 font-body text-[14.5px] leading-[1.62] text-akb-muted">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
