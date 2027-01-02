import type { MouseEvent } from 'react';
import { ShoppingBag } from 'lucide-react';

export interface ShopOnlineButtonProps {
  onNavigate?: (href: string) => void;
  fullWidth?: boolean;
  onAfterClick?: () => void;
}

export function ShopOnlineButton({
  onNavigate,
  fullWidth = false,
  onAfterClick,
}: ShopOnlineButtonProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('/shop');
    }
    onAfterClick?.();
  };

  return (
    <a
      href="/shop"
      onClick={handleClick}
      className={`inline-flex h-[40px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-akb-blue px-5 font-display text-[13.5px] font-semibold tracking-[0.02em] text-akb-white shadow-[0_2px_8px_rgba(52,56,184,0.22)] transition-[background-color,box-shadow,transform] duration-150 hover:bg-akb-blue-hover hover:shadow-[0_4px_12px_rgba(52,56,184,0.28)] active:scale-[0.98] whitespace-nowrap ${
        fullWidth ? 'w-full h-[46px] text-[14px]' : ''
      }`}
    >
      <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>SHOP ONLINE</span>
    </a>
  );
}
