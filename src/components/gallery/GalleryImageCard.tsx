import { useState } from 'react';
import { Expand, ImageOff } from 'lucide-react';
import type { GalleryMediaItem } from '../../services/galleryService';

export interface GalleryImageCardProps {
  item: GalleryMediaItem;
  aspectClassName?: string;
  showDescription?: boolean;
  onOpen: (item: GalleryMediaItem, triggerEl: HTMLButtonElement | null) => void;
  className?: string;
}

export function GalleryImageCard({
  item,
  aspectClassName = 'aspect-[4/3]',
  showDescription = true,
  onOpen,
  className = '',
}: GalleryImageCardProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <article
      className={`group overflow-hidden rounded-[18px] border border-akb-border bg-akb-white shadow-[0_8px_24px_rgba(32,33,36,0.04)] transition-shadow duration-300 hover:shadow-[0_16px_38px_rgba(32,33,36,0.09)] ${className}`}
    >
      <button
        type="button"
        onClick={(event) => onOpen(item, event.currentTarget)}
        aria-label={`View larger image: ${item.title}`}
        className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-akb-blue"
      >
        <div
          className={`relative w-full overflow-hidden bg-akb-surface ${aspectClassName}`}
        >
          {hasError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-akb-muted">
              <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
              <span className="font-display text-[13px] font-medium">
                Preview unavailable
              </span>
            </div>
          ) : (
            <img
              src={item.thumbnailUrl || item.imageUrl}
              alt={item.altText}
              loading="lazy"
              onError={() => setHasError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
            />
          )}

          {/* Subtle hover overlay with expand cue */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-akb-text/30 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-akb-white/95 text-akb-blue shadow-sm">
              <Expand className="h-4 w-4" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-[16px] leading-[1.35] font-semibold text-akb-text transition-colors group-hover:text-akb-blue">
            {item.title}
          </h3>
          {showDescription && (
            <p className="mt-1.5 line-clamp-2 font-body text-[14px] leading-[1.6] text-akb-muted">
              {item.description}
            </p>
          )}
        </div>
      </button>
    </article>
  );
}
