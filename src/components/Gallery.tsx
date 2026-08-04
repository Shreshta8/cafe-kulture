import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';
import { MapPin, Heart, Share2, Eye, X, ChevronLeft, ChevronRight, Sparkles, BookOpen } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [likedMap, setLikedMap] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);

  const categories = [
    { id: 'all', label: 'All Journal Shots' },
    { id: 'interiors', label: 'Interiors & Vibe' },
    { id: 'coffee', label: 'Coffee & Roasts' },
    { id: 'dishes', label: 'Artisan Dishes' },
    { id: 'desserts', label: 'Pastry & Desserts' },
    { id: 'moments', label: 'Social Moments' },
  ];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const activeItem = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  const handleLike = (id: string, initialLikes: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLikedMap((prev) => ({
      ...prev,
      [id]: (prev[id] || initialLikes) + 1,
    }));
  };

  const handlePrev = useCallback(() => {
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : (prev as number) - 1));
  }, [activeLightboxIndex, filteredItems.length]);

  const handleNext = useCallback(() => {
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : (prev as number) + 1));
  }, [activeLightboxIndex, filteredItems.length]);

  // Keyboard Navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') setActiveLightboxIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex, handleNext, handlePrev]);

  // Map aspect ratios to Tailwind aspect classes for dynamic masonry heights
  const getAspectClass = (ratio?: string) => {
    switch (ratio) {
      case 'tall':
        return 'aspect-[3/4]';
      case 'portrait':
        return 'aspect-[4/5]';
      case 'square':
        return 'aspect-square';
      case 'wide':
        return 'aspect-[16/10]';
      case 'editorial':
        return 'aspect-[3/5]';
      default:
        return 'aspect-[4/5]';
    }
  };

  return (
    <section id="gallery" className="py-28 bg-[#F9F7F2] text-[#2D2926] relative overflow-hidden">
      {/* Background Soft Glow Orbs */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-[#EAE6DF] rounded-full blur-[100px] pointer-events-none opacity-60" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-[#DED9D1] rounded-full blur-[100px] pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="mb-3 inline-flex items-center justify-center space-x-3">
            <span className="h-[1px] w-12 bg-[#5B6348]"></span>
            <span className="text-[#5B6348] text-xs font-bold uppercase tracking-[0.25em]">
              EDITORIAL CAFÉ JOURNAL
            </span>
            <span className="h-[1px] w-12 bg-[#5B6348]"></span>
          </div>
          <h2 className="font-serif-playfair text-3xl sm:text-5xl font-medium tracking-tight text-[#2D2926] mb-4">
            Captured Kulture Moments
          </h2>
          <p className="text-base sm:text-lg text-[#2D2926]/75 font-sans-manrope font-light leading-relaxed">
            A visual anthology of sun-drenched marble corners, delicate rosetta latte art, handcrafted plates, and warm social gatherings.
          </p>
        </motion.div>

        {/* Filter Pills with Animated Selection */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-14"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 relative ${
                filter === cat.id
                  ? 'olive-btn shadow-md scale-[1.02]'
                  : 'bg-[#EAE6DF] hover:bg-[#E4E0D8] text-[#2D2926]/80 hover:text-[#2D2926]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Editorial Responsive Masonry Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8"
          >
            {filteredItems.map((item, idx) => {
              const currentLikes = likedMap[item.id] || item.likes;
              const aspectClass = getAspectClass(item.aspectRatio);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.06 }}
                  className="break-inside-avoid relative rounded-[28px] overflow-hidden group bg-[#EAE6DF] border border-[#2D2926]/10 hover:border-[#5B6348]/40 transition-all duration-500 card-shadow cursor-pointer"
                  onClick={() => setActiveLightboxIndex(idx)}
                >
                  {/* Image with Dynamic Aspect Ratio & Smooth Hover Scale */}
                  <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#DED9D1]/50`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />

                    {/* Category Label Top Floating Badge */}
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#2D2926]/75 text-[#F9F7F2] text-[9px] font-bold uppercase tracking-widest backdrop-blur-md border border-white/10 shadow-sm">
                        {item.category}
                      </span>
                    </div>

                    {/* Hover Soft Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1F1C1A]/95 via-[#1F1C1A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 ease-out flex flex-col justify-end p-6 text-[#F9F7F2] z-20">
                      {/* Location Tag */}
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#5B6348] mb-1.5 bg-[#F9F7F2] w-fit px-3 py-1 rounded-full shadow-xs">
                        <MapPin className="w-3 h-3 text-[#5B6348]" />
                        <span>{item.locationTag}</span>
                      </div>

                      {/* Title - Smooth upward slide */}
                      <h3 className="font-serif-playfair text-xl font-medium text-[#F9F7F2] leading-snug mb-1.5 transform group-hover:-translate-y-1 transition-transform duration-500">
                        {item.title}
                      </h3>

                      {/* Description - One line description */}
                      <p className="text-xs text-[#F9F7F2]/80 line-clamp-2 font-sans-manrope font-light mb-4 leading-relaxed">
                        {item.caption}
                      </p>

                      {/* Bottom Footer Actions */}
                      <div className="flex items-center justify-between pt-3 border-t border-white/20">
                        <button
                          onClick={(e) => handleLike(item.id, item.likes, e)}
                          className="flex items-center gap-1.5 text-xs text-[#F9F7F2] hover:text-[#5B6348] transition-colors"
                        >
                          <Heart className="w-4 h-4 fill-current text-rose-400" />
                          <span className="font-mono">{currentLikes}</span>
                        </button>

                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#F9F7F2] bg-[#5B6348] px-3 py-1.5 rounded-full flex items-center gap-1.5 group-hover:bg-[#687053] transition-colors shadow-sm">
                          <span>View Story</span>
                          <span className="text-sm leading-none">→</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Lightbox Story Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#141211]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1D1B19] text-[#FAF7F2] max-w-5xl w-full rounded-[32px] overflow-hidden border border-white/10 shadow-2xl relative flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveLightboxIndex(null)}
                className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-all duration-300 border border-white/20 hover:scale-105"
                title="Close Journal (Esc)"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#5B6348] transition-all duration-300 border border-white/20 hover:scale-110 shadow-lg"
                title="Previous Story (Left Arrow)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 md:right-[42%] top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#5B6348] transition-all duration-300 border border-white/20 hover:scale-110 shadow-lg"
                title="Next Story (Right Arrow)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image Section */}
              <div className="md:w-3/5 bg-[#121110] flex items-center justify-center relative overflow-hidden min-h-[300px] md:min-h-[520px]">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full max-h-[75vh] object-contain p-2"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Editorial Story Content Section */}
              <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between space-y-6 overflow-y-auto">
                <div className="space-y-4">
                  {/* Category & Location Badges */}
                  <div className="flex items-center gap-2 flex-wrap text-xs uppercase tracking-widest text-[#5B6348]">
                    <span className="px-3 py-1 rounded-full bg-[#5B6348]/20 text-[#A0AB84] font-bold text-[10px] border border-[#5B6348]/30">
                      {activeItem.category}
                    </span>
                    <span className="text-white/30">•</span>
                    <span className="flex items-center gap-1 text-[11px] text-[#D8D2C6]">
                      <MapPin className="w-3.5 h-3.5 text-[#5B6348]" />
                      <span>{activeItem.locationTag}</span>
                    </span>
                  </div>

                  <h3 className="font-serif-playfair text-2xl sm:text-3xl font-medium text-[#FAF7F2] leading-tight">
                    {activeItem.title}
                  </h3>

                  <p className="text-sm text-[#E8E2D5]/90 leading-relaxed font-sans-manrope font-normal border-l-2 border-[#5B6348] pl-3 py-0.5">
                    {activeItem.caption}
                  </p>

                  {/* Story Narrative */}
                  {activeItem.story && (
                    <div className="pt-3 space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#5B6348] flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>The Story Behind the Shot</span>
                      </span>
                      <p className="text-xs text-[#FAF7F2]/75 leading-relaxed font-sans-manrope font-light">
                        {activeItem.story}
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer Controls */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                  <button
                    onClick={() => handleLike(activeItem.id, activeItem.likes)}
                    className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#2A2724] hover:bg-[#5B6348] text-xs font-semibold uppercase tracking-wider text-[#FAF7F2] transition-colors shadow-sm"
                  >
                    <Heart className="w-4 h-4 fill-current text-rose-400" />
                    <span>{likedMap[activeItem.id] || activeItem.likes} Appreciations</span>
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="p-3 rounded-full bg-[#2A2724] hover:bg-[#383430] text-[#FAF7F2] transition-colors relative"
                    title="Share Shot"
                  >
                    <Share2 className="w-4 h-4" />
                    {copied && (
                      <span className="absolute -top-8 right-0 bg-[#5B6348] text-[#F9F7F2] text-[9px] font-bold px-2 py-0.5 rounded shadow-md whitespace-nowrap">
                        Link Copied!
                      </span>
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
