import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data/mockData';
import { MenuItem } from '../types';
import { Heart, Plus, Check, Clock, Coffee, Eye, Utensils, Sparkles, ArrowRight, Compass } from 'lucide-react';

interface FeaturedDishesProps {
  onToggleWishlist: (item: MenuItem) => void;
  wishlistIds: string[];
  onOpenMenuModal: (category?: string) => void;
}

export const FeaturedDishes: React.FC<FeaturedDishesProps> = ({
  onToggleWishlist,
  wishlistIds,
  onOpenMenuModal,
}) => {
  const [filter, setFilter] = useState<string>('ck-signature-coffee');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [featuredItemId, setFeaturedItemId] = useState<string | null>(null);

  const filterTabs = [
    { id: 'ck-signature-coffee', label: 'CK Signature Coffee' },
    { id: 'classic-coffee', label: 'Classic Coffee' },
    { id: 'crepes', label: 'French Crêpes' },
    { id: 'non-coffee', label: 'Signature Non-Coffee' },
    { id: 'cocktails', label: 'Happy Hour Cocktails' },
  ];

  const categoryItems = MENU_ITEMS.filter((item) => item.category === filter);
  
  // Current featured dish (defaults to first item in category if not explicitly set)
  const activeFeaturedDish =
    categoryItems.find((item) => item.id === featuredItemId) ||
    categoryItems[0] ||
    MENU_ITEMS[0];

  // Supporting dishes (remaining items in category up to 3)
  const supportingDishes = categoryItems.filter((item) => item.id !== activeFeaturedDish.id).slice(0, 3);

  const getPremiumLabel = (item: MenuItem, index: number) => {
    if (item.isChefSignature) return "Chef's Selection";
    if (item.isPopular) return "House Favorite";
    if (index % 2 === 0) return "Signature Creation";
    return "Seasonal Pick";
  };

  const isFeaturedWishlisted = wishlistIds.includes(activeFeaturedDish.id);

  return (
    <section id="featured" className="py-28 bg-[#F9F7F2] text-[#2D2926] relative overflow-hidden">
      {/* Background Subtle Ambient Accents */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-[#EAE6DF] rounded-full blur-[120px] pointer-events-none opacity-60" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-[#DED9D1] rounded-full blur-[120px] pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="mb-3 inline-flex items-center justify-center space-x-3">
            <span className="h-[1px] w-12 bg-[#5B6348]"></span>
            <span className="text-[#5B6348] text-xs font-bold uppercase tracking-[0.25em]">
              EDITORIAL CHEF SHOWCASE
            </span>
            <span className="h-[1px] w-12 bg-[#5B6348]"></span>
          </div>
          <h2 className="font-serif-playfair text-3xl sm:text-5xl font-medium tracking-tight text-[#2D2926] mb-4">
            Curated Culinary Highlights
          </h2>
          <p className="text-base sm:text-lg text-[#2D2926]/75 font-sans-manrope font-light leading-relaxed">
            A bespoke presentation of our finest creations. Crafted to order using seasonal organic ingredients and time-honored artisanal techniques.
          </p>
        </motion.div>

        {/* Category Pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-14"
        >
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setFilter(tab.id);
                setFeaturedItemId(null); // reset active featured to first item of new category
              }}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 relative ${
                filter === tab.id
                  ? 'olive-btn shadow-md scale-[1.02]'
                  : 'bg-[#EAE6DF] hover:bg-[#E4E0D8] text-[#2D2926]/80 hover:text-[#2D2926]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Editorial Showcase Container with AnimatePresence for Category/Item switching */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter + '-' + activeFeaturedDish.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
          >
            {/* Featured Hero Dish Card (65% width / lg:col-span-7) */}
            <div className="lg:col-span-7 bg-[#EAE6DF] rounded-[32px] p-6 sm:p-8 border border-[#2D2926]/10 card-shadow flex flex-col justify-between group hover:border-[#5B6348]/40 transition-all duration-500 relative overflow-hidden">
              <div>
                {/* Large Editorial Image Container */}
                <div className="relative w-full h-[340px] sm:h-[420px] rounded-[24px] overflow-hidden mb-8 bg-[#DED9D1]/50">
                  <img
                    src={activeFeaturedDish.image}
                    alt={activeFeaturedDish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/80 via-[#2D2926]/20 to-transparent pointer-events-none" />

                  {/* Premium Editorial Badge */}
                  <div className="absolute top-5 left-5 flex items-center gap-2">
                    <span className="px-4 py-1.5 rounded-full bg-[#5B6348] text-[#F9F7F2] text-[10px] font-bold uppercase tracking-widest shadow-md flex items-center gap-1.5 backdrop-blur-md">
                      <Sparkles className="w-3 h-3 text-[#EAE6DF]" />
                      <span>{getPremiumLabel(activeFeaturedDish, 0)}</span>
                    </span>
                    {activeFeaturedDish.prepTime && (
                      <span className="px-3.5 py-1.5 rounded-full bg-[#2D2926]/80 text-[#F9F7F2] text-[10px] font-mono tracking-wider backdrop-blur-md flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#5B6348]" />
                        {activeFeaturedDish.prepTime}
                      </span>
                    )}
                  </div>

                  {/* Price Badge */}
                  <div className="absolute bottom-5 right-5 px-4 py-2 rounded-full bg-[#2D2926]/90 text-[#F9F7F2] font-serif-playfair text-xl font-bold border border-white/20 backdrop-blur-md shadow-lg">
                    ₱{activeFeaturedDish.price}
                  </div>

                  {/* Quick View Floating Button */}
                  <button
                    onClick={() => setSelectedDish(activeFeaturedDish)}
                    className="absolute bottom-5 left-5 px-4 py-2 rounded-full bg-white/90 text-[#2D2926] text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-white hover:scale-105 transition-all shadow-md group-hover:opacity-100"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#5B6348]" />
                    <span>Quick View</span>
                  </button>
                </div>

                {/* Content Block */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeFeaturedDish.dietary?.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#E4E0D8] text-[#2D2926] text-[10px] font-mono font-medium tracking-wide border border-[#2D2926]/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-serif-playfair text-2xl sm:text-4xl font-medium text-[#2D2926] leading-tight">
                    {activeFeaturedDish.name}
                  </h3>

                  <p className="text-sm sm:text-base text-[#2D2926]/80 font-sans-manrope font-light leading-relaxed">
                    {activeFeaturedDish.description}
                  </p>

                  {/* Pairs Well With Recommendation */}
                  {activeFeaturedDish.pairing && (
                    <div className="mt-6 p-4 rounded-2xl bg-[#F0ECE3] border border-[#2D2926]/10 flex items-start sm:items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#5B6348]/15 flex items-center justify-center shrink-0 text-[#5B6348]">
                        <Coffee className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-[#5B6348]">
                          Curated Beverage Pairing
                        </span>
                        <p className="text-xs sm:text-sm text-[#2D2926] font-medium mt-0.5">
                          Pairs Exceptionally Well With: <strong>{activeFeaturedDish.pairing}</strong>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-[#2D2926]/10 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onToggleWishlist(activeFeaturedDish)}
                  className={`flex-1 min-w-[200px] py-4 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 ${
                    isFeaturedWishlisted
                      ? 'olive-btn shadow-md'
                      : 'bg-[#2D2926] text-[#F9F7F2] hover:bg-[#3B3632] shadow-sm'
                  }`}
                >
                  {isFeaturedWishlisted ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Pre-Selected in Wishlist</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Pre-Select for Reservation</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setSelectedDish(activeFeaturedDish)}
                  className="px-6 py-4 rounded-full border border-[#2D2926]/20 text-[#2D2926] text-xs font-bold uppercase tracking-widest hover:bg-[#E4E0D8] transition-all flex items-center gap-2"
                >
                  <span>Explore Dish</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5B6348]" />
                </button>
              </div>
            </div>

            {/* Curated Supporting Recommendations Stack (35% width / lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5B6348] flex items-center gap-2">
                  <Compass className="w-4 h-4" />
                  <span>Curated Recommendations</span>
                </span>
                <span className="text-[11px] text-[#2D2926]/60 font-mono">
                  {supportingDishes.length + 1} Selected Creations
                </span>
              </div>

              {/* Supporting Cards List */}
              <div className="space-y-4 flex-1 flex flex-col justify-center">
                {supportingDishes.map((dish, idx) => {
                  const isWishlisted = wishlistIds.includes(dish.id);

                  return (
                    <motion.div
                      key={dish.id}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => setFeaturedItemId(dish.id)}
                      className="bg-[#EAE6DF] rounded-[24px] p-4 sm:p-5 border border-[#2D2926]/10 hover:border-[#5B6348] transition-all duration-300 card-shadow cursor-pointer group flex items-center gap-4 sm:gap-5 relative"
                    >
                      {/* Image Thumbnail */}
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 bg-[#DED9D1]">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#2D2926]/80 text-[#F9F7F2] text-[9px] font-mono backdrop-blur-xs">
                          ₱{dish.price}
                        </span>
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 min-w-0">
                        <span className="block text-[9px] font-bold uppercase tracking-widest text-[#5B6348] mb-1">
                          {getPremiumLabel(dish, idx + 1)}
                        </span>
                        <h4 className="font-serif-playfair text-lg font-medium text-[#2D2926] group-hover:text-[#5B6348] transition-colors truncate">
                          {dish.name}
                        </h4>
                        <p className="text-xs text-[#2D2926]/75 font-sans-manrope line-clamp-2 mt-1">
                          {dish.description}
                        </p>

                        <div className="mt-3 flex items-center gap-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(dish);
                            }}
                            className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-colors ${
                              isWishlisted ? 'text-[#5B6348]' : 'text-[#2D2926]/70 hover:text-[#2D2926]'
                            }`}
                          >
                            {isWishlisted ? (
                              <>
                                <Check className="w-3 h-3 text-[#5B6348]" />
                                <span>Selected</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" />
                                <span>Add</span>
                              </>
                            )}
                          </button>

                          <span className="text-[#2D2926]/30">•</span>

                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#5B6348] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                            <span>Feature Dish</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Editorial Note Banner */}
              <div className="p-5 rounded-[24px] bg-[#E4E0D8] border border-[#2D2926]/5 flex items-center justify-between gap-4 mt-2">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#5B6348]">
                    Full Artisanal Menu
                  </span>
                  <p className="text-xs text-[#2D2926]/80 font-sans-manrope mt-0.5">
                    Explore over 50+ hand-crafted food and coffee items.
                  </p>
                </div>
                <button
                  onClick={() => onOpenMenuModal(filter)}
                  className="olive-btn px-4 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 shadow-xs"
                >
                  View All
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* View Full Interactive Menu CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 text-center"
        >
          <button
            onClick={() => onOpenMenuModal()}
            className="olive-btn px-10 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center gap-3 transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5"
          >
            <Utensils className="w-4 h-4 text-[#F9F7F2]" />
            <span>Explore Complete Interactive Culinary Menu</span>
          </button>
        </motion.div>
      </div>

      {/* Dish Quick View Detail Modal */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedDish(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF7F2] text-[#2C1D17] max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl border border-[#C49A6C]/30 relative"
            >
              <div className="relative h-64 sm:h-80">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedDish(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
                >
                  ✕
                </button>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <span className="px-4 py-1.5 rounded-full bg-[#1A1817]/90 text-[#C49A6C] font-serif-playfair text-xl font-semibold backdrop-blur-md">
                    ₱{selectedDish.price}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2">
                  {selectedDish.isChefSignature && (
                    <span className="px-3 py-0.5 rounded-full bg-[#C49A6C] text-[#1A1817] text-[10px] font-bold uppercase tracking-wider">
                      Chef Signature
                    </span>
                  )}
                  {selectedDish.dietary?.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-[#E8E2D5] text-[#3B271E] text-[11px] font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-serif-playfair text-2xl sm:text-3xl font-semibold">
                  {selectedDish.name}
                </h3>

                <p className="text-sm text-[#3B271E]/90 leading-relaxed font-sans-manrope font-light">
                  {selectedDish.description}
                </p>

                {selectedDish.pairing && (
                  <div className="p-4 rounded-2xl bg-[#F4EFE6] border border-[#E8E2D5] space-y-1">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#C49A6C] flex items-center gap-1.5">
                      <Coffee className="w-4 h-4" />
                      <span>Recommended Beverage Pairing</span>
                    </div>
                    <p className="text-xs text-[#2C1D17]">
                      {selectedDish.pairing} — Enhances the rich flavor notes of this creation.
                    </p>
                  </div>
                )}

                <div className="pt-4 flex items-center gap-4">
                  <button
                    onClick={() => {
                      onToggleWishlist(selectedDish);
                      setSelectedDish(null);
                    }}
                    className={`flex-1 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
                      wishlistIds.includes(selectedDish.id)
                        ? 'bg-[#C49A6C] text-[#1A1817]'
                        : 'bg-[#2C1D17] text-[#FAF7F2] hover:bg-[#3B271E]'
                    }`}
                  >
                    {wishlistIds.includes(selectedDish.id) ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Pre-Selected in Wishlist</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Pre-Select for Reservation</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

