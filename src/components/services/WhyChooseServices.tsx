import { Award, Headset, Layers, PackageCheck, ShoppingCart } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { ServicesPageContent } from '../../services/servicesPageService';

export interface WhyChooseServicesProps {
  content: ServicesPageContent['whyChooseUs'];
}

function FeatureIcon({
  type,
}: {
  type: ServicesPageContent['whyChooseUs']['items'][number]['icon'];
}) {
  switch (type) {
    case 'layers':
      return <Layers className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'award':
      return <Award className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'cart':
      return <ShoppingCart className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'package':
      return <PackageCheck className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'headset':
      return <Headset className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function WhyChooseServices({ content }: WhyChooseServicesProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="why-choose-services-heading"
      className="reveal-section w-full bg-akb-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[660px] text-center">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            {content.eyebrow}
          </span>
          <h2
            id="why-choose-services-heading"
            className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-akb-text"
          >
            {content.heading}
          </h2>
          <p className="mt-2.5 font-body text-[15.5px] leading-[1.6] text-akb-muted">
            {content.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {content.items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col items-start rounded-[16px] border border-akb-border bg-akb-surface p-5 transition-[transform,box-shadow,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-akb-blue/35 hover:bg-akb-white hover:shadow-[0_12px_28px_rgba(32,33,36,0.06)]"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-akb-yellow text-akb-blue">
                <FeatureIcon type={item.icon} />
              </div>

              <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug text-akb-text">
                {item.title}
              </h3>

              <p className="mt-2 font-body text-[13.5px] leading-[1.6] text-akb-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
