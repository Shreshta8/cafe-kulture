import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, MENU_ITEMS } from '../data/mockData';
import { CategoryId, MenuItem } from '../types';
import {
  Search,
  X,
  Check,
  Plus,
  ShoppingBag,
  Sparkles,
  Coffee,
  ChevronDown,
  Utensils,
  Droplets,
  Wine,
  GlassWater,
  BookOpen,
  Bookmark
} from 'lucide-react';

interface InteractiveMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: CategoryId;
  wishlistIds: string[];
  onToggleWishlist: (item: MenuItem) => void;
  onProceedToReservation: () => void;
}

// Micro Steam Animation for Hot Beverages
const HotBeverageSteam: React.FC = () => (
  <div className="absolute right-4 top-4 flex items-center gap-1 opacity-75 pointer-events-none">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        animate={{
          y: [-2, -10, -18],
          opacity: [0, 0.7, 0],
          scale: [0.8, 1.2, 0.9],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          delay: i * 0.4,
          ease: 'easeOut',
        }}
        className="w-1.5 h-3 bg-[#5B6348]/40 rounded-full blur-[1px]"
      />
    ))}
  </div>
);

// Micro Ice Sparkle Animation for Chilled Beverages
const ColdBeverageSparkle: React.FC = () => (
  <div className="absolute right-4 top-4 flex items-center gap-1 opacity-75 pointer-events-none">
    {[0, 1].map((i) => (
      <motion.div
        key={i}
        animate={{
          scale: [0.7, 1.2, 0.7],
          rotate: [0, 90, 180],
          opacity: [0.3, 0.9, 0.3],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          delay: i * 0.8,
          ease: 'easeInOut',
        }}
        className="text-[#5B6348]"
      >
        <Sparkles className="w-3.5 h-3.5" />
      </motion.div>
    ))}
  </div>
);

// Small illustrated icon fallback thumbnail for items missing external images
const JournalThumbnailFallback: React.FC<{ category: CategoryId }> = ({ category }) => {
  switch (category) {
    case 'ck-signature-coffee':
    case 'classic-coffee':
      return (
        <div className="w-full h-full bg-[#FAF5ED] text-[#B45309] flex items-center justify-center border border-[#B45309]/20 shadow-inner">
          <Coffee className="w-5 h-5" />
        </div>
      );
    case 'crepes':
      return (
        <div className="w-full h-full bg-[#FDF2F4] text-[#E11D48] flex items-center justify-center border border-[#E11D48]/20 shadow-inner">
          <Utensils className="w-5 h-5" />
        </div>
      );
    case 'non-coffee':
      return (
        <div className="w-full h-full bg-[#F3F6F1] text-[#5B6348] flex items-center justify-center border border-[#5B6348]/20 shadow-inner">
          <Droplets className="w-5 h-5" />
        </div>
      );
    case 'cocktails':
      return (
        <div className="w-full h-full bg-[#FAF0EB] text-[#EA580C] flex items-center justify-center border border-[#EA580C]/20 shadow-inner">
          <GlassWater className="w-5 h-5" />
        </div>
      );
    default:
      return (
        <div className="w-full h-full bg-[#FAF6EE] text-[#7C2D12] flex items-center justify-center border border-[#7C2D12]/20 shadow-inner">
          <Wine className="w-5 h-5" />
        </div>
      );
  }
};

// SVG Scrapbook Outer Accents (Clips, Tape, Seals)
const MetallicPaperClip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg className={`w-6 h-14 ${className}`} viewBox="0 0 24 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2C6.5 2 2 6.5 2 12V44C2 51.7 8.3 58 16 58C23.7 58 30 51.7 30 44V16C30 11.6 26.4 8 22 8C17.6 8 14 11.6 14 16V40C14 41.1 14.9 42 16 42C17.1 42 18 41.1 18 40V16"
      stroke="#5B6348"
      strokeWidth="3.2"
      strokeLinecap="round"
      className="drop-shadow-sm opacity-90"
    />
  </svg>
);

const WashiTapeStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`h-6 w-28 bg-[#E6DEC9]/85 border-y border-[#2D2926]/10 shadow-sm opacity-90 transform ${className}`}>
    <div className="w-full h-full opacity-25 bg-[linear-gradient(45deg,#5B6348_1px,transparent_1px)] [background-size:6px_6px]" />
  </div>
);

