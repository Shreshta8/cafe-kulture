import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Calendar, Utensils, ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData';

interface HeroProps {
  onOpenReservation: () => void;
  onOpenMenuModal: (category?: string) => void;
}

// Realistic Coffee Steam Canvas Effect
const CoffeeSteamCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const width = (canvas.width = canvas.offsetWidth || 120);
    const height = (canvas.height = canvas.offsetHeight || 160);

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return;

    interface Particle {
      x: number;
      y: number;
      radius: number;
      alpha: number;
      vy: number;
      vx: number;
      phase: number;
      phaseSpeed: number;
      maxAlpha: number;
    }

    const particles: Particle[] = Array.from({ length: 16 }, () => ({
      x: width / 2 + (Math.random() - 0.5) * 18,
      y: height - Math.random() * 20,
      radius: 6 + Math.random() * 10,
      alpha: 0,
      vy: 0.35 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.02 + Math.random() * 0.02,
      maxAlpha: 0.22 + Math.random() * 0.12,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y -= p.vy;
        p.phase += p.phaseSpeed;
        p.x += Math.sin(p.phase) * 0.35 + p.vx;
        p.radius += 0.1;

        const progress = (height - p.y) / height;
        if (progress < 0.2) {
          p.alpha = (progress / 0.2) * p.maxAlpha;
        } else if (progress > 0.6) {
          p.alpha = Math.max(0, p.maxAlpha * (1 - (progress - 0.6) / 0.4));
        }

        if (p.y < 0 || p.alpha <= 0) {
          p.y = height - 10;
          p.x = width / 2 + (Math.random() - 0.5) * 16;
          p.radius = 6 + Math.random() * 6;
          p.alpha = 0;
          p.phase = Math.random() * Math.PI * 2;
        }

        ctx.save();
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        gradient.addColorStop(0, `rgba(255, 248, 235, ${p.alpha})`);
        gradient.addColorStop(0.5, `rgba(240, 230, 210, ${p.alpha * 0.5})`);
        gradient.addColorStop(1, 'rgba(240, 230, 210, 0)');
        ctx.fillStyle = gradient;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute bottom-4 right-12 w-28 h-40 pointer-events-none z-20 opacity-90"
    />
  );
};

// Subtle Floating Ambient Dust Canvas
const AmbientDustCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || 600);

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Mote {
      x: number;
      y: number;
      size: number;
      alpha: number;
      vx: number;
      vy: number;
      phase: number;
      phaseSpeed: number;
    }

    const motes: Mote[] = Array.from({ length: 20 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 1 + Math.random() * 2,
      alpha: 0.15 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -0.1 - Math.random() * 0.15,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.01 + Math.random() * 0.02,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      motes.forEach((m) => {
        m.y += m.vy;
        m.x += m.vx + Math.sin(m.phase) * 0.08;
        m.phase += m.phaseSpeed;

        if (m.y < 0) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < 0) m.x = width;
        if (m.x > width) m.x = 0;

        const pulseAlpha = m.alpha * (0.6 + 0.4 * Math.sin(m.phase * 2));

        ctx.beginPath();
        ctx.fillStyle = `rgba(180, 150, 110, ${pulseAlpha})`;
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-70"
    />
  );
};

export const Hero: React.FC<HeroProps> = ({ onOpenReservation, onOpenMenuModal }) => {
  const [smoothMouse, setSmoothMouse] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const targetMouseRef = useRef({ x: 0, y: 0 });
  const currentMouseRef = useRef({ x: 0, y: 0 });

  // Smooth Lerp Mouse Parallax & Scroll Listener
  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleMouseMove = (e: MouseEvent) => {
      if (isReduced) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      targetMouseRef.current = { x, y };
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    let animId: number;
    const loop = () => {
      if (!isReduced) {
        currentMouseRef.current.x += (targetMouseRef.current.x - currentMouseRef.current.x) * 0.05;
        currentMouseRef.current.y += (targetMouseRef.current.y - currentMouseRef.current.y) * 0.05;

        setSmoothMouse({
          x: currentMouseRef.current.x,
          y: currentMouseRef.current.y,
        });
      }
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Text fade out on scroll ratio
  const scrollTextOpacity = Math.max(0, 1 - scrollY / 420);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#F9F7F2] text-[#2D2926]">
      {/* Keyframe styles for subtle shimmer & warm lighting pulse */}
      <style>{`
        @keyframes shimmerSweep {
          0% { transform: translateX(-100%) rotate(-45deg); }
          25%, 100% { transform: translateX(220%) rotate(-45deg); }
        }
        @keyframes pulseLightSlow {
          0%, 100% { opacity: 0.25; transform: scale(1); }
          50% { opacity: 0.55; transform: scale(1.1); }
        }
      `}</style>

      {/* Floating Ambient Golden Dust Motes */}
      <AmbientDustCanvas />

      {/* Subtle Background Warm Blur Orbs - Parallax shift */}
      <div
        className="absolute top-20 -left-10 w-80 h-80 bg-[#DED9D1] rounded-full blur-[90px] opacity-40 pointer-events-none transition-transform duration-300"
        style={{
          transform: `translate3d(${smoothMouse.x * -12}px, ${smoothMouse.y * -12 + scrollY * 0.08}px, 0)`,
        }}
      />
      <div
        className="absolute bottom-10 right-0 w-[420px] h-[420px] bg-[#EAE6DF] rounded-full blur-[110px] opacity-50 pointer-events-none transition-transform duration-300"
        style={{
          transform: `translate3d(${smoothMouse.x * 12}px, ${smoothMouse.y * 12 - scrollY * 0.08}px, 0)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & Actions (No mouse parallax on text to maintain absolute legibility) */}
          <div
            className="lg:col-span-6 flex flex-col justify-center transition-opacity duration-300"
            style={{ opacity: scrollTextOpacity }}
          >
            {/* 1. Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center space-x-3"
            >
              <span className="h-[1px] w-12 bg-[#5B6348]"></span>
              <span className="text-[#5B6348] text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-1.5">
                💐 An Enchanting All-Day Dining Café
              </span>
            </motion.div>

            {/* 2. Main Headline - Line-by-line smooth clipping reveal */}
            <h1 className="font-serif-playfair text-5xl sm:text-6xl lg:text-[72px] leading-[1.05] font-medium text-[#2D2926] mb-6">
              <span className="block overflow-hidden py-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  Where <span className="italic">Craft</span>
                </motion.span>
              </span>
              <span className="block overflow-hidden py-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  Meets <span className="italic text-[#5B6348]">Culture</span>.
                </motion.span>
              </span>
            </h1>

            {/* 3. Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg leading-relaxed text-[#2D2926]/85 mb-8 max-w-lg font-sans-manrope font-normal"
            >
              <strong className="block text-[#5B6348] font-bold mb-1.5">🫖 Brunch • Lunch • Dinner & Everything In Between</strong>
              An enchanting sanctuary serving specialty single-origin coffee, artisanal tea, and handcrafted culinary art.
            </motion.p>

            {/* 4. Action Buttons with Microinteractions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <button
                onClick={() => onOpenMenuModal()}
                className="olive-btn px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-sm hover:shadow-lg hover:shadow-[#5B6348]/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 group"
              >
                <Utensils className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                <span>Explore Menu</span>
              </button>

              <button
                onClick={onOpenReservation}
                className="bg-transparent border border-[#2D2926]/30 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest text-[#2D2926] hover:bg-[#2D2926] hover:text-[#F9F7F2] hover:border-[#2D2926] transition-all duration-300 flex items-center gap-2 group hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
              >
                <Calendar className="w-4 h-4 group-hover:scale-110 transition-transform duration-300 text-[#5B6348] group-hover:text-[#F9F7F2]" />
                <span>Book a Table</span>
              </button>
            </motion.div>

            {/* 5. Hours & Locations Quick View Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 sm:grid-cols-2 gap-4 pt-6 border-t border-[#2D2926]/10"
            >
              <div className="bg-[#EAE6DF]/90 p-3.5 rounded-[16px] border border-[#2D2926]/10 backdrop-blur-xs">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5B6348] mb-0.5">
                  📍 SM MOA
                </span>
                <span className="font-serif-playfair text-lg font-bold text-[#2D2926]">
                  10:00 AM – 10:00 PM
                </span>
              </div>
              <div className="bg-[#EAE6DF]/90 p-3.5 rounded-[16px] border border-[#2D2926]/10 backdrop-blur-xs">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5B6348] mb-0.5">
                  📍 Greenhills
                </span>
                <span className="font-serif-playfair text-lg font-bold text-[#2D2926]">
                  8:00 AM – 10:00 PM
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Cinemagraph Image & Cards Layout */}
          <div className="lg:col-span-6 h-full flex items-center justify-center lg:justify-end relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg lg:max-w-none h-auto sm:h-[500px]">
              
              {/* Arched Mask Cinemagraph Card */}
              <motion.div
                initial={{ opacity: 0, clipPath: 'inset(10% 10% 10% 10% round 120px)' }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 120px 120px 0 0)' }}
                transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  transform: `translate3d(${smoothMouse.x * 7}px, ${smoothMouse.y * 7 - scrollY * 0.12}px, 0)`,
                }}
                className="bg-[#EAE6DF] image-mask w-full h-[360px] sm:h-full overflow-hidden relative card-shadow group"
              >
                {/* Image with initial zoom 108% -> 100% and subtle continuous breathing */}
                <motion.img
                  initial={{ scale: 1.08 }}
                  animate={{ scale: [1.08, 1.00, 1.02, 1.00] }}
                  transition={{
                    duration: 16,
                    times: [0, 0.1, 0.55, 1],
                    ease: [0.16, 1, 0.3, 1],
                    repeat: Infinity,
                    repeatType: 'mirror',
                  }}
                  src={HERO_IMAGE}
                  alt="Cafe Kulture Specialty Coffee Cinemagraph"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Soft Warm Pulsing Café Light Glow Overlays */}
                <div
                  className="absolute top-6 right-8 w-24 h-24 rounded-full pointer-events-none mix-blend-screen opacity-40"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,210,140,0.8) 0%, rgba(217,119,6,0.2) 50%, transparent 80%)',
                    animation: 'pulseLightSlow 6s ease-in-out infinite alternate',
                  }}
                />
                <div
                  className="absolute top-1/2 left-10 w-32 h-32 rounded-full pointer-events-none mix-blend-screen opacity-30"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,230,170,0.7) 0%, transparent 70%)',
                    animation: 'pulseLightSlow 8s ease-in-out 1s infinite alternate',
                  }}
                />

                {/* Window Reflection Shimmer Sweep Overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden z-10">
                  <div
                    className="w-[200%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -rotate-45"
                    style={{
                      animation: 'shimmerSweep 11s cubic-bezier(0.4, 0, 0.2, 1) infinite',
                    }}
                  />
                </div>

                {/* Coffee Steam Animation Canvas */}
                <CoffeeSteamCanvas />

                {/* Bottom Overlay Label */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/85 via-transparent to-transparent flex flex-col justify-end p-6 text-[#F9F7F2] z-20">
                  <span className="font-serif-playfair italic text-xl flex items-center gap-2">
                    <span>Signature Roast</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5B6348] animate-ping" />
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-[#F9F7F2]/80 mt-0.5">
                    Single Origin Panama Gesha
                  </span>
                </div>
              </motion.div>

              {/* Stacked Philosophy & Highlight Cards */}
              <div className="flex flex-col space-y-4 h-full">
                {/* Philosophy Card with subtle Parallax */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    transform: `translate3d(${smoothMouse.x * 3.5}px, ${smoothMouse.y * 3.5 - scrollY * 0.06}px, 0)`,
                  }}
                  className="flex-1 bg-[#E4E0D8] rounded-[24px] p-6 flex flex-col justify-between card-shadow border border-[#2D2926]/5 group hover:shadow-lg transition-shadow duration-300"
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#5B6348]">
                    Our Philosophy
                  </span>
                  <p className="font-serif-playfair text-lg sm:text-xl leading-snug italic text-[#2D2926] my-3">
                    "Crafting moments that linger long after the last sip."
                  </p>
                  <span className="text-[11px] text-[#2D2926]/60 uppercase tracking-wider font-semibold">
                    SM MOA & Greenhills
                  </span>
                </motion.div>

                {/* Dark Contrast Featured Card with subtle Parallax */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    transform: `translate3d(${smoothMouse.x * 4.5}px, ${smoothMouse.y * 4.5 - scrollY * 0.08}px, 0)`,
                  }}
                  onClick={() => onOpenMenuModal()}
                  className="h-[220px] bg-[#2D2926] rounded-[24px] overflow-hidden relative card-shadow cursor-pointer group hover:bg-[#3B3632] transition-all duration-300"
                >
                  <div className="p-6 h-full flex flex-col justify-end text-[#F9F7F2]">
                    <span className="text-2xl sm:text-3xl font-serif-playfair italic mb-1 text-[#F9F7F2]">
                      French Crêpes
                    </span>
                    <p className="text-[10px] leading-relaxed text-[#F9F7F2]/70 mb-4 uppercase tracking-widest">
                      Dubai Chocolate Knafeh & Signature Lattes
                    </p>
                    <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center text-white group-hover:bg-[#5B6348] group-hover:border-[#5B6348] group-hover:translate-x-1 transition-all duration-300">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Minimalist Breathing Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{
          opacity: scrollY > 30 ? 0 : 1,
          y: scrollY > 30 ? 15 : [0, 6, 0],
        }}
        transition={{
          opacity: { duration: 0.3 },
          y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-20 pointer-events-none text-[#2D2926]/70"
      >
        <span className="text-[9px] uppercase tracking-[0.25em] font-mono font-bold text-[#5B6348]">
          Scroll to Discover
        </span>
        <div className="w-5 h-8 rounded-full border border-[#2D2926]/30 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-[#5B6348]"
          />
        </div>
      </motion.div>
    </section>
  );
};


