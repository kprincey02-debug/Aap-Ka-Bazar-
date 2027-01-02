import { useEffect, useState } from 'react';
import { Copy, Check, Tag, ArrowRight } from 'lucide-react';
import { PublishedCmsSections } from '../components/cms/PublishedCmsSections';
import { fetchBanners, fetchOffers } from '../services/groceryCmsService';
import { safeHref, safeMediaUrl, type BannerRecord, type OfferRecord } from '../types/cms';

export function OffersPage({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [offers, setOffers] = useState<OfferRecord[]>([]);
  const [banners, setBanners] = useState<BannerRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void Promise.all([fetchOffers(true), fetchBanners(true)]).then(([o, b]) => {
      if (!active) return;
      setOffers(o);
      setBanners(b.filter((row) => row.placement === 'offer' || row.placement === 'festival' || row.placement === 'promo'));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const copyCode = (code: string) => {
    void navigator.clipboard.writeText(code);
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2200);
  };

  return (
    <main className="min-h-[65vh] bg-akb-surface py-10 md:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-[#16803C]">
              Live Deals & Discounts
            </p>
            <h1 className="mt-1 font-display text-[30px] font-bold text-akb-text sm:text-[36px]">
              Offers & Savings
            </h1>
            <p className="mt-1 font-body text-[14.5px] text-akb-muted">
              Current promotions and coupon codes published by AAPKA BAZAAR.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-[10px] bg-akb-blue px-5 font-display text-[13.5px] font-semibold text-white hover:bg-akb-blue-hover"
          >
            Shop Products
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {banners.length > 0 && (
          <div className="mb-8 grid gap-4 md:grid-cols-2">
            {banners.map((b) => (
              <div
                key={b.id}
                className="relative overflow-hidden rounded-[18px] border border-akb-border bg-white shadow-sm"
              >
                {safeMediaUrl(b.desktopImageUrl, '') && (
                  <img
                    src={safeMediaUrl(b.desktopImageUrl, '')}
                    alt={b.title}
                    className="h-48 w-full object-cover"
                  />
                )}
                <div className="p-5">
                  <h2 className="font-display text-[20px] font-bold text-akb-text">{b.title}</h2>
                  {b.subheading && (
                    <p className="mt-1 font-body text-[13.5px] text-akb-muted">{b.subheading}</p>
                  )}
                  {b.buttonText && (
                    <button
                      type="button"
                      onClick={() => onNavigate(safeHref(b.buttonUrl, '/products'))}
                      className="mt-3 inline-flex cursor-pointer items-center gap-1.5 font-display text-[13.5px] font-bold text-[#16803C] hover:underline"
                    >
                      {b.buttonText}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {loading ? (
          <p className="py-12 text-center font-body text-akb-muted">Loading live offers…</p>
        ) : offers.length === 0 ? (
          <div className="rounded-[18px] border border-dashed border-akb-border bg-white px-6 py-14 text-center">
            <Tag className="mx-auto h-9 w-9 text-[#16803C]" />
            <h2 className="mt-3 font-display text-[19px] font-bold text-akb-text">
              No active offers right now
            </h2>
            <p className="mt-1 font-body text-[14px] text-akb-muted">
              Check back soon for seasonal discounts and festival deals, or explore our grocery catalog.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="mt-5 inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[10px] bg-akb-blue px-5 font-display text-[13.5px] font-semibold text-white hover:bg-akb-blue-hover"
            >
              Browse Groceries
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="flex flex-col overflow-hidden rounded-[18px] border border-akb-border bg-white shadow-xs"
              >
                {safeMediaUrl(offer.imageUrl, '') ? (
                  <img
                    src={safeMediaUrl(offer.imageUrl, '')}
                    alt={offer.title}
                    className="h-44 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-36 items-center justify-center bg-[#EAF7ED] font-display text-[22px] font-bold text-[#10552B]">
                    {offer.offerType === 'percentage'
                      ? `${offer.discountValue}% OFF`
                      : offer.offerType === 'flat'
                        ? `₹${offer.discountValue} OFF`
                        : 'SPECIAL OFFER'}
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="self-start rounded-full bg-[#EAF7ED] px-2.5 py-0.5 font-display text-[11px] font-bold uppercase text-[#10552B]">
                    {offer.offerType.replace(/_/g, ' ')}
                  </span>
                  <h3 className="mt-2 font-display text-[18px] font-bold text-akb-text">
                    {offer.title}
                  </h3>
                  <p className="mt-1 font-body text-[13.5px] text-akb-muted">
                    {offer.description}
                  </p>
                  {offer.minOrderValue > 0 && (
                    <p className="mt-2 font-body text-[12px] text-akb-muted">
                      Minimum order: ₹{offer.minOrderValue}
                    </p>
                  )}
                  {offer.couponCode && (
                    <div className="mt-4 flex items-center justify-between rounded-[10px] border border-dashed border-[#16803C] bg-[#EAF7ED] px-3 py-2">
                      <span className="font-mono text-[13.5px] font-bold text-[#10552B]">
                        {offer.couponCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyCode(offer.couponCode)}
                        className="inline-flex cursor-pointer items-center gap-1 font-display text-[12px] font-semibold text-[#16803C]"
                      >
                        {copiedCode === offer.couponCode ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <PublishedCmsSections pageId="offers" onNavigate={onNavigate} />
    </main>
  );
}
