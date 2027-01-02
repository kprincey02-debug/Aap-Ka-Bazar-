import { MessageCircle } from 'lucide-react';

export interface WhatsAppButtonProps {
  /** Verified WhatsApp number with country code and no spaces/symbols (e.g. "919150030303"). */
  phoneNumber?: string;
}

export function WhatsAppButton({
  phoneNumber = '919150030303',
}: WhatsAppButtonProps) {
  const digits = phoneNumber.replace(/\D/g, '');
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    'Hello Aap Ka Bazar, I have a question about shopping.',
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Aap Ka Bazar on WhatsApp"
      className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-akb-yellow text-akb-text shadow-[0_8px_22px_rgba(32,33,36,0.18)] transition-[transform,box-shadow] duration-150 hover:scale-[1.05] hover:shadow-[0_10px_26px_rgba(32,33,36,0.24)] active:scale-[0.98]"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
    </a>
  );
}
