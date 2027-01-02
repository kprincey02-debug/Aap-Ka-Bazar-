import { STORE_ASSETS } from './productService';

export const ABOUT_ASSETS = {
  heroRetailStore: '/src/assets/images/about_hero_retail_store_1797861756799.jpg',
  commitmentShopping: '/src/assets/images/about_commitment_shopping_1797861758248.jpg',
  supermarketInterior: STORE_ASSETS.supermarketInterior,
  staplesGrains: STORE_ASSETS.staplesGrains,
  dryFruitsNuts: STORE_ASSETS.dryFruitsNuts,
  snacksEssentials: STORE_ASSETS.snacksEssentials,
} as const;

export interface AboutMilestone {
  id: string;
  period: string;
  title: string;
  description: string;
  icon: 'store' | 'basket' | 'cart' | 'digital';
}

export interface AboutHighlightStat {
  id: string;
  label: string;
  value: string;
  description: string;
  icon: 'calendar' | 'cart' | 'package' | 'award';
  requiresConfirmation?: boolean;
}

export interface AboutCategoryCard {
  id: string;
  title: string;
  description: string;
  href: string;
  imageUrl?: string;
  illustrationKey?: 'personal-care' | 'home-essentials' | 'kitchen-lifestyle';
}

export interface AboutDifferenceItem {
  id: string;
  title: string;
  description: string;
  icon: 'layers' | 'award' | 'cart' | 'package' | 'headset';
}

export interface FounderProfile {
  id: string;
  name: string;
  photoUrl?: string;
  displayOrder: number;
  visible: boolean;
}

export interface AboutPageContent {
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  whoWeAre: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    highlights: string[];
    imageUrl: string;
    imageAlt: string;
    ctaLabel: string;
  };
  journey: {
    eyebrow: string;
    heading: string;
    description: string;
    milestones: AboutMilestone[];
  };
  mission: {
    heading: string;
    description: string;
  };
  vision: {
    heading: string;
    description: string;
  };
  businessHighlights: {
    heading: string;
    description: string;
    note: string;
    items: AboutHighlightStat[];
  };
  productCategories: {
    eyebrow: string;
    heading: string;
    description: string;
    items: AboutCategoryCard[];
  };
  whyChooseUs: {
    eyebrow: string;
    heading: string;
    description: string;
    items: AboutDifferenceItem[];
  };
  founders: {
    eyebrow: string;
    heading: string;
    description: string;
    items: FounderProfile[];
  };
  commitment: {
    heading: string;
    paragraphs: string[];
    imageUrl: string;
    imageAlt: string;
  };
  callToAction: {
    heading: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  updatedAt: string;
}

