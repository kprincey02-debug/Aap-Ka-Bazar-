import { useEffect } from 'react';
import {
  DeliveryPickup,
  FoodServices,
  GroceryServices,
  HomeEssentials,
  OnlineShopping,
  PersonalCareServices,
  ServicesCTA,
  ServicesHero,
  ServicesOverview,
  WhyChooseServices,
} from '../components/services';
import { useAppContext } from '../contexts/AppContext';
import { useServicesPage } from '../hooks/useServicesPage';
import { safeHref } from '../types/cms';

export interface ServicesPageProps {
  onNavigate?: (href: string) => void;
}

const SERVICES_SEO_TITLE =
  'Aap Ka Bazar Services | Grocery, Food & Household Essentials';
const SERVICES_SEO_DESCRIPTION =
  'Explore Aap Ka Bazar services, including grocery shopping, dry fruits, personal care, household essentials and online shopping options.';

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const { content, loading, error, retry } = useServicesPage();
  const { servicesConfig, membershipsConfig } = useAppContext();
  const liveServices = servicesConfig.filter((s) => s.published);
  const livePlans = membershipsConfig.filter((p) => p.published);

  useEffect(() => {
    document.title = SERVICES_SEO_TITLE;
    const descMeta = document.querySelector('meta[name="description"]');
    descMeta?.setAttribute('content', SERVICES_SEO_DESCRIPTION);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    ogTitle?.setAttribute('content', SERVICES_SEO_TITLE);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    ogDesc?.setAttribute('content', SERVICES_SEO_DESCRIPTION);
  }, []);

  if (error) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="font-display text-[16px] font-semibold text-akb-text">
          {error}
        </p>
        <button
          type="button"
          onClick={() => void retry()}
          className="mt-4 inline-flex h-[44px] items-center justify-center rounded-[8px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-akb-white hover:bg-akb-blue-hover"
        >
          Try Again
        </button>
      </main>
    );
  }

  if (loading || !content) {
    return (
      <main
        aria-busy="true"
        className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-4 py-6">
            <div className="h-3 w-28 animate-pulse rounded bg-akb-border" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-akb-border" />
            <div className="h-5 w-1/2 animate-pulse rounded bg-akb-border" />
            <div className="h-20 w-full animate-pulse rounded bg-akb-surface" />
          </div>
          <div className="aspect-[4/3] w-full animate-pulse rounded-[20px] bg-akb-surface" />
        </div>
      </main>
    );
  }

  return (
    <main className="w-full overflow-x-clip bg-akb-white">
      <ServicesHero content={content.hero} onNavigate={onNavigate} />
      <ServicesOverview
        content={content.serviceOverview}
        onNavigate={onNavigate}
      />
      <GroceryServices
        content={content.groceryServices}
        onNavigate={onNavigate}
      />
      <FoodServices content={content.foodServices} onNavigate={onNavigate} />
      <PersonalCareServices
        content={content.personalCare}
        onNavigate={onNavigate}
      />
      <HomeEssentials
        content={content.homeEssentials}
        onNavigate={onNavigate}
      />
      <OnlineShopping
        content={content.onlineShopping}
        onNavigate={onNavigate}
      />
      <DeliveryPickup content={content.deliveryPickup} />
      {liveServices.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-[26px] font-bold text-akb-text">
            Store Services
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {liveServices.map((srv) => (
              <div key={srv.id} className="flex flex-col rounded-[16px] border border-akb-border bg-akb-surface p-5">
                <p className="font-display text-[11px] font-bold uppercase tracking-wider text-akb-blue">
                  {srv.category}
                </p>
                <h3 className="mt-1 font-display text-[16.5px] font-bold text-akb-text">
                  {srv.name}
                </h3>
                <p className="mt-1.5 flex-1 font-body text-[13.5px] text-akb-muted">
                  {srv.description}
                </p>
                {srv.buttonText && (
                  <button
                    type="button"
                    onClick={() => onNavigate?.(safeHref(srv.buttonLink, '/products'))}
                    className="mt-4 cursor-pointer self-start font-display text-[13px] font-bold text-akb-blue hover:underline"
                  >
                    {srv.buttonText} →
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
      {livePlans.length > 0 && (
        <section className="bg-akb-surface py-14">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-[26px] font-bold text-akb-text">
              Membership & Savings Plans
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {livePlans.map((plan) => (
                <div key={plan.id} className={`rounded-[18px] border bg-white p-6 ${plan.featured ? 'border-[#080808] ring-2 ring-[#FFDE00]' : 'border-akb-border'}`}>
                  <h3 className="font-display text-[18px] font-bold text-akb-text">{plan.name}</h3>
                  <p className="font-body text-[12.5px] text-akb-muted">{plan.duration}</p>
                  <p className="mt-3 font-display text-[28px] font-bold text-akb-text tabular-nums">
                    ₹{plan.promoPrice > 0 ? plan.promoPrice : plan.regularPrice}
                  </p>
                  <p className="mt-2 font-body text-[13.5px] text-akb-muted">{plan.description}</p>
                  {plan.benefits.length > 0 && (
                    <ul className="mt-3 space-y-1 font-body text-[13px] text-akb-text">
                      {plan.benefits.map((b, i) => <li key={i}>• {b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <WhyChooseServices content={content.whyChooseUs} />
      <ServicesCTA content={content.finalCTA} onNavigate={onNavigate} />
    </main>
  );
}
