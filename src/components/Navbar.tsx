import React, { useState, useEffect } from 'react';
import { ShoppingBag, Calendar, Menu, X, Clock, MapPin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenReservation: () => void;
  onOpenMenuModal: (category?: string) => void;
  wishlistCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenReservation,
  onOpenMenuModal,
  wishlistCount,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Story', href: '#story' },
    { name: 'Categories', href: '#categories' },
    { name: 'Signature Dishes', href: '#featured' },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F9F7F2]/95 text-[#2D2926] backdrop-blur-md py-3.5 shadow-sm border-b border-[#2D2926]/10'
            : 'bg-gradient-to-b from-[#2D2926]/80 via-[#2D2926]/40 to-transparent text-[#F9F7F2] py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo & Brand Identity */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-[#2D2926] text-[#F9F7F2] flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-all shadow-sm">
                <span>K</span>
              </div>
              <div>
                <span className={`block font-serif-playfair text-xl tracking-[0.2em] font-bold uppercase transition-colors ${isScrolled ? 'text-[#2D2926]' : 'text-[#F9F7F2]'}`}>
                  CAFE KULTURE
                </span>
                <span className="block text-[9px] uppercase tracking-[0.2em] text-[#5B6348] font-bold">
                  Enchanting All-Day Dining
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.2em] font-semibold transition-colors relative py-1 hover:text-[#5B6348] ${
                    isScrolled ? 'text-[#2D2926]/80' : 'text-[#F9F7F2]/90'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Header Right Actions */}
            <div className="hidden sm:flex items-center gap-4">
              {/* Status Indicator */}
              <div className={`hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-medium transition-colors ${
                isScrolled
                  ? 'bg-[#EAE6DF] border-[#2D2926]/10 text-[#2D2926]'
                  : 'bg-[#2D2926]/60 border-white/20 text-[#F9F7F2]'
              }`}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5B6348] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5B6348]"></span>
                </span>
                <span>SM MOA: 10AM-10PM · Greenhills: 8AM-10PM</span>
              </div>

              {/* Menu & Wishlist Quick View Button */}
              <button
                onClick={() => onOpenMenuModal()}
                className={`relative p-2.5 rounded-full border transition-all ${
                  isScrolled
                    ? 'border-[#2D2926]/20 hover:border-[#2D2926] text-[#2D2926] hover:bg-[#EAE6DF]'
                    : 'border-white/30 hover:border-white text-[#F9F7F2] hover:bg-white/10'
                }`}
                title="View Full Menu & Wishlist"
              >
                <ShoppingBag className="w-4 h-4" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#5B6348] text-[#F9F7F2] text-[10px] font-bold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Reserve Table CTA Button (Olive / Dark Pill) */}
              <button
                onClick={onOpenReservation}
                className="olive-btn px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-sm"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book a Table</span>
              </button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={onOpenReservation}
                className="olive-btn px-3 py-1.5 rounded-full font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"
              >
                <Calendar className="w-3 h-3" />
                <span>Book</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 transition-colors ${isScrolled ? 'text-[#2D2926]' : 'text-[#F9F7F2]'}`}
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-[#1A1817] pt-24 px-6 pb-10 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C49A6C] border-b border-[#3B271E] pb-3">
                <Sparkles className="w-4 h-4" />
                <span>Experience Cafe Kulture</span>
              </div>
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif-playfair text-2xl text-[#FAF7F2] hover:text-[#C49A6C] transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-[#3B271E]">
              <div className="flex items-center gap-2 text-xs text-[#E8E2D5]/80">
                <Clock className="w-4 h-4 text-[#C49A6C]" />
                <span>Mon – Sun: 8:00 AM – 10:00 PM</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#E8E2D5]/80">
                <MapPin className="w-4 h-4 text-[#C49A6C]" />
                <span>142 Grand Avenue, Sanctuary District</span>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMenuModal();
                }}
                className="w-full py-3 rounded-xl border border-[#C49A6C]/40 text-[#FAF7F2] font-medium text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#C49A6C]" />
                <span>Explore Interactive Menu ({wishlistCount})</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full py-3.5 rounded-xl bg-[#C49A6C] text-[#1A1817] font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Table Reservation</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
