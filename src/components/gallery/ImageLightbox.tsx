import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, Loader2, X } from 'lucide-react';
import type { GalleryMediaItem } from '../../services/galleryService';

export interface ImageLightboxProps {
  items: GalleryMediaItem[];
  activeIndex: number | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
  restoreFocusRef?: React.RefObject<HTMLElement | null>;
}

const SWIPE_THRESHOLD_PX = 48;

export function ImageLightbox({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
  restoreFocusRef,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;
  const canGoPrev = isOpen && activeIndex > 0;
  const canGoNext = isOpen && activeIndex < items.length - 1;

  useEffect(() => {
    if (isOpen && currentItem) {
      setImageLoading(true);
      setImageError(false);
    }
  }, [isOpen, currentItem]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft') {
        if (activeIndex > 0) {
          event.preventDefault();
          onChangeIndex(activeIndex - 1);
        }
        return;
      }
      if (event.key === 'ArrowRight') {
        if (activeIndex < items.length - 1) {
          event.preventDefault();
          onChangeIndex(activeIndex + 1);
        }
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      restoreFocusRef?.current?.focus();
    };
  }, [isOpen, activeIndex, items.length, onChangeIndex, onClose, restoreFocusRef]);

  if (!isOpen || !currentItem || activeIndex === null) {
    return null;
  }

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) {
      return;
    }
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') {
      return;
    }
    const delta = endX - startX;
    if (delta > SWIPE_THRESHOLD_PX && canGoPrev) {
      onChangeIndex(activeIndex - 1);
    } else if (delta < -SWIPE_THRESHOLD_PX && canGoNext) {
      onChangeIndex(activeIndex + 1);
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      aria-describedby="lightbox-description"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-akb-text/95 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4">
        <span
          aria-live="polite"
          className="inline-flex items-center rounded-md bg-white/10 px-3 py-1 font-display text-[13px] font-semibold text-akb-white"
        >
          {activeIndex + 1} of {items.length}
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/12 text-akb-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-yellow"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative mx-auto my-4 flex w-full max-w-[1200px] flex-1 items-center justify-center overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          disabled={!canGoPrev}
          onClick={() => {
            if (canGoPrev) {
              onChangeIndex(activeIndex - 1);
            }
          }}
          aria-label="Previous image"
          className="absolute left-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-akb-text/70 text-akb-white shadow-lg transition-all hover:bg-akb-blue disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-akb-text/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-yellow sm:left-2 sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>

        <div className="relative flex max-h-[68vh] w-full max-w-[960px] items-center justify-center px-12 sm:px-16">
          {imageLoading && !imageError && (
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center"
            >
              <Loader2 className="h-8 w-8 animate-spin text-akb-yellow" />
            </div>
          )}

          {imageError ? (
            <div className="flex min-h-[260px] w-full max-w-[480px] flex-col items-center justify-center gap-3 rounded-[16px] border border-white/15 bg-white/5 px-6 text-center text-white/80">
              <ImageOff className="h-9 w-9 text-white/60" aria-hidden="true" />
              <p className="font-display text-[15px] font-medium">
                Unable to display this image right now.
              </p>
            </div>
          ) : (
            <img
              key={currentItem.id}
              src={currentItem.imageUrl}
              alt={currentItem.altText}
              onLoad={() => setImageLoading(false)}
              onError={() => {
                setImageLoading(false);
                setImageError(true);
              }}
              className={`max-h-[68vh] w-auto max-w-full rounded-[14px] object-contain shadow-2xl transition-opacity duration-200 ${
                imageLoading ? 'opacity-0' : 'opacity-100'
              }`}
            />
          )}
        </div>

        <button
          type="button"
          disabled={!canGoNext}
          onClick={() => {
            if (canGoNext) {
              onChangeIndex(activeIndex + 1);
            }
          }}
          aria-label="Next image"
          className="absolute right-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-akb-text/70 text-akb-white shadow-lg transition-all hover:bg-akb-blue disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-akb-text/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-yellow sm:right-2 sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {/* Caption Bar */}
      <div className="mx-auto w-full max-w-[760px] text-center">
        <h2
          id="lightbox-title"
          className="font-display text-[18px] font-semibold text-akb-white sm:text-[20px]"
        >
          {currentItem.title}
        </h2>
        <p
          id="lightbox-description"
          className="mt-1.5 font-body text-[14px] leading-[1.6] text-white/80"
        >
          {currentItem.description}
        </p>
      </div>
    </div>
  );
}
