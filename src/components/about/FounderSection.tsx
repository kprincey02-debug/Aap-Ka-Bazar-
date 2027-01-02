import { useState } from 'react';
import { User } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type {
  AboutPageContent,
  FounderProfile,
} from '../../services/aboutService';

export interface FounderSectionProps {
  content: AboutPageContent['founders'];
}

function FounderCard({ founder }: { founder: FounderProfile }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-[18px] border border-akb-border bg-akb-white shadow-[0_6px_22px_rgba(32,33,36,0.04)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-akb-blue/30 hover:shadow-[0_12px_28px_rgba(32,33,36,0.07)]">
      <div className="flex aspect-[4/4] w-full items-center justify-center overflow-hidden bg-akb-surface">
        {founder.photoUrl && !imgError ? (
          <img
            src={founder.photoUrl}
            alt={founder.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-3 bg-akb-surface text-akb-muted"
            aria-label={`Portrait not yet supplied for ${founder.name}`}
          >
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-akb-border bg-akb-white text-akb-blue/70">
              <User className="h-10 w-10" strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-akb-border px-5 py-4 text-center">
        <h3 className="font-display text-[16.5px] font-semibold text-akb-text">
          {founder.name}
        </h3>
      </div>
    </article>
  );
}

export function FounderSection({ content }: FounderSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  const visibleFounders = content.items
    .filter((founder) => founder.visible)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  if (visibleFounders.length === 0) {
    return null;
  }

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="founders-heading"
      className="reveal-section w-full bg-akb-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[640px] text-center">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            {content.eyebrow}
          </span>
          <h2
            id="founders-heading"
            className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold leading-tight text-akb-text"
          >
            {content.heading}
          </h2>
          <p className="mt-2.5 font-body text-[15.5px] leading-[1.62] text-akb-muted">
            {content.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {visibleFounders.map((founder) => (
            <FounderCard key={founder.id} founder={founder} />
          ))}
        </div>
      </div>
    </section>
  );
}
