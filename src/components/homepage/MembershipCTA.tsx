import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import {
  submitEnquiry,
  validateEnquiryPayload,
} from '../../services/enquiryService';

export function MembershipCTA() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  const handleOpen = () => {
    setSubmitted(false);
    setSubmitError(null);
    setErrors({});
    setIsModalOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const payload = {
      name,
      phone,
      email,
      message: message.trim() || 'Interested in Aap Ka Bazar customer membership.',
      enquiryType: 'membership' as const,
    };

    const nextErrors = validateEnquiryPayload(payload);
    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    try {
      setSubmitting(true);
      await submitEnquiry(payload);
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to submit your enquiry right now.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="membership-heading"
      className="reveal-section w-full bg-akb-blue py-16 md:py-20"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-[650px]">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-yellow">
            CUSTOMER MEMBERSHIP
          </span>
          <h2
            id="membership-heading"
            className="mt-2.5 text-balance font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] text-akb-white"
          >
            Become a Part of Aap Ka Bazar!
          </h2>
          <p className="mt-3 font-body text-[16px] leading-[1.65] text-akb-white/90">
            Stay connected with Aap Ka Bazar and enquire about available
            customer membership opportunities.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className="inline-flex h-[50px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-akb-yellow px-7 font-display text-[14px] font-semibold text-akb-text shadow-[0_6px_18px_rgba(0,0,0,0.16)] transition-[transform,opacity] duration-150 hover:opacity-95 active:scale-[0.99] whitespace-nowrap"
        >
          <span>ENQUIRE ABOUT MEMBERSHIP</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="membership-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="w-full max-w-[500px] overflow-hidden rounded-[20px] bg-akb-white shadow-[0_24px_60px_rgba(32,33,36,0.22)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-akb-border px-6 py-4">
              <div>
                <h3
                  id="membership-modal-title"
                  className="font-display text-[18px] font-semibold text-akb-text"
                >
                  Membership Enquiry
                </h3>
                <p className="font-body text-[13px] text-akb-muted">
                  Ask about available customer membership opportunities.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close membership enquiry form"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] text-akb-text hover:bg-akb-surface"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="flex flex-col items-center py-6 text-center">
                  <CheckCircle2
                    className="h-12 w-12 text-akb-blue"
                    aria-hidden="true"
                  />
                  <h4 className="mt-4 font-display text-[18px] font-semibold text-akb-text">
                    Membership enquiry received
                  </h4>
                  <p className="mt-2 max-w-[38ch] font-body text-[14.5px] leading-[1.6] text-akb-muted">
                    Your details have been saved in this browser preview. For
                    immediate assistance, call{' '}
                    <a
                      href="tel:+919150030303"
                      className="font-medium text-akb-blue hover:underline"
                    >
                      +91-9150030303
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="mt-6 inline-flex h-[44px] items-center justify-center rounded-[8px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white hover:bg-akb-blue-hover"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="mem-name"
                      className="block font-display text-[13px] font-medium text-akb-text"
                    >
                      Full Name *
                    </label>
                    <input
                      id="mem-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="mt-1.5 h-[44px] w-full rounded-[8px] border border-akb-border bg-akb-white px-3.5 font-body text-[14.5px] text-akb-text focus:border-akb-blue focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 font-body text-[12.5px] text-akb-blue">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="mem-phone"
                        className="block font-display text-[13px] font-medium text-akb-text"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="mem-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="mt-1.5 h-[44px] w-full rounded-[8px] border border-akb-border bg-akb-white px-3.5 font-body text-[14.5px] text-akb-text focus:border-akb-blue focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 font-body text-[12.5px] text-akb-blue">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="mem-email"
                        className="block font-display text-[13px] font-medium text-akb-text"
                      >
                        Email Address *
                      </label>
                      <input
                        id="mem-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="mt-1.5 h-[44px] w-full rounded-[8px] border border-akb-border bg-akb-white px-3.5 font-body text-[14.5px] text-akb-text focus:border-akb-blue focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 font-body text-[12.5px] text-akb-blue">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="mem-message"
                      className="block font-display text-[13px] font-medium text-akb-text"
                    >
                      Message
                    </label>
                    <textarea
                      id="mem-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share any questions regarding membership..."
                      className="mt-1.5 w-full rounded-[8px] border border-akb-border bg-akb-white px-3.5 py-2.5 font-body text-[14.5px] text-akb-text placeholder:text-akb-muted focus:border-akb-blue focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 font-body text-[12.5px] text-akb-blue">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-[8px] border border-akb-blue/25 bg-akb-surface px-3 py-2 font-body text-[13px] text-akb-blue"
                    >
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-[46px] w-full items-center justify-center rounded-[8px] bg-akb-blue font-display text-[14px] font-semibold text-akb-white transition-colors duration-150 hover:bg-akb-blue-hover disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitting ? 'SUBMITTING...' : 'SUBMIT MEMBERSHIP ENQUIRY'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
