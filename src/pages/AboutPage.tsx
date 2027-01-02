import { useEffect, useState } from 'react';
import {
  AboutCTA,
  AboutHero,
  BusinessHighlights,
  CommitmentSection,
  FounderSection,
  JourneyTimeline,
  MissionVision,
  ProductCategories,
  WhoWeAre,
  WhyChooseUs,
} from '../components/about';
import {
  fetchAboutPageContent,
  type AboutPageContent,
} from '../services/aboutService';

export interface AboutPageProps {
  onNavigate?: (href: string) => void;
}

const ABOUT_SEO_TITLE = 'About Aap Ka Bazar | Our Story, Mission & Journey';
const ABOUT_SEO_DESCRIPTION =
  'Discover Aap Ka Bazar, an Indian supermarket and online grocery shopping brand established in 2005. Learn about our journey, mission, vision and everyday shopping experience.';

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [content, setContent] = useState<AboutPageContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await fetchAboutPageContent();
        if (active) {
          setContent(data);
        }
      } catch {
        if (active) {
          setError('Unable to load About Us information right now.');
        }
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.title = ABOUT_SEO_TITLE;
    const descMeta = document.querySelector('meta[name="description"]');
    descMeta?.setAttribute('content', ABOUT_SEO_DESCRIPTION);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    ogTitle?.setAttribute('content', ABOUT_SEO_TITLE);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    ogDesc?.setAttribute('content', ABOUT_SEO_DESCRIPTION);
  }, []);

  if (error) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="font-display text-[16px] font-semibold text-akb-text">
          {error}
        </p>
      </main>
    );
  }

  if (!content) {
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
      <AboutHero content={content.hero} onNavigate={onNavigate} />
      <WhoWeAre content={content.whoWeAre} />
      <JourneyTimeline content={content.journey} />
      <MissionVision mission={content.mission} vision={content.vision} />
      <BusinessHighlights content={content.businessHighlights} />
      <ProductCategories
        content={content.productCategories}
        onNavigate={onNavigate}
      />
      <WhyChooseUs content={content.whyChooseUs} />
      <FounderSection content={content.founders} />
      <CommitmentSection content={content.commitment} />
      <AboutCTA content={content.callToAction} onNavigate={onNavigate} />
    </main>
  );
}
