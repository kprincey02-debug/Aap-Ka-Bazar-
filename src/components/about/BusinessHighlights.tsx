import { Award, Calendar, Package, ShoppingCart } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type {
  AboutHighlightStat,
  AboutPageContent,
} from '../../services/aboutService';

export interface BusinessHighlightsProps {
  content: AboutPageContent['businessHighlights'];
}

function HighlightIcon({ type }: { type: AboutHighlightStat['icon'] }) {
  switch (type) {
    case 'calendar':
      return <Calendar className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'cart':
      return <ShoppingCart className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'package':
      return <Package className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'award':
      return <Award className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function BusinessHighlights({ content }: BusinessHighlightsProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="business-highlights-heading"
      className="reveal-section w-full bg-akb-surface py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[640px] text-center">
          <h2
            id="business-highlights-heading"
            className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-akb-text"
          >
            {content.heading}
          </h2>
          <p className="mt-2.5 font-body text-[15.5px] leading-[1.6] text-akb-muted">
            {content.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {content.items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-[16px] border border-akb-border bg-akb-white p-5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-akb-blue/35 hover:shadow-[0_12px_28px_rgba(32,33,36,0.06)] sm:p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-akb-yellow text-akb-blue">
                <HighlightIcon type={item.icon} />
              </div>

              <span className="mt-4 font-display text-[11.5px] font-medium tracking-[0.06em] text-akb-muted">
                {item.label}
              </span>

              <p className="mt-1.5 font-display text-[clamp(1.35rem,2.4vw,1.95rem)] font-bold leading-tight text-akb-text tabular-nums">
                {item.value}
              </p>

              <p className="mt-2 font-body text-[13.5px] leading-[1.55] text-akb-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center font-body text-[12.5px] text-akb-muted">
          {content.note}
        </p>
      </div>
    </section>
  );
}
