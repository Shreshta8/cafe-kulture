import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles, Instagram, Facebook, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-[#2D2926] text-[#F9F7F2] border-t border-white/10 pt-20 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="bg-[#3B3632] rounded-[24px] p-8 sm:p-12 border border-white/10 mb-16 relative overflow-hidden card-shadow">
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#5B6348] font-bold flex items-center gap-1.5 mb-2 bg-[#F9F7F2] w-fit px-2.5 py-0.5 rounded-full">
              <span>THE KULTURE CLUB</span>
            </span>
            <h3 className="font-serif-playfair text-2xl sm:text-4xl font-semibold text-[#F9F7F2] mb-3">
              Join Our Culinary Circle
            </h3>
            <p className="text-xs sm:text-sm text-[#F9F7F2]/80 font-sans-manrope font-light leading-relaxed mb-6">
              Subscribe to receive private invitations to secret menu tasting nights, seasonal micro-lot bean drops, and 10% off your first table reservation.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#5B6348] text-[#F9F7F2] font-bold text-xs uppercase tracking-wider">
                <Check className="w-4 h-4" />
                <span>Welcome to Kulture Club! Use promo code KULTURE10</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-full bg-[#2D2926] border border-white/10 text-xs text-[#F9F7F2] focus:outline-none focus:border-[#5B6348]"
                />
                <button
                  type="submit"
                  className="olive-btn px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-md shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center bg-[#5B6348] text-[#F9F7F2]">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-2.05.78-3.91 2.05-5.32l1.41 1.41C6.54 9.17 6 10.52 6 12c0 3.31 2.69 6 6 6s6-2.69 6-6c0-1.48-.54-2.83-1.46-3.91l1.41-1.41C19.22 8.09 20 9.95 20 12c0 4.41-3.59 8-8 8zm0-14c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
              </div>
              <span className="font-serif-playfair text-xl tracking-[0.25em] font-semibold text-[#F9F7F2] uppercase">
                CAFE KULTURE
              </span>
            </a>

            <p className="text-xs text-[#F9F7F2]/80 max-w-sm font-sans-manrope font-normal leading-relaxed">
              💐 An enchanting all-day dining café serving Brunch • Lunch • Dinner & Everything In Between.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/cafe.kulture/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#5B6348] flex items-center justify-center text-[#F9F7F2] transition-colors"
                aria-label="Instagram @cafe.kulture"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#5B6348] flex items-center justify-center text-[#F9F7F2] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="mailto:reservations@cafekulture.com"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#5B6348] flex items-center justify-center text-[#F9F7F2] transition-colors"
                aria-label="Email Us"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#5B6348] bg-[#F9F7F2] w-fit px-2 py-0.5 rounded">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#F9F7F2]/80 font-sans-manrope">
              <li><a href="#story" className="hover:text-[#5B6348] transition-colors">Our Story</a></li>
              <li><a href="#categories" className="hover:text-[#5B6348] transition-colors">Menu Categories</a></li>
              <li><a href="#featured" className="hover:text-[#5B6348] transition-colors">Signature Dishes</a></li>
              <li><a href="#experience" className="hover:text-[#5B6348] transition-colors">Atmosphere</a></li>
              <li><a href="#gallery" className="hover:text-[#5B6348] transition-colors">Kulture Gallery</a></li>
            </ul>
          </div>

          {/* Offerings */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#5B6348] bg-[#F9F7F2] w-fit px-2 py-0.5 rounded">
              Offerings
            </h4>
            <ul className="space-y-2 text-xs text-[#F9F7F2]/80 font-sans-manrope">
              <li><span className="text-[#F9F7F2]">Specialty Single Origin</span></li>
              <li><span className="text-[#F9F7F2]">All-Day Artisanal Brunch</span></li>
              <li><span className="text-[#F9F7F2]">Wagyu & Brioche Burgers</span></li>
              <li><span className="text-[#F9F7F2]">Hand-Rolled Tagliatelle</span></li>
              <li><span className="text-[#F9F7F2]">Zero-Proof Botanicals</span></li>
            </ul>
          </div>

          {/* Opening Hours & Branches */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#5B6348] bg-[#F9F7F2] w-fit px-2 py-0.5 rounded">
              Branches & Hours
            </h4>
            <div className="space-y-2 text-xs text-[#F9F7F2]/80 font-sans-manrope">
              <div>
                <p className="font-bold text-[#F9F7F2]">📍 SM MOA</p>
                <p className="text-[11px] text-[#F9F7F2]/70">10:00 AM – 10:00 PM</p>
              </div>
              <div>
                <p className="font-bold text-[#F9F7F2]">📍 Greenhills</p>
                <p className="text-[11px] text-[#F9F7F2]/70">8:00 AM – 10:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#F9F7F2]/60 gap-4 font-sans-manrope">
          <div>
            © {new Date().getFullYear()} Cafe Kulture. All Rights Reserved. Crafted with passion.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#5B6348] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#5B6348] transition-colors">Terms of Hospitality</a>
            <a href="#" className="hover:text-[#5B6348] transition-colors">Private Events & Catering</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