const CafeWaxSeal: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-14 h-14 rounded-full bg-[#5B6348] text-[#FAF8F5] border-2 border-[#484F39] flex items-center justify-center shadow-md select-none transform rotate-[-8deg] ${className}`}>
    <div className="w-11 h-11 rounded-full border border-dashed border-[#FAF8F5]/60 flex flex-col items-center justify-center text-center p-1">
      <span className="text-[7px] font-mono tracking-widest uppercase font-bold text-[#FAF8F5]">CAFÉ</span>
      <span className="font-serif-playfair text-[9px] font-bold text-[#FAF8F5]">Kulture</span>
      <span className="text-[6px] font-mono tracking-tighter text-[#FAF8F5]/80">JOURNAL</span>
    </div>
  </div>
);

const CoffeeRingStain: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-32 h-32 rounded-full border-[7px] border-[#7C5E42]/12 blur-[0.4px] pointer-events-none transform rotate-45 ${className}`}>
    <div className="w-full h-full rounded-full border border-[#7C5E42]/10 transform translate-x-1 translate-y-1" />
  </div>
);

export const InteractiveMenuModal: React.FC<InteractiveMenuModalProps> = ({
  isOpen,
  onClose,
  initialCategory = 'all',
  wishlistIds,
  onToggleWishlist,
  onProceedToReservation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    initialCategory || 'all'
  );
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isOpen) {
      setSelectedCategory(initialCategory || 'all');
      setSearchQuery('');
      setExpandedItemId(null);
    }
  }, [isOpen, initialCategory]);

  if (!isOpen) return null;

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  // Build Editorial Chapters List
  const chaptersList = [
    { id: 'all', num: '00', label: 'All Chapters' },
    ...CATEGORIES.map((c, idx) => ({
      id: c.id,
      num: String(idx + 1).padStart(2, '0'),
      label: c.name,
    })),
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const wishlistedCount = wishlistIds.length;

  const toggleExpand = (id: string) => {
    setExpandedItemId((prev) => (prev === id ? null : id));
  };

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#161412]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        {/* Subtle Ambient Wood Table & Grain Overlay Simulation */}
        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#2D2926_1px,transparent_1px)] [background-size:24px_24px]" />

        {/* Outer Journal Wrapper with Layered Stacked Papers & Scrapbook Outer Accents */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2, y: 25 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, rotate: -2, y: 25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[94vw] max-w-5xl h-[92vh] max-h-[880px] flex items-center justify-center group"
        >
          {/* Layered Paper Sheet 1 (Bottom Backing Sheet rotated -1.8 deg) */}
          <div className="absolute inset-0 bg-[#E8E1D2] rounded-[30px_24px_36px_22px] transform rotate-[-1.8deg] translate-x-1.5 translate-y-2.5 shadow-xl border border-[#2D2926]/12 pointer-events-none" />

          {/* Layered Paper Sheet 2 (Middle Sheet rotated +1.4 deg) */}
          <div className="absolute inset-0 bg-[#F1ECE1] rounded-[24px_34px_22px_36px] transform rotate-[1.4deg] -translate-x-1 translate-y-1 shadow-md border border-[#2D2926]/10 pointer-events-none" />

          {/* Outer Scrapbook Accents ON THE FRAME (Paper Clips, Washi Tape, Wax Seal, Coffee Stain) */}
          <MetallicPaperClip className="absolute -top-4 left-16 z-40 pointer-events-none transform rotate-[-5deg]" />
          <WashiTapeStrip className="absolute -top-3 right-28 z-40 pointer-events-none rotate-[10deg]" />
          <WashiTapeStrip className="absolute -bottom-3 left-32 z-40 pointer-events-none rotate-[-6deg]" />
          <CafeWaxSeal className="absolute -bottom-4 right-12 z-40 pointer-events-none" />
          <CoffeeRingStain className="absolute top-12 right-6 z-0" />

          {/* Main Handcrafted Journal Outer Container */}
          <div className="bg-[#FAF8F5] text-[#2D2926] w-full h-full rounded-[28px_32px_24px_34px] flex flex-col shadow-2xl border border-[#2D2926]/15 overflow-hidden relative z-10 transition-transform duration-500 group-hover:rotate-[0.2deg]">
            
            {/* Left Edge Stitched Notebook Spine */}
            <div className="absolute left-0 top-0 bottom-0 w-3 bg-[#E4DDD0] border-r border-[#2D2926]/15 z-30 flex flex-col justify-around py-8 pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#5B6348]/40 shadow-inner mx-auto" />
              ))}
            </div>

            {/* Folded Dog-Ear Page Corner (Top Right) */}
            <div className="absolute top-0 right-0 w-10 h-10 pointer-events-none z-30 overflow-hidden">
              <div className="w-14 h-14 bg-[#E8E1D1] shadow-[-3px_3px_6px_rgba(0,0,0,0.12)] border-b border-l border-[#2D2926]/20 transform rotate-45 translate-x-7 -translate-y-7" />
            </div>

            {/* Top Editorial Journal Header Bar */}
            <div className="pl-8 sm:pl-12 pr-6 sm:pr-10 py-5 bg-[#FAF8F5] border-b border-[#2D2926]/10 flex items-center justify-between shrink-0 z-20">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <BookOpen className="w-3.5 h-3.5 text-[#5B6348]" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#5B6348] font-bold">
                    KINFOLK EDITORIAL CAFÉ JOURNAL
                  </span>
                </div>
                <h2 className="font-serif-playfair text-2xl sm:text-3xl font-normal tracking-tight text-[#2D2926]">
                  Carte Des Boissons & Gourmandises
                </h2>
              </div>

              {/* Right Action Buttons */}
              <div className="flex items-center gap-3 pr-4">
                {wishlistedCount > 0 && (
                  <button
                    onClick={() => {
                      onClose();
                      onProceedToReservation();
                    }}
                    className="olive-btn px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-md"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Wishlist ({wishlistedCount})</span>
                  </button>
                )}

                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-full bg-[#EAE6DF] hover:bg-[#E0DCD3] text-[#2D2926] flex items-center justify-center transition-colors border border-[#2D2926]/10 shadow-xs"
                  aria-label="Close Journal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chapter Navigation Bar (With Bookmark Tabs Styling) */}
            <div className="pl-8 sm:pl-12 pr-6 sm:pr-10 py-3.5 bg-[#F4F0E8] border-b border-[#2D2926]/10 shrink-0 z-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              
              {/* Chapters Attached Bookmark Tabs */}
              <div className="flex items-center gap-5 overflow-x-auto scrollbar-none pb-1 md:pb-0">
                {chaptersList.map((chap) => {
                  const isActive = selectedCategory === chap.id;

                  return (
                    <button
                      key={chap.id}
                      onClick={() => {
                        setSelectedCategory(chap.id as any);
                        setExpandedItemId(null);
                      }}
                      className={`relative group py-1.5 px-3 rounded-t-lg shrink-0 flex items-center gap-2 transition-all select-none ${
                        isActive
                          ? 'bg-[#FAF8F5] shadow-xs text-[#2D2926] -translate-y-[2px] border-t border-x border-[#2D2926]/15'
                          : 'hover:bg-[#EBE5DA]/60 text-[#2D2926]/70'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold text-[#5B6348]">
                        {chap.num}
                      </span>
                      <span
                        className={`font-serif-playfair text-sm tracking-wide transition-colors ${
                          isActive
                            ? 'text-[#2D2926] font-semibold'
                            : 'text-[#2D2926]/70 group-hover:text-[#2D2926]'
                        }`}
                      >
                        {chap.label}
                      </span>

                      {/* Active Underline Indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="chapterUnderline"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5B6348]"
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Editorial Search Bar */}
              <div className="relative w-full md:w-56 shrink-0">
                <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D2926]/50" />
                <input
                  type="text"
                  placeholder="Search Journal..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-1.5 rounded-full bg-[#FAF8F5] border border-[#2D2926]/15 text-xs text-[#2D2926] focus:outline-none focus:border-[#5B6348] font-sans-manrope transition-all placeholder:text-[#2D2926]/40"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#2D2926]/60 hover:text-[#2D2926] font-mono uppercase font-bold"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Single-Column Clean Editorial Journal List Inside */}
            <div className="flex-1 min-h-0 overflow-y-auto pl-8 sm:pl-12 pr-6 sm:pr-10 py-6">
              
              {/* Active Chapter Intro Header */}
              <div className="mb-6 pb-3 border-b border-[#2D2926]/10 flex items-baseline justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#5B6348] font-bold">
                    CHAPTER {selectedCategory === 'all' ? 'COLLECTION' : selectedCategory.toUpperCase()}
                  </span>
                  <h3 className="font-serif-playfair text-xl sm:text-2xl font-normal text-[#2D2926]">
                    {selectedCategory === 'all'
                      ? 'All Artisanal Creations'
                      : activeCategoryObj?.name || 'Selected Chapter'}
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#2D2926]/60">
                  {filteredItems.length} Selection{filteredItems.length !== 1 ? 's' : ''}
                </span>
              </div>

              {/* Item Rows - Clean & Uncluttered */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCategory + '-' + searchQuery}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="divide-y divide-[#2D2926]/10"
                >
                  {filteredItems.length === 0 ? (
                    <div className="py-20 text-center text-[#2D2926]/60 font-sans-manrope text-sm font-light">
                      No items found matching your journal search filter.
                    </div>
                  ) : (
                    filteredItems.map((item) => {
                      const isExpanded = expandedItemId === item.id;
                      const isWishlisted = wishlistIds.includes(item.id);
                      const hasValidImage = item.image && !failedImages[item.id];

                      const isHotDrink =
                        item.name.toLowerCase().includes('hot') ||
                        item.name.toLowerCase().includes('cappuccino') ||
                        (item.name.toLowerCase().includes('latte') &&
                          !item.name.toLowerCase().includes('iced'));

                      return (
                        <div
                          key={item.id}
                          className={`transition-all duration-300 relative ${
                            isExpanded
                              ? 'bg-[#F2ECE1]/70 my-2 rounded-2xl shadow-xs overflow-hidden border border-[#5B6348]/20'
                              : 'hover:bg-[#F4EFE6]/60 hover:-translate-y-[2px]'
                          }`}
                        >
                          {/* Active Item Accent Bar */}
                          {isExpanded && (
                            <motion.div
                              layoutId="activeAccentBar"
                              className="absolute left-0 top-0 bottom-0 w-1 bg-[#5B6348]"
                              transition={{ duration: 0.25 }}
                            />
                          )}

                          {/* Main Editorial Item Row */}
                          <div
                            onClick={() => toggleExpand(item.id)}
                            className="py-4 px-4 sm:px-6 flex items-center justify-between gap-4 cursor-pointer group select-none relative"
                          >
                            {/* Micro Particle Animations for Hot/Cold Drinks when Expanded */}
                            {isExpanded && isHotDrink && <HotBeverageSteam />}
                            {isExpanded && !isHotDrink && <ColdBeverageSparkle />}

                            {/* Left: 48-56px Circular Thumbnail */}
                            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden shrink-0 border border-[#2D2926]/10 bg-[#FAF8F5] shadow-xs group-hover:scale-105 transition-transform duration-300">
                              {hasValidImage ? (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  onError={() => handleImageError(item.id)}
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <JournalThumbnailFallback category={item.category} />
                              )}
                            </div>

                            {/* Center: Title & Description */}
                            <div className="flex-1 min-w-0 pr-2">
                              <div className="flex items-center gap-2.5 flex-wrap mb-0.5">
                                <h4 className="font-serif-playfair text-lg sm:text-xl font-medium text-[#2D2926] group-hover:text-[#5B6348] transition-colors">
                                  {item.name}
                                </h4>

                                {item.isChefSignature && (
                                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#5B6348] border border-[#5B6348]/30 px-2 py-0.5 rounded-full">
                                    Chef's Choice
                                  </span>
                                )}
                                {item.isPopular && (
                                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#2D2926]/70 border border-[#2D2926]/20 px-2 py-0.5 rounded-full">
                                    Most Loved
                                  </span>
                                )}
                              </div>

                              <p className="text-xs text-[#2D2926]/75 font-sans-manrope font-light line-clamp-1">
                                {item.description}
                              </p>
                            </div>

                            {/* Right: Price & Small Add Button */}
                            <div className="flex items-center gap-4 shrink-0">
                              <span className="font-serif-playfair text-lg sm:text-xl font-semibold text-[#2D2926] group-hover:text-[#5B6348] transition-colors">
                                ₱{item.price}
                              </span>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleWishlist(item);
                                }}
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                                  isWishlisted
                                    ? 'bg-[#5B6348] text-white shadow-xs'
                                    : 'bg-[#EAE6DF] text-[#2D2926] hover:bg-[#5B6348] hover:text-white'
                                }`}
                                title={isWishlisted ? 'Pre-Selected in Wishlist' : 'Pre-Select Item'}
                              >
                                {isWishlisted ? (
                                  <Check className="w-3.5 h-3.5 text-white" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5" />
                                )}
                              </button>

                              <ChevronDown
                                className={`w-4 h-4 text-[#2D2926]/40 transition-transform duration-300 ${
                                  isExpanded ? 'rotate-180 text-[#5B6348]' : 'group-hover:text-[#2D2926]'
                                }`}
                              />
                            </div>
                          </div>

                          {/* Expanded Editorial Details Accordion */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                className="border-t border-[#2D2926]/10 px-6 sm:px-8 py-5 bg-[#FAF8F5]/80"
                              >
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                                  {/* Key Ingredients */}
                                  {item.ingredients && item.ingredients.length > 0 && (
                                    <div>
                                      <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#5B6348] mb-1">
                                        Key Ingredients
                                      </span>
                                      <p className="text-xs text-[#2D2926] font-sans-manrope font-normal leading-relaxed">
                                        {item.ingredients.join(' • ')}
                                      </p>
                                    </div>
                                  )}

                                  {/* Tasting Notes */}
                                  {item.flavorNotes && item.flavorNotes.length > 0 && (
                                    <div>
                                      <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#5B6348] mb-1">
                                        Tasting Notes
                                      </span>
                                      <p className="text-xs text-[#2D2926] font-sans-manrope font-normal leading-relaxed">
                                        {item.flavorNotes.join(' • ')}
                                      </p>
                                    </div>
                                  )}

                                  {/* Suggested Pairing */}
                                  {item.pairing && (
                                    <div>
                                      <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#5B6348] mb-1">
                                        Curated Pairing
                                      </span>
                                      <p className="text-xs text-[#2D2926] font-sans-manrope font-normal leading-relaxed">
                                        Pairs best with <strong>{item.pairing}</strong>
                                      </p>
                                    </div>
                                  )}
                                </div>

                                {/* Expanded Row Action */}
                                <div className="flex items-center justify-between pt-2 border-t border-[#2D2926]/10">
                                  <span className="text-xs text-[#2D2926]/60 font-mono">
                                    {item.prepTime ? `Prep time: ${item.prepTime}` : 'Crafted to order'}
                                  </span>

                                  <button
                                    onClick={() => onToggleWishlist(item)}
                                    className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-sm ${
                                      isWishlisted
                                        ? 'bg-[#5B6348] text-white'
                                        : 'bg-[#2D2926] text-[#FAF8F5] hover:bg-[#3B3632]'
                                    }`}
                                  >
                                    {isWishlisted ? (
                                      <>
                                        <Check className="w-4 h-4 text-white" />
                                        <span>Pre-Selected in Reservation</span>
                                      </>
                                    ) : (
                                      <>
                                        <Plus className="w-4 h-4" />
                                        <span>Pre-Select {item.name}</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Journal Footer Bar */}
            <div className="pl-8 sm:pl-12 pr-6 sm:pr-10 py-4 bg-[#F4F0E8] border-t border-[#2D2926]/10 flex items-center justify-between shrink-0 z-20">
              <div className="text-xs text-[#2D2926]/70 font-sans-manrope">
                Active Chapter: <strong className="text-[#2D2926]">{selectedCategory === 'all' ? 'All Items' : activeCategoryObj?.name}</strong>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-full border border-[#2D2926]/20 text-xs font-bold uppercase tracking-wider hover:bg-[#FAF8F5] transition-colors text-[#2D2926]"
                >
                  Close Journal
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onProceedToReservation();
                  }}
                  className="olive-btn px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  Proceed to Reservation
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
