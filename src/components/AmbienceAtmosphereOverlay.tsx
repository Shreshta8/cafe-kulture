import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AmbienceMode } from './AmbientSoundToggle';

interface AmbienceAtmosphereOverlayProps {
  isOn: boolean;
  soundMode: AmbienceMode;
}

export const AmbienceAtmosphereOverlay: React.FC<AmbienceAtmosphereOverlayProps> = ({
  isOn,
  soundMode,
}) => {
  // Active mode key
  const activeKey = isOn ? soundMode : 'cafe';

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      <AnimatePresence mode="wait">
        {/* ☕ MODE 1: CAFE & STEAM */}
        {activeKey === 'cafe' && (
          <motion.div
            key="cafe-bg-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[#FAF7F2]"
          >
            {/* Paper Grain Texture */}
            <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#2D2926_1px,transparent_1px)] [background-size:24px_24px]" />

            {/* Warm Sunlight Glow Overlay */}
            <div className="absolute top-0 right-0 w-[60vw] h-[60vh] bg-radial from-[#F5D8B8]/35 via-[#E6CEB5]/10 to-transparent blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[50vw] h-[50vh] bg-radial from-[#C49A6C]/15 via-transparent to-transparent blur-3xl" />

            {/* Rising Steam Wisps from Bottom */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="absolute bottom-[-10%] w-32 h-64 bg-gradient-to-t from-transparent via-[#FAF8F5]/50 to-transparent rounded-full blur-2xl animate-steam-rise"
                  style={{
                    left: `${(i * 10) % 90}%`,
                    animationDuration: `${7 + (i % 4) * 1.8}s`,
                    animationDelay: `${(i * 0.7) % 3.5}s`,
                  }}
                />
              ))}
            </div>

            {/* Floating Coffee Dust Particles */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(18)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-[#7C5E42] opacity-25 blur-[0.5px] animate-dust-drift"
                  style={{
                    bottom: `${(i * 5) % 80}%`,
                    left: `${(i * 7.5) % 90}%`,
                    animationDuration: `${12 + (i % 5) * 2}s`,
                    animationDelay: `${(i * 0.5) % 4}s`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* 🌧 MODE 2: RAIN & ESPRESSO */}
        {activeKey === 'rain' && (
          <motion.div
            key="rain-bg-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[#242C34]"
          >
            {/* Moody Rain Fog Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1E252D] via-[#242C34] to-[#1C2229]" />

            {/* Soft Mist & Window Condensation near Top */}
            <div className="absolute top-0 left-0 right-0 h-[45vh] bg-gradient-to-b from-[#8B9DAF]/20 via-[#6B7C8F]/10 to-transparent blur-2xl animate-mist-float" />

            {/* Continuous Vertical Falling Rain Streaks */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(42)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-[1.5px] h-16 bg-gradient-to-b from-transparent via-[#A8BAC9]/45 to-transparent animate-rain-drop"
                  style={{
                    left: `${(i * 2.4) % 100}%`,
                    top: `-15%`,
                    animationDuration: `${1.1 + (i % 7) * 0.2}s`,
                    animationDelay: `${(i * 0.18) % 2.2}s`,
                  }}
                />
              ))}
            </div>

            {/* Raindrops Sliding Down Window Edges */}
            <div className="absolute inset-y-0 left-3 w-8 overflow-hidden">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-4 rounded-full bg-[#D1E0EE]/50 blur-[0.6px] animate-droplet-slide"
                  style={{
                    left: `${(i * 3) % 20}px`,
                    top: `-10%`,
                    animationDuration: `${4 + (i % 4) * 1.5}s`,
                    animationDelay: `${i * 0.8}s`,
                  }}
                />
              ))}
            </div>
            <div className="absolute inset-y-0 right-3 w-8 overflow-hidden">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-4 rounded-full bg-[#D1E0EE]/50 blur-[0.6px] animate-droplet-slide"
                  style={{
                    right: `${(i * 3) % 20}px`,
                    top: `-10%`,
                    animationDuration: `${4.5 + (i % 3) * 1.5}s`,
                    animationDelay: `${i * 0.9 + 0.4}s`,
                  }}
                />
              ))}
            </div>

            {/* Expanding Concentric Water Ripple Animations */}
            <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full border border-[#8B9DAF]/20 animate-ping opacity-25 [animation-duration:5s]" />
            <div className="absolute bottom-1/4 right-1/3 w-96 h-96 rounded-full border border-[#8B9DAF]/15 animate-ping opacity-20 [animation-duration:6.5s]" />
          </motion.div>
        )}

        {/* 🎷 MODE 3: GOLDEN JAZZ */}
        {activeKey === 'jazz' && (
          <motion.div
            key="jazz-bg-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[#362317]"
          >
            {/* Rich Sunset Amber Golden Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#4A3120] via-[#362317] to-[#26170E]" />

            {/* Animated Golden Sunlight Rays */}
            <div className="absolute -top-[40%] -left-[20%] w-[150%] h-[150%] bg-gradient-to-br from-[#E9A86A]/20 via-[#D48C46]/5 to-transparent animate-golden-ray" />

            {/* Soft Floating Golden Bokeh Lights */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full bg-radial from-[#F4A261]/35 via-[#E9C46A]/15 to-transparent blur-xl animate-bokeh-drift"
                  style={{
                    width: `${120 + (i % 4) * 50}px`,
                    height: `${120 + (i % 4) * 50}px`,
                    top: `${(i * 8) % 85}%`,
                    left: `${(i * 9) % 90}%`,
                    animationDuration: `${14 + (i % 5) * 3}s`,
                    animationDelay: `${(i * 0.8) % 4}s`,
                  }}
                />
              ))}
            </div>

            {/* Shimmering Golden Dust Particles */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(24)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-[#FFD166] blur-[0.8px] animate-sparkle-twinkle"
                  style={{
                    top: `${(i * 4.2) % 95}%`,
                    left: `${(i * 4.8) % 95}%`,
                    animationDuration: `${3.2 + (i % 5) * 0.8}s`,
                    animationDelay: `${(i * 0.3) % 3}s`,
                  }}
                />
              ))}
            </div>

            {/* Vintage Film Grain Overlay */}
            <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#F4A261_1px,transparent_1px)] [background-size:16px_16px]" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
