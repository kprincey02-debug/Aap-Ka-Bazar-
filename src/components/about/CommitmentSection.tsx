import { useState } from 'react';
import { ShoppingBasket } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { AboutPageContent } from '../../services/aboutService';

export interface CommitmentSectionProps {
  content: AboutPageContent['commitment'];
}

export function CommitmentSection({ content }: CommitmentSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [imgError, setImgError] = useState(false);

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="commitment-heading"
      className="reveal-section w-full border-t border-akb-border bg-akb-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[22px] border border-akb-border bg-akb-white shadow-[0_14px_40px_rgba(32,33,36,0.06)]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-2">
            <div className="flex flex-col justify-center bg-akb-yellow/25 p-8 sm:p-10 md:p-14">
              <div className="mb-4 h-1 w-14 rounded-full bg-akb-blue" aria-hidden="true" />
              <h2
                id="commitment-heading"
                className="text-balance font-display text-[clamp(1.7rem,2.8vw,2.35rem)] font-bold leading-[1.18] text-akb-text"
              >
                {content.heading}
              </h2>

              <div className="mt-5 space-y-4 font-body text-[16px] leading-[1.72] text-akb-text/85">
                {content.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-akb-surface lg:aspect-auto lg:min-h-[380px]">
              {imgError ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-akb-surface p-8 text-center">
                  <ShoppingBasket className="h-10 w-10 text-akb-blue" aria-hidden="true" />
                  <span className="font-display text-[15px] font-medium text-akb-muted">
                    Everyday Grocery Shopping
                  </span>
                </div>
              ) : (
                <img
                  src={content.imageUrl}
                  alt={content.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
