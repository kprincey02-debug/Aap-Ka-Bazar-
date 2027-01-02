import { Film, Play } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import type { GalleryVideoItem } from '../../services/galleryService';

export interface VideoShowcaseProps {
  videos: GalleryVideoItem[];
  onPlayVideo: (
    video: GalleryVideoItem,
    triggerEl: HTMLButtonElement | null,
  ) => void;
}

export function VideoShowcase({ videos, onPlayVideo }: VideoShowcaseProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      id="video-showcase"
      aria-labelledby="video-showcase-heading"
      className="reveal-section bg-akb-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
            Watch Our Story
          </p>
          <h2
            id="video-showcase-heading"
            className="mt-2.5 font-display text-[28px] leading-[1.2] font-bold text-akb-text sm:text-[36px]"
          >
            Experience Aap Ka Bazar in Motion.
          </h2>
          <p className="mt-3 font-body text-[15px] leading-[1.7] text-akb-muted">
            Watch store tours, product showcases and brand presentation videos.
          </p>
        </div>

        {videos.length === 0 ? (
          <div className="mx-auto mt-10 max-w-[780px] rounded-[22px] border border-dashed border-akb-border bg-akb-surface px-6 py-14 text-center sm:px-10">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-akb-white text-akb-blue shadow-[0_8px_22px_rgba(52,56,184,0.1)]">
              <Film className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-[19px] font-semibold text-akb-text">
              Store videos coming soon
            </h3>
            <p className="mx-auto mt-2.5 max-w-[500px] font-body text-[14.5px] leading-[1.7] text-akb-muted">
              Verified store tour and category showcase videos will appear here
              once uploaded and published by the Aap Ka Bazar team.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <article
                key={video.id}
                className="group overflow-hidden rounded-[18px] border border-akb-border bg-akb-white shadow-[0_8px_24px_rgba(32,33,36,0.04)] transition-shadow duration-300 hover:shadow-[0_16px_38px_rgba(32,33,36,0.09)]"
              >
                <button
                  type="button"
                  onClick={(event) => onPlayVideo(video, event.currentTarget)}
                  aria-label={`Play video: ${video.title}`}
                  className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-akb-blue"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-akb-text">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-akb-text/25 transition-colors group-hover:bg-akb-text/35"
                    >
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-akb-yellow text-akb-text shadow-lg transition-transform duration-200 group-hover:scale-105">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </span>
                    {video.durationLabel && (
                      <span className="absolute right-3 bottom-3 rounded bg-akb-text/80 px-2 py-0.5 font-display text-[11.5px] font-medium text-akb-white">
                        {video.durationLabel}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-[16px] font-semibold text-akb-text group-hover:text-akb-blue">
                      {video.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 font-body text-[14px] leading-[1.6] text-akb-muted">
                      {video.description}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
