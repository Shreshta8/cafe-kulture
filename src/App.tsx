import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStory } from './components/BrandStory';
import { SignatureCategories } from './components/SignatureCategories';
import { FeaturedDishes } from './components/FeaturedDishes';
import { CafeExperience } from './components/CafeExperience';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';
import { InteractiveMenuModal } from './components/InteractiveMenuModal';
import { CoffeeClickEffect } from './components/CoffeeClickEffect';
import { AmbientSoundToggle, AmbienceMode } from './components/AmbientSoundToggle';
import { AmbientFloatingBackground } from './components/AmbientFloatingBackground';
import { AmbienceAtmosphereOverlay } from './components/AmbienceAtmosphereOverlay';
import { MENU_ITEMS } from './data/mockData';
import { CategoryId, MenuItem } from './types';
import { Check, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [selectedMenuCategory, setSelectedMenuCategory] = useState<CategoryId>('all');
  const [wishlistIds, setWishlistIds] = useState<string[]>(['c1', 'b1']); // Pre-selected defaults
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Ambience Atmosphere State
  const [isAmbienceOn, setIsAmbienceOn] = useState<boolean>(() => {
    try {
      return localStorage.getItem('cafe_ambience_enabled') === 'true';
    } catch {
      return false;
    }
  });

  const [ambienceMode, setAmbienceMode] = useState<AmbienceMode>(() => {
    try {
      return (localStorage.getItem('cafe_ambience_mode') as AmbienceMode) || 'cafe';
    } catch {
      return 'cafe';
    }
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleToggleWishlist = (item: MenuItem) => {
    if (wishlistIds.includes(item.id)) {
      setWishlistIds(wishlistIds.filter((id) => id !== item.id));
      showToast(`Removed "${item.name}" from your reservation wishlist.`);
    } else {
      setWishlistIds([...wishlistIds, item.id]);
      showToast(`Added "${item.name}" to your table reservation wishlist!`);
    }
  };

  const handleOpenCategoryMenu = (category?: CategoryId) => {
    if (category) {
      setSelectedMenuCategory(category);
    } else {
      setSelectedMenuCategory('all');
    }
    setIsMenuModalOpen(true);
  };

  const wishlistItems = MENU_ITEMS.filter((item) => wishlistIds.includes(item.id));

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C1D17] font-sans-manrope selection:bg-[#C49A6C] selection:text-white relative overflow-hidden">
      {/* Elegant Organic Ambient Floating Background Layer */}
      <AmbientFloatingBackground />

      {/* Dynamic Immersive Ambience Atmosphere Overlay (Café, Rain, Golden Jazz) */}
      <AmbienceAtmosphereOverlay isOn={isAmbienceOn} soundMode={ambienceMode} />

      {/* Global Interactive Coffee Cup Click Effect */}
      <CoffeeClickEffect />

      {/* Floating Custom Coffee Cup Ambient Sound Switch */}
      <AmbientSoundToggle
        isOn={isAmbienceOn}
        soundMode={ambienceMode}
        onToggleChange={(enabled) => setIsAmbienceOn(enabled)}
        onModeChange={(mode) => setAmbienceMode(mode)}
      />

      {/* Navigation Bar */}
      <Navbar
        onOpenReservation={() => setIsReservationOpen(true)}
        onOpenMenuModal={(cat) => handleOpenCategoryMenu(cat as CategoryId)}
        wishlistCount={wishlistIds.length}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenReservation={() => setIsReservationOpen(true)}
          onOpenMenuModal={(cat) => handleOpenCategoryMenu(cat as CategoryId)}
        />

        {/* 2. Brand Story Section */}
        <BrandStory />

        {/* 3. Signature Categories */}
        <SignatureCategories
          onSelectCategory={(catId) => handleOpenCategoryMenu(catId)}
        />

        {/* 4. Featured Dishes */}
        <FeaturedDishes
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
          onOpenMenuModal={(cat) => handleOpenCategoryMenu(cat as CategoryId)}
        />

        {/* 5. The Cafe Experience */}
        <CafeExperience />

        {/* 6. Gallery */}
        <Gallery />

        {/* 7. Testimonials */}
        <Testimonials />

        {/* 8. Reservation CTA Banner */}
        <section className="py-20 bg-[#2C1D17] text-[#FAF7F2] relative overflow-hidden text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
            <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#C49A6C] font-mono flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>UNFORGETTABLE DINING EXPERIENCES</span>
            </span>
            <h2 className="font-serif-playfair text-3xl sm:text-6xl font-medium tracking-tight">
              Ready to Experience Cafe Kulture?
            </h2>
            <p className="text-base text-[#E8E2D5]/80 font-sans-manrope font-light max-w-2xl mx-auto leading-relaxed">
              Book your table online in advance for breakfast, golden hour brunch, or romantic candlelight dinner.
            </p>
            <button
              onClick={() => setIsReservationOpen(true)}
              className="px-10 py-4 rounded-full bg-[#C49A6C] hover:bg-[#B38758] text-[#1A1817] font-semibold text-xs uppercase tracking-[0.2em] inline-flex items-center gap-3 transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              <span>Book Table Reservation</span>
            </button>
          </div>
        </section>

        {/* 9. Location & Contact */}
        <LocationSection />
      </main>

      {/* 10. Footer */}
      <Footer />

      {/* Modals */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        wishlistItems={wishlistItems}
      />

      <InteractiveMenuModal
        isOpen={isMenuModalOpen}
        onClose={() => setIsMenuModalOpen(false)}
        initialCategory={selectedMenuCategory}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onProceedToReservation={() => {
          setIsMenuModalOpen(false);
          setIsReservationOpen(true);
        }}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl bg-[#1A1817] text-[#FAF7F2] border border-[#C49A6C]/50 shadow-2xl flex items-center gap-3 text-xs font-sans-manrope"
          >
            <div className="w-6 h-6 rounded-full bg-[#C49A6C] text-[#1A1817] flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>{toastMessage}</span>
            <button
              onClick={() => setToastMessage(null)}
              className="ml-2 text-[#E8E2D5]/60 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
