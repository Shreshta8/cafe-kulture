import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EXPERIENCE_HIGHLIGHTS } from '../data/mockData';
import { Sparkles, CheckCircle2, Music, Volume2, VolumeX, ShieldCheck, HeartHandshake } from 'lucide-react';

export const CafeExperience: React.FC = () => {
  const [activeHighlightIndex, setActiveHighlightIndex] = useState(0);
  const [isPlayingAmbience, setIsPlayingAmbience] = useState(false);

  const active = EXPERIENCE_HIGHLIGHTS[activeHighlightIndex];

  return (
    <section id="experience" className="py-24 bg-[#F9F7F2] text-[#2D2926] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#DED9D1]/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="mb-3 inline-flex items-center justify-center space-x-3">
            <span className="h-[1px] w-12 bg-[#5B6348]"></span>
            <span className="text-[#5B6348] text-xs font-bold uppercase tracking-[0.2em]">
              ATMOSPHERE & HOSPITALITY
            </span>
            <span className="h-[1px] w-12 bg-[#5B6348]"></span>
          </div>
          <h2 className="font-serif-playfair text-3xl sm:text-5xl font-medium tracking-tight text-[#2D2926] mb-4">
            The Cafe Kulture Experience
          </h2>
          <p className="text-base sm:text-lg text-[#2D2926]/75 font-sans-manrope font-light leading-relaxed">
            We communicate emotion before information. Step inside an environment where soundscapes, tactile oak woods, and high-ceiling architecture harmonize with culinary precision.
          </p>
        </div>

        {/* Feature Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {EXPERIENCE_HIGHLIGHTS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setActiveHighlightIndex(idx)}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeHighlightIndex === idx
                  ? 'olive-btn shadow-md scale-105'
                  : 'bg-[#EAE6DF] text-[#2D2926]/80 hover:bg-[#E4E0D8]'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{item.badge}</span>
            </button>
          ))}
        </div>

        {/* Feature Content Display Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#EAE6DF] rounded-[24px] p-6 sm:p-10 border border-[#2D2926]/10 card-shadow"
          >
            {/* Image side */}
            <div className="lg:col-span-7 relative image-mask overflow-hidden h-[340px] sm:h-[440px] group card-shadow">
              <img
                src={active.image}
                alt={active.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/70 via-transparent to-transparent"></div>

              {/* Ambient Acoustic Sound Player Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#2D2926]/90 backdrop-blur-md border border-white/20 flex items-center justify-between text-[#F9F7F2]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#5B6348] flex items-center justify-center text-[#F9F7F2]">
                    <Music className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F9F7F2]">Kulture Lounge Soundscape</div>
                    <div className="text-[10px] text-[#F9F7F2]/70">Warm Vinyl Jazz & Rain Ambience</div>
                  </div>
                </div>

                <button
                  onClick={() => setIsPlayingAmbience(!isPlayingAmbience)}
                  className="olive-btn px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm"
                >
                  {isPlayingAmbience ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Sound On</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Preview Sound</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Description & Metrics Side */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-[#5B6348] font-bold">
                {active.subtitle}
              </span>

              <h3 className="font-serif-playfair text-3xl sm:text-4xl font-medium text-[#2D2926]">
                {active.title}
              </h3>

              <p className="text-sm sm:text-base text-[#2D2926]/80 font-sans-manrope font-light leading-relaxed">
                {active.description}
              </p>

              {/* Key Metrics / Highlights */}
              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[#2D2926]/10">
                {active.stats.map((stat) => (
                  <div key={stat.label} className="p-3.5 rounded-[16px] bg-[#F9F7F2] border border-[#2D2926]/10 text-center">
                    <div className="font-serif-playfair text-xl font-bold text-[#5B6348] mb-1">
                      {stat.value}
                    </div>
                    <div className="text-[10px] text-[#2D2926]/60 uppercase font-semibold tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#2D2926]/70 pt-2 font-mono">
                <HeartHandshake className="w-4 h-4 text-[#5B6348]" />
                <span>Complimentary High-Speed Wi-Fi & Private Creator Power Nooks</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
