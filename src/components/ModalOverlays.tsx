import React from 'react';
import {
  ArrowRight,
  Clock,
  HelpCircle,
  Home,
  PackageCheck,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { REVIVE_EXTRA_SECONDS, SKU_CATALOG } from '../game/constants';
import { GameOverReason, LevelConfig, SkuId } from '../game/types';
import { BrandLogo } from './BrandLogo';
import { ItemArtwork } from './ItemArtwork';

interface InstructionsModalProps {
  onClose: () => void;
}

const PREVIEW_SKUS: SkuId[] = [
  'mie_merah',
  'kopi_cokelat',
  'air_mineral',
  'keripik',
  'mie_kuning',
  'kopi_hijau',
  'soda_merah',
];

export const InstructionsModal: React.FC<InstructionsModalProps> = ({
  onClose,
}) => (
  <div className="absolute inset-0 z-[60] flex items-center justify-center p-3.5 bg-[#341C0C]/68">
    <div className="w-full max-w-[360px] max-h-[90dvh] overflow-y-auto rounded-2xl bg-[#FFF8E7] border-[3px] border-[#5C3419] shadow-[0_8px_0_rgba(71,42,21,0.6)] p-4 animate-item-pop">
      {/* Header with prominent GECCKO GAME logo */}
      <div className="flex items-start justify-between gap-2 mb-2.5">
        <div className="flex-1 flex flex-col items-center pl-6">
          <div className="bg-white border-2 border-[#5C3419] rounded-xl px-3 py-1 shadow-[0_2px_0_#5C3419] mb-1.5">
            <BrandLogo className="h-12 w-auto" />
          </div>
          <h2
            className="text-xl font-bold text-[#4E2B12] leading-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Petunjuk Permainan
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup petunjuk"
          className="w-8 h-8 rounded-lg bg-[#F5E1B8] border-2 border-[#5C3419] flex items-center justify-center text-[#4E2B12] shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[2.8]" />
        </button>
      </div>

      {/* Step-by-step illustrated guide */}
      <div className="flex flex-col gap-2 text-left mb-3">
        <div className="flex items-center gap-2.5 bg-[#F6E6C6] rounded-xl p-2.5 border border-[#C9A06B]">
          <div className="w-10 h-10 shrink-0 rounded-lg bg-[#FFF8E7] border-2 border-[#5C3419] p-1">
            <ItemArtwork sku="kopi_cokelat" className="w-full h-full" />
          </div>
          <div className="text-xs leading-snug text-[#4E2B12]">
            <div className="font-extrabold">1. Ambil &amp; Tata Barang</div>
            <div className="text-[#6D4325] font-medium">
              Seret (drag) atau ketuk barang dari conveyor bawah ke rak kayu. Kamu juga bisa menukar barang antar rak yang penuh.
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 bg-[#F6E6C6] rounded-xl p-2.5 border border-[#C9A06B]">
          <div className="w-10 h-10 shrink-0 rounded-lg bg-[#FFE899] border-2 border-[#5C3419] flex items-center justify-center text-[10px] font-black text-[#4E2B12]">
            3×
          </div>
          <div className="text-xs leading-snug text-[#4E2B12]">
            <div className="font-extrabold">2. Cocokkan 3 Sejenis (KEMAS!)</div>
            <div className="text-[#6D4325] font-medium">
              Saat 3 barang sama berkumpul dalam satu kotak rak, barang otomatis dikemas ke kardus (+150 poin × combo).
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 bg-[#F6E6C6] rounded-xl p-2.5 border border-[#C9A06B]">
          <div className="w-10 h-10 shrink-0 rounded-lg bg-[#DCFCE7] border-2 border-[#2F9E44] flex items-center justify-center text-[#2F9E44]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="text-xs leading-snug text-[#4E2B12]">
            <div className="font-extrabold">3. Pesanan Pelanggan &amp; Combo</div>
            <div className="text-[#6D4325] font-medium">
              Kemas barang yang diminta di balon bicara pembeli untuk bonus poin dan tambahan waktu +5 detik.
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 bg-[#F6E6C6] rounded-xl p-2.5 border border-[#C9A06B]">
          <div className="w-10 h-10 shrink-0 rounded-lg bg-[#F5B727] border-2 border-[#5C3419] flex items-center justify-center text-[#4E2B12]">
            <Shuffle className="w-5 h-5" />
          </div>
          <div className="text-xs leading-snug text-[#4E2B12]">
            <div className="font-extrabold">4. Tombol Acak Darurat</div>
            <div className="text-[#6D4325] font-medium">
              Jika rak mulai sesak, tekan <strong>Acak</strong> di dekat antrean bawah untuk merapikan barang menjadi pasangan.
            </div>
          </div>
        </div>
      </div>

      {/* SKU Catalog Strip */}
      <div className="bg-white/90 border-2 border-[#C9A06B] rounded-xl p-2 mb-3">
        <div className="text-[10px] font-bold text-[#7A5130] text-center mb-1">
          Barang Warung
        </div>
        <div className="grid grid-cols-7 gap-1 items-center">
          {PREVIEW_SKUS.map((sku) => (
            <div
              key={sku}
              className="flex flex-col items-center"
              title={SKU_CATALOG[sku].label}
            >
              <div className="w-8 h-8">
                <ItemArtwork sku={sku} className="w-full h-full" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GECCKO GAME footer seal + Close CTA */}
      <button
        type="button"
        onClick={onClose}
        className="w-full h-11 rounded-xl bg-[#D96B27] hover:bg-[#C65C1B] text-[#FFFDF5] font-bold border-2 border-[#4E2B12] shadow-[0_3px_0_#4E2B12] active:translate-y-0.5 cursor-pointer"
      >
        Mengerti, Ayo Main!
      </button>

      <div className="flex items-center justify-center gap-1.5 mt-2.5 text-[11px] font-bold text-[#7A5130]">
        <span>Persembahan</span>
        <span className="inline-flex bg-white border border-[#C9A06B] rounded-md px-1 py-0.5">
          <BrandLogo className="h-5 w-auto" />
        </span>
      </div>
    </div>
  </div>
);

interface PauseModalProps {
  level: LevelConfig;
  onResume: () => void;
  onShowInstructions: () => void;
  onRestart: () => void;
  onMenu: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  level,
  onResume,
  onShowInstructions,
  onRestart,
  onMenu,
}) => (
  <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-[#341C0C]/55">
    <div className="w-full max-w-[310px] rounded-2xl bg-[#FFF8E7] border-[3px] border-[#5C3419] shadow-[0_8px_0_rgba(71,42,21,0.55)] p-5 text-center animate-item-pop">
      <div className="inline-flex bg-white border-2 border-[#5C3419] rounded-xl px-2.5 py-1 shadow-[0_2px_0_#5C3419] mb-2">
        <BrandLogo className="h-9 w-auto" />
      </div>
      <h2
        className="text-2xl font-bold text-[#4E2B12] mb-0.5"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Jeda
      </h2>
      <p className="text-xs font-semibold text-[#7A5130] mb-4">
        Level {level.level} · {level.title}
      </p>
      <div className="flex flex-col gap-2">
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
          onClick={onShowInstructions}
          className="h-11 rounded-xl bg-[#F5E1B8] hover:bg-[#EED39B] text-[#4E2B12] font-bold border-2 border-[#6D4325] shadow-[0_2px_0_#6D4325] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Petunjuk Permainan</span>
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="h-10 rounded-xl bg-[#EFE2CA] hover:bg-[#E5D3B3] text-[#4E2B12] text-sm font-bold border-2 border-[#9E7852] flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Ulangi Level</span>
        </button>
        <button
          type="button"
          onClick={onMenu}
          className="h-10 rounded-xl bg-transparent hover:bg-[#F3E2C3] text-[#6D4325] font-bold flex items-center justify-center gap-2 cursor-pointer"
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
      <div className="flex items-center justify-center gap-2.5 mb-2">
        <div className="w-12 h-12 rounded-2xl bg-[#F5B727] border-2 border-[#5C3419] shadow-[0_3px_0_#5C3419] flex items-center justify-center text-[#4E2B12]">
          <PackageCheck className="w-7 h-7" />
        </div>
        <div className="bg-white border-2 border-[#5C3419] rounded-xl px-2 py-1 shadow-[0_2px_0_#5C3419]">
          <BrandLogo className="h-9 w-auto" />
        </div>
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
      <div className="flex items-center justify-center gap-2.5 mb-2">
        <div className="w-12 h-12 rounded-2xl bg-[#E85349] border-2 border-[#4E2B12] shadow-[0_3px_0_#4E2B12] flex items-center justify-center text-[#FFFDF5]">
          <Clock className="w-7 h-7" />
        </div>
        <div className="bg-white border-2 border-[#5C3419] rounded-xl px-2 py-1 shadow-[0_2px_0_#5C3419]">
          <BrandLogo className="h-9 w-auto" />
        </div>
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
