import { useEffect, useState } from 'react';
import { fetchCmsPage } from '../../services/groceryCmsService';
import {
  MANAGED_PAGES,
  safeHex,
  safeHref,
  safeMediaUrl,
  type CmsSection,
} from '../../types/cms';

export function PublishedCmsSections({
  pageId,
  onNavigate,
}: {
  pageId: string;
  onNavigate?: (href: string) => void;
}) {
  const [sections, setSections] = useState<CmsSection[]>([]);

  useEffect(() => {
    const meta = MANAGED_PAGES.find((p) => p.pageId === pageId);
    if (!meta) return;
    let active = true;
    void fetchCmsPage(meta.pageId, meta.pageName, meta.slug).then((doc) => {
      if (!active || doc.status !== 'published') return;
      setSections(doc.publishedSections.filter((s) => s.visible));
    });
    return () => {
      active = false;
    };
  }, [pageId]);

  if (sections.length === 0) return null;

  return (
    <div className="w-full">
      {sections.map((sec) => {
        const visCls =
          sec.showDesktop && sec.showMobile
            ? 'block'
            : sec.showDesktop
              ? 'hidden md:block'
              : sec.showMobile
                ? 'block md:hidden'
                : 'hidden';
        const padCls =
          sec.paddingY === 'compact'
            ? 'py-8'
            : sec.paddingY === 'spacious'
              ? 'py-16 md:py-20'
              : 'py-12';
        const alignCls =
          sec.alignment === 'center' ? 'text-center items-center' : 'text-left items-start';
        const imgUrl = safeMediaUrl(sec.imageUrl, '');
        const btnHref = safeHref(sec.buttonUrl, '/products');

        return (
          <section
            key={sec.id}
            className={`${visCls} ${padCls} w-full`}
            style={{
              backgroundColor: safeHex(sec.bgColor, '#FFFFFF'),
              color: safeHex(sec.textColor, '#202124'),
            }}
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
              <div className={`flex flex-col gap-3 ${alignCls}`}>
                {imgUrl && (
                  <img
                    src={imgUrl}
                    alt={sec.heading || 'Promotional section'}
                    className="mb-3 max-h-[380px] w-full rounded-[16px] object-cover"
                  />
                )}
                {sec.heading && (
                  <h2 className="font-display text-[26px] font-bold leading-tight sm:text-[32px]">
                    {sec.heading}
                  </h2>
                )}
                {sec.subheading && (
                  <p className="max-w-[60ch] font-display text-[15px] font-medium opacity-85">
                    {sec.subheading}
                  </p>
                )}
                {sec.body && (
                  <p className="max-w-[68ch] whitespace-pre-line font-body text-[14.5px] leading-[1.7] opacity-80">
                    {sec.body}
                  </p>
                )}
                {sec.buttonText && (
                  <a
                    href={btnHref}
                    onClick={(e) => {
                      if (btnHref.startsWith('/') && onNavigate) {
                        e.preventDefault();
                        onNavigate(btnHref);
                      }
                    }}
                    className="mt-2 inline-flex h-[44px] items-center justify-center rounded-[10px] px-6 font-display text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: safeHex(sec.accentColor, '#16803C') }}
                  >
                    {sec.buttonText}
                  </a>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
