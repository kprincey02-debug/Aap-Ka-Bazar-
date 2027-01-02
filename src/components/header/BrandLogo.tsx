import { useState, type MouseEvent } from 'react';
import { DEFAULT_LOGO_SRC } from './types';

export interface BrandLogoProps {
  logoSrc?: string;
  onNavigate?: (href: string) => void;
  showTagline?: boolean;
  variant?: 'desktop' | 'mobile' | 'drawer';
}

export function BrandLogo({
  logoSrc = DEFAULT_LOGO_SRC,
  onNavigate,
  showTagline = false,
  variant = 'desktop',
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('/');
    }
  };

  const frameDimensions =
    variant === 'desktop'
      ? 'w-[168px] h-[108px] lg:w-[178px] lg:h-[114px]'
      : variant === 'drawer'
        ? 'w-[128px] h-[82px]'
        : 'w-[92px] h-[58px]';

  const imgDimensions =
    variant === 'desktop'
      ? 'w-[168px] lg:w-[178px] aspect-square'
      : variant === 'drawer'
        ? 'w-[128px] aspect-square'
        : 'w-[92px] aspect-square';

  return (
    <a
      href="/"
      onClick={handleClick}
      className="group inline-flex shrink-0 flex-col items-start gap-1.5 rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-blue"
      aria-label="Aap Ka Bazar — Go to homepage"
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-[8px] bg-akb-yellow ${frameDimensions}`}
      >
        {imageError ? (
          <span className="px-2 text-center font-display text-[13px] font-bold leading-tight tracking-tight text-akb-blue">
            AAP KA BAZAR
          </span>
        ) : (
          <img
            src={logoSrc}
            alt="Aap Ka Bazar"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`max-w-none shrink-0 object-contain object-center select-none ${imgDimensions}`}
          />
        )}
      </div>

      {showTagline && (
        <span className="whitespace-nowrap font-body text-[11.5px] font-normal leading-none text-akb-muted transition-colors duration-150 group-hover:text-akb-text">
          Your Everyday Shopping Destination
        </span>
      )}
    </a>
  );
}
