import { useEffect, useState } from 'react';
import {
  AboutPreview,
  CategoriesSection,
  ContactPreview,
  FeaturedProducts,
  GallerySection,
  HeroSection,
  MembershipCTA,
  OffersBanner,
  PopularBrands,
  ServicesSection,
  TrustHighlights,
  WhyChooseUs,
} from '../components/homepage';
import { useBrands } from '../hooks/useBrands';
import { useCategories } from '../hooks/useCategories';
import { useProducts } from '../hooks/useProducts';
import { fetchGalleryItems } from '../services/galleryService';
import type { GalleryItem, ProductItem } from '../types/store';

const HOME_SEO_TITLE =
  'Aap Ka Bazar | Online Grocery Shopping & Everyday Essentials';
const HOME_SEO_DESCRIPTION =
  'Explore everyday groceries, household essentials, snacks, dry fruits and products from national and imported brands at Aap Ka Bazar.';

export interface HomePageProps {
  searchQuery?: string;
  onClearSearch?: () => void;
  onNavigate?: (href: string) => void;
  getItemQuantity: (productId: string) => number;
  onAddToCart: (product: ProductItem) => void;
  onDecrementCart: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  onToggleWishlist: (productId: string) => void;
}

export function HomePage({
  searchQuery = '',
  onClearSearch,
  onNavigate,
  getItemQuantity,
  onAddToCart,
  onDecrementCart,
  isWishlisted,
  onToggleWishlist,
}: HomePageProps) {
  const { products, isDemoData, loading: productsLoading, error: productsError } =
    useProducts();
  const { categories, loading: categoriesLoading } = useCategories();
  const { brands, loading: brandsLoading } = useBrands();
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);

  useEffect(() => {
    document.title = HOME_SEO_TITLE;
    const descMeta = document.querySelector('meta[name="description"]');
    descMeta?.setAttribute('content', HOME_SEO_DESCRIPTION);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    ogTitle?.setAttribute('content', HOME_SEO_TITLE);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    ogDesc?.setAttribute('content', HOME_SEO_DESCRIPTION);
  }, []);

  useEffect(() => {
    let active = true;
    void fetchGalleryItems().then((items) => {
      if (active) {
        setGalleryItems(items);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="w-full overflow-x-clip bg-akb-white">
      <HeroSection onNavigate={onNavigate} />
      <TrustHighlights />
      <CategoriesSection
        categories={categories}
        loading={categoriesLoading}
        onNavigate={onNavigate}
      />
      <AboutPreview onNavigate={onNavigate} />
      <FeaturedProducts
        products={products}
        isDemoData={isDemoData}
        loading={productsLoading}
        error={productsError}
        searchQuery={searchQuery}
        onClearSearch={onClearSearch}
        getItemQuantity={getItemQuantity}
        onAddToCart={onAddToCart}
        onDecrementCart={onDecrementCart}
        isWishlisted={isWishlisted}
        onToggleWishlist={onToggleWishlist}
        onNavigate={onNavigate}
      />
      <OffersBanner onNavigate={onNavigate} />
      <ServicesSection />
      <WhyChooseUs />
      <PopularBrands
        brands={brands}
        loading={brandsLoading}
        onNavigate={onNavigate}
      />
      <GallerySection items={galleryItems} onNavigate={onNavigate} />
      <MembershipCTA />
      <ContactPreview />
    </main>
  );
}
