import React from 'react';
import {
  ArrowRight,
  Clock,
  Home,
  PackageCheck,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { REVIVE_EXTRA_SECONDS } from '../game/constants';
import { GameOverReason, LevelConfig } from '../game/types';

interface PauseModalProps {
  level: LevelConfig;
  onResume: () => void;
  onRestart: () => void;
  onMenu: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  level,
  onResume,
  onRestart,
  onMenu,
}) => (
  <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-[#341C0C]/55">
    <div className="w-full max-w-[310px] rounded-2xl bg-[#FFF8E7] border-[3px] border-[#5C3419] shadow-[0_8px_0_rgba(71,42,21,0.55)] p-5 text-center animate-item-pop">
      <h2
        className="text-2xl font-bold text-[#4E2B12] mb-1"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Jeda
      </h2>
      <p className="text-xs font-semibold text-[#7A5130] mb-5">
        Level {level.level} · {level.title}
      </p>
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onResume}
          className="h-12 rounded-xl bg-[#D96B27] hover:bg-[#C65C1B] text-[#FFFDF5] font-bold border-2 border-[#4E2B12] shadow-[0_3px_0_#4E2B12] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Lanjut Main</span>
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="h-11 rounded-xl bg-[#F5E1B8] hover:bg-[#EED39B] text-[#4E2B12] font-bold border-2 border-[#6D4325] shadow-[0_2px_0_#6D4325] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Ulangi Level</span>
        </button>
        <button
          type="button"
          onClick={onMenu}
          className="h-11 rounded-xl bg-transparent hover:bg-[#F3E2C3] text-[#6D4325] font-bold flex items-center justify-center gap-2 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Menu Utama</span>
        </button>
      </div>
    </div>
  </div>
);

interface LevelClearModalProps {
  level: LevelConfig;
  score: number;
  bestScore: number;
  boxesSold: number;
  maxCombo: number;
  customersServed: number;
  hasNextLevel: boolean;
  onNext: () => void;
  onRestart: () => void;
  onMenu: () => void;
}

