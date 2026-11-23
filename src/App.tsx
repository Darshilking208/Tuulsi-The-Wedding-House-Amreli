import { useEffect, useMemo, useState } from 'react';
import { OUTFIT_CATALOG, type Outfit } from './data/catalog';
import {
  filterOutfits,
  type CatalogFilters,
  type ConfirmedBooking,
  type RentalBagItem,
} from './utils/rentalLogic';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CollectionSection } from './components/CollectionSection';
import { RentalProcessSection } from './components/RentalProcessSection';
import { StylistSection } from './components/StylistSection';
import { OutfitDetailModal } from './components/OutfitDetailModal';
import { RentalBagDrawer } from './components/RentalBagDrawer';
import { Footer } from './components/Footer';

const BAG_STORAGE_KEY = 'tuulsi_rental_bag_v1';
const BOOKINGS_STORAGE_KEY = 'tuulsi_confirmed_bookings_v1';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [filters, setFilters] = useState<CatalogFilters>({
    audience: 'all',
    category: 'all',
    searchQuery: '',
    sortBy: 'featured',
  });

  const [selectedOutfit, setSelectedOutfit] = useState<Outfit | null>(null);
  const [bagOpen, setBagOpen] = useState<boolean>(false);
  const [bagItems, setBagItems] = useState<RentalBagItem[]>(() =>
    readStoredJson<RentalBagItem[]>(BAG_STORAGE_KEY, [])
  );
  const [savedBookings, setSavedBookings] = useState<ConfirmedBooking[]>(() =>
    readStoredJson<ConfirmedBooking[]>(BOOKINGS_STORAGE_KEY, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedBookings]);

  const heroOutfit = useMemo(
    () => OUTFIT_CATALOG.find((item) => item.featuredInHero) ?? OUTFIT_CATALOG[0],
    []
  );

  // Show the 6 non-hero looks by default so the 3-column grid is balanced with zero duplicate images;
  // when filtering specifically by Sherwani or searching, include the hero Sherwani too.
  const collectionPool = useMemo(() => {
    const isDefaultUnfiltered =
      filters.audience === 'all' &&
      filters.category === 'all' &&
      filters.searchQuery.trim() === '' &&
      filters.sortBy === 'featured';

    return isDefaultUnfiltered
      ? OUTFIT_CATALOG.filter((item) => !item.featuredInHero)
      : OUTFIT_CATALOG;
  }, [filters]);

  const filteredOutfits = useMemo(
    () => filterOutfits(collectionPool, filters),
    [collectionPool, filters]
  );

  const handleAddToBag = (item: RentalBagItem) => {
    setBagItems((prev) => {
      const exists = prev.some((existing) => existing.cartKey === item.cartKey);
      if (exists) return prev;
      return [item, ...prev];
    });
    setSelectedOutfit(null);
    setBagOpen(true);
  };

  const handleRemoveFromBag = (cartKey: string) => {
    setBagItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleConfirmBooking = (booking: ConfirmedBooking) => {
    setSavedBookings((prev) => [booking, ...prev].slice(0, 10));
    setBagItems([]);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F1715]">
      <Header bagCount={bagItems.length} onOpenBag={() => setBagOpen(true)} />

      <main>
        <Hero featuredOutfit={heroOutfit} onInspectFeatured={setSelectedOutfit} />

        <CollectionSection
          outfits={filteredOutfits}
          totalCatalogCount={collectionPool.length}
          filters={filters}
          onChangeFilters={setFilters}
          onSelectOutfit={setSelectedOutfit}
        />

        <RentalProcessSection onOpenBag={() => setBagOpen(true)} />

        <StylistSection catalog={OUTFIT_CATALOG} onInspectOutfit={setSelectedOutfit} />
      </main>

      <Footer
        onQuickFilter={({ audience, category }) =>
          setFilters({
            audience,
            category,
            searchQuery: '',
            sortBy: 'featured',
          })
        }
      />

      <OutfitDetailModal
        outfit={selectedOutfit}
        onClose={() => setSelectedOutfit(null)}
        onAddToBag={handleAddToBag}
      />

      <RentalBagDrawer
        isOpen={bagOpen}
        items={bagItems}
        savedBookings={savedBookings}
        onClose={() => setBagOpen(false)}
        onRemoveItem={handleRemoveFromBag}
        onConfirmBooking={handleConfirmBooking}
      />
    </div>
  );
}
