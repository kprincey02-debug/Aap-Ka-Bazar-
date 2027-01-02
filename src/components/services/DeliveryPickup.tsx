import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarClock,
  Info,
  MapPin,
  PackageCheck,
  Store,
  X,
} from 'lucide-react';
import { useDeliveryAvailability } from '../../hooks/useDeliveryAvailability';
import { useReveal } from '../../hooks/useReveal';
import type { ServicesPageContent } from '../../services/servicesPageService';

export interface DeliveryPickupProps {
  content: ServicesPageContent['deliveryPickup'];
}

function DeliveryIcon({
  type,
}: {
  type: ServicesPageContent['deliveryPickup']['items'][number]['icon'];
}) {
  switch (type) {
    case 'pin':
      return <MapPin className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'calendar':
      return <CalendarClock className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'package':
      return <PackageCheck className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'store':
      return <Store className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function DeliveryPickup({ content }: DeliveryPickupProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [modalOpen, setModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const { checking, result, checkPinCode, reset } = useDeliveryAvailability();

  useEffect(() => {
    if (!modalOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen]);

  const handleOpen = () => {
    reset();
    setModalOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await checkPinCode(pinInput);
  };

  return (
    <section
      id="delivery-pickup"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="delivery-pickup-heading"
      className="reveal-section w-full border-t border-akb-border bg-akb-surface py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
              {content.eyebrow}
            </span>
            <h2
              id="delivery-pickup-heading"
              className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-akb-text"
            >
              {content.heading}
            </h2>
            <p className="mt-2.5 font-body text-[15.5px] leading-[1.64] text-akb-muted">
              {content.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-akb-blue px-6 font-display text-[13.5px] font-semibold text-akb-white shadow-[0_6px_18px_rgba(52,56,184,0.2)] transition-colors duration-150 hover:bg-akb-blue-hover whitespace-nowrap"
          >
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{content.ctaLabel}</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-[16px] border border-akb-border bg-akb-white p-6 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-akb-blue/35 hover:shadow-[0_12px_28px_rgba(32,33,36,0.06)]"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-akb-yellow text-akb-blue">
                <DeliveryIcon type={item.icon} />
              </div>

              <h3 className="mt-4 font-display text-[15.5px] font-semibold leading-snug text-akb-text">
                {item.title}
              </h3>

              <p className="mt-2 font-body text-[14px] leading-[1.6] text-akb-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-6 flex items-start gap-2 font-body text-[13px] text-akb-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-akb-blue" aria-hidden="true" />
          <span>{content.availabilityNote}</span>
        </p>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pin-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-[460px] overflow-hidden rounded-[20px] bg-akb-white shadow-[0_24px_60px_rgba(32,33,36,0.22)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-akb-border px-6 py-4">
              <div>
                <h3
                  id="pin-modal-title"
                  className="font-display text-[17px] font-semibold text-akb-text"
                >
                  Check Delivery Availability
                </h3>
                <p className="font-body text-[13px] text-akb-muted">
                  Enter your 6-digit Indian PIN code.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close delivery availability checker"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] text-akb-text hover:bg-akb-surface"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="delivery-pin-input"
                    className="block font-display text-[13px] font-medium text-akb-text"
                  >
                    PIN Code
                  </label>
                  <div className="mt-1.5 flex gap-2.5">
                    <input
                      id="delivery-pin-input"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={pinInput}
                      onChange={(e) => {
                        setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6));
                        if (result) {
                          reset();
                        }
                      }}
                      placeholder="e.g. 110001"
                      className="h-[46px] min-w-0 flex-1 rounded-[8px] border border-akb-border bg-akb-white px-3.5 font-display text-[15px] tracking-wider text-akb-text tabular-nums placeholder:font-body placeholder:tracking-normal placeholder:text-akb-muted focus:border-akb-blue focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={checking}
                      className="inline-flex h-[46px] shrink-0 items-center justify-center rounded-[8px] bg-akb-blue px-5 font-display text-[14px] font-semibold text-akb-white transition-colors duration-150 hover:bg-akb-blue-hover disabled:opacity-65"
                    >
                      {checking ? 'Checking...' : 'Check'}
                    </button>
                  </div>
                </div>
              </form>

              {result && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 flex items-start gap-3 rounded-[12px] border border-akb-border bg-akb-surface p-4"
                >
                  {result.status === 'invalid' ? (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-akb-blue" aria-hidden="true" />
                  ) : (
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-akb-blue" aria-hidden="true" />
                  )}
                  <div className="space-y-1.5">
                    <p className="font-body text-[13.5px] leading-[1.6] text-akb-text">
                      {result.message}
                    </p>
                    {result.status === 'not_configured' && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-display text-[13px] font-semibold text-akb-blue">
                        <a href="tel:+919150030303" className="hover:underline tabular-nums">
                          +91-9150030303
                        </a>
                        <a href="mailto:support@aapkabazar.co" className="hover:underline">
                          support@aapkabazar.co
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
