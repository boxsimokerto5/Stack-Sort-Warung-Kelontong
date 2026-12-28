export type SkuId =
  | 'mie_merah'
  | 'mie_kuning'
  | 'kopi_cokelat'
  | 'kopi_hijau'
  | 'air_mineral'
  | 'soda_merah'
  | 'keripik';

export interface SkuDef {
  id: SkuId;
  label: string;
  shortLabel: string;
  accentColor: string;
  basePoints: number;
}

export type GamePhase =
  | 'TITLE'
  | 'PLAYING'
  | 'PAUSED'
  | 'LEVEL_CLEAR'
  | 'GAME_OVER';

export type GameOverReason = 'TIME_UP' | 'CONVEYOR_OVERFLOW';

export interface ShelfItem {
  uid: string;
  sku: SkuId;
}

export interface Cubby {
  index: number; // 0..11 in 3x4 grid
  isPackingBay: boolean;
  items: ShelfItem[]; // max 3
  isPacking: boolean; // lock flag during KEMAS! animation
  packingSku: SkuId | null;
}

export interface CustomerOrderItem {
  sku: SkuId;
  needed: number;
  fulfilled: number;
}

export type CustomerArchetype =
  | 'ibu_ani'
  | 'pak_budi'
  | 'mbak_sari'
  | 'mas_raka'
  | 'dek_tio';

export type CustomerMood = 'waiting' | 'happy' | 'leaving';

export interface Customer {
  id: string;
  archetype: CustomerArchetype;
  name: string;
  orders: CustomerOrderItem[];
  mood: CustomerMood;
  seat: number; // 0 or 1 (or 2)
}

export interface ConveyorItem {
  uid: string;
  sku: SkuId;
  spawnedAt: number;
}

export interface LevelConfig {
  level: number;
  title: string;
  targetBoxes: number;
  timeLimitSec: number;
  activeSkus: SkuId[];
  spawnIntervalMs: number;
  customerCount: number;
  initialPairs: number;
  initialSingles: number;
  shuffles: number;
}

export interface FloatingFeedback {
  id: string;
  text: string;
  subtext?: string;
  xPercent: number;
  yPercent: number;
  color: string;
}

export interface FlyingItem {
  id: string;
  sku: SkuId;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  delayMs: number;
}

export interface SelectedSource {
  kind: 'conveyor' | 'shelf';
  uid: string;
  sku: SkuId;
  cubbyIndex?: number;
}

export interface SavedProgress {
  bestScore: number;
  unlockedLevel: number;
  levelBestScores: Record<number, number>;
  muted: boolean;
}
