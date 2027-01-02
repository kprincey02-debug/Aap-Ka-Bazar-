import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { PublishedCmsSections } from './components/cms/PublishedCmsSections';
import { Header, type SearchCatalogItem } from './components/header';
import {
  ChatbotWidget,
  Footer,
  WhatsAppButton,
} from './components/homepage';
import { useAppContext } from './contexts/AppContext';
import { fetchCmsPage } from './services/groceryCmsService';
import { MANAGED_PAGES } from './types/cms';
import { useCart } from './hooks/useCart';
import { useProducts } from './hooks/useProducts';
import { useWishlist } from './hooks/useWishlist';
import { AboutPage } from './pages/AboutPage';
import { CartPage } from './pages/CartPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { MyAccountPage } from './pages/MyAccountPage';
import { OffersPage } from './pages/OffersPage';
import { ServicesPage } from './pages/ServicesPage';
import { ShopPage } from './pages/ShopPage';
import { SupportInfoPage } from './pages/SupportInfoPage';

const SUPPORT_INFO_ROUTES: Record<
  string,
  { title: string; description: string }
> = {
  '/faqs': {
    title: 'FAQs',
    description:
      'Frequently asked questions about shopping, product categories and customer support at Aap Ka Bazar.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    description:
      'Information regarding privacy practices for Aap Ka Bazar Tradeweb LLP.',
  },
  '/terms': {
    title: 'Terms & Conditions',
    description:
      'Terms and conditions governing use of the Aap Ka Bazar website and shopping services.',
  },
  '/returns': {
    title: 'Return Policy',
    description:
      'Guidance regarding returns, replacements and order assistance at Aap Ka Bazar.',
  },
};

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.split('#')[0] || '/';
  if (cleaned === '/') {
    return '/';
  }
  return cleaned.replace(/\/+$/, '') || '/';
}

function getInitialRouteState(): { path: string; searchQuery: string } {
  if (typeof window === 'undefined') {
    return { path: '/', searchQuery: '' };
  }
  const path = normalizePath(window.location.pathname);
  const params = new URLSearchParams(window.location.search);
  return {
    path,
    searchQuery: params.get('q') ?? '',
  };
}

