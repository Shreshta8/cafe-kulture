import React, { useState } from 'react';
import { CAFE_INFO } from '../data/mockData';
import { MapPin, Phone, Mail, Clock, Car, Wifi, ShieldCheck, ExternalLink, Instagram, Facebook, Sparkles } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [selectedBranchId, setSelectedBranchId] = useState<string>('moa');
  const selectedBranch = CAFE_INFO.branches.find((b) => b.id === selectedBranchId) || CAFE_INFO.branches[0];

  return (
    <section id="location" className="py-24 bg-[#F9F7F2] text-[#2D2926] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="mb-3 inline-flex items-center justify-center space-x-3">
            <span className="h-[1px] w-12 bg-[#5B6348]"></span>
            <span className="text-[#5B6348] text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> OUR BRANCHES & HOURS
            </span>
            <span className="h-[1px] w-12 bg-[#5B6348]"></span>
          </div>
          <h2 className="font-serif-playfair text-3xl sm:text-5xl font-medium tracking-tight text-[#2D2926] mb-4">
            Visit Cafe Kulture
          </h2>
          <p className="text-base sm:text-lg text-[#2D2926]/80 font-sans-manrope font-normal max-w-xl mx-auto">
            💐 An enchanting all-day dining café serving Brunch, Lunch, Dinner & Everything In Between.
          </p>
        </div>

        {/* Branch Cards Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {CAFE_INFO.branches.map((branch) => {
            const isSelected = selectedBranchId === branch.id;
            return (
              <div
                key={branch.id}
                onClick={() => setSelectedBranchId(branch.id)}
                className={`cursor-pointer rounded-[24px] p-8 transition-all card-shadow flex flex-col justify-between border ${
                  isSelected
                    ? 'bg-[#2D2926] text-[#F9F7F2] border-[#2D2926]'
                    : 'bg-[#EAE6DF] text-[#2D2926] border-[#2D2926]/10 hover:border-[#5B6348]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                      isSelected ? 'bg-[#5B6348] text-[#F9F7F2]' : 'bg-[#2D2926]/10 text-[#5B6348]'
                    }`}>
                      📍 {branch.shortName} Branch
                    </span>
                    <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-white/10 text-emerald-300' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      Open Today
                    </span>
                  </div>

                  <h3 className="font-serif-playfair text-2xl font-bold mb-2">
                    {branch.name}
                  </h3>

                  <p className={`text-sm mb-6 flex items-start gap-2 ${
                    isSelected ? 'text-[#F9F7F2]/80' : 'text-[#2D2926]/75'
                  }`}>
                    <MapPin className="w-4 h-4 text-[#5B6348] shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </p>

                  <div className={`p-4 rounded-[16px] mb-6 flex items-center justify-between border ${
                    isSelected ? 'bg-white/5 border-white/10' : 'bg-[#F9F7F2] border-[#2D2926]/10'
                  }`}>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#5B6348]" />
                      <span className="text-xs font-bold uppercase tracking-wider">Hours</span>
                    </div>
                    <span className="font-serif-playfair text-lg font-bold">
                      {branch.hours}
                    </span>
                  </div>
                </div>

                <a
                  href={branch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`w-full py-3 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
                    isSelected
                      ? 'olive-btn text-[#F9F7F2]'
                      : 'bg-[#2D2926] text-[#F9F7F2] hover:bg-[#3B3632]'
                  }`}
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Global Amenities & Contact Strip */}
        <div className="bg-[#EAE6DF] rounded-[24px] p-8 border border-[#2D2926]/10 card-shadow flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs text-[#5B6348] font-bold uppercase tracking-wider block">
              Contact & Reservations
            </span>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-sans-manrope text-[#2D2926]">
              <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-[#5B6348]" /> {CAFE_INFO.phone}</span>
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#5B6348]" /> {CAFE_INFO.email}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/cafe.kulture/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="olive-btn px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#F9F7F2] flex items-center gap-2"
            >
              <Instagram className="w-4 h-4" />
              <span>@cafe.kulture on Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
