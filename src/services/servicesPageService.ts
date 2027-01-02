import { STORE_ASSETS } from './productService';

export const SERVICES_ASSETS = {
  heroGrocery: '/src/assets/images/services_hero_grocery_1797929917405.jpg',
  personalCare: '/src/assets/images/services_personal_care_1797929918683.jpg',
  homeEssentials: '/src/assets/images/services_home_essentials_1797929919374.jpg',
  onlineShopping: '/src/assets/images/services_online_shopping_1797929917906.jpg',
  foodBiscuitsTea: '/src/assets/images/services_food_biscuits_tea_1797929920289.jpg',
  staplesGrains: STORE_ASSETS.staplesGrains,
  spicesMasalas: STORE_ASSETS.spicesMasalas,
  dryFruitsNuts: STORE_ASSETS.dryFruitsNuts,
  snacksEssentials: STORE_ASSETS.snacksEssentials,
} as const;

export interface ServiceOverviewItem {
  id: string;
  title: string;
  description: string;
  icon: 'basket' | 'package' | 'heart' | 'home';
  imageUrl: string;
  href: string;
  displayOrder: number;
  visible: boolean;
}

export interface ServiceCategoryEntry {
  id: string;
  title: string;
  description?: string;
  href: string;
  iconKey?: string;
  imageUrl?: string;
}

export interface ServicesPageContent {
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
  serviceOverview: {
    eyebrow: string;
    heading: string;
    description: string;
    items: ServiceOverviewItem[];
  };
  groceryServices: {
    eyebrow: string;
    heading: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
    ctaLabel: string;
    ctaHref: string;
    items: ServiceCategoryEntry[];
  };
  foodServices: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    items: ServiceCategoryEntry[];
  };
  personalCare: {
    eyebrow: string;
    heading: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
    ctaLabel: string;
    ctaHref: string;
    items: ServiceCategoryEntry[];
  };
  homeEssentials: {
    eyebrow: string;
    heading: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
    ctaLabel: string;
    ctaHref: string;
    items: ServiceCategoryEntry[];
  };
  onlineShopping: {
    eyebrow: string;
    heading: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
    ctaLabel: string;
    ctaHref: string;
    features: { number: string; title: string; description: string }[];
  };
  deliveryPickup: {
    eyebrow: string;
    heading: string;
    description: string;
    availabilityNote: string;
    ctaLabel: string;
    items: {
      id: string;
      title: string;
      description: string;
      icon: 'pin' | 'calendar' | 'package' | 'store';
    }[];
  };
  whyChooseUs: {
    eyebrow: string;
    heading: string;
    description: string;
    items: {
      id: string;
      title: string;
      description: string;
      icon: 'layers' | 'award' | 'cart' | 'package' | 'headset';
    }[];
  };
  finalCTA: {
    heading: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  updatedAt: string;
}