export const LevelClearModal: React.FC<LevelClearModalProps> = ({
  level,
  score,
  bestScore,
  boxesSold,
  maxCombo,
  customersServed,
  hasNextLevel,
  onNext,
  onRestart,
  onMenu,
}) => (
  <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-[#341C0C]/58">
    <div className="w-full max-w-[330px] rounded-2xl bg-[#FFF8E7] border-[3px] border-[#5C3419] shadow-[0_8px_0_rgba(71,42,21,0.55)] p-5 text-center animate-item-pop">
      <div className="w-14 h-14 mx-auto mb-2 rounded-2xl bg-[#F5B727] border-2 border-[#5C3419] shadow-[0_3px_0_#5C3419] flex items-center justify-center text-[#4E2B12]">
        <PackageCheck className="w-8 h-8" />
      </div>
      <h2
        className="text-2xl font-bold text-[#4E2B12]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Shift Selesai!
      </h2>
      <p className="text-xs font-semibold text-[#7A5130] mb-4">
        Level {level.level} · {level.title}
      </p>

      <div className="grid grid-cols-2 gap-2 text-left bg-[#F6E6C6] rounded-xl p-3 border border-[#C9A06B] mb-4">
        <div>
          <div className="text-[11px] font-semibold text-[#7A5130]">Skor Akhir</div>
          <div className="text-lg font-extrabold tabular-nums text-[#4E2B12]">
            {score.toLocaleString('id-ID')}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-semibold text-[#7A5130]">Rekor Terbaik</div>
          <div className="text-lg font-extrabold tabular-nums text-[#C96420] flex items-center gap-1">
            <Trophy className="w-4 h-4 shrink-0" />
            {bestScore.toLocaleString('id-ID')}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-semibold text-[#7A5130]">Kardus Terjual</div>
          <div className="text-sm font-bold tabular-nums text-[#4E2B12]">
            {boxesSold} / {level.targetBoxes}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-semibold text-[#7A5130]">Pembeli · Kombo</div>
          <div className="text-sm font-bold tabular-nums text-[#4E2B12]">
            {customersServed} · x{maxCombo}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {hasNextLevel ? (
          <button
            type="button"
            onClick={onNext}
            className="h-12 rounded-xl bg-[#2F9E44] hover:bg-[#27893A] text-[#FFFDF5] font-bold border-2 border-[#234C2B] shadow-[0_3px_0_#234C2B] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Level Berikutnya</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onRestart}
            className="h-12 rounded-xl bg-[#D96B27] hover:bg-[#C65C1B] text-[#FFFDF5] font-bold border-2 border-[#4E2B12] shadow-[0_3px_0_#4E2B12] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Main Lagi</span>
          </button>
        )}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onRestart}
            className="h-10 rounded-xl bg-[#F5E1B8] hover:bg-[#EED39B] text-[#4E2B12] text-sm font-bold border-2 border-[#6D4325] cursor-pointer"
          >
            Ulangi
          </button>
          <button
            type="button"
            onClick={onMenu}
            className="h-10 rounded-xl bg-[#EFE2CA] hover:bg-[#E5D3B3] text-[#5C3419] text-sm font-bold border-2 border-[#9E7852] cursor-pointer"
          >
            Menu
          </button>
        </div>
      </div>
    </div>
  </div>
);

interface GameOverModalProps {
  reason: GameOverReason;
  score: number;
  boxesSold: number;
  targetBoxes: number;
  canRevive: boolean;
  onRevive: () => void;
  onRestart: () => void;
  onMenu: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  reason,
  score,
  boxesSold,
  targetBoxes,
  canRevive,
  onRevive,
  onRestart,
  onMenu,
}) => (
  <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-[#341C0C]/62">
    <div className="w-full max-w-[330px] rounded-2xl bg-[#FFF8E7] border-[3px] border-[#5C3419] shadow-[0_8px_0_rgba(71,42,21,0.55)] p-5 text-center animate-item-pop">
      <div className="w-14 h-14 mx-auto mb-2 rounded-2xl bg-[#E85349] border-2 border-[#4E2B12] shadow-[0_3px_0_#4E2B12] flex items-center justify-center text-[#FFFDF5]">
        <Clock className="w-8 h-8" />
      </div>
      <h2
        className="text-2xl font-bold text-[#4E2B12]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {reason === 'TIME_UP' ? 'Waktu Habis!' : 'Antrean Penuh!'}
      </h2>
      <p className="text-xs font-semibold text-[#7A5130] mb-4 tabular-nums">
        Skor {score.toLocaleString('id-ID')} · {boxesSold}/{targetBoxes} kardus terjual
      </p>

      <div className="flex flex-col gap-2.5">
        {canRevive && (
          <button
            type="button"
            onClick={onRevive}
            className="h-12 rounded-xl bg-[#F5B727] hover:bg-[#E7A818] text-[#4E2B12] font-bold border-2 border-[#4E2B12] shadow-[0_3px_0_#4E2B12] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {reason === 'TIME_UP'
                ? `Lanjut (+${REVIVE_EXTRA_SECONDS} detik)`
                : 'Rapikan Rak & Lanjut'}
            </span>
          </button>
        )}
        <button
          type="button"
          onClick={onRestart}
          className="h-11 rounded-xl bg-[#D96B27] hover:bg-[#C65C1B] text-[#FFFDF5] font-bold border-2 border-[#4E2B12] shadow-[0_3px_0_#4E2B12] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Coba Lagi</span>
        </button>
        <button
          type="button"
          onClick={onMenu}
          className="h-10 rounded-xl text-[#6D4325] hover:bg-[#F3E2C3] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Menu Utama</span>
        </button>
      </div>
    </div>
  </div>
);
