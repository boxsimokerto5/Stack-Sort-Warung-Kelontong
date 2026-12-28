import {
  CUBBY_CAPACITY,
  CUSTOMER_ARCHETYPES,
  PACKING_BAY_INDEX,
  PLAYABLE_CUBBY_INDICES,
  STORAGE_KEY,
  TOTAL_CUBBIES,
} from './constants';
import {
  ConveyorItem,
  Cubby,
  Customer,
  CustomerArchetype,
  CustomerOrderItem,
  LevelConfig,
  SavedProgress,
  ShelfItem,
  SkuId,
} from './types';

let uidCounter = 1;
export function nextUid(prefix: string): string {
  uidCounter += 1;
  return `${prefix}_${uidCounter}_${Math.floor(Math.random() * 1000)}`;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function loadProgress(): SavedProgress {
  const fallback: SavedProgress = {
    bestScore: 0,
    unlockedLevel: 1,
    levelBestScores: {},
    muted: false,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      unlockedLevel:
        typeof parsed.unlockedLevel === 'number'
          ? Math.max(1, Math.min(5, parsed.unlockedLevel))
          : 1,
      levelBestScores:
        parsed.levelBestScores && typeof parsed.levelBestScores === 'object'
          ? parsed.levelBestScores
          : {},
      muted: Boolean(parsed.muted),
    };
  } catch {
    return fallback;
  }
}

