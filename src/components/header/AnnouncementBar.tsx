import { DEFAULT_SUPPORT_PHONE } from './types';

export interface AnnouncementBarProps {
  supportPhone?: string;
}

export function AnnouncementBar({
  supportPhone = DEFAULT_SUPPORT_PHONE,
}: AnnouncementBarProps) {
  const sanitizedTel = supportPhone.replace(/[^+\d]/g, '');

  return (
    <div
      className="w-full bg-akb-yellow text-akb-text border-b border-black/5"
      role="region"
      aria-label="Store announcements"
    >
      <div className="mx-auto flex min-h-[34px] max-w-[1360px] items-center justify-between gap-3 px-4 py-1 font-display text-[11.5px] font-medium leading-tight sm:px-6 md:min-h-[40px] md:text-[12px] lg:grid lg:grid-cols-3 lg:px-8 lg:text-[13px]">
        <span className="min-w-0 truncate whitespace-nowrap lg:justify-self-start">
          Welcome to Aap Ka Bazar!
        </span>

        <span className="hidden whitespace-nowrap text-center md:inline lg:justify-self-center">
          Your Everyday Shopping Destination.
        </span>

        <a
          href={`tel:${sanitizedTel}`}
          className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-akb-blue focus-visible:rounded-sm lg:justify-self-end"
          aria-label={`Call customer support at ${supportPhone}`}
        >
          <span className="hidden sm:inline">Customer Support: </span>
          <span className="tabular-nums">{supportPhone}</span>
        </a>
      </div>
    </div>
  );
}