const DEFAULT_SERVICES_CONTENT: ServicesPageContent = {
  hero: {
    eyebrow: 'WHAT WE OFFER',
    heading: 'Our Services',
    subheading: 'Everything You Need, All in One Place!',
    description:
      'Explore our wide range of grocery, food, personal care and household essentials, all in one convenient shopping destination.',
    imageUrl: SERVICES_ASSETS.heroGrocery,
    imageAlt:
      'Fresh vegetables, fruits, dry fruit jars, matte grocery pouches and a yellow shopping tote with royal blue handles',
    primaryCtaLabel: 'EXPLORE OUR SERVICES',
    secondaryCtaLabel: 'CONTACT US',
    secondaryCtaHref: '/contact',
  },
  serviceOverview: {
    eyebrow: 'OUR SERVICES',
    heading: 'Shopping Made Convenient.',
    description:
      'At Aap Ka Bazar, we bring together a diverse selection of everyday essentials and lifestyle products to make your shopping experience convenient and enjoyable.',
    items: [
      {
        id: 'grocery-shopping',
        title: 'Grocery Shopping',
        description:
          'Explore a variety of everyday grocery products, kitchen essentials and household staples.',
        icon: 'basket',
        imageUrl: SERVICES_ASSETS.staplesGrains,
        href: '#grocery-services',
        displayOrder: 1,
        visible: true,
      },
      {
        id: 'food-dry-fruits',
        title: 'Food & Dry Fruits',
        description:
          'Discover dry fruits, nuts, packaged foods, snacks and other food products.',
        icon: 'package',
        imageUrl: SERVICES_ASSETS.dryFruitsNuts,
        href: '#food-services',
        displayOrder: 2,
        visible: true,
      },
      {
        id: 'personal-care-service',
        title: 'Personal Care',
        description:
          'Explore personal care, beauty, grooming and hygiene products from various brands.',
        icon: 'heart',
        imageUrl: SERVICES_ASSETS.personalCare,
        href: '#personal-care-services',
        displayOrder: 3,
        visible: true,
      },
      {
        id: 'home-essentials-service',
        title: 'Home Essentials',
        description:
          'Find household products, kitchen essentials and useful everyday home necessities.',
        icon: 'home',
        imageUrl: SERVICES_ASSETS.homeEssentials,
        href: '#home-essentials-services',
        displayOrder: 4,
        visible: true,
      },
    ],
  },
  groceryServices: {
    eyebrow: 'EVERYDAY GROCERY',
    heading: 'Everything for Your Everyday Kitchen.',
    description:
      'Explore a diverse collection of grocery and kitchen essentials for your everyday household needs.',
    imageUrl: SERVICES_ASSETS.spicesMasalas,
    imageAlt:
      'Organised white porcelain bowls of Indian whole spices, turmeric, chili powder, cardamom, cinnamon and cumin seeds',
    ctaLabel: 'EXPLORE GROCERY PRODUCTS',
    ctaHref: '/shop',
    items: [
      {
        id: 'atta-rice-dals',
        title: 'Atta, Rice & Dals',
        description: 'Everyday grains, flours and lentils.',
        href: '/categories/atta-rice-dals',
        iconKey: 'wheat',
      },
      {
        id: 'spices-masalas',
        title: 'Spices & Masalas',
        description: 'Whole spices and ground kitchen blends.',
        href: '/categories/spices-masalas',
        iconKey: 'flame',
      },
      {
        id: 'edible-oils',
        title: 'Edible Oils',
        description: 'Cooking oils for daily preparation.',
        href: '/categories/edible-oils',
        iconKey: 'droplet',
      },
      {
        id: 'breakfast-essentials',
        title: 'Breakfast Essentials',
        description: 'Morning staples and quick-start foods.',
        href: '/shop',
        iconKey: 'sun',
      },
      {
        id: 'instant-frozen',
        title: 'Instant & Frozen Foods',
        description: 'Ready-to-cook and convenience items.',
        href: '/shop',
        iconKey: 'snowflake',
      },
      {
        id: 'sweets-packaged',
        title: 'Sweets & Packaged Foods',
        description: 'Packaged pantry foods and treats.',
        href: '/shop',
        iconKey: 'package',
      },
    ],
  },
  foodServices: {
    eyebrow: 'FOOD & SNACKS',
    heading: 'Discover Our Premium Food Selection.',
    description:
      'Explore a variety of dry fruits, nuts, packaged foods and delicious snacks for different tastes and everyday occasions.',
    ctaLabel: 'EXPLORE FOOD PRODUCTS',
    ctaHref: '/shop',
    items: [
      {
        id: 'almonds',
        title: 'Almonds',
        description: 'Everyday snacking and kitchen nut staple.',
        href: '/categories/dry-fruits-nuts',
        imageUrl: SERVICES_ASSETS.dryFruitsNuts,
      },
      {
        id: 'cashews',
        title: 'Cashews',
        description: 'Whole and cooking cashew varieties.',
        href: '/categories/dry-fruits-nuts',
        iconKey: 'nut-cashew',
      },
      {
        id: 'pistachios',
        title: 'Pistachios',
        description: 'Roasted and plain pistachio selections.',
        href: '/categories/dry-fruits-nuts',
        iconKey: 'nut-pistachio',
      },
      {
        id: 'walnuts',
        title: 'Walnuts',
        description: 'Shelled kernels and whole walnuts.',
        href: '/categories/dry-fruits-nuts',
        iconKey: 'nut-walnut',
      },
      {
        id: 'dates',
        title: 'Dates',
        description: 'Naturally sweet dried date packs.',
        href: '/categories/dry-fruits-nuts',
        iconKey: 'dates',
      },
      {
        id: 'snacks-namkeen',
        title: 'Snacks & Namkeen',
        description: 'Crispy savory mixes and tea-time snacks.',
        href: '/categories/snacks-namkeen',
        imageUrl: SERVICES_ASSETS.snacksEssentials,
      },
      {
        id: 'biscuits-chocolates',
        title: 'Biscuits & Chocolates',
        description: 'Sweet biscuits, cookies and chocolate bars.',
        href: '/shop',
        imageUrl: SERVICES_ASSETS.foodBiscuitsTea,
      },
      {
        id: 'beverages',
        title: 'Beverages',
        description: 'Tea, coffee and refreshing drink options.',
        href: '/categories/beverages',
        iconKey: 'beverages',
      },
    ],
  },
  personalCare: {
    eyebrow: 'PERSONAL CARE COLLECTION',
    heading: 'Everyday Care & Personal Essentials.',
    description:
      'Discover personal care, beauty and hygiene products from a variety of familiar brands.',
    imageUrl: SERVICES_ASSETS.personalCare,
    imageAlt:
      'Clean unbranded personal care bottles, cotton towels and wooden hairbrush arranged on a white marble tray',
    ctaLabel: 'EXPLORE PERSONAL CARE',
    ctaHref: '/categories/personal-care',
    items: [
      {
        id: 'bath-body',
        title: 'Bath & Body Care',
        description: 'Soaps, washes and everyday bathing essentials.',
        href: '/categories/personal-care',
        iconKey: 'droplets',
      },
      {
        id: 'hair-care',
        title: 'Hair Care',
        description: 'Shampoos, conditioners and styling care.',
        href: '/categories/personal-care',
        iconKey: 'brush',
      },
      {
        id: 'beauty-cosmetics',
        title: 'Beauty & Cosmetics',
        description: 'Everyday skincare and cosmetic staples.',
        href: '/categories/personal-care',
        iconKey: 'sparkles',
      },
      {
        id: 'mens-grooming',
        title: "Men's Grooming",
        description: 'Shaving, face wash and grooming products.',
        href: '/categories/personal-care',
        iconKey: 'scissors',
      },
      {
        id: 'health-hygiene',
        title: 'Health & Hygiene',
        description: 'Daily personal and family hygiene items.',
        href: '/categories/personal-care',
        iconKey: 'shield',
      },
      {
        id: 'baby-care',
        title: 'Baby Care',
        description: 'Gentle everyday products for little ones.',
        href: '/categories/personal-care',
        iconKey: 'baby',
      },
    ],
  },
  homeEssentials: {
    eyebrow: 'HOME & LIFESTYLE',
    heading: 'Make Your Home Shopping Easier.',
    description:
      'Find useful household and kitchen products for everyday home requirements.',
    imageUrl: SERVICES_ASSETS.homeEssentials,
    imageAlt:
      'Modern bright kitchen counter with ceramic canisters, stainless cookware, cotton towels and clear storage jars',
    ctaLabel: 'EXPLORE HOME ESSENTIALS',
    ctaHref: '/categories/household-essentials',
    items: [
      {
        id: 'detergents-cleaning',
        title: 'Detergents & Cleaning',
        description: 'Laundry, dishwashing and surface cleaners.',
        href: '/categories/household-essentials',
        iconKey: 'spray',
      },
      {
        id: 'kitchenware',
        title: 'Kitchenware',
        description: 'Cookware, storage jars and utility tools.',
        href: '/categories/household-essentials',
        iconKey: 'utensils',
      },
      {
        id: 'home-essentials',
        title: 'Home Essentials',
        description: 'Everyday household supplies and organisers.',
        href: '/categories/household-essentials',
        iconKey: 'home',
      },
      {
        id: 'pooja-products',
        title: 'Pooja Products',
        description: 'Incense, oils and traditional worship items.',
        href: '/categories/household-essentials',
        iconKey: 'flame',
      },
      {
        id: 'stationery-games',
        title: 'Stationery & Games',
        description: 'School, desk and indoor family essentials.',
        href: '/categories/household-essentials',
        iconKey: 'pen',
      },
      {
        id: 'pet-care',
        title: 'Pet Care',
        description: 'Everyday food and care supplies for pets.',
        href: '/categories/household-essentials',
        iconKey: 'paw',
      },
      {
        id: 'gifting-party',
        title: 'Gifting & Party Essentials',
        description: 'Celebration packs and thoughtful everyday gifts.',
        href: '/categories/household-essentials',
        iconKey: 'gift',
      },
    ],
  },
  onlineShopping: {
    eyebrow: 'SHOP SMARTER',
    heading: 'Shop Conveniently Online.',
    description:
      'Browse grocery products, explore categories and discover available shopping offers through our online platform.',
    imageUrl: SERVICES_ASSETS.onlineShopping,
    imageAlt:
      'Shopper browsing groceries on a smartphone in a bright kitchen next to fresh vegetables and pantry jars',
    ctaLabel: 'SHOP ONLINE',
    ctaHref: '/shop',
    features: [
      {
        number: '01',
        title: 'Browse Product Categories',
        description:
          'Explore available grocery, food and household categories.',
      },
      {
        number: '02',
        title: 'Explore Available Products',
        description:
          'Discover products available through the online shopping platform.',
      },
      {
        number: '03',
        title: 'Check Product Information',
        description: 'View available product details and information.',
      },
      {
        number: '04',
        title: 'Place Orders Where Service Is Available',
        description:
          'Use the online shopping platform to place orders where ordering services are enabled.',
      },
    ],
  },
  deliveryPickup: {
    eyebrow: 'DELIVERY & PICKUP',
    heading: 'Convenient Delivery & Pickup Options.',
    description:
      'Learn about delivery options in supported Delhi NCR PIN codes and curbside pickup at selected locations where configured.',
    availabilityNote:
      'Service availability is subject to confirmed business configuration. Live PIN code data is not yet connected in this preview.',
    ctaLabel: 'CHECK DELIVERY AVAILABILITY',
    items: [
      {
        id: 'pin-check',
        title: 'PIN Code Availability Check',
        description:
          'Check whether delivery services are available for your PIN code.',
        icon: 'pin',
      },
      {
        id: 'delivery-slots',
        title: 'Scheduled Delivery Slots',
        description:
          'Explore available delivery scheduling options where supported.',
        icon: 'calendar',
      },
      {
        id: 'delivery-tracking',
        title: 'Delivery Tracking',
        description:
          'Track order progress where order tracking functionality is available.',
        icon: 'package',
      },
      {
        id: 'curbside-pickup',
        title: 'Curbside Pickup',
        description:
          'Explore curbside pickup options at participating locations.',
        icon: 'store',
      },
    ],
  },
  whyChooseUs: {
    eyebrow: 'THE AAP KA BAZAR DIFFERENCE',
    heading: 'Why Choose Aap Ka Bazar?',
    description:
      'Explore a shopping experience that brings together product variety, everyday essentials and convenient ways to shop.',
    items: [
      {
        id: 'selection',
        title: 'Wide Product Selection',
        description:
          'Discover a diverse range of grocery, food and household products.',
        icon: 'layers',
      },
      {
        id: 'brands',
        title: 'Multiple National & Imported Brands',
        description:
          'Explore products from a variety of national and international brands.',
        icon: 'award',
      },
      {
        id: 'online',
        title: 'Convenient Online Shopping',
        description:
          'Browse products and explore available shopping services online.',
        icon: 'cart',
      },
      {
        id: 'essentials',
        title: 'Everyday Essentials',
        description:
          'Find products for different everyday household requirements.',
        icon: 'package',
      },
      {
        id: 'assistance',
        title: 'Customer Assistance',
        description:
          'Contact our customer support team for shopping-related queries.',
        icon: 'headset',
      },
    ],
  },
  finalCTA: {
    heading: 'Your Everyday Shopping Starts Here!',
    description:
      'Explore the wide range of products and services available at Aap Ka Bazar.',
    primaryLabel: 'SHOP ONLINE',
    primaryHref: '/shop',
    secondaryLabel: 'CONTACT US',
    secondaryHref: '/contact',
  },
  updatedAt: '2026-12-22T00:00:00.000Z',
};

export async function fetchServicesPageContent(): Promise<ServicesPageContent> {
  return DEFAULT_SERVICES_CONTENT;
}
