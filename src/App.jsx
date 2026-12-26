import { useMemo, useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EditorialSplit from './components/EditorialSplit';
import CollectionSection from './components/CollectionSection';
import AtelierStory from './components/AtelierStory';
import Footer from './components/Footer';
import BagDrawer from './components/BagDrawer';
import ProductDetailModal from './components/ProductDetailModal';

/**
 * Root Storefront Application
 * Manages shopping bag, category filter, and product detail modal state
 * for the luxury perfume MVP.
 */
export default function App() {
  const [bagItems, setBagItems] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPerfume, setSelectedPerfume] = useState(null);

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  function handleAddToBag(fragrance, quantity = 1, { openBag = false } = {}) {
    if (!fragrance?.inStock) return;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === fragrance.id);
      if (existing) {
        return prev.map((item) =>
          item.id === fragrance.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...fragrance, quantity }];
    });
    setIsBagOpen(true);
  }

  function handleUpdateQuantity(id, delta) {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <div className="min-h-screen bg-white text-ink">
      <AnnouncementBar />
      <Navbar bagCount={totalBagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main>
        <Hero />
        <EditorialSplit onSelectCategory={setSelectedCategory} />
        <CollectionSection
          onAddToBag={handleAddToBag}
          onSelectPerfume={setSelectedPerfume}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <AtelierStory />
      </main>

      <Footer />

      <ProductDetailModal
        perfume={selectedPerfume}
        onClose={() => setSelectedPerfume(null)}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
      />
    </div>
  );
}