export default function App() {
  const initialRoute = useMemo(() => getInitialRouteState(), []);
  const [activePath, setActivePath] = useState(initialRoute.path);
  const [searchQuery, setSearchQuery] = useState(initialRoute.searchQuery);
  const { websiteSettings } = useAppContext();

  const {
    items: cartItems,
    cartCount,
    lastAddedName,
    addToCart,
    decrementFromCart,
    removeFromCart,
    clearCart,
    getItemQuantity,
    clearFeedback,
  } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { products } = useProducts();

  const headerCatalogItems = useMemo<SearchCatalogItem[]>(
    () =>
      products.map((product) => ({
        id: product.productId,
        name: product.name,
        category: `${product.brand} · ${product.weight}`,
        href: `/products?q=${encodeURIComponent(product.name)}`,
      })),
    [products],
  );

  useEffect(() => {
    const handlePopState = () => {
      const next = getInitialRouteState();
      setActivePath(next.path);
      setSearchQuery(next.searchQuery);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = MANAGED_PAGES.find((p) => p.slug === activePath);
    if (!meta) return;
    let active = true;
    void fetchCmsPage(meta.pageId, meta.pageName, meta.slug).then((doc) => {
      if (!active) return;
      if (doc.seo?.title) document.title = doc.seo.title;
      if (doc.seo?.description) {
        document.querySelector('meta[name="description"]')?.setAttribute('content', doc.seo.description);
      }
    });
    return () => {
      active = false;
    };
  }, [activePath]);

  useEffect(() => {
    if (!lastAddedName) {
      return;
    }
    const timer = window.setTimeout(() => {
      clearFeedback();
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [lastAddedName, clearFeedback]);

  const handleNavigate = useCallback((href: string) => {
    const [rawPath, rawQuery] = href.split('?');
    const cleanPath = normalizePath(rawPath || '/');
    const params = rawQuery ? new URLSearchParams(rawQuery) : null;
    const queryParam = params?.get('q');

    if (
      (cleanPath === '/shop' || cleanPath === '/products') &&
      queryParam !== null &&
      queryParam !== undefined
    ) {
      setSearchQuery(queryParam);
    } else if (cleanPath !== '/shop' && cleanPath !== '/products') {
      setSearchQuery('');
    }

    const nextUrl = rawQuery ? `${cleanPath}?${rawQuery}` : cleanPath;
    if (
      typeof window !== 'undefined' &&
      `${window.location.pathname}${window.location.search}` !== nextUrl
    ) {
      window.history.pushState({}, '', nextUrl);
    }

    setActivePath(cleanPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      const trimmed = query.trim();
      const targetHref = trimmed
        ? `/products?q=${encodeURIComponent(trimmed)}`
        : '/products';
      handleNavigate(targetHref);
    },
    [handleNavigate],
  );

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    if (
      (activePath === '/shop' || activePath === '/products') &&
      typeof window !== 'undefined' &&
      window.location.search
    ) {
      window.history.replaceState({}, '', activePath);
    }
  }, [activePath]);

  const renderActivePage = () => {
    if (activePath === '/about') {
      return (
        <>
          <AboutPage onNavigate={handleNavigate} />
          <PublishedCmsSections pageId="about" onNavigate={handleNavigate} />
        </>
      );
    }

    if (activePath === '/services') {
      return <ServicesPage onNavigate={handleNavigate} />;
    }

    if (activePath === '/gallery') {
      return <GalleryPage onNavigate={handleNavigate} />;
    }

    if (activePath === '/contact') {
      return (
        <>
          <ContactPage onNavigate={handleNavigate} />
          <PublishedCmsSections pageId="contact" onNavigate={handleNavigate} />
        </>
      );
    }

    if (activePath === '/offers') {
      return <OffersPage onNavigate={handleNavigate} />;
    }

    if (activePath === '/cart') {
      return (
        <CartPage
          items={cartItems}
          onAddToCart={addToCart}
          onDecrementCart={decrementFromCart}
          onRemoveItem={removeFromCart}
          onClearCart={clearCart}
          onNavigate={handleNavigate}
        />
      );
    }

    if (activePath === '/checkout') {
      return (
        <CheckoutPage
          items={cartItems}
          onClearCart={clearCart}
          onNavigate={handleNavigate}
        />
      );
    }

    if (activePath === '/my-account' || activePath === '/account') {
      return <MyAccountPage onNavigate={handleNavigate} />;
    }

    if (
      activePath === '/categories' ||
      activePath.startsWith('/categories/')
    ) {
      return (
        <>
          <CategoriesPage onNavigate={handleNavigate} />
          <PublishedCmsSections pageId="categories" onNavigate={handleNavigate} />
        </>
      );
    }

    if (activePath === '/shop' || activePath === '/products') {
      return (
        <>
          <ShopPage
            searchQuery={searchQuery}
            onClearSearch={handleClearSearch}
            onNavigate={handleNavigate}
            getItemQuantity={getItemQuantity}
            onAddToCart={addToCart}
            onDecrementCart={decrementFromCart}
            isWishlisted={isWishlisted}
            onToggleWishlist={toggleWishlist}
          />
          <PublishedCmsSections pageId="products" onNavigate={handleNavigate} />
        </>
      );
    }

    const supportInfo = SUPPORT_INFO_ROUTES[activePath];
    if (supportInfo) {
      return (
        <SupportInfoPage
          title={supportInfo.title}
          description={supportInfo.description}
          onNavigate={handleNavigate}
        />
      );
    }

    return (
      <>
        <HomePage
          searchQuery={searchQuery}
          onClearSearch={handleClearSearch}
          onNavigate={handleNavigate}
          getItemQuantity={getItemQuantity}
          onAddToCart={addToCart}
          onDecrementCart={decrementFromCart}
          isWishlisted={isWishlisted}
          onToggleWishlist={toggleWishlist}
        />
        <PublishedCmsSections pageId="home" onNavigate={handleNavigate} />
      </>
    );
  };

  return (
    <div className="min-h-screen w-full bg-akb-white">
      {websiteSettings.maintenanceMode && (
        <div className="bg-amber-600 px-4 py-2 text-center font-display text-[13px] font-semibold text-white">
          {websiteSettings.maintenanceMessage}
        </div>
      )}

      <Header
        activePath={activePath}
        cartCount={cartCount}
        catalogItems={headerCatalogItems}
        onNavigate={handleNavigate}
        onSearch={handleSearch}
      />

      {renderActivePage()}

      <Footer onNavigate={handleNavigate} />

      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
        <ChatbotWidget />
        <WhatsAppButton />
      </div>

      {lastAddedName && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 z-40 flex max-w-[calc(100vw-6rem)] items-center gap-2.5 rounded-[12px] border border-akb-border bg-akb-text px-4 py-3 text-akb-white shadow-[0_12px_32px_rgba(32,33,36,0.22)] sm:bottom-6 sm:left-6"
        >
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-akb-yellow"
            aria-hidden="true"
          />
          <span className="truncate font-display text-[13.5px] font-medium">
            Added {lastAddedName} to cart
          </span>
          <button
            type="button"
            onClick={clearFeedback}
            aria-label="Dismiss notification"
            className="ml-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-white/70 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
