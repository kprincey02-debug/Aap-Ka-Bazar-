import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Phone } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useReveal } from '../../hooks/useReveal';
import {
  submitEnquiry,
  validateEnquiryPayload,
} from '../../services/enquiryService';

export function ContactPreview() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const { contactConfig } = useAppContext();
  const contactPhone = contactConfig.phone || '+91-9150030303';
  const contactEmail = contactConfig.email || 'support@aapkabazar.co';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const payload = {
      name,
      phone,
      email,
      message,
      enquiryType: 'contact' as const,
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
      id="contact"
      ref={ref}
      data-visible={isVisible}
      aria-labelledby="contact-heading"
      className="reveal-section w-full scroll-mt-16 bg-akb-white py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="flex flex-col justify-center lg:col-span-5">
          <span className="font-display text-[12px] font-medium tracking-[0.12em] text-akb-blue">
            CUSTOMER SUPPORT
          </span>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.35rem)] font-bold leading-tight text-akb-text"
          >
            We&apos;re Here to Help!
          </h2>
          <p className="mt-3 max-w-[46ch] font-body text-[15.5px] leading-[1.68] text-akb-muted">
            Have a question about our products or shopping services? Get in
            touch with Aap Ka Bazar.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`tel:${contactPhone.replace(/[^+\d]/g, '')}`}
              className="group flex items-center gap-4 rounded-[14px] border border-akb-border bg-akb-surface p-4 transition-colors duration-150 hover:border-akb-blue/40 hover:bg-akb-white"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-akb-yellow text-akb-blue">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block font-body text-[12.5px] text-akb-muted">
                  Phone
                </span>
                <span className="block font-display text-[15.5px] font-semibold text-akb-text tabular-nums group-hover:text-akb-blue">
                  {contactPhone}
                </span>
              </div>
            </a>

            <a
              href={`mailto:${contactEmail}`}
              className="group flex items-center gap-4 rounded-[14px] border border-akb-border bg-akb-surface p-4 transition-colors duration-150 hover:border-akb-blue/40 hover:bg-akb-white"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-akb-yellow text-akb-blue">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block font-body text-[12.5px] text-akb-muted">
                  Email
                </span>
                <span className="block truncate font-display text-[15.5px] font-semibold text-akb-text group-hover:text-akb-blue">
                  {contactEmail}
                </span>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[20px] border border-akb-border bg-akb-white p-6 shadow-[0_12px_32px_rgba(32,33,36,0.05)] sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle2
                  className="h-12 w-12 text-akb-blue"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-[20px] font-semibold text-akb-text">
                  Thank you for reaching out
                </h3>
                <p className="mt-2 max-w-[44ch] font-body text-[14.5px] leading-[1.65] text-akb-muted">
                  Your enquiry has been recorded locally in this preview. For
                  direct assistance, please call{' '}
                  <a
                    href={`tel:${contactPhone.replace(/[^+\d]/g, '')}`}
                    className="font-medium text-akb-blue hover:underline"
                  >
                    {contactPhone}
                  </a>{' '}
                  or email{' '}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="font-medium text-akb-blue hover:underline"
                  >
                    {contactEmail}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex h-[44px] items-center justify-center rounded-[8px] border border-akb-blue bg-akb-white px-6 font-display text-[14px] font-semibold text-akb-blue transition-colors duration-150 hover:bg-akb-blue hover:text-akb-white"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-display text-[13.5px] font-medium text-akb-text"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                    className="mt-1.5 h-[46px] w-full rounded-[8px] border border-akb-border bg-akb-white px-3.5 font-body text-[14.5px] text-akb-text placeholder:text-akb-muted focus:border-akb-blue focus:outline-none"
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
                      htmlFor="contact-phone"
                      className="block font-display text-[13.5px] font-medium text-akb-text"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      required
                      className="mt-1.5 h-[46px] w-full rounded-[8px] border border-akb-border bg-akb-white px-3.5 font-body text-[14.5px] text-akb-text placeholder:text-akb-muted focus:border-akb-blue focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 font-body text-[12.5px] text-akb-blue">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-display text-[13.5px] font-medium text-akb-text"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="mt-1.5 h-[46px] w-full rounded-[8px] border border-akb-border bg-akb-white px-3.5 font-body text-[14.5px] text-akb-text placeholder:text-akb-muted focus:border-akb-blue focus:outline-none"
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
                    htmlFor="contact-message"
                    className="block font-display text-[13.5px] font-medium text-akb-text"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    required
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
                    className="rounded-[8px] border border-akb-blue/25 bg-akb-surface px-3.5 py-2.5 font-body text-[13.5px] text-akb-blue"
                  >
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-[48px] w-full items-center justify-center rounded-[8px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white transition-colors duration-150 hover:bg-akb-blue-hover disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto sm:min-w-[200px]"
                >
                  {submitting ? 'SUBMITTING...' : 'SUBMIT INQUIRY'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
