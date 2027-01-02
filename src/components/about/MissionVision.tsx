import { Compass, Target } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { AboutPageContent } from '../../services/aboutService';

export interface MissionVisionProps {
  mission: AboutPageContent['mission'];
  vision: AboutPageContent['vision'];
}

export function MissionVision({ mission, vision }: MissionVisionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-label="Mission and vision"
      className="reveal-section w-full bg-akb-white py-16 md:py-20"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-6 px-4 sm:px-6 md:grid-cols-2 md:gap-8 lg:px-8">
        <article className="flex h-full flex-col rounded-[20px] bg-akb-blue p-8 text-akb-white shadow-[0_14px_36px_rgba(52,56,184,0.18)] sm:p-10">
          <div className="inline-flex h-13 w-13 items-center justify-center rounded-[14px] bg-akb-yellow text-akb-blue">
            <Target className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
          </div>

          <h2 className="mt-6 font-display text-[22px] font-bold tracking-[0.02em] text-akb-white sm:text-[24px]">
            {mission.heading}
          </h2>

          <p className="mt-3.5 font-body text-[16px] leading-[1.72] text-akb-white/90">
            {mission.description}
          </p>
        </article>

        <article className="flex h-full flex-col rounded-[20px] border border-akb-border bg-akb-white p-8 shadow-[0_14px_36px_rgba(32,33,36,0.06)] sm:p-10">
          <div className="inline-flex h-13 w-13 items-center justify-center rounded-[14px] bg-akb-yellow text-akb-blue">
            <Compass className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
          </div>

          <h2 className="mt-6 font-display text-[22px] font-bold tracking-[0.02em] text-akb-blue sm:text-[24px]">
            {vision.heading}
          </h2>

          <p className="mt-3.5 font-body text-[16px] leading-[1.72] text-akb-muted">
            {vision.description}
          </p>
        </article>
      </div>
    </section>
  );
}
