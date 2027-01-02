import {
  Award,
  Headphones,
  Layers,
  PackageCheck,
  Smartphone,
} from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';

const REASONS = [
  {
    title: 'Wide Product Selection',
    description:
      'Browse distinct pantry, grain, spice, snack, and home care aisles from one storefront.',
    icon: Layers,
  },
  {
    title: 'Multiple Brand Choices',
    description:
      'Compare familiar national staples alongside select imported household products.',
    icon: Award,
  },
  {
    title: 'Everyday Essentials',
    description:
      'Keep your kitchen and home stocked with practical daily necessities.',
    icon: PackageCheck,
  },
  {
    title: 'Convenient Shopping',
    description:
      'Plan your basket easily across desktop and mobile whenever you need.',
    icon: Smartphone,
  },
  {
    title: 'Customer Assistance',
    description:
      'Reach our team directly by phone or email for helpful product guidance.',
    icon: Headphones,
  },
];

export function WhyChooseUs() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="why-choose-heading"
      className="reveal-section w-full bg-akb-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[620px] text-center">
          <h2
            id="why-choose-heading"
            className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-akb-text"
          >
            Why Choose Aap Ka Bazar?
          </h2>
          <p className="mt-2.5 font-body text-[15.5px] leading-[1.6] text-akb-muted">
            Discover the convenience of shopping for your everyday essentials at
            Aap Ka Bazar.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="group flex flex-col items-start rounded-[16px] border border-akb-border bg-akb-surface p-5 transition-[transform,box-shadow,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-akb-blue/30 hover:bg-akb-white hover:shadow-[0_10px_24px_rgba(32,33,36,0.06)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-akb-yellow text-akb-blue">
                  <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                </div>

                <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug text-akb-text">
                  {reason.title}
                </h3>

                <p className="mt-2 font-body text-[13.5px] leading-[1.6] text-akb-muted">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
