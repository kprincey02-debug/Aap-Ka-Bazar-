import { useEffect, useMemo, useRef } from 'react';
import { X } from 'lucide-react';
import type { GalleryVideoItem } from '../../services/galleryService';
import { parseVideoSource } from '../../utils/galleryUtils';

export interface VideoModalProps {
  video: GalleryVideoItem | null;
  onClose: () => void;
  restoreFocusRef?: React.RefObject<HTMLElement | null>;
}

export function VideoModal({
  video,
  onClose,
  restoreFocusRef,
}: VideoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const directVideoRef = useRef<HTMLVideoElement | null>(null);

  const parsedSource = useMemo(
    () => (video ? parseVideoSource(video.videoUrl) : null),
    [video],
  );

  useEffect(() => {
    if (!video) {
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
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      if (directVideoRef.current) {
        directVideoRef.current.pause();
      }
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      restoreFocusRef?.current?.focus();
    };
  }, [video, onClose, restoreFocusRef]);

  if (!video) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-akb-text/90 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-[960px] overflow-hidden rounded-[20px] bg-akb-text shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div className="min-w-0">
            <h2
              id="video-modal-title"
              className="truncate font-display text-[17px] font-semibold text-akb-white"
            >
              {video.title}
            </h2>
            {video.description && (
              <p className="mt-0.5 line-clamp-1 font-body text-[13.5px] text-white/75">
                {video.description}
              </p>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-akb-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-yellow"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          {!parsedSource ? (
            <div className="flex h-full w-full items-center justify-center px-6 text-center font-body text-[14.5px] text-white/80">
              This video format cannot be embedded right now.
            </div>
          ) : parsedSource.provider === 'direct' ? (
            <video
              ref={directVideoRef}
              src={parsedSource.embedUrl}
              poster={video.thumbnailUrl}
              controls
              playsInline
              className="h-full w-full"
            />
          ) : (
            <iframe
              src={parsedSource.embedUrl}
              title={video.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </div>
  );
}