const DEFAULT_ABOUT_CONTENT: AboutPageContent = {
  hero: {
    eyebrow: 'GET TO KNOW US',
    heading: 'About Aap Ka Bazar',
    subheading: 'Your Everyday Shopping Destination.',
    description:
      'Discover our journey, our values and our commitment to making everyday shopping convenient.',
    imageUrl: ABOUT_ASSETS.heroRetailStore,
    imageAlt:
      'Spacious modern Aap Ka Bazar supermarket interior with fresh produce display stands and stocked grocery aisles',
    primaryCtaLabel: 'EXPLORE OUR JOURNEY',
    secondaryCtaLabel: 'CONTACT US',
    secondaryCtaHref: '/contact',
  },
  whoWeAre: {
    eyebrow: 'WHO WE ARE',
    heading: 'Welcome to Aap Ka Bazar.',
    paragraphs: [
      'Aap Ka Bazar, operated by Aap Ka Bazar Tradeweb LLP, is a supermarket and online grocery shopping brand focused on bringing everyday essentials and a diverse range of products together.',
      'Since its beginning, our aim has been to make shopping convenient by offering customers a wide selection of grocery, food, personal care and household products.',
      'Our journey combines traditional retail experience with the convenience of online shopping.',
    ],
    highlights: [
      'Established in 2005',
      'Online Shopping Since 2021',
      'Wide Product Selection',
      'Multiple National and Imported Brands',
    ],
    imageUrl: ABOUT_ASSETS.supermarketInterior,
    imageAlt:
      'Clean organised retail grocery aisle inside Aap Ka Bazar with bright ceiling lighting',
    ctaLabel: 'DISCOVER OUR STORY',
  },
  journey: {
    eyebrow: 'OUR HISTORY',
    heading: 'Our Journey – From a Kirana Store to Online Shopping.',
    description:
      'From our beginnings in traditional retail to the introduction of online grocery shopping, our journey reflects our commitment to evolving with changing shopping needs.',
    milestones: [
      {
        id: '2005',
        period: '2005',
        title: 'THE BEGINNING',
        description:
          'Aap Ka Bazar started its journey as a traditional kirana shop, serving everyday shopping needs.',
        icon: 'store',
      },
      {
        id: 'growth',
        period: 'Growth & Expansion',
        title: 'EXPANDING PRODUCT VARIETY',
        description:
          'The business developed a wider selection of grocery and everyday products.',
        icon: 'basket',
      },
      {
        id: '2021',
        period: '2021',
        title: 'ONLINE SHOPPING JOURNEY',
        description:
          'Aap Ka Bazar expanded into online grocery shopping, introducing another convenient way for customers to explore products.',
        icon: 'cart',
      },
      {
        id: 'today',
        period: 'Today',
        title: 'MODERN SHOPPING EXPERIENCE',
        description:
          'Bringing traditional retail experience and digital shopping together.',
        icon: 'digital',
      },
    ],
  },
  mission: {
    heading: 'OUR MISSION',
    description:
      'To make everyday shopping convenient by bringing together a diverse selection of grocery and household essentials, trusted brands and accessible shopping experiences.',
  },
  vision: {
    heading: 'OUR VISION',
    description:
      'To continue evolving as a customer-focused supermarket and online grocery brand through convenience, product variety and better shopping experiences.',
  },
  businessHighlights: {
    heading: 'Aap Ka Bazar at a Glance.',
    description: 'A snapshot of our business journey and product collection.',
    note: 'Reported catalogue and brand figures represent supplied business information and not live inventory counts.',
    items: [
      {
        id: 'established',
        label: 'ESTABLISHED',
        value: '2005',
        description: 'Our traditional retail journey began.',
        icon: 'calendar',
      },
      {
        id: 'online',
        label: 'ONLINE SHOPPING',
        value: '2021',
        description: 'Introduction of online grocery shopping.',
        icon: 'cart',
      },
      {
        id: 'catalogue',
        label: 'PRODUCT CATALOGUE',
        value: '8,000–10,000+',
        description: 'Reported catalogue range.',
        icon: 'package',
        requiresConfirmation: true,
      },
      {
        id: 'brands',
        label: 'NATIONAL & IMPORTED BRANDS',
        value: '1,000+',
        description: 'Reported brand collection.',
        icon: 'award',
        requiresConfirmation: true,
      },
    ],
  },
  productCategories: {
    eyebrow: 'WHAT WE OFFER',
    heading: 'Everything for Your Everyday Needs.',
    description:
      'Explore a diverse selection of products across everyday grocery, food and household categories.',
    items: [
      {
        id: 'grocery-staples',
        title: 'Grocery & Staples',
        description:
          'Explore everyday grocery essentials, including staple food products and kitchen necessities.',
        href: '/categories/atta-rice-dals',
        imageUrl: ABOUT_ASSETS.staplesGrains,
      },
      {
        id: 'dry-fruits-nuts',
        title: 'Dry Fruits & Nuts',
        description:
          'Discover a selection of dry fruits, nuts and everyday snacking options.',
        href: '/categories/dry-fruits-nuts',
        imageUrl: ABOUT_ASSETS.dryFruitsNuts,
      },
      {
        id: 'snacks-beverages',
        title: 'Snacks & Beverages',
        description:
          'Explore snacks, namkeen and beverage products for different everyday occasions.',
        href: '/categories/snacks-namkeen',
        imageUrl: ABOUT_ASSETS.snacksEssentials,
      },
      {
        id: 'personal-care',
        title: 'Personal Care',
        description:
          'Find personal care products for your daily household needs.',
        href: '/categories/personal-care',
        illustrationKey: 'personal-care',
      },
      {
        id: 'home-essentials',
        title: 'Home Essentials',
        description:
          'Explore useful household products and everyday home necessities.',
        href: '/categories/household-essentials',
        illustrationKey: 'home-essentials',
      },
      {
        id: 'kitchen-lifestyle',
        title: 'Kitchen & Lifestyle',
        description:
          'Discover products that support everyday kitchen and lifestyle requirements.',
        href: '/shop',
        illustrationKey: 'kitchen-lifestyle',
      },
    ],
  },
  whyChooseUs: {
    eyebrow: 'THE AAP KA BAZAR DIFFERENCE',
    heading: 'Shopping Convenience Meets Product Variety.',
    description:
      'We bring together different everyday shopping categories and convenient ways to explore grocery essentials.',
    items: [
      {
        id: 'selection',
        title: 'Wide Product Selection',
        description:
          'Explore a diverse selection of grocery, food and household product categories.',
        icon: 'layers',
      },
      {
        id: 'brands',
        title: 'Multiple National and Imported Brands',
        description:
          'Discover products from a variety of national and international brands.',
        icon: 'award',
      },
      {
        id: 'online',
        title: 'Convenient Online Shopping',
        description:
          'Explore products through an accessible online grocery shopping experience.',
        icon: 'cart',
      },
      {
        id: 'essentials',
        title: 'Everyday Essentials',
        description:
          'Find practical staples across daily kitchen, pantry and home routines.',
        icon: 'package',
      },
      {
        id: 'assistance',
        title: 'Customer Assistance',
        description:
          'Reach our support desk for product questions and shopping guidance.',
        icon: 'headset',
      },
    ],
  },
  founders: {
    eyebrow: 'THE PEOPLE BEHIND OUR JOURNEY',
    heading: 'Meet Our Founders.',
    description:
      "Aap Ka Bazar's journey is associated with the people behind the business and its development over the years.",
    items: [
      { id: 'vikas-agrawal', name: 'Vikas Agrawal', displayOrder: 1, visible: true },
      { id: 'akash-agrawal', name: 'Akash Agrawal', displayOrder: 2, visible: true },
      { id: 'amit-goel', name: 'Amit Goel', displayOrder: 3, visible: true },
      { id: 'varun-aggarwal', name: 'Varun Aggarwal', displayOrder: 4, visible: true },
    ],
  },
  commitment: {
    heading: 'Committed to Better Everyday Shopping.',
    paragraphs: [
      'We believe that everyday shopping should be convenient, accessible and enjoyable.',
      'Our focus is on bringing together product variety, familiar brands and a convenient shopping experience.',
    ],
    imageUrl: ABOUT_ASSETS.commitmentShopping,
    imageAlt:
      'Woven grocery basket and cotton tote filled with fresh vegetables, fruits, almonds, lentils and spices in bright natural daylight',
  },
  callToAction: {
    heading: 'Discover the Aap Ka Bazar Experience!',
    description:
      'Explore our wide product selection and find everyday essentials in one convenient destination.',
    primaryLabel: 'EXPLORE PRODUCTS',
    primaryHref: '/shop',
    secondaryLabel: 'CONTACT US',
    secondaryHref: '/contact',
  },
  updatedAt: '2026-12-21T00:00:00.000Z',
};

export async function fetchAboutPageContent(): Promise<AboutPageContent> {
  return DEFAULT_ABOUT_CONTENT;
}
