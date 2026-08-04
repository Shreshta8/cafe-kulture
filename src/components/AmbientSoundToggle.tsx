import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Music, CloudRain, Coffee, Volume2 } from 'lucide-react';

export type AmbienceMode = 'cafe' | 'rain' | 'jazz';

interface AmbientSoundToggleProps {
  className?: string;
  isOn?: boolean;
  soundMode?: AmbienceMode;
  onToggleChange?: (enabled: boolean) => void;
  onModeChange?: (mode: AmbienceMode) => void;
}

export const AmbientSoundToggle: React.FC<AmbientSoundToggleProps> = ({
  className = '',
  isOn: externalIsOn,
  soundMode: externalSoundMode,
  onToggleChange,
  onModeChange,
}) => {
  // Local state with localStorage fallback
  const [internalIsOn, setInternalIsOn] = useState<boolean>(() => {
    try {
      return localStorage.getItem('cafe_ambience_enabled') === 'true';
    } catch {
      return false;
    }
  });

  const [internalSoundMode, setInternalSoundMode] = useState<AmbienceMode>(() => {
    try {
      return (localStorage.getItem('cafe_ambience_mode') as AmbienceMode) || 'cafe';
    } catch {
      return 'cafe';
    }
  });

  const [showModeSelector, setShowModeSelector] = useState<boolean>(false);

  const isOn = externalIsOn !== undefined ? externalIsOn : internalIsOn;
  const soundMode = externalSoundMode !== undefined ? externalSoundMode : internalSoundMode;

  // Web Audio Refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const activeNodesRef = useRef<{ stop: () => void }[]>([]);
  const isPlayingRef = useRef<boolean>(false);

  // Subtle Click Feedback Sound
  const playClickSound = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {}
  };

  // Start / Crossfade Soundscape Engine (1000ms smooth crossfade)
  const startAudio = (mode: AmbienceMode) => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const currTime = ctx.currentTime;

      // Smooth crossfade: if masterGain exists, fade out previous gain over 1000ms
      if (masterGainRef.current && isPlayingRef.current) {
        const oldGain = masterGainRef.current;
        const oldNodes = [...activeNodesRef.current];
        try {
          oldGain.gain.cancelScheduledValues(currTime);
          oldGain.gain.setValueAtTime(oldGain.gain.value || 0.18, currTime);
          oldGain.gain.linearRampToValueAtTime(0.0001, currTime + 1.0);
          setTimeout(() => {
            oldNodes.forEach((node) => node.stop());
          }, 1050);
        } catch {}
      } else {
        stopAudio(true);
      }

      // Create new Master Gain for the new mode with 1000ms linear fade-in
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, currTime);
      masterGain.gain.linearRampToValueAtTime(0.18, currTime + 1.0);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      const nodesToCleanup: { stop: () => void }[] = [];

      // 1. Base Room Noise & Rain Generator
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      if (mode === 'rain') {
        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.value = 750;
        noiseFilter.Q.value = 1.1;
      } else if (mode === 'jazz') {
        noiseFilter.type = 'lowpass';
        noiseFilter.frequency.value = 220;
      } else {
        // Cafe mode
        noiseFilter.type = 'lowpass';
        noiseFilter.frequency.value = 420;
      }

      const noiseGain = ctx.createGain();
      noiseGain.gain.value = mode === 'rain' ? 0.28 : mode === 'jazz' ? 0.12 : 0.16;

      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterGain);
      noiseSource.start(currTime);

      nodesToCleanup.push({
        stop: () => {
          try {
            noiseSource.stop();
            noiseSource.disconnect();
          } catch {}
        },
      });

      // 2. Harmonic Ambient Chords Generator (Warm Lo-Fi Cafe Ambience)
      const chordFrequencies =
        mode === 'rain'
          ? [174.61, 220.0, 261.63, 329.63] // F maj7 (Rainy cozy harmony)
          : mode === 'jazz'
          ? [146.83, 174.61, 220.0, 261.63, 329.63] // Dm9 (Vintage jazz electric piano)
          : [130.81, 164.81, 196.0, 246.94]; // C maj7 (Warm café harmony)

      chordFrequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = mode === 'jazz' ? 'triangle' : 'sine';
        osc.frequency.value = freq;

        // Subtle LFO modulation for warm analog drift & vibrato
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.18 + idx * 0.04;
        lfoGain.gain.value = mode === 'jazz' ? 1.8 : 1.2;
        lfo.connect(osc.frequency);
        lfo.start(currTime);

        oscGain.gain.value = (0.04 - idx * 0.005) * (mode === 'jazz' ? 1.3 : 1.0);

        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start(currTime);

        nodesToCleanup.push({
          stop: () => {
            try {
              lfo.stop();
              osc.stop();
              osc.disconnect();
            } catch {}
          },
        });
      });

      // 3. Mode-Specific Atmospheric Sounds
      if (mode === 'cafe') {
        // Espresso steam hiss & cup clink intervals
        const steamInterval = setInterval(() => {
          if (!isPlayingRef.current || !ctx || ctx.state !== 'running') return;
          try {
            const steamOsc = ctx.createBufferSource();
            steamOsc.buffer = noiseBuffer;
            const steamFilter = ctx.createBiquadFilter();
            steamFilter.type = 'highpass';
            steamFilter.frequency.value = 3600;
            const steamGain = ctx.createGain();

            const t = ctx.currentTime;
            steamGain.gain.setValueAtTime(0.001, t);
            steamGain.gain.linearRampToValueAtTime(0.035, t + 0.15);
            steamGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);

            steamOsc.connect(steamFilter);
            steamFilter.connect(steamGain);
            steamGain.connect(masterGain);
            steamOsc.start(t);
            steamOsc.stop(t + 0.9);
          } catch {}
        }, 4200);

        nodesToCleanup.push({ stop: () => clearInterval(steamInterval) });
      } else if (mode === 'rain') {
        // Rare distant soft thunder rumble sweep (every 16 seconds)
        const thunderInterval = setInterval(() => {
          if (!isPlayingRef.current || !ctx || ctx.state !== 'running') return;
          try {
            const thOsc = ctx.createOscillator();
            const thGain = ctx.createGain();
            thOsc.type = 'sine';

            const t = ctx.currentTime;
            thOsc.frequency.setValueAtTime(55, t);
            thOsc.frequency.exponentialRampToValueAtTime(30, t + 2.5);

            thGain.gain.setValueAtTime(0.001, t);
            thGain.gain.linearRampToValueAtTime(0.045, t + 0.8);
            thGain.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);

            thOsc.connect(thGain);
            thGain.connect(masterGain);
            thOsc.start(t);
            thOsc.stop(t + 2.9);
          } catch {}
        }, 16000);

        nodesToCleanup.push({ stop: () => clearInterval(thunderInterval) });
      } else if (mode === 'jazz') {
        // Vintage Vinyl Crackle Generator
        const crackleBuffer = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
        const crackleData = crackleBuffer.getChannelData(0);
        for (let i = 0; i < crackleBuffer.length; i++) {
          if (Math.random() < 0.002) {
            crackleData[i] = (Math.random() * 2 - 1) * 0.4;
          } else {
            crackleData[i] = (Math.random() * 2 - 1) * 0.01;
          }
        }
        const crackleSource = ctx.createBufferSource();
        crackleSource.buffer = crackleBuffer;
        crackleSource.loop = true;
        const crackleGain = ctx.createGain();
        crackleGain.gain.value = 0.08;

        crackleSource.connect(crackleGain);
        crackleGain.connect(masterGain);
        crackleSource.start(currTime);

        nodesToCleanup.push({
          stop: () => {
            try {
              crackleSource.stop();
              crackleSource.disconnect();
            } catch {}
          },
        });
      }

      activeNodesRef.current = nodesToCleanup;
      isPlayingRef.current = true;
    } catch {}
  };

  // Stop Soundscape Engine with 1000ms Fade-out
  const stopAudio = (immediate = false) => {
    if (!audioCtxRef.current || !masterGainRef.current) {
      isPlayingRef.current = false;
      return;
    }

    const ctx = audioCtxRef.current;
    const masterGain = masterGainRef.current;

    if (immediate) {
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      activeNodesRef.current.forEach((node) => node.stop());
      activeNodesRef.current = [];
      isPlayingRef.current = false;
    } else {
      try {
        const currTime = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(currTime);
        masterGain.gain.setValueAtTime(masterGain.gain.value || 0.18, currTime);
        masterGain.gain.linearRampToValueAtTime(0.0001, currTime + 1.0);

        setTimeout(() => {
          activeNodesRef.current.forEach((node) => node.stop());
          activeNodesRef.current = [];
          isPlayingRef.current = false;
        }, 1050);
      } catch {
        activeNodesRef.current.forEach((node) => node.stop());
        activeNodesRef.current = [];
        isPlayingRef.current = false;
      }
    }
  };

  // Handle Toggle Switch
  const handleToggle = () => {
    playClickSound();
    const nextState = !isOn;
    if (onToggleChange) {
      onToggleChange(nextState);
    } else {
      setInternalIsOn(nextState);
    }

    try {
      localStorage.setItem('cafe_ambience_enabled', String(nextState));
    } catch {}

    if (nextState) {
      startAudio(soundMode);
    } else {
      stopAudio(false);
    }
  };

  // Handle Mode Change with 1000ms Crossfade
  const handleChangeMode = (mode: AmbienceMode) => {
    if (mode === soundMode) return;
    playClickSound();

    if (onModeChange) {
      onModeChange(mode);
    } else {
      setInternalSoundMode(mode);
    }

    try {
      localStorage.setItem('cafe_ambience_mode', mode);
    } catch {}

    if (isOn) {
      startAudio(mode);
    }
  };

  useEffect(() => {
    return () => {
      stopAudio(true);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const modeLabels: Record<AmbienceMode, string> = {
    cafe: 'Café & Steam',
    rain: 'Rain & Espresso',
    jazz: 'Golden Jazz',
  };

  return (
    <div className={`fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 font-sans-manrope select-none ${className}`}>
      {/* Soundscape Selector Popover */}
      <AnimatePresence>
        {showModeSelector && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FAF8F5] border border-[#2D2926]/15 text-[#2D2926] p-2.5 rounded-2xl shadow-xl flex items-center gap-1.5 backdrop-blur-md mb-1"
          >
            {[
              { id: 'cafe', label: 'Café & Steam', icon: Coffee },
              { id: 'rain', label: 'Rain & Espresso', icon: CloudRain },
              { id: 'jazz', label: 'Golden Jazz', icon: Music },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = soundMode === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleChangeMode(item.id as AmbienceMode)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-[#5B6348] text-white shadow-xs scale-105'
                      : 'text-[#2D2926]/70 hover:bg-[#EAE6DF] hover:text-[#2D2926]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sleek "Now Playing" Status Badge when Ambience is Active */}
      <AnimatePresence>
        {isOn && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="bg-[#2D2926]/90 backdrop-blur-md text-[#FAF8F5] px-3 py-1.5 rounded-full text-[11px] font-mono flex items-center gap-2 border border-[#FAF8F5]/10 shadow-md mb-0.5"
          >
            {/* Animated Audio Equalizer Bars */}
            <div className="flex items-end gap-0.5 h-3.5">
              <span className="w-0.5 bg-[#C49A6C] rounded-full animate-eq-1" />
              <span className="w-0.5 bg-[#C49A6C] rounded-full animate-eq-2" />
              <span className="w-0.5 bg-[#C49A6C] rounded-full animate-eq-3" />
            </div>
            <span className="tracking-wide">Now Playing: <strong className="font-semibold text-[#C49A6C]">{modeLabels[soundMode]}</strong></span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Switch Outer Wrapper */}
      <div className="flex items-center gap-2.5">
        {/* Mode Selector Toggle Pill Button */}
        <button
          onClick={() => setShowModeSelector(!showModeSelector)}
          className={`h-8 px-3 rounded-full border text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all backdrop-blur-md ${
            showModeSelector
              ? 'bg-[#2D2926] text-[#FAF8F5] border-[#2D2926]'
              : 'bg-[#FAF8F5]/90 text-[#2D2926]/80 border-[#2D2926]/20 hover:bg-[#FAF8F5] hover:border-[#5B6348]'
          }`}
          title="Select Ambient Soundscape"
        >
          <Sparkles className="w-3 h-3 text-[#5B6348]" />
          <span>{soundMode === 'cafe' ? 'Café' : soundMode === 'rain' ? 'Rain' : 'Jazz'}</span>
        </button>

        {/* Custom Ceramic Coffee Cup Pill Toggle Switch */}
        <div
          onClick={handleToggle}
          className={`relative w-28 h-12 rounded-full cursor-pointer transition-all duration-500 flex items-center p-1 border-2 shadow-lg overflow-visible ${
            isOn
              ? 'bg-[#5B6348] border-[#484F39] shadow-[0_0_20px_rgba(91,99,72,0.45)]'
              : 'bg-[#F6F1E8] border-[#5B6348]/40 hover:border-[#5B6348]'
          }`}
        >
          {/* Subtle Track Label (ON / OFF) */}
          <div className="absolute inset-0 flex items-center justify-between px-3 pointer-events-none select-none">
            <span
              className={`text-[11px] font-mono font-bold uppercase tracking-widest transition-opacity duration-300 ${
                isOn ? 'opacity-100 text-white pl-1' : 'opacity-0'
              }`}
            >
              ON
            </span>
            <span
              className={`text-[11px] font-mono font-bold uppercase tracking-widest transition-opacity duration-300 ${
                !isOn ? 'opacity-100 text-[#5B6348] pr-1' : 'opacity-0'
              }`}
            >
              OFF
            </span>
          </div>

          {/* Sliding Top-View Ceramic Coffee Cup Knob */}
          <motion.div
            animate={{
              x: isOn ? 64 : 0,
            }}
            transition={{
              type: 'spring',
              stiffness: 380,
              damping: 26,
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="relative w-10 h-10 rounded-full z-10 shrink-0 group"
          >
            {/* Cup Shadow */}
            <div className="absolute -bottom-1 left-0 right-0 h-2 bg-[#2D2926]/25 rounded-full blur-[2px] pointer-events-none" />

            {/* Ceramic White Outer Rim */}
            <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border-[2.5px] border-[#E2DDD3] shadow-[inset_0_1px_3px_rgba(0,0,0,0.15)] flex items-center justify-center relative overflow-visible">
              
              {/* Cup Handle (extending outward right) */}
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-2.5 h-3.5 border-[2px] border-[#E2DDD3] rounded-r-full bg-[#FAF8F5] shadow-xs" />

              {/* Coffee Liquid Surface inside Cup */}
              <div className="w-7 h-7 rounded-full bg-[radial-gradient(circle,#2C1D17_0%,#1A0F0A_85%,#3D2519_100%)] relative flex items-center justify-center overflow-hidden border border-[#1A0F0A]">
                
                {/* Golden Crema/Froth Ring */}
                <div className="absolute inset-0.5 rounded-full border border-[#C49A6C]/40 opacity-80" />

                {/* Animated Liquid Ripple Effect */}
                <motion.div
                  animate={
                    isOn
                      ? {
                          scale: [0.8, 1.15, 0.8],
                          opacity: [0.3, 0.7, 0.3],
                        }
                      : {}
                  }
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-4 h-4 rounded-full border border-[#D4A373]/60 bg-[#C49A6C]/10"
                />

                {/* Micro Steam Wisps rising from Coffee Surface when ON */}
                {isOn && (
                  <div className="absolute inset-0 flex items-center justify-center gap-0.5 pointer-events-none z-20">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{
                          y: [-1, -12, -22],
                          opacity: [0, 0.85, 0],
                          x: [0, i % 2 === 0 ? 3 : -3, 0],
                          scale: [0.6, 1.1, 0.7],
                        }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          delay: i * 0.4,
                          ease: 'easeOut',
                        }}
                        className="w-1 h-3 bg-[#FAF8F5]/80 rounded-full blur-[0.8px]"
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
