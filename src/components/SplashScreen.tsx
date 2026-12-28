import React, { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { ItemArtwork } from './ItemArtwork';

interface SplashScreenProps {
  onDone: () => void;
}

const SPLASH_DURATION_MS = 2500;
const FADE_OUT_MS = 380;

const LOADING_MESSAGES = [
  'Membuka rolling door warung...',
  'Menata rak mie & kopi...',
  'Menyalakan musik santai...',
  'Siap bermain!',
];

export const SplashScreen: React.FC<SplashScreenProps> = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const finishNow = React.useCallback(() => {
    setExiting((already) => {
      if (already) return true;
      window.setTimeout(onDone, FADE_OUT_MS);
      return true;
    });
  }, [onDone]);

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / SPLASH_DURATION_MS) * 100);
      setProgress(pct);
      if (pct >= 100) {
        finishNow();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [finishNow]);

  const msgIndex =
    progress < 32 ? 0 : progress < 68 ? 1 : progress < 94 ? 2 : 3;

  return (
    <div
      role="dialog"
      aria-label="Memuat Stack & Sort: Warung Kelontong"
      onClick={finishNow}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden cursor-pointer select-none transition-opacity duration-350 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #FFF3C4 0%, #F7C86A 38%, #E59843 72%, #B85D24 100%)',
      }}
    >
      {/* Rotating warm golden sunburst rays */}
      <div
        className="absolute w-[180vmax] h-[180vmax] animate-splash-spin opacity-28 pointer-events-none"
        style={{
          background:
            'repeating-conic-gradient(from 0deg, rgba(255,250,220,0.65) 0deg 12deg, transparent 12deg 24deg)',
        }}
      />

      {/* Decorative floating Warung products around the hero logo */}
      <div
        className="absolute left-[8%] top-[14%] w-16 h-16 sm:w-20 sm:h-20 opacity-90 drop-shadow-[0_6px_0_rgba(71,42,21,0.28)] animate-splash-float pointer-events-none"
        style={{ '--rot': '-14deg', animationDelay: '0s' } as React.CSSProperties}
      >
        <ItemArtwork sku="mie_merah" className="w-full h-full" />
      </div>
      <div
        className="absolute right-[8%] top-[16%] w-14 h-16 sm:w-18 sm:h-20 opacity-90 drop-shadow-[0_6px_0_rgba(71,42,21,0.28)] animate-splash-float pointer-events-none"
        style={{ '--rot': '13deg', animationDelay: '0.45s' } as React.CSSProperties}
      >
        <ItemArtwork sku="kopi_cokelat" className="w-full h-full" />
      </div>
      <div
        className="absolute left-[10%] bottom-[16%] w-12 h-16 sm:w-16 sm:h-20 opacity-90 drop-shadow-[0_6px_0_rgba(71,42,21,0.28)] animate-splash-float pointer-events-none"
        style={{ '--rot': '-10deg', animationDelay: '0.9s' } as React.CSSProperties}
      >
        <ItemArtwork sku="air_mineral" className="w-full h-full" />
      </div>
      <div
        className="absolute right-[9%] bottom-[15%] w-15 h-16 sm:w-20 sm:h-20 opacity-90 drop-shadow-[0_6px_0_rgba(71,42,21,0.28)] animate-splash-float pointer-events-none"
        style={{ '--rot': '11deg', animationDelay: '1.2s' } as React.CSSProperties}
      >
        <ItemArtwork sku="keripik" className="w-full h-full" />
      </div>

      {/* Center Sparkle Accents */}
      <svg
        viewBox="0 0 24 24"
        className="absolute left-[22%] top-[33%] w-6 h-6 text-[#FFFDF5] animate-splash-twinkle pointer-events-none"
        style={{ animationDelay: '0.2s' }}
        aria-hidden="true"
      >
        <path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" fill="currentColor" stroke="#D96B27" strokeWidth="1" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute right-[20%] top-[31%] w-7 h-7 text-[#FFF3A1] animate-splash-twinkle pointer-events-none"
        style={{ animationDelay: '0.7s' }}
        aria-hidden="true"
      >
        <path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" fill="currentColor" stroke="#D96B27" strokeWidth="1" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute right-[24%] bottom-[34%] w-5 h-5 text-[#FFFDF5] animate-splash-twinkle pointer-events-none"
        style={{ animationDelay: '1.1s' }}
        aria-hidden="true"
      >
        <path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" fill="currentColor" stroke="#C96420" strokeWidth="1" />
      </svg>

      {/* Main Centered Hero Lockup */}
      <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-[390px] text-center">
        {/* Glossy GECCKO GAME emblem card with golden halo + shimmer */}
        <div className="relative animate-splash-logo mb-5">
          <div
            className="absolute -inset-4 rounded-[36px] opacity-65 blur-xl pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,224,102,0.75) 55%, transparent 78%)',
            }}
          />
          <div className="relative bg-white border-[4px] border-[#4E2B12] rounded-[28px] px-6 py-4 shadow-[0_10px_0_rgba(78,43,18,0.45),0_18px_32px_rgba(78,43,18,0.3)] overflow-hidden">
            <BrandLogo className="h-32 sm:h-40 w-auto relative z-10" />
            {/* Moving glossy light sweep */}
            <div
              className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-splash-shimmer pointer-events-none z-20"
            />
          </div>
        </div>

        {/* Game Title Ribbon */}
        <div className="inline-flex items-center px-4 py-1 rounded-full bg-[#D95328] border-[2.5px] border-[#4E2B12] shadow-[0_3px_0_#4E2B12] mb-1.5">
          <span
            className="text-xs sm:text-sm font-bold tracking-widest text-[#FFFDF5]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            STACK &amp; SORT
          </span>
        </div>
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#FFFDF5] tracking-tight mb-7"
          style={{
            fontFamily: 'var(--font-display)',
            textShadow:
              '0 3px 0 #4E2B12, 0 -1.5px 0 #4E2B12, 2px 0 0 #4E2B12, -2px 0 0 #4E2B12, 0 7px 14px rgba(78,43,18,0.35)',
          }}
        >
          Warung Kelontong
        </h1>

        {/* Loading Bar */}
        <div className="w-full max-w-[270px]">
          <div className="w-full h-4 rounded-full bg-[#4E2B12]/75 border-[2.5px] border-[#4E2B12] p-[2px] shadow-[0_3px_0_rgba(78,43,18,0.35)] overflow-hidden">
            <div
              className="h-full rounded-full transition-[width] duration-75"
              style={{
                width: `${progress}%`,
                background:
                  'linear-gradient(90deg, #F59F00 0%, #FFE066 60%, #FFF7B2 100%)',
              }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] font-extrabold text-[#4E2B12]">
            <span>{LOADING_MESSAGES[msgIndex]}</span>
            <span className="tabular-nums">{Math.round(progress)}%</span>
          </div>
        </div>

        <p className="mt-5 text-[11px] font-bold text-[#4E2B12]/80">
          Ketuk layar untuk langsung mulai
        </p>
      </div>
    </div>
  );
};
