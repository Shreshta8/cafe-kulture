import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_VALUES } from '../data/mockData';
import { Sun, Coffee, Utensils, Heart, Quote, ArrowRight } from 'lucide-react';

export const BrandStory: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const icons = [<Sun className="w-4 h-4" />, <Coffee className="w-4 h-4" />, <Utensils className="w-4 h-4" />, <Heart className="w-4 h-4" />];

  return (
    <section id="story" className="py-24 bg-[#F9F7F2] text-[#2D2926] relative overflow-hidden">
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#2D2926_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="mb-4 inline-flex items-center justify-center space-x-3">
            <span className="h-[1px] w-12 bg-[#5B6348]"></span>
            <span className="text-[#5B6348] text-xs font-bold uppercase tracking-[0.2em]">
              OUR PHILOSOPHY & STORY
            </span>
            <span className="h-[1px] w-12 bg-[#5B6348]"></span>
          </div>
          <h2 className="font-serif-playfair text-3xl sm:text-5xl font-medium tracking-tight text-[#2D2926] mb-6">
            Crafting Moments <br className="hidden sm:block" />
            <span className="italic text-[#5B6348]">Beyond the Plate & Cup</span>
          </h2>
          <p className="text-base sm:text-lg text-[#2D2926]/75 font-sans-manrope font-light leading-relaxed">
            Cafe Kulture was born from a simple desire: to create a warm, architectural sanctuary where time slows down, coffee is celebrated as an art form, and every meal invites meaningful conversation.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
          {BRAND_VALUES.map((val, idx) => (
            <button
              key={val.title}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2.5 transition-all duration-300 ${
                activeTab === idx
                  ? 'olive-btn shadow-md scale-105'
                  : 'bg-[#EAE6DF] hover:bg-[#E4E0D8] text-[#2D2926]/80'
              }`}
            >
              <span className={activeTab === idx ? 'text-[#F9F7F2]' : 'text-[#5B6348]'}>
                {icons[idx]}
              </span>
              <span>{val.title}</span>
            </button>
          ))}
        </div>

        {/* Story Content Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#EAE6DF] rounded-[24px] p-6 sm:p-10 border border-[#2D2926]/10 card-shadow"
          >
            {/* Image Side */}
            <div className="lg:col-span-7 relative group overflow-hidden image-mask h-[320px] sm:h-[420px] card-shadow">
              <img
                src={BRAND_VALUES[activeTab].image}
                alt={BRAND_VALUES[activeTab].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-[#F9F7F2]">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#5B6348] font-bold block mb-1">
                  CHAPTER 0{activeTab + 1}
                </span>
                <h3 className="font-serif-playfair text-2xl font-medium">
                  {BRAND_VALUES[activeTab].tagline}
                </h3>
              </div>
            </div>

            {/* Text Description Side */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2D2926] text-[#F9F7F2] text-[11px] uppercase tracking-widest font-mono">
                <span className="text-[#5B6348]">0{activeTab + 1} / 04</span>
                <span>—</span>
                <span>{BRAND_VALUES[activeTab].title}</span>
              </div>

              <h3 className="font-serif-playfair text-3xl font-medium text-[#2D2926] leading-snug">
                {BRAND_VALUES[activeTab].tagline}
              </h3>

              <p className="text-sm sm:text-base text-[#2D2926]/80 font-sans-manrope font-light leading-relaxed">
                {BRAND_VALUES[activeTab].description}
              </p>

              {/* Founder Quote */}
              <div className="pt-6 border-t border-[#2D2926]/10 flex items-start gap-4">
                <Quote className="w-8 h-8 text-[#5B6348] shrink-0 opacity-80" />
                <div>
                  <p className="font-serif-playfair italic text-base text-[#2D2926]">
                    "Food and coffee are universal languages. When paired with genuine hospitality and clean, warm architecture, they create memories that linger far past the last bite."
                  </p>
                  <span className="block mt-2 text-xs font-bold uppercase tracking-wider text-[#5B6348]">
                    — Executive Chef & Co-Founder, Cafe Kulture
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
