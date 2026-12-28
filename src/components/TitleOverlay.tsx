import React from 'react';
import { HelpCircle, Lock, Play, Trophy, Volume2, VolumeX } from 'lucide-react';
import { LEVELS } from '../game/constants';
import { SavedProgress } from '../game/types';
import { BrandLogo } from './BrandLogo';

interface TitleOverlayProps {
  selectedLevel: number;
  onSelectLevel: (level: number) => void;
  onStart: () => void;
  onShowInstructions: () => void;
  progress: SavedProgress;
  muted: boolean;
  onToggleMute: () => void;
}

export const TitleOverlay: React.FC<TitleOverlayProps> = ({
  selectedLevel,
  onSelectLevel,
  onStart,
  onShowInstructions,
  progress,
  muted,
  onToggleMute,
}) => {
  return (
    <div className="absolute inset-0 z-40 flex flex-col items-center justify-between px-4 py-5 bg-[#3A200E]/42">
      {/* Top bar: GECCKO GAME logo + Help & Mute controls */}
      <div className="w-full flex items-center justify-between gap-2">
        <BrandLogo variant="sticker" className="h-9 w-auto" />
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onShowInstructions}
            aria-label="Petunjuk permainan"
            className="h-11 px-3 rounded-xl bg-[#FFF8E7] border-2 border-[#5C3419] shadow-[0_3px_0_#5C3419] flex items-center justify-center gap-1.5 text-xs font-extrabold text-[#5C3419] active:translate-y-0.5 active:shadow-[0_1px_0_#5C3419] transition-transform cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Petunjuk</span>
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
            className="w-11 h-11 rounded-xl bg-[#FFF8E7] border-2 border-[#5C3419] shadow-[0_3px_0_#5C3419] flex items-center justify-center text-[#5C3419] active:translate-y-0.5 active:shadow-[0_1px_0_#5C3419] transition-transform cursor-pointer"
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Center Lockup Card */}
      <div className="w-full max-w-[360px] flex flex-col items-center text-center">
        {/* Prominent GECCKO GAME logo above title signboard */}
        <div className="mb-1.5 bg-white border-[3px] border-[#4E2B12] rounded-2xl px-4 py-1.5 shadow-[0_5px_0_rgba(71,42,21,0.45)] animate-gentle-bob">
          <BrandLogo className="h-16 sm:h-[72px] w-auto" />
        </div>

        {/* Bespoke inline SVG game title lockup */}
        <svg
          viewBox="0 0 360 120"
          className="w-full h-auto drop-shadow-[0_6px_0_rgba(71,42,21,0.45)] mb-3"
          role="img"
          aria-label="Stack & Sort: Warung Kelontong"
        >
          {/* Wooden signboard frame */}
          <rect
            x="10"
            y="14"
            width="340"
            height="96"
            rx="22"
            fill="#FFF6E0"
            stroke="#4E2B12"
            strokeWidth="6"
          />
          <rect
            x="19"
            y="22"
            width="322"
            height="80"
            rx="15"
            fill="none"
            stroke="#D69E5D"
            strokeWidth="2.5"
            strokeDasharray="6 5"
          />
          {/* Decorative corner nails */}
          <circle cx="28" cy="31" r="3.2" fill="#8C5327" />
          <circle cx="332" cy="31" r="3.2" fill="#8C5327" />
          <circle cx="28" cy="94" r="3.2" fill="#8C5327" />
          <circle cx="332" cy="94" r="3.2" fill="#8C5327" />
          {/* Top ribbon banner */}
          <rect
            x="88"
            y="2"
            width="184"
            height="26"
            rx="10"
            fill="#D95328"
            stroke="#4E2B12"
            strokeWidth="4"
          />
          <text
            x="180"
            y="20"
            textAnchor="middle"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="13.5"
            fill="#FFFDF5"
            letterSpacing="1"
          >
            STACK &amp; SORT
          </text>
          {/* Main title */}
          <text
            x="180"
            y="62"
            textAnchor="middle"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="35"
            fill="#4E2B12"
          >
            Warung
          </text>
          <text
            x="180"
            y="93"
            textAnchor="middle"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="31"
            fill="#C96420"
            stroke="#4E2B12"
            strokeWidth="2.2"
            paintOrder="stroke"
          >
            Kelontong
          </text>
        </svg>

        {/* Level selector panel */}
        <div className="w-full rounded-2xl bg-[#FFF8E7]/96 border-[3px] border-[#5C3419] shadow-[0_6px_0_rgba(71,42,21,0.5)] p-3.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#6D4325] mb-2">
            <span>Pilih Shift</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Trophy className="w-3.5 h-3.5 text-[#D98E04]" />
              Rekor: {progress.bestScore.toLocaleString('id-ID')}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1.5 mb-2.5">
            {LEVELS.map((lvl) => {
              const unlocked = lvl.level <= progress.unlockedLevel;
              const active = lvl.level === selectedLevel;
              return (
                <button
                  key={lvl.level}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onSelectLevel(lvl.level)}
                  className={`h-10 rounded-xl border-2 font-bold text-sm tabular-nums flex items-center justify-center transition-transform cursor-pointer ${
                    active
                      ? 'bg-[#F5B727] border-[#5C3419] text-[#472A15] shadow-[0_3px_0_#5C3419] -translate-y-0.5'
                      : unlocked
                      ? 'bg-[#F7E8CC] border-[#9E6334] text-[#5C3419] hover:bg-[#F3DCAB]'
                      : 'bg-[#E5D7BE] border-[#B8A58A] text-[#9A8970] cursor-not-allowed'
                  }`}
                  aria-label={unlocked ? `Level ${lvl.level}` : `Level ${lvl.level} terkunci`}
                >
                  {unlocked ? lvl.level : <Lock className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>

          {(() => {
            const cfg = LEVELS.find((l) => l.level === selectedLevel) ?? LEVELS[0];
            return (
              <div className="text-xs text-[#6D4325] font-semibold mb-3 tabular-nums">
                {cfg.title} · Target {cfg.targetBoxes} kardus · {cfg.timeLimitSec} detik
              </div>
            );
          })()}

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={onStart}
              className="w-full h-12 rounded-xl bg-[#D96B27] hover:bg-[#C65C1B] text-[#FFFDF5] font-bold text-base border-2 border-[#4E2B12] shadow-[0_4px_0_#4E2B12] active:translate-y-0.5 active:shadow-[0_1px_0_#4E2B12] flex items-center justify-center gap-2 transition-transform cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Mulai Bermain</span>
            </button>
            <button
              type="button"
              onClick={onShowInstructions}
              className="w-full h-10 rounded-xl bg-[#F5E1B8] hover:bg-[#EED39B] text-[#4E2B12] font-bold text-sm border-2 border-[#6D4325] shadow-[0_2px_0_#6D4325] active:translate-y-0.5 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Petunjuk Permainan</span>
            </button>
          </div>
        </div>
      </div>

      {/* Single flat control hint with compact studio crest */}
      <div className="flex items-center gap-2 bg-[#4E2B12]/82 px-3 py-1.5 rounded-xl border border-[#FFF8E7]/20">
        <span className="inline-flex bg-white rounded-md px-1 py-0.5 shrink-0">
          <BrandLogo className="h-5 w-auto" />
        </span>
        <p className="text-[11px] font-bold text-[#FFF8E7] text-left leading-tight">
          Seret atau ketuk barang ke rak · Cocokkan 3 sejenis
        </p>
      </div>
    </div>
  );
};