export function saveProgress(progress: SavedProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Generates an initial wooden shelf layout mirroring the cozy mockup:
 * neat pairs with open spaces so players can immediately drag & score KEMAS!
 */
export function createInitialCubbies(level: LevelConfig): Cubby[] {
  const cubbies: Cubby[] = Array.from({ length: TOTAL_CUBBIES }, (_, index) => ({
    index,
    isPackingBay: index === PACKING_BAY_INDEX,
    items: [],
    isPacking: false,
    packingSku: null,
  }));

  // Shuffle playable indices so layouts feel lively while leaving breathing room
  const playableOrder = shuffleArray(PLAYABLE_CUBBY_INDICES);
  const skus = shuffleArray(level.activeSkus);

  // Place initial pairs in separate cubbies (2 identical items side by side)
  const pairsCount = Math.min(level.initialPairs, playableOrder.length - 3);
  for (let p = 0; p < pairsCount; p += 1) {
    const cubbyIdx = playableOrder[p];
    const sku = skus[p % skus.length];
    cubbies[cubbyIdx].items.push(
      { uid: nextUid('it'), sku },
      { uid: nextUid('it'), sku }
    );
  }

  // Place a few loose singles on other cubbies or beside pairs (never causing instant triple)
  for (let s = 0; s < level.initialSingles; s += 1) {
    const candidateIdx =
      s < playableOrder.length - pairsCount
        ? playableOrder[pairsCount + s]
        : playableOrder[s % pairsCount];
    const cubby = cubbies[candidateIdx];
    if (cubby.items.length >= CUBBY_CAPACITY) continue;

    // Pick a SKU different from what's already inside so no instant triple forms
    const existingSkus = new Set(cubby.items.map((it) => it.sku));
    const options = level.activeSkus.filter((id) => !existingSkus.has(id));
    const sku =
      options.length > 0
        ? options[Math.floor(Math.random() * options.length)]
        : level.activeSkus[s % level.activeSkus.length];
    cubby.items.push({ uid: nextUid('it'), sku });
  }

  // Ensure at least 2 cubbies start nicely open on Level 1
  if (level.level === 1 && playableOrder.length >= 2) {
    cubbies[playableOrder[playableOrder.length - 1]].items = [];
  }

  return cubbies;
}

export function createCustomer(
  level: LevelConfig,
  seat: number,
  avoidArchetypes: CustomerArchetype[],
  preferredSkus: SkuId[]
): Customer {
  const available = CUSTOMER_ARCHETYPES.filter(
    (c) => !avoidArchetypes.includes(c.archetype)
  );
  const picked =
    available.length > 0
      ? available[Math.floor(Math.random() * available.length)]
      : CUSTOMER_ARCHETYPES[seat % CUSTOMER_ARCHETYPES.length];

  // Order complexity scales smoothly with level
  const twoOrderChance = level.level === 1 ? 0.28 : level.level === 2 ? 0.45 : 0.62;
  const wantTwoDistinct = Math.random() < twoOrderChance && level.activeSkus.length >= 2;

  const pool =
    preferredSkus.length > 0 && Math.random() < 0.72
      ? shuffleArray(Array.from(new Set([...preferredSkus, ...level.activeSkus])))
      : shuffleArray(level.activeSkus);

  const orders: CustomerOrderItem[] = [];
  if (wantTwoDistinct) {
    orders.push({ sku: pool[0], needed: 1, fulfilled: 0 });
    orders.push({ sku: pool[1], needed: 1, fulfilled: 0 });
  } else {
    orders.push({ sku: pool[0], needed: 1, fulfilled: 0 });
  }

  return {
    id: nextUid('cust'),
    archetype: picked.archetype,
    name: picked.name,
    orders,
    mood: 'waiting',
    seat,
  };
}

/**
 * Anti-deadlock smart spawner:
 * Favors SKUs that currently have 2 mod 3 items on the board (ready to complete a triple!)
 * and SKUs actively requested by customers so gameplay stays crisp, fair, and exciting.
 */
export function pickNextConveyorSku(
  level: LevelConfig,
  cubbies: Cubby[],
  conveyor: ConveyorItem[],
  customers: Customer[]
): SkuId {
  const counts = new Map<SkuId, number>();
  for (const sku of level.activeSkus) {
    counts.set(sku, 0);
  }
  for (const c of cubbies) {
    if (c.isPackingBay || c.isPacking) continue;
    for (const item of c.items) {
      counts.set(item.sku, (counts.get(item.sku) ?? 0) + 1);
    }
  }
  for (const ci of conveyor) {
    counts.set(ci.sku, (counts.get(ci.sku) ?? 0) + 1);
  }

  const wantedSkus = new Set<SkuId>();
  for (const cust of customers) {
    if (cust.mood !== 'waiting') continue;
    for (const ord of cust.orders) {
      if (ord.fulfilled < ord.needed) wantedSkus.add(ord.sku);
    }
  }

  const weighted: Array<{ sku: SkuId; weight: number }> = [];
  let totalWeight = 0;

  for (const sku of level.activeSkus) {
    const count = counts.get(sku) ?? 0;
    const rem = count % 3;
    let weight = 1.0;

    if (rem === 2) {
      // Completing a triple is super satisfying and prevents deadlock!
      weight = 3.8;
    } else if (rem === 1) {
      weight = 2.1;
    } else {
      weight = 0.9;
    }

    if (wantedSkus.has(sku)) {
      weight *= 1.45;
    }

    // Cap runaway surplus of one SKU
    if (count >= 6) {
      weight *= 0.25;
    }

    weighted.push({ sku, weight });
    totalWeight += weight;
  }

  let roll = Math.random() * totalWeight;
  for (const entry of weighted) {
    roll -= entry.weight;
    if (roll <= 0) return entry.sku;
  }

  return level.activeSkus[Math.floor(Math.random() * level.activeSkus.length)];
}

export function createInitialConveyor(
  level: LevelConfig,
  cubbies: Cubby[],
  customers: Customer[]
): ConveyorItem[] {
  const list: ConveyorItem[] = [];
  const startCount = 4;
  for (let i = 0; i < startCount; i += 1) {
    const sku = pickNextConveyorSku(level, cubbies, list, customers);
    list.push({ uid: nextUid('cv'), sku, spawnedAt: Date.now() });
  }
  return list;
}

export function isCubbyMatch(cubby: Cubby): boolean {
  if (cubby.isPackingBay || cubby.isPacking) return false;
  if (cubby.items.length !== CUBBY_CAPACITY) return false;
  const first = cubby.items[0].sku;
  return cubby.items.every((it) => it.sku === first);
}

export function getFreeShelfSlotCount(cubbies: Cubby[]): number {
  let free = 0;
  for (const c of cubbies) {
    if (c.isPackingBay || c.isPacking) continue;
    free += Math.max(0, CUBBY_CAPACITY - c.items.length);
  }
  return free;
}

/**
 * Smart emergency shuffle: groups existing shelf items into clean pairs/triples
 * (leaving packing triples untouched until arranged or placing at most 2 identical
 * per cubby so the player gets effortless satisfying combos!)
 */
export function smartShuffleCubbies(cubbies: Cubby[]): Cubby[] {
  const unlockedIndices: number[] = [];
  const pool: ShelfItem[] = [];

  for (const c of cubbies) {
    if (c.isPackingBay || c.isPacking) continue;
    unlockedIndices.push(c.index);
    pool.push(...c.items);
  }

  if (pool.length === 0) return cubbies;

  // Group by SKU so players immediately see helpful pairs!
  const bySku = new Map<SkuId, ShelfItem[]>();
  for (const item of pool) {
    const list = bySku.get(item.sku) ?? [];
    list.push(item);
    bySku.set(item.sku, list);
  }

  const nextCubbies = cubbies.map((c) => ({ ...c, items: [...c.items] }));
  for (const idx of unlockedIndices) {
    nextCubbies[idx].items = [];
  }

  const sortedGroups = Array.from(bySku.values()).sort(
    (a, b) => b.length - a.length
  );

  // Place groups into pairs of max 2 per cubby first so player triggers satisfying combos manually
  let cursor = 0;
  const leftovers: ShelfItem[] = [];

  for (const group of sortedGroups) {
    let i = 0;
    while (i + 1 < group.length && cursor < unlockedIndices.length) {
      const targetIdx = unlockedIndices[cursor];
      nextCubbies[targetIdx].items.push(group[i], group[i + 1]);
      cursor += 1;
      i += 2;
    }
    while (i < group.length) {
      leftovers.push(group[i]);
      i += 1;
    }
  }

  // Distribute remaining single items avoiding accidental 3-of-a-kind auto-spam
  for (const item of leftovers) {
    let placed = false;
    // Prefer an empty cubby first
    for (const idx of unlockedIndices) {
      if (nextCubbies[idx].items.length === 0) {
        nextCubbies[idx].items.push(item);
        placed = true;
        break;
      }
    }
    if (!placed) {
      // Otherwise any cubby with space and < 2 of that same SKU
      for (const idx of unlockedIndices) {
        const items = nextCubbies[idx].items;
        const sameCount = items.filter((it) => it.sku === item.sku).length;
        if (items.length < CUBBY_CAPACITY && sameCount < 2) {
          items.push(item);
          placed = true;
          break;
        }
      }
    }
    if (!placed) {
      // Fallback: any cubby with space
      for (const idx of unlockedIndices) {
        if (nextCubbies[idx].items.length < CUBBY_CAPACITY) {
          nextCubbies[idx].items.push(item);
          break;
        }
      }
    }
  }

  return nextCubbies;
}

export function formatTimer(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
