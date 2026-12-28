import { CustomerArchetype, LevelConfig, SkuDef, SkuId } from './types';

export const GRID_COLS = 3;
export const GRID_ROWS = 4;
export const TOTAL_CUBBIES = GRID_COLS * GRID_ROWS; // 12
export const CUBBY_CAPACITY = 3;
/** Rightmost cubby in row 3 (index 8), matching the mockup packing box bay */
export const PACKING_BAY_INDEX = 8;
export const PLAYABLE_CUBBY_INDICES: number[] = Array.from(
  { length: TOTAL_CUBBIES },
  (_, i) => i
).filter((i) => i !== PACKING_BAY_INDEX);

export const CONVEYOR_MAX = 5;
export const OVERFLOW_GRACE_MS = 6500;
export const COMBO_WINDOW_MS = 9500;
export const MAX_COMBO = 5;
export const BASE_PACK_POINTS = 150;
export const CUSTOMER_BONUS_POINTS = 120;
export const CUSTOMER_TIME_BONUS_SEC = 5;
export const PACK_HIGHLIGHT_MS = 480;
export const REVIVE_EXTRA_SECONDS = 25;

export const SKU_CATALOG: Record<SkuId, SkuDef> = {
  mie_merah: {
    id: 'mie_merah',
    label: 'Mie Goreng',
    shortLabel: 'MIE',
    accentColor: '#C92A2A',
    basePoints: 150,
  },
  mie_kuning: {
    id: 'mie_kuning',
    label: 'Mie Kuah',
    shortLabel: 'MIE',
    accentColor: '#E09F15',
    basePoints: 150,
  },
  kopi_cokelat: {
    id: 'kopi_cokelat',
    label: 'Kopi Hitam',
    shortLabel: 'KOPI',
    accentColor: '#6D4325',
    basePoints: 150,
  },
  kopi_hijau: {
    id: 'kopi_hijau',
    label: 'Kopi Pandan',
    shortLabel: 'KOPI',
    accentColor: '#2B7A4B',
    basePoints: 150,
  },
  air_mineral: {
    id: 'air_mineral',
    label: 'Air Mineral',
    shortLabel: 'AIR',
    accentColor: '#2B80C9',
    basePoints: 150,
  },
  soda_merah: {
    id: 'soda_merah',
    label: 'Soda Cola',
    shortLabel: 'SODA',
    accentColor: '#B52424',
    basePoints: 150,
  },
  keripik: {
    id: 'keripik',
    label: 'Keripik Keju',
    shortLabel: 'CHIPS',
    accentColor: '#D98E04',
    basePoints: 150,
  },
};

export const CUSTOMER_ARCHETYPES: Array<{
  archetype: CustomerArchetype;
  name: string;
}> = [
  { archetype: 'ibu_ani', name: 'Mbak Ani' },
  { archetype: 'pak_budi', name: 'Pak Budi' },
  { archetype: 'mbak_sari', name: 'Ibu Sari' },
  { archetype: 'mas_raka', name: 'Mas Raka' },
  { archetype: 'dek_tio', name: 'Dek Tio' },
];

export const LEVELS: LevelConfig[] = [
  {
    level: 1,
    title: 'Warung Pagi',
    targetBoxes: 6,
    timeLimitSec: 95,
    activeSkus: ['mie_merah', 'kopi_cokelat', 'air_mineral', 'keripik'],
    spawnIntervalMs: 3100,
    customerCount: 2,
    initialPairs: 4,
    initialSingles: 4,
    shuffles: 2,
  },
  {
    level: 2,
    title: 'Siang Ramai',
    targetBoxes: 9,
    timeLimitSec: 105,
    activeSkus: [
      'mie_merah',
      'kopi_cokelat',
      'air_mineral',
      'keripik',
      'mie_kuning',
    ],
    spawnIntervalMs: 2700,
    customerCount: 2,
    initialPairs: 5,
    initialSingles: 4,
    shuffles: 2,
  },
  {
    level: 3,
    title: 'Sore Santai',
    targetBoxes: 12,
    timeLimitSec: 115,
    activeSkus: [
      'mie_merah',
      'mie_kuning',
      'kopi_cokelat',
      'kopi_hijau',
      'air_mineral',
      'keripik',
    ],
    spawnIntervalMs: 2450,
    customerCount: 2,
    initialPairs: 5,
    initialSingles: 5,
    shuffles: 2,
  },
  {
    level: 4,
    title: 'Malam Minggu',
    targetBoxes: 15,
    timeLimitSec: 120,
    activeSkus: [
      'mie_merah',
      'mie_kuning',
      'kopi_cokelat',
      'kopi_hijau',
      'air_mineral',
      'soda_merah',
      'keripik',
    ],
    spawnIntervalMs: 2200,
    customerCount: 2,
    initialPairs: 6,
    initialSingles: 5,
    shuffles: 3,
  },
  {
    level: 5,
    title: 'Raja Kelontong',
    targetBoxes: 18,
    timeLimitSec: 125,
    activeSkus: [
      'mie_merah',
      'mie_kuning',
      'kopi_cokelat',
      'kopi_hijau',
      'air_mineral',
      'soda_merah',
      'keripik',
    ],
    spawnIntervalMs: 1950,
    customerCount: 2,
    initialPairs: 6,
    initialSingles: 6,
    shuffles: 3,
  },
];

export const STORAGE_KEY = 'warung_kelontong_progress_v1';
