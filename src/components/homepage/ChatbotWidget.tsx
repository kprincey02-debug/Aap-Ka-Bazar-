import { useState } from 'react';
import { Headset, Mail, Phone, X } from 'lucide-react';
import { DEFAULT_SITE_SETTINGS } from '../../types/siteSettings';

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label="Customer Assistance"
          className="mb-3 w-[min(90vw,330px)] overflow-hidden rounded-[16px] border border-akb-border bg-akb-white shadow-[0_16px_42px_rgba(32,33,36,0.16)]"
        >
          <div className="flex items-center justify-between bg-akb-blue px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Headset className="h-4 w-4 text-akb-yellow" aria-hidden="true" />
              <span className="font-display text-[14px] font-semibold">
                Customer Assistance
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close customer assistance"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] text-white/90 hover:bg-white/15"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3 p-4">
            <p className="font-body text-[13.5px] leading-[1.55] text-akb-muted">
              Welcome to {DEFAULT_SITE_SETTINGS.brandName}! Reach out directly
              for grocery enquiries and customer support.
            </p>

            <a
              href={`tel:${DEFAULT_SITE_SETTINGS.supportPhone.replace(/[^+\d]/g, '')}`}
              className="flex items-center gap-2.5 rounded-[10px] border border-akb-border bg-akb-surface px-3 py-2.5 font-display text-[13.5px] font-medium text-akb-text transition-colors duration-150 hover:border-akb-blue/40 hover:text-akb-blue"
            >
              <Phone className="h-4 w-4 shrink-0 text-akb-blue" aria-hidden="true" />
              <span className="tabular-nums">
                {DEFAULT_SITE_SETTINGS.supportPhone}
              </span>
            </a>

            <a
              href={`mailto:${DEFAULT_SITE_SETTINGS.supportEmail}`}
              className="flex items-center gap-2.5 rounded-[10px] border border-akb-border bg-akb-surface px-3 py-2.5 font-display text-[13.5px] font-medium text-akb-text transition-colors duration-150 hover:border-akb-blue/40 hover:text-akb-blue"
            >
              <Mail className="h-4 w-4 shrink-0 text-akb-blue" aria-hidden="true" />
              <span className="truncate">
                {DEFAULT_SITE_SETTINGS.supportEmail}
              </span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close customer assistance' : 'Open customer assistance'}
        aria-expanded={open}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-akb-blue text-white shadow-[0_8px_22px_rgba(52,56,184,0.3)] transition-transform duration-150 hover:scale-[1.05] hover:bg-akb-blue-hover active:scale-[0.98]"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Headset className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
