import { ImageIcon, Loader2 } from 'lucide-react';
import type { GalleryMediaItem } from '../../services/galleryService';
import { GalleryImageCard } from './GalleryImageCard';

export interface GalleryGridProps {
  items: GalleryMediaItem[];
  totalCount: number;
  categoryLabel: string;
  hasMore: boolean;
  loadingMore?: boolean;
  onLoadMore: () => void;
  onResetFilter: () => void;
  onOpenImage: (
    item: GalleryMediaItem,
    triggerEl: HTMLButtonElement | null,
  ) => void;
}

export function GalleryGrid({
  items,
  totalCount,
  categoryLabel,
  hasMore,
  loadingMore = false,
  onLoadMore,
  onResetFilter,
  onOpenImage,
}: GalleryGridProps) {
  return (
    <section
      aria-labelledby="gallery-filtered-heading"
      className="bg-akb-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-[12px] font-semibold tracking-[0.14em] text-akb-blue uppercase">
              Filtered Collection
            </p>
            <h2
              id="gallery-filtered-heading"
              className="mt-2 font-display text-[28px] leading-[1.2] font-bold text-akb-text sm:text-[34px]"
            >
              {categoryLabel}
            </h2>
          </div>
          <p className="font-body text-[14px] text-akb-muted">
            Showing <strong className="font-semibold text-akb-text">{items.length}</strong>{' '}
            of <strong className="font-semibold text-akb-text">{totalCount}</strong>{' '}
            {totalCount === 1 ? 'image' : 'images'}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-akb-border bg-akb-surface px-6 py-16 text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-akb-white text-akb-blue shadow-sm">
              <ImageIcon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-[18px] font-semibold text-akb-text">
              No images in this category yet
            </h3>
            <p className="mx-auto mt-2 max-w-[420px] font-body text-[14.5px] leading-[1.6] text-akb-muted">
              Approved photographs for this section will appear here once added
              to the media library.
            </p>
            <button
              type="button"
              onClick={onResetFilter}
              className="mt-6 inline-flex h-[44px] cursor-pointer items-center justify-center rounded-[10px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white transition-colors hover:bg-akb-blue-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-blue"
            >
              View All Images
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <GalleryImageCard
                  key={item.id}
                  item={item}
                  aspectClassName="aspect-[4/3]"
                  onOpen={onOpenImage}
                />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  disabled={loadingMore}
                  onClick={onLoadMore}
                  className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-akb-blue bg-akb-white px-7 font-display text-[14px] font-semibold text-akb-blue transition-colors hover:bg-akb-blue hover:text-akb-white disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-akb-blue"
                >
                  {loadingMore && (
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  {loadingMore ? 'Loading Images...' : 'Load More Images'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
