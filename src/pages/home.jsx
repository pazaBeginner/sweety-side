import { useCallback, useEffect, useState } from 'react';
import Footer from '../components/Layout/Footer';
import Navbar from '../components/Layout/Navbar';
import CartDrawer from '../components/Modals/CartDrawer';
import ProductModal from '../components/Modals/ProductModal';
import SearchModal from '../components/Modals/SearchModal';
import {
  AccountModal,
  FlavorFinderModal,
  InfoModal,
  ShareMomentModal,
} from '../components/Modals/UtilityModals';
import BreakWorthTakingSection from '../components/Sections/BreakWorthTakingSection';
import FaqSection from '../components/Sections/FaqSection';
import HeroSection from '../components/Sections/HeroSection';
import MelloMixDarkBanner from '../components/Sections/MelloMixDarkBanner';
import MelloMixLavenderBanner from '../components/Sections/MelloMixLavenderBanner';
import MomentsSection from '../components/Sections/MomentsSection';
import OurStorySection from '../components/Sections/OurStorySection';
import ProductGridSection from '../components/Sections/ProductGridSection';
import { ALL_CATALOG_ITEMS } from '../data/melloData';

const STORAGE_KEYS = {
  cart: 'mello_cart_v1',
  favorites: 'mello_favorites_v1',
  orders: 'mello_orders_v1',
};

const loadStoredCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cart);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = ALL_CATALOG_ITEMS.find((p) => p.id === entry.id);
        return product && entry.quantity > 0
          ? { product, quantity: entry.quantity }
          : null;
      })
      .filter(Boolean);
  } catch {
    return [];
  }
};

const loadStoredJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const HomePage = () => {
  const [cartItems, setCartItems] = useState(loadStoredCart);
  const [favorites, setFavorites] = useState(() =>
    loadStoredJson(STORAGE_KEYS.favorites, [])
  );
  const [orders, setOrders] = useState(() => loadStoredJson(STORAGE_KEYS.orders, []));

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isFlavorFinderOpen, setIsFlavorFinderOpen] = useState(false);
  const [isShareMomentOpen, setIsShareMomentOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [infoTopic, setInfoTopic] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    try {
      const compact = cartItems.map((c) => ({
        id: c.product.id,
        quantity: c.quantity,
      }));
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(compact));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleAddToCart = useCallback(
    (product, quantity = 1) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { product, quantity }];
      });
      showToast(`Added ${product.displayName} to bag`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((productId, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: nextQty } : item
      )
    );
  }, []);

  const handleRemoveItem = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleToggleFavorite = useCallback((productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const handleOrderPlaced = useCallback((summary) => {
    setOrders((prev) => [summary, ...prev]);
  }, []);

  const navigateToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const totalCartCount = cartItems.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="animate-page-fade-in min-h-screen flex flex-col bg-[#FFF6E8] text-[#372116]">
      <Navbar
        cartCount={totalCartCount}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateSection={navigateToSection}
      />

      <main className="flex-1">
        <HeroSection
          onShopChocolate={() => navigateToSection('shop')}
          onFindFlavor={() => setIsFlavorFinderOpen(true)}
        />

        <ProductGridSection
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleAddToCart}
        />

        <MelloMixDarkBanner onExploreMix={setSelectedProduct} />

        <BreakWorthTakingSection />

        <OurStorySection onOpenStoryModal={() => setInfoTopic('story')} />

        <MomentsSection
          onShareMoment={() => setIsShareMomentOpen(true)}
          onSelectProduct={setSelectedProduct}
        />

        <FaqSection />

        <MelloMixLavenderBanner
          onShopMix={setSelectedProduct}
          onExploreIndividual={() => navigateToSection('shop')}
        />
      </main>

      <Footer
        onNavigateSection={navigateToSection}
        onSelectProduct={setSelectedProduct}
        onOpenInfoModal={setInfoTopic}
      />

      {/* Interactive Overlays */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onAddToCart={handleAddToCart}
        onClearCart={handleClearCart}
        onOrderPlaced={handleOrderPlaced}
      />

      <ProductModal
        key={selectedProduct?.id || 'none'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        isFavorite={
          selectedProduct ? favorites.includes(selectedProduct.id) : false
        }
        onToggleFavorite={handleToggleFavorite}
      />

      <FlavorFinderModal
        isOpen={isFlavorFinderOpen}
        onClose={() => setIsFlavorFinderOpen(false)}
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        favorites={favorites}
        orders={orders}
        onSelectProduct={setSelectedProduct}
      />

      <ShareMomentModal
        isOpen={isShareMomentOpen}
        onClose={() => setIsShareMomentOpen(false)}
      />

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />

      {/* Subtle Add-to-Cart Toast */}
      {toastMessage && !isCartOpen && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-5 sm:right-5 z-40 animate-modal-in flex items-center justify-between gap-3 rounded-full border-[1.25px] border-[#372116] bg-[#372116] text-[#FFF6E8] pl-4 pr-2 py-2 shadow-[0_10px_25px_rgba(55,33,22,0.25)]">
          <span className="text-[12.5px] font-semibold truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="rounded-full bg-[#FFE265] text-[#372116] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.03em] hover:bg-[#F5D042] transition-colors cursor-pointer shrink-0"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
};

export default HomePage;