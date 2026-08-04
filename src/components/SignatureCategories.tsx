import React from 'react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../data/mockData';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CategoryId } from '../types';

interface SignatureCategoriesProps {
  onSelectCategory: (categoryId: CategoryId) => void;
}

export const SignatureCategories: React.FC<SignatureCategoriesProps> = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="py-24 bg-[#F9F7F2] text-[#2D2926] relative overflow-hidden">
      {/* Background radial blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#DED9D1]/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="mb-3 inline-flex items-center space-x-3">
              <span className="h-[1px] w-12 bg-[#5B6348]"></span>
              <span className="text-[#5B6348] text-xs font-bold uppercase tracking-[0.2em]">
                CULINARY SELECTIONS
              </span>
            </div>
            <h2 className="font-serif-playfair text-3xl sm:text-5xl font-medium tracking-tight text-[#2D2926]">
              Signature Offerings
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#2D2926]/75 font-sans-manrope font-light leading-relaxed">
            From signature lattes and classic French crêpes to all-day happy hour cocktails, explore six distinct chapters of our menu.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => onSelectCategory(cat.id)}
              className="group cursor-pointer relative h-[380px] rounded-[24px] overflow-hidden border border-[#2D2926]/10 bg-[#EAE6DF] hover:border-[#5B6348] transition-all duration-500 card-shadow"
            >
              {/* Background Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/90 via-[#2D2926]/40 to-transparent group-hover:from-[#2D2926]/80 transition-colors"></div>

              {/* Category Badge Count */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#2D2926]/80 backdrop-blur-md border border-[#F9F7F2]/20 text-[11px] font-mono text-[#F9F7F2]">
                {cat.itemCount} Items
              </div>

              {/* Category Info */}
              <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#5B6348] font-bold mb-1 bg-[#F9F7F2]/90 w-fit px-2.5 py-0.5 rounded-full">
                  {cat.tagline}
                </span>

                <h3 className="font-serif-playfair text-2xl font-medium text-[#F9F7F2] my-2 flex items-center justify-between">
                  <span>{cat.name}</span>
                  <div className="w-9 h-9 rounded-full bg-[#5B6348] text-[#F9F7F2] flex items-center justify-center group-hover:bg-[#4A513A] transition-all shadow-sm">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </h3>

                <p className="text-xs text-[#F9F7F2]/80 line-clamp-2 font-sans-manrope font-light mb-2">
                  {cat.description}
                </p>

                <div className="text-[11px] font-bold uppercase tracking-widest text-[#5B6348] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1 text-[#F9F7F2]">
                  <span>Explore {cat.name}</span>
                  <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
