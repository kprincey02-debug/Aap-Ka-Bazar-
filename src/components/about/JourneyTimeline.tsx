import {
  MonitorSmartphone,
  ShoppingBasket,
  ShoppingCart,
  Store,
} from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { AboutMilestone, AboutPageContent } from '../../services/aboutService';

export interface JourneyTimelineProps {
  content: AboutPageContent['journey'];
}

function MilestoneIcon({ type }: { type: AboutMilestone['icon'] }) {
  switch (type) {
    case 'store':
      return <Store className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'basket':
      return <ShoppingBasket className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'cart':
      return <ShoppingCart className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'digital':
      return <MonitorSmartphone className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function JourneyTimeline({ content }: JourneyTimelineProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="our-journey"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="journey-heading"
      className="reveal-section w-full scroll-mt-16 bg-akb-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[700px] text-center">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            {content.eyebrow}
          </span>
          <h2
            id="journey-heading"
            className="mt-2.5 text-balance font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold leading-[1.18] text-akb-text"
          >
            {content.heading}
          </h2>
          <p className="mt-3 font-body text-[15.5px] leading-[1.68] text-akb-muted">
            {content.description}
          </p>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="relative mt-14 hidden lg:block">
          <div
            aria-hidden="true"
            className="absolute top-[22px] right-[12.5%] left-[12.5%] h-[3px] rounded-full bg-akb-blue"
          />

          <ol className="grid grid-cols-4 gap-6">
            {content.milestones.map((milestone) => (
              <li key={milestone.id} className="flex flex-col items-center">
                <div className="relative z-10 inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border-[3px] border-akb-blue bg-akb-yellow text-akb-blue shadow-[0_6px_16px_rgba(52,56,184,0.16)]">
                  <MilestoneIcon type={milestone.icon} />
                </div>

                <article className="mt-6 flex h-full w-full flex-col rounded-[16px] border border-akb-border bg-akb-white p-6 text-left shadow-[0_6px_22px_rgba(32,33,36,0.04)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-akb-blue/35 hover:shadow-[0_12px_28px_rgba(32,33,36,0.07)]">
                  <span className="font-display text-[22px] font-bold leading-tight text-akb-blue tabular-nums">
                    {milestone.period}
                  </span>
                  <h3 className="mt-2 font-display text-[14px] font-semibold tracking-[0.04em] text-akb-text">
                    {milestone.title}
                  </h3>
                  <p className="mt-2.5 font-body text-[14.5px] leading-[1.62] text-akb-muted">
                    {milestone.description}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile / tablet vertical connected timeline */}
        <div className="relative mt-10 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[21px] w-[3px] rounded-full bg-akb-blue"
          />

          <ol className="space-y-6">
            {content.milestones.map((milestone) => (
              <li key={milestone.id} className="relative flex gap-4 sm:gap-6">
                <div className="relative z-10 inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border-[3px] border-akb-blue bg-akb-yellow text-akb-blue">
                  <MilestoneIcon type={milestone.icon} />
                </div>

                <article className="flex-1 rounded-[16px] border border-akb-border bg-akb-white p-5 shadow-[0_4px_16px_rgba(32,33,36,0.04)]">
                  <span className="font-display text-[20px] font-bold leading-tight text-akb-blue tabular-nums">
                    {milestone.period}
                  </span>
                  <h3 className="mt-1.5 font-display text-[13.5px] font-semibold tracking-[0.04em] text-akb-text">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 font-body text-[14.5px] leading-[1.6] text-akb-muted">
                    {milestone.description}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
