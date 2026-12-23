import { useEffect, useState } from 'react';
import { CategoryId, PRODUCTS, Product } from './data/catalog';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { TradeInBanner } from './components/TradeInBanner';
import { FeaturedGear } from './components/FeaturedGear';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { InquiryDrawer, InquiryItem } from './components/InquiryDrawer';
import { SearchModal } from './components/SearchModal';
import { scrollToSection } from './utils/format';

const STORAGE_KEY = 'opssyimages_inquiry_list_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeNav, setActiveNav] = useState<string>('home');
  const [showAll, setShowAll] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as { id: string; quantity: number }[];
      return parsed
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.id);
          return product ? { product, quantity: Math.max(1, entry.quantity) } : null;
        })
        .filter((item): item is InquiryItem => item !== null);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const serialized = inquiryItems.map(({ product, quantity }) => ({
        id: product.id,
        quantity,
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiryItems]);

  const handleSelectCategory = (category: CategoryId, navKey?: string) => {
    setActiveCategory(category);
    if (navKey) {
      setActiveNav(navKey);
    } else if (category === 'pre-owned') {
      setActiveNav('pre-owned');
    } else if (category === 'lenses') {
      setActiveNav('lenses');
    } else if (category === 'cinema-video' || category === 'lighting-audio') {
      setActiveNav('video-audio');
    } else if (category === 'mirrorless-bodies') {
      setActiveNav('cameras');
    } else {
      setActiveNav('home');
    }
  };

  const handleAddToInquiry = (product: Product) => {
    setInquiryItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1500);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setInquiryItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setInquiryItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const inquiryCount = inquiryItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f3f5f8] text-[#0f172a]">
      <Header
        activeNav={activeNav}
        inquiryCount={inquiryCount}
        onSelectCategory={handleSelectCategory}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      <main>
        <Hero
          onShopCameras={() => {
            handleSelectCategory('all', 'cameras');
            scrollToSection('featured-gear');
          }}
        />

        <CategorySection
          activeCategory={activeCategory}
          onSelectCategory={(cat) => handleSelectCategory(cat)}
        />

        <TradeInBanner />

        <FeaturedGear
          products={PRODUCTS}
          activeCategory={activeCategory}
          showAll={showAll}
          recentlyAddedId={recentlyAddedId}
          onSelectCategory={(cat) => handleSelectCategory(cat)}
          onToggleShowAll={() => setShowAll((prev) => !prev)}
          onViewDetails={(product) => setSelectedProduct(product)}
          onAddToInquiry={handleAddToInquiry}
        />
      </main>

      <Footer onSelectCategory={(cat) => handleSelectCategory(cat)} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToInquiry={handleAddToInquiry}
        isRecentlyAdded={
          selectedProduct !== null && recentlyAddedId === selectedProduct.id
        }
      />

      <InquiryDrawer
        open={inquiryOpen}
        items={inquiryItems}
        onClose={() => setInquiryOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearAll={() => setInquiryItems([])}
      />

      <SearchModal
        open={searchOpen}
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />
    </div>
  );
}
