/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Clock,
  HelpCircle,
  Pause,
  Shuffle,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { CustomerArtwork } from './components/CustomerArtwork';
import { ItemArtwork } from './components/ItemArtwork';
import {
  GameOverModal,
  InstructionsModal,
  LevelClearModal,
  PauseModal,
} from './components/ModalOverlays';
import { PackingBox } from './components/PackingBox';
import { SplashScreen } from './components/SplashScreen';
import { TitleOverlay } from './components/TitleOverlay';
import { WarungBackdrop } from './components/WarungBackdrop';
import {
  BASE_PACK_POINTS,
  COMBO_WINDOW_MS,
  CONVEYOR_MAX,
  CUBBY_CAPACITY,
  CUSTOMER_BONUS_POINTS,
  CUSTOMER_TIME_BONUS_SEC,
  LEVELS,
  MAX_COMBO,
  OVERFLOW_GRACE_MS,
  PACK_HIGHLIGHT_MS,
  PACKING_BAY_INDEX,
  REVIVE_EXTRA_SECONDS,
  SKU_CATALOG,
} from './game/constants';
import {
  createCustomer,
  createInitialConveyor,
  createInitialCubbies,
  formatTimer,
  getFreeShelfSlotCount,
  isCubbyMatch,
  loadProgress,
  nextUid,
  pickNextConveyorSku,
  saveProgress,
  smartShuffleCubbies,
} from './game/logic';
import {
  isMuted,
  setBgmDucked,
  setMuted,
  sfx,
  startBgm,
  stopBgm,
  unlockAudio,
} from './game/sound';
import {
  ConveyorItem,
  Cubby,
  Customer,
  FloatingFeedback,
  FlyingItem,
  GameOverReason,
  GamePhase,
  LevelConfig,
  SavedProgress,
  SelectedSource,
  SkuId,
} from './game/types';

interface DragPreview {
  source: SelectedSource;
  x: number;
  y: number;
  startX: number;
  startY: number;
  hasMoved: boolean;
  hoveredCubbyIndex: number | null;
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());
  const [muted, setMutedState] = useState<boolean>(() => {
    const initial = loadProgress().muted;
    setMuted(initial);
    return initial;
  });

  const [selectedLevelNum, setSelectedLevelNum] = useState<number>(() => {
    const saved = loadProgress();
    return saved.unlockedLevel;
  });

  const levelConfig: LevelConfig =
    LEVELS.find((l) => l.level === selectedLevelNum) ?? LEVELS[0];

  const [phase, setPhase] = useState<GamePhase>('TITLE');
  const [gameOverReason, setGameOverReason] = useState<GameOverReason>('TIME_UP');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(levelConfig.timeLimitSec);
  const [boxesSold, setBoxesSold] = useState(0);
  const [combo, setCombo] = useState(0);
  const [comboRemainingMs, setComboRemainingMs] = useState(0);
  const [maxCombo, setMaxCombo] = useState(1);
  const [customersServed, setCustomersServed] = useState(0);
  const [shufflesLeft, setShufflesLeft] = useState(levelConfig.shuffles);
  const [reviveUsed, setReviveUsed] = useState(false);

  const [initialBoard] = useState(() => {
    const initCubbies = createInitialCubbies(levelConfig);
    const firstCust = createCustomer(levelConfig, 0, [], levelConfig.activeSkus);
    const secondCust = createCustomer(
      levelConfig,
      1,
      [firstCust.archetype],
      levelConfig.activeSkus
    );
    const initCustomers = [firstCust, secondCust];
    const initConveyor = createInitialConveyor(
      levelConfig,
      initCubbies,
      initCustomers
    );
    return { initCubbies, initCustomers, initConveyor };
  });

  const [cubbies, setCubbies] = useState<Cubby[]>(initialBoard.initCubbies);
  const [conveyor, setConveyor] = useState<ConveyorItem[]>(
    initialBoard.initConveyor
  );
  const [customers, setCustomers] = useState<Customer[]>(
    initialBoard.initCustomers
  );

  const [selected, setSelected] = useState<SelectedSource | null>(null);
  const [drag, setDrag] = useState<DragPreview | null>(null);
  const [boxPulsing, setBoxPulsing] = useState(false);
  const [boardShaking, setBoardShaking] = useState(false);
  const [floaters, setFloaters] = useState<FloatingFeedback[]>([]);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [overflowElapsedMs, setOverflowElapsedMs] = useState(0);
  const [showInstructions, setShowInstructions] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const pausedByHelpRef = useRef(false);

  // Refs for stable access inside timers and pointer handlers
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cubbyRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const phaseRef = useRef<GamePhase>(phase);
  const cubbiesRef = useRef<Cubby[]>(cubbies);
  const conveyorRef = useRef<ConveyorItem[]>(conveyor);
  const customersRef = useRef<Customer[]>(customers);
  const comboRef = useRef<number>(combo);
  const comboMsRef = useRef<number>(comboRemainingMs);
  const scoreRef = useRef<number>(score);
  const boxesRef = useRef<number>(boxesSold);
  const maxComboRef = useRef<number>(maxCombo);
  const levelRef = useRef<LevelConfig>(levelConfig);
  const timeLeftRef = useRef<number>(timeLeft);
  const overflowRef = useRef<number>(overflowElapsedMs);
  const dragRef = useRef<DragPreview | null>(drag);
  const selectedRef = useRef<SelectedSource | null>(selected);
  const spawnAccRef = useRef<number>(0);
  const lastTickRef = useRef<number>(0);
  const activeTimeoutsRef = useRef<number[]>([]);
  const lastWarnSecRef = useRef<number>(-1);

  phaseRef.current = phase;
  cubbiesRef.current = cubbies;
  conveyorRef.current = conveyor;
  customersRef.current = customers;
  comboRef.current = combo;
  comboMsRef.current = comboRemainingMs;
  scoreRef.current = score;
  boxesRef.current = boxesSold;
  maxComboRef.current = maxCombo;
  levelRef.current = levelConfig;
  timeLeftRef.current = timeLeft;
  overflowRef.current = overflowElapsedMs;
  dragRef.current = drag;
  selectedRef.current = selected;

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      activeTimeoutsRef.current = activeTimeoutsRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    activeTimeoutsRef.current.push(id);
    return id;
  }, []);

  const clearAllTimeouts = useCallback(() => {
    for (const id of activeTimeoutsRef.current) {
      window.clearTimeout(id);
    }
    activeTimeoutsRef.current = [];
  }, []);

  useEffect(() => () => {
    clearAllTimeouts();
    stopBgm();
  }, [clearAllTimeouts]);

  // Gently lower background music during pause, instructions, or game over
  useEffect(() => {
    setBgmDucked(phase === 'PAUSED' || phase === 'GAME_OVER' || showInstructions);
  }, [phase, showInstructions]);

  // Unlock audio & start relaxing music on very first interaction, pause when app is hidden
  useEffect(() => {
    const onFirstGesture = () => {
      unlockAudio();
    };
    const onVisibility = () => {
      if (document.hidden) {
        stopBgm();
      } else if (!isMuted()) {
        startBgm();
      }
    };
    window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Spawn floating score/status text relative to the warung cabinet
  const pushFloater = useCallback(
    (
      text: string,
      xPercent: number,
      yPercent: number,
      color = '#FFF8E7',
      subtext?: string
    ) => {
      const id = nextUid('flt');
      setFloaters((prev) => [...prev, { id, text, subtext, xPercent, yPercent, color }]);
      scheduleTimeout(() => {
        setFloaters((prev) => prev.filter((f) => f.id !== id));
      }, 980);
    },
    [scheduleTimeout]
  );

  // Sync progress helper
  const recordScoreAndUnlock = useCallback(
    (finalScore: number, clearedLevel?: number) => {
      setProgress((prev) => {
        const nextBest = Math.max(prev.bestScore, finalScore);
        const nextUnlocked = clearedLevel
          ? Math.max(prev.unlockedLevel, Math.min(LEVELS.length, clearedLevel + 1))
          : prev.unlockedLevel;
        const levelNum = clearedLevel ?? levelRef.current.level;
        const nextLevelBests = {
          ...prev.levelBestScores,
          [levelNum]: Math.max(prev.levelBestScores[levelNum] ?? 0, finalScore),
        };
        const updated: SavedProgress = {
          ...prev,
          bestScore: nextBest,
          unlockedLevel: nextUnlocked,
          levelBestScores: nextLevelBests,
        };
        saveProgress(updated);
        return updated;
      });
    },
    []
  );

  const toggleMute = useCallback(() => {
    unlockAudio();
    const next = !isMuted();
    setMuted(next);
    setMutedState(next);
    setProgress((prev) => {
      const updated = { ...prev, muted: next };
      saveProgress(updated);
      return updated;
    });
    if (!next) sfx.button();
  }, []);

  const openInstructions = useCallback(() => {
    unlockAudio();
    sfx.button();
    setDrag(null);
    if (phaseRef.current === 'PLAYING') {
      pausedByHelpRef.current = true;
      setPhase('PAUSED');
    } else {
      pausedByHelpRef.current = false;
    }
    setShowInstructions(true);
  }, []);

  const closeInstructions = useCallback(() => {
    unlockAudio();
    sfx.button();
    setShowInstructions(false);
    if (pausedByHelpRef.current) {
      pausedByHelpRef.current = false;
      lastTickRef.current = performance.now();
      setPhase('PLAYING');
    }
  }, []);

  // Build fresh level board
  const startLevel = useCallback(
    (lvlNum: number) => {
      clearAllTimeouts();
      unlockAudio();
      sfx.button();

      const cfg = LEVELS.find((l) => l.level === lvlNum) ?? LEVELS[0];
      const freshCubbies = createInitialCubbies(cfg);
      const firstCust = createCustomer(cfg, 0, [], cfg.activeSkus);
      const secondCust = createCustomer(
        cfg,
        1,
        [firstCust.archetype],
        cfg.activeSkus
      );
      const freshCustomers = [firstCust, secondCust];
      const freshConveyor = createInitialConveyor(cfg, freshCubbies, freshCustomers);

      setSelectedLevelNum(cfg.level);
      setCubbies(freshCubbies);
      setCustomers(freshCustomers);
      setConveyor(freshConveyor);
      setScore(0);
      setTimeLeft(cfg.timeLimitSec);
      setBoxesSold(0);
      setCombo(0);
      setComboRemainingMs(0);
      setMaxCombo(1);
      setCustomersServed(0);
      setShufflesLeft(cfg.shuffles);
      setReviveUsed(false);
      setSelected(null);
      setDrag(null);
      setFloaters([]);
      setFlyingItems([]);
      setOverflowElapsedMs(0);
      spawnAccRef.current = 0;
      lastWarnSecRef.current = -1;
      lastTickRef.current = performance.now();
      setPhase('PLAYING');
    },
    [clearAllTimeouts]
  );

  // Trigger Game Over cleanly
  const triggerGameOver = useCallback(
    (reason: GameOverReason) => {
      if (phaseRef.current !== 'PLAYING') return;
      setPhase('GAME_OVER');
      setGameOverReason(reason);
      setSelected(null);
      setDrag(null);
      recordScoreAndUnlock(scoreRef.current);
      sfx.gameOver();
    },
    [recordScoreAndUnlock]
  );

  // Process customer orders whenever a SKU set is packed
  const fulfillCustomerOrders = useCallback(
    (packedSku: SkuId) => {
      const current = customersRef.current;
      let matchedAny = false;

      const updated = current.map((cust) => {
        if (cust.mood !== 'waiting') return cust;
        let hitThisCust = false;
        const nextOrders = cust.orders.map((ord) => {
          if (!matchedAny && ord.sku === packedSku && ord.fulfilled < ord.needed) {
            matchedAny = true;
            hitThisCust = true;
            return { ...ord, fulfilled: ord.fulfilled + 1 };
          }
          return ord;
        });

        if (!hitThisCust) return cust;

        const allDone = nextOrders.every((o) => o.fulfilled >= o.needed);
        if (allDone) {
          // Happy bonus!
          const bonus = CUSTOMER_BONUS_POINTS;
          setScore((s) => s + bonus);
          setTimeLeft((t) => Math.min(levelRef.current.timeLimitSec + 15, t + CUSTOMER_TIME_BONUS_SEC));
          setComboRemainingMs(COMBO_WINDOW_MS);
          setCustomersServed((c) => c + 1);
          sfx.customerHappy();
          pushFloater(
            `+${bonus}`,
            cust.seat === 0 ? 32 : 66,
            21,
            '#2F9E44',
            `+${CUSTOMER_TIME_BONUS_SEC}d`
          );

          // Queue replacement customer after happy wave
          const seat = cust.seat;
          const custId = cust.id;
          scheduleTimeout(() => {
            if (phaseRef.current === 'TITLE') return;
            setCustomers((prevCusts) => {
              const otherArchetypes = prevCusts
                .filter((c) => c.id !== custId)
                .map((c) => c.archetype);
              const shelfSkus: SkuId[] = [];
              for (const cb of cubbiesRef.current) {
                for (const it of cb.items) shelfSkus.push(it.sku);
              }
              return prevCusts.map((c) =>
                c.id === custId
                  ? createCustomer(
                      levelRef.current,
                      seat,
                      otherArchetypes,
                      shelfSkus
                    )
                  : c
              );
            });
          }, 720);

          return { ...cust, orders: nextOrders, mood: 'happy' as const };
        }

        return { ...cust, orders: nextOrders };
      });

      if (matchedAny) {
        setCustomers(updated);
      }
    },
    [pushFloater, scheduleTimeout]
  );

  // Trigger KEMAS! packing animation & scoring when a cubby hits 3 matching items
  const triggerPackCubby = useCallback(
    (cubbyIndex: number, sku: SkuId) => {
      // Lock cubby immediately so double input never breaks packing
      setCubbies((prev) =>
        prev.map((c) =>
          c.index === cubbyIndex
            ? { ...c, isPacking: true, packingSku: sku }
            : c
        )
      );

      // Update combo & score
      const nextCombo =
        comboMsRef.current > 0
          ? Math.min(MAX_COMBO, comboRef.current + 1)
          : 1;
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setComboRemainingMs(COMBO_WINDOW_MS);

      const pointsEarned = BASE_PACK_POINTS * nextCombo;
      setScore((s) => s + pointsEarned);
      sfx.pack(nextCombo);

      // Subtle tactile shake on strong combos
      if (nextCombo >= 2) {
        setBoardShaking(true);
        scheduleTimeout(() => setBoardShaking(false), 180);
      }

      // Compute relative coords for floating text + flying items into the cardboard bay
      const stageRect = stageRef.current?.getBoundingClientRect();
      const cubbyRect = cubbyRefs.current[cubbyIndex]?.getBoundingClientRect();
      const bayRect = cubbyRefs.current[PACKING_BAY_INDEX]?.getBoundingClientRect();

      let fx = 50;
      let fy = 52;
      if (stageRect && cubbyRect) {
        fx = ((cubbyRect.left + cubbyRect.width / 2 - stageRect.left) / stageRect.width) * 100;
        fy = ((cubbyRect.top + cubbyRect.height / 2 - stageRect.top) / stageRect.height) * 100;
      }
      pushFloater(
        'KEMAS!',
        fx,
        fy - 2,
        '#FFE066',
        `+${pointsEarned}`
      );

      // Finish pack after highlight window
      scheduleTimeout(() => {
        // Launch 3 flying items into packing bay
        if (stageRect && cubbyRect && bayRect) {
          const sx = cubbyRect.left + cubbyRect.width / 2 - stageRect.left;
          const sy = cubbyRect.top + cubbyRect.height / 2 - stageRect.top;
          const tx = bayRect.left + bayRect.width / 2 - stageRect.left;
          const ty = bayRect.top + bayRect.height / 2 - stageRect.top;
          const flights: FlyingItem[] = [0, 1, 2].map((i) => ({
            id: nextUid('fly'),
            sku,
            startX: sx + (i - 1) * 18,
            startY: sy,
            targetX: tx,
            targetY: ty,
            delayMs: i * 45,
          }));
          setFlyingItems((prev) => [...prev, ...flights]);
          scheduleTimeout(() => {
            const ids = new Set(flights.map((f) => f.id));
            setFlyingItems((prev) => prev.filter((f) => !ids.has(f.id)));
          }, 420);
        }

        // Clear cubby items & unlock
        setCubbies((prev) =>
          prev.map((c) =>
            c.index === cubbyIndex
              ? { ...c, items: [], isPacking: false, packingSku: null }
              : c
          )
        );

        // Bounce packing box & increment count
        setBoxPulsing(true);
        scheduleTimeout(() => setBoxPulsing(false), 400);

        const nextBoxes = boxesRef.current + 1;
        setBoxesSold(nextBoxes);

        // Reset overflow danger when space opens up!
        setOverflowElapsedMs(0);

        // Fulfill matching customer order
        fulfillCustomerOrders(sku);

        // Check Level Clear!
        if (
          phaseRef.current === 'PLAYING' &&
          nextBoxes >= levelRef.current.targetBoxes
        ) {
          const timeBonus = Math.round(timeLeftRef.current * 10);
          const finalScore = scoreRef.current + timeBonus;
          setScore(finalScore);
          recordScoreAndUnlock(finalScore, levelRef.current.level);
          setSelected(null);
          setDrag(null);
          setPhase('LEVEL_CLEAR');
          sfx.levelClear();
        }
      }, PACK_HIGHLIGHT_MS);
    },
    [fulfillCustomerOrders, pushFloater, recordScoreAndUnlock, scheduleTimeout]
  );

  // Move item from conveyor or shelf to target cubby
  const moveItemToCubby = useCallback(
    (source: SelectedSource, targetIndex: number): boolean => {
      if (phaseRef.current !== 'PLAYING') return false;
      if (targetIndex === PACKING_BAY_INDEX) return false;

      const currentCubbies = cubbiesRef.current;
      const targetCubby = currentCubbies[targetIndex];
      if (!targetCubby || targetCubby.isPacking || targetCubby.isPackingBay) {
        return false;
      }

      if (source.kind === 'conveyor') {
        if (targetCubby.items.length >= CUBBY_CAPACITY) {
          sfx.invalid();
          return false;
        }
        const convItem = conveyorRef.current.find((it) => it.uid === source.uid);
        if (!convItem) return false;

        const nextConv = conveyorRef.current.filter((it) => it.uid !== source.uid);
        const newItem = { uid: nextUid('it'), sku: convItem.sku };
        const nextCubbies = currentCubbies.map((c) =>
          c.index === targetIndex ? { ...c, items: [...c.items, newItem] } : c
        );

        setConveyor(nextConv);
        setCubbies(nextCubbies);
        setOverflowElapsedMs(0);
        setSelected(null);

        const updatedTarget = nextCubbies[targetIndex];
        if (isCubbyMatch(updatedTarget)) {
          triggerPackCubby(targetIndex, convItem.sku);
        } else {
          sfx.drop();
        }
        return true;
      }

      // Shelf -> Shelf move or smart swap
      const fromIndex = source.cubbyIndex;
      if (fromIndex === undefined || fromIndex === targetIndex) {
        setSelected(null);
        return false;
      }
      const fromCubby = currentCubbies[fromIndex];
      if (!fromCubby || fromCubby.isPacking) return false;
      const itemIdx = fromCubby.items.findIndex((it) => it.uid === source.uid);
      if (itemIdx === -1) return false;

      const movedItem = fromCubby.items[itemIdx];
      let nextCubbies: Cubby[];

      if (targetCubby.items.length < CUBBY_CAPACITY) {
        // Simple move into empty slot
        nextCubbies = currentCubbies.map((c) => {
          if (c.index === fromIndex) {
            return { ...c, items: c.items.filter((it) => it.uid !== source.uid) };
          }
          if (c.index === targetIndex) {
            return { ...c, items: [...c.items, movedItem] };
          }
          return c;
        });
        setCubbies(nextCubbies);
        setSelected(null);

        if (isCubbyMatch(nextCubbies[targetIndex])) {
          triggerPackCubby(targetIndex, movedItem.sku);
        } else {
          sfx.drop();
        }
        return true;
      }

      // Smart swap when target cubby is full so player never gets stuck!
      const swappedOut = targetCubby.items[targetCubby.items.length - 1];
      nextCubbies = currentCubbies.map((c) => {
        if (c.index === fromIndex) {
          const remaining = c.items.filter((it) => it.uid !== source.uid);
          return { ...c, items: [...remaining, swappedOut] };
        }
        if (c.index === targetIndex) {
          const remaining = c.items.slice(0, -1);
          return { ...c, items: [...remaining, movedItem] };
        }
        return c;
      });
      setCubbies(nextCubbies);
      setSelected(null);

      let matched = false;
      if (isCubbyMatch(nextCubbies[targetIndex])) {
        triggerPackCubby(targetIndex, movedItem.sku);
        matched = true;
      }
      if (isCubbyMatch(nextCubbies[fromIndex])) {
        triggerPackCubby(fromIndex, swappedOut.sku);
        matched = true;
      }
      if (!matched) {
        sfx.swap();
      }
      return true;
    },
    [triggerPackCubby]
  );

  // Emergency Shuffle booster
  const handleShuffle = useCallback(() => {
    if (phaseRef.current !== 'PLAYING' || shufflesLeft <= 0) return;
    unlockAudio();
    sfx.shuffle();
    setShufflesLeft((n) => n - 1);
    setSelected(null);
    setDrag(null);
    setOverflowElapsedMs(0);

    const shuffled = smartShuffleCubbies(cubbiesRef.current);
    setCubbies(shuffled);
    pushFloater('RAK DIRAPIKAN!', 50, 54, '#FFE066');
  }, [pushFloater, shufflesLeft]);

  // 1x Revive hook on Game Over
  const handleRevive = useCallback(() => {
    unlockAudio();
    sfx.pack(2);
    setReviveUsed(true);
    setOverflowElapsedMs(0);

    if (gameOverReason === 'TIME_UP') {
      setTimeLeft((t) => Math.max(t, REVIVE_EXTRA_SECONDS));
    } else {
      // Clear conveyor items slightly & group shelf into helpful pairs
      setConveyor((prev) => prev.slice(0, 2));
      setCubbies((prev) => smartShuffleCubbies(prev));
      setTimeLeft((t) => Math.max(t, 15));
    }
    lastTickRef.current = performance.now();
    setPhase('PLAYING');
    pushFloater('LANJUT!', 50, 48, '#FFE066', `+${REVIVE_EXTRA_SECONDS}d`);
  }, [gameOverReason, pushFloater]);

  // Main fixed-step game loop (timer, combo drain, conveyor spawn, overflow grace)
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    lastTickRef.current = performance.now();

    const interval = window.setInterval(() => {
      if (phaseRef.current !== 'PLAYING') return;
      const now = performance.now();
      const rawDt = now - lastTickRef.current;
      const dtMs = Math.min(Math.max(rawDt, 0), 250);
      lastTickRef.current = now;

      // 1. Timer countdown
      const nextTime = timeLeftRef.current - dtMs / 1000;
      if (nextTime <= 0) {
        setTimeLeft(0);
        triggerGameOver('TIME_UP');
        return;
      }
      setTimeLeft(nextTime);
      const ceilSec = Math.ceil(nextTime);
      if (ceilSec <= 10 && ceilSec !== lastWarnSecRef.current) {
        lastWarnSecRef.current = ceilSec;
        sfx.tick();
      }

      // 2. Combo bar drain
      if (comboMsRef.current > 0) {
        const nextComboMs = Math.max(0, comboMsRef.current - dtMs);
        setComboRemainingMs(nextComboMs);
        if (nextComboMs === 0) {
          setCombo(0);
        }
      }

      // 3. Conveyor spawner (with anti-deadlock SKU balancing)
      const currConv = conveyorRef.current;
      if (currConv.length < CONVEYOR_MAX) {
        spawnAccRef.current += dtMs;
        if (spawnAccRef.current >= levelRef.current.spawnIntervalMs) {
          spawnAccRef.current = 0;
          const nextSku = pickNextConveyorSku(
            levelRef.current,
            cubbiesRef.current,
            currConv,
            customersRef.current
          );
          setConveyor((prev) =>
            prev.length < CONVEYOR_MAX
              ? [...prev, { uid: nextUid('cv'), sku: nextSku, spawnedAt: Date.now() }]
              : prev
          );
        }
        if (overflowRef.current > 0) {
          setOverflowElapsedMs(0);
        }
      } else {
        // Belt is completely full (5/5): only warn if NO empty shelf slots remain!
        const freeSlots = getFreeShelfSlotCount(cubbiesRef.current);
        const anyPacking = cubbiesRef.current.some((c) => c.isPacking);
        if (freeSlots === 0 && !anyPacking) {
          const nextOverflow = overflowRef.current + dtMs;
          if (nextOverflow >= OVERFLOW_GRACE_MS) {
            setOverflowElapsedMs(OVERFLOW_GRACE_MS);
            triggerGameOver('CONVEYOR_OVERFLOW');
            return;
          }
          setOverflowElapsedMs(nextOverflow);
        } else if (overflowRef.current > 0) {
          setOverflowElapsedMs(0);
        }
      }
    }, 80);

    return () => window.clearInterval(interval);
  }, [phase, triggerGameOver]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
        if (showInstructions) {
          closeInstructions();
          return;
        }
        if (phaseRef.current === 'PLAYING') {
          setPhase('PAUSED');
          setDrag(null);
        } else if (phaseRef.current === 'PAUSED') {
          lastTickRef.current = performance.now();
          setPhase('PLAYING');
        }
      } else if (e.key.toLowerCase() === 'm') {
        toggleMute();
      } else if (e.key.toLowerCase() === 's' && phaseRef.current === 'PLAYING') {
        handleShuffle();
      } else if (
        (e.key === 'Enter' || e.key === ' ') &&
        phaseRef.current === 'TITLE' &&
        !showInstructions &&
        !showSplash
      ) {
        e.preventDefault();
        startLevel(selectedLevelNum);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeInstructions, handleShuffle, selectedLevelNum, showInstructions, showSplash, startLevel, toggleMute]);

  // Hit-test padded bounding boxes of all playable cubbies for smooth snapping
  const findHitCubby = useCallback((clientX: number, clientY: number): number | null => {
    let bestIdx: number | null = null;
    let bestDist = Infinity;
    const pad = 12;

    for (const cubby of cubbiesRef.current) {
      if (cubby.isPackingBay || cubby.isPacking) continue;
      const el = cubbyRefs.current[cubby.index];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (
        clientX >= r.left - pad &&
        clientX <= r.right + pad &&
        clientY >= r.top - pad &&
        clientY <= r.bottom + pad
      ) {
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dist = Math.hypot(clientX - cx, clientY - cy);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = cubby.index;
        }
      }
    }
    return bestIdx;
  }, []);

  // Unified pointer start for dragging or tapping an item (from conveyor OR shelf)
  const beginItemPointer = useCallback(
    (e: React.PointerEvent, source: SelectedSource) => {
      if (phaseRef.current !== 'PLAYING') return;
      e.stopPropagation();
      unlockAudio();

      // Ignore if clicking inside a packing cubby
      if (source.kind === 'shelf' && source.cubbyIndex !== undefined) {
        if (cubbiesRef.current[source.cubbyIndex]?.isPacking) return;
      }

      const startX = e.clientX;
      const startY = e.clientY;

      const initialDrag: DragPreview = {
        source,
        x: startX,
        y: startY,
        startX,
        startY,
        hasMoved: false,
        hoveredCubbyIndex: null,
      };
      setDrag(initialDrag);

      const handleMove = (mv: PointerEvent) => {
        const curr = dragRef.current;
        if (!curr) return;
        const moved = Math.hypot(mv.clientX - curr.startX, mv.clientY - curr.startY) > 8;
        const hasMoved = curr.hasMoved || moved;
        const hovered = hasMoved ? findHitCubby(mv.clientX, mv.clientY) : null;
        setDrag({
          ...curr,
          x: mv.clientX,
          y: mv.clientY,
          hasMoved,
          hoveredCubbyIndex: hovered,
        });
      };

      const handleUp = (up: PointerEvent) => {
        window.removeEventListener('pointermove', handleMove);
        window.removeEventListener('pointerup', handleUp);
        window.removeEventListener('pointercancel', handleUp);

        const curr = dragRef.current;
        setDrag(null);
        if (!curr) return;

        if (curr.hasMoved) {
          const hit = findHitCubby(up.clientX, up.clientY);
          if (hit !== null) {
            moveItemToCubby(curr.source, hit);
          } else {
            // Snap back gently
            setSelected(null);
          }
          return;
        }

        // Tap behavior: toggle or execute move if something else was already selected!
        const prevSel = selectedRef.current;
        if (!prevSel) {
          sfx.pick();
          setSelected(curr.source);
          return;
        }
        if (prevSel.uid === curr.source.uid) {
          setSelected(null);
          return;
        }
        if (
          curr.source.kind === 'shelf' &&
          curr.source.cubbyIndex !== undefined &&
          prevSel.cubbyIndex !== curr.source.cubbyIndex
        ) {
          moveItemToCubby(prevSel, curr.source.cubbyIndex);
          return;
        }
        // Tapped a different item on the conveyor -> switch selection
        sfx.pick();
        setSelected(curr.source);
      };

      window.addEventListener('pointermove', handleMove, { passive: true });
      window.addEventListener('pointerup', handleUp);
      window.addEventListener('pointercancel', handleUp);
    },
    [findHitCubby, moveItemToCubby]
  );

  // Tapping an empty spot inside a cubby when an item is already selected
  const handleCubbyClick = useCallback(
    (cubbyIndex: number) => {
      if (phaseRef.current !== 'PLAYING') return;
      const sel = selectedRef.current;
      if (!sel) return;
      moveItemToCubby(sel, cubbyIndex);
    },
    [moveItemToCubby]
  );

  const comboPct = Math.min(100, (comboRemainingMs / COMBO_WINDOW_MS) * 100);
  const overflowPct = Math.min(100, (overflowElapsedMs / OVERFLOW_GRACE_MS) * 100);
  const isLowTime = timeLeft <= 15 && phase === 'PLAYING';
  const stageRectForDrag = stageRef.current?.getBoundingClientRect();

  // Compute wanted SKUs for subtle golden cue dots on matching items? Kept super clean & understated!
  const wantedSkus = new Set<SkuId>();
  for (const c of customers) {
    if (c.mood !== 'waiting') continue;
    for (const o of c.orders) {
      if (o.fulfilled < o.needed) wantedSkus.add(o.sku);
    }
  }

  return (
    <div className="w-full h-[100dvh] flex items-center justify-center bg-[#EED5A3] overflow-hidden relative">
      {/* Subtle warm tabletop pattern for desktop framing */}
      <div
        className="hidden sm:block absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(rgba(138,81,38,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Desktop outer stage brand crest */}
      <div className="hidden lg:flex flex-col items-center gap-2 absolute left-8 top-8 pointer-events-none select-none">
        <div className="bg-white border-[3px] border-[#5C3419] rounded-2xl px-4 py-2 shadow-[0_6px_0_rgba(71,42,21,0.35)] -rotate-2">
          <BrandLogo className="h-16 w-auto" />
        </div>
        <span className="text-xs font-extrabold text-[#5C3419] bg-[#FFF8E7]/90 border-2 border-[#5C3419] rounded-lg px-2.5 py-0.5">
          Warung Kelontong Edition
        </span>
      </div>

      {/* Main Mobile-First Warung Cabinet */}
      <main
        ref={stageRef}
        className={`relative w-full max-w-[460px] h-[100dvh] sm:h-[min(100dvh,880px)] sm:rounded-[26px] sm:border-[4px] sm:border-[#5C3419] sm:shadow-[0_14px_38px_rgba(71,42,21,0.38)] flex flex-col overflow-hidden bg-[#F5E5C5] ${
          boardShaking ? 'animate-subtle-shake' : ''
        }`}
      >
        {/* === 1. TOP AWNING & HUD BAR === */}
        <header className="warung-awning safe-top px-2.5 pb-2 pt-1.5 border-b-[3px] border-[#5C3419] shadow-[0_3px_0_rgba(71,42,21,0.25)] shrink-0 z-20">
          <div className="flex items-center justify-between gap-1.5">
            {/* Score badge */}
            <div className="bg-[#FFF8E7] border-2 border-[#5C3419] rounded-xl px-2 py-1 shadow-[0_2px_0_#5C3419] min-w-[74px] leading-tight">
              <div className="text-[10px] font-bold text-[#7A5130] tracking-tight">
                SKOR
              </div>
              <div className="text-[15px] font-extrabold tabular-nums text-[#472A15]">
                {score.toLocaleString('id-ID')}
              </div>
            </div>

            {/* Combo Meter */}
            <div className="flex-1 flex flex-col items-center px-1 min-w-0">
              <div className="w-full h-3.5 rounded-full bg-[#6D4325] border-2 border-[#472A15] p-[1.5px] overflow-hidden shadow-inner">
                <div
                  className="h-full rounded-full transition-[width] duration-75"
                  style={{
                    width: `${combo > 0 ? comboPct : 0}%`,
                    background:
                      combo >= 3
                        ? 'linear-gradient(90deg, #F59F00, #FFE066)'
                        : 'linear-gradient(90deg, #E6A117, #FBD359)',
                  }}
                />
              </div>
              <span
                className="text-[11px] font-extrabold tracking-tight mt-0.5 whitespace-nowrap leading-none"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: combo >= 2 ? '#FFF3A1' : '#FFF8E7',
                  textShadow: '0 1.5px 0 #472A15, 0 -1px 0 #472A15, 1px 0 0 #472A15, -1px 0 0 #472A15',
                }}
              >
                {combo >= 2 ? `COMBO x${combo}!` : `SHIFT ${levelConfig.level} · ${boxesSold}/${levelConfig.targetBoxes}`}
              </span>
            </div>

            {/* Timer */}
            <div
              className={`bg-[#FFF8E7] border-2 rounded-xl px-2 py-1 shadow-[0_2px_0_#5C3419] flex items-center gap-1 shrink-0 ${
                isLowTime
                  ? 'border-[#C92A2A] text-[#C92A2A] animate-conveyor-warn'
                  : 'border-[#5C3419] text-[#472A15]'
              }`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[14px] font-extrabold tabular-nums">
                {formatTimer(timeLeft)}
              </span>
            </div>

            {/* Compact Help, Mute & Pause */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={openInstructions}
                aria-label="Petunjuk permainan"
                className="w-8 h-8 rounded-lg bg-[#FFF8E7] border-2 border-[#5C3419] shadow-[0_2px_0_#5C3419] flex items-center justify-center text-[#5C3419] active:translate-y-0.5 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
                className="w-8 h-8 rounded-lg bg-[#FFF8E7] border-2 border-[#5C3419] shadow-[0_2px_0_#5C3419] flex items-center justify-center text-[#5C3419] active:translate-y-0.5 cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (phase === 'PLAYING') {
                    unlockAudio();
                    sfx.button();
                    setDrag(null);
                    setPhase('PAUSED');
                  }
                }}
                aria-label="Jeda game"
                className="w-8 h-8 rounded-lg bg-[#FFF8E7] border-2 border-[#5C3419] shadow-[0_2px_0_#5C3419] flex items-center justify-center text-[#5C3419] active:translate-y-0.5 cursor-pointer"
              >
                <Pause className="w-4 h-4 fill-current" />
              </button>
            </div>
          </div>
        </header>

        {/* === 2. CUSTOMER ROW (BEHIND COUNTER) === */}
        <section
          aria-label="Pesanan pelanggan"
          className="relative h-[108px] sm:h-[118px] shrink-0 overflow-hidden"
        >
          <WarungBackdrop />

          {/* Customers + Speech Bubbles */}
          <div className="relative z-10 h-full flex items-end justify-center gap-3 px-10 pb-0">
            {customers.map((cust) => (
              <div
                key={cust.id}
                className={`flex items-end gap-0.5 animate-customer-enter ${
                  cust.mood === 'happy' ? '-translate-y-1 transition-transform' : ''
                }`}
              >
                <div className="w-[56px] h-[64px] sm:w-[62px] sm:h-[70px] shrink-0 -mb-0.5">
                  <CustomerArtwork
                    archetype={cust.archetype}
                    mood={cust.mood}
                    className="w-full h-full"
                  />
                </div>

                {/* Speech Bubble */}
                <div className="relative mb-6 bg-[#FFFDF8] border-2 border-[#472A15] rounded-xl px-1.5 py-1 shadow-[0_2px_0_rgba(71,42,21,0.22)] flex items-center gap-1">
                  {/* Speech tail pointing left to customer */}
                  <span
                    className="absolute -left-[6px] bottom-2.5 w-2.5 h-2.5 bg-[#FFFDF8] border-l-2 border-b-2 border-[#472A15] rotate-45"
                    aria-hidden="true"
                  />
                  {cust.orders.map((ord, idx) => {
                    const done = ord.fulfilled >= ord.needed;
                    return (
                      <div
                        key={`${cust.id}-${ord.sku}-${idx}`}
                        className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center"
                        title={SKU_CATALOG[ord.sku].label}
                      >
                        <ItemArtwork
                          sku={ord.sku}
                          className={`w-full h-full ${done ? 'opacity-35' : ''}`}
                        />
                        {done && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="w-5 h-5 rounded-full bg-[#2F9E44] border-2 border-[#FFFDF8] flex items-center justify-center text-white">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Warm Wooden Countertop edge separating customers & shelves */}
          <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-b from-[#D79F69] via-[#B47743] to-[#7D4A24] border-t-2 border-b-2 border-[#472A15] z-20" />
        </section>

        {/* === 3. MAIN WOODEN SHELF GRID (3x4) === */}
        <section
          aria-label="Rak utama warung"
          className="flex-1 min-h-0 px-2.5 py-1.5 flex flex-col justify-center bg-[#6A3C1E]"
        >
          <div className="warung-wood-frame w-full h-full max-h-[540px] rounded-lg border-[3px] border-[#472A15] p-2 grid grid-cols-3 grid-rows-4 gap-2 shadow-[inset_0_2px_0_rgba(255,220,170,0.28)]">
            {cubbies.map((cubby) => {
              const isDropHover = drag?.hoveredCubbyIndex === cubby.index;
              const isFull = cubby.items.length >= CUBBY_CAPACITY;
              const hasActiveSelection = Boolean(selected);
              const isSelSourceCubby =
                selected?.kind === 'shelf' && selected.cubbyIndex === cubby.index;

              if (cubby.isPackingBay) {
                return (
                  <div
                    key={cubby.index}
                    ref={(el) => {
                      cubbyRefs.current[cubby.index] = el;
                    }}
                    className="warung-cubby rounded-[5px] border-2 border-[#472A15] relative overflow-hidden flex flex-col"
                  >
                    <PackingBox
                      boxesSold={boxesSold}
                      targetBoxes={levelConfig.targetBoxes}
                      isPulsing={boxPulsing}
                    />
                    <div className="warung-cubby-floor h-2 w-full border-t border-[#5C3419]/60 shrink-0" />
                  </div>
                );
              }

              return (
                <div
                  key={cubby.index}
                  ref={(el) => {
                    cubbyRefs.current[cubby.index] = el;
                  }}
                  onClick={() => handleCubbyClick(cubby.index)}
                  className={`warung-cubby rounded-[5px] border-2 relative overflow-hidden flex flex-col transition-transform duration-100 ${
                    cubby.isPacking
                      ? 'border-[#FFE066] shadow-[0_0_16px_rgba(255,214,64,0.85)]'
                      : isDropHover
                      ? 'border-[#FFE066] scale-[1.03] shadow-[0_0_10px_rgba(255,224,102,0.75)]'
                      : hasActiveSelection && !isSelSourceCubby && !isFull
                      ? 'border-[#F8D477] cursor-pointer'
                      : 'border-[#472A15]'
                  }`}
                >
                  {/* Golden pack flash overlay */}
                  {cubby.isPacking && (
                    <div
                      className="absolute inset-0 pointer-events-none z-10"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(255,244,163,0.68) 0%, rgba(245,183,39,0.22) 65%, transparent 100%)',
                      }}
                    />
                  )}

                  {/* Up to 3 chunky items side by side inside the cubby */}
                  <div
                    className={`flex-1 min-h-0 flex items-end justify-center px-0.5 pt-0.5 pb-0 relative z-10 ${
                      cubby.items.length === 3
                        ? '-space-x-3'
                        : cubby.items.length === 2
                        ? '-space-x-1'
                        : ''
                    }`}
                  >
                    {cubby.items.map((item, idx) => {
                      const isDraggingThis =
                        drag?.hasMoved && drag.source.uid === item.uid;
                      const isSelectedThis = selected?.uid === item.uid;
                      const isWanted = wantedSkus.has(item.sku);
                      const count = cubby.items.length;
                      const sizeClasses =
                        count === 1
                          ? 'w-[74%] h-[96%]'
                          : count === 2
                          ? 'w-[50%] h-[94%]'
                          : 'w-[42%] h-[92%]';

                      return (
                        <button
                          key={item.uid}
                          type="button"
                          onPointerDown={(e) =>
                            beginItemPointer(e, {
                              kind: 'shelf',
                              uid: item.uid,
                              sku: item.sku,
                              cubbyIndex: cubby.index,
                            })
                          }
                          aria-label={SKU_CATALOG[item.sku].label}
                          style={{
                            touchAction: 'none',
                            zIndex: isSelectedThis ? 30 : idx + 1,
                          }}
                          className={`relative shrink-0 ${sizeClasses} flex items-end justify-center select-none transition-transform duration-100 cursor-grab active:cursor-grabbing ${
                            cubby.isPacking
                              ? 'animate-kemas-pulse'
                              : isDraggingThis
                              ? 'opacity-25 scale-90'
                              : isSelectedThis
                              ? '-translate-y-1.5 scale-110 drop-shadow-[0_4px_4px_rgba(255,224,102,0.9)]'
                              : 'hover:-translate-y-0.5 animate-item-pop'
                          }`}
                        >
                          <ItemArtwork sku={item.sku} className="w-full h-full" />
                          {/* Subtle warm indicator dot when item is requested by customer */}
                          {isWanted && !cubby.isPacking && (
                            <span
                              className="w-2 h-2 rounded-full bg-[#FFE066] border border-[#472A15] absolute top-0.5 right-0.5 pointer-events-none"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Wooden shelf plank lip */}
                  <div className="warung-cubby-floor h-2 w-full border-t border-[#5C3419]/65 shrink-0" />
                </div>
              );
            })}
          </div>
        </section>

        {/* === 4. BOTTOM CONVEYOR BELT ("ANTREAN BARANG") === */}
        <section
          aria-label="Antrean barang conveyor"
          className="safe-bottom bg-[#6D4325] border-t-[3px] border-[#472A15] px-2.5 pt-1.5 pb-2 shrink-0 relative z-20"
        >
          {/* Header strip: Label + Brand sticker + Overflow warning + Shuffle button */}
          <div className="flex items-center justify-between mb-1 gap-1.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="inline-flex bg-white border-2 border-[#472A15] rounded-md px-1 py-0.5 shrink-0">
                <BrandLogo className="h-4 w-auto" />
              </span>
              <div className="bg-[#FFF8E7] border-2 border-[#472A15] rounded-md px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-[#472A15] whitespace-nowrap">
                ANTREAN ({conveyor.length}/{CONVEYOR_MAX})
              </div>
            </div>

            {overflowElapsedMs > 0 && (
              <div className="flex-1 h-2.5 rounded-full bg-[#472A15] border border-[#FFF8E7]/40 overflow-hidden">
                <div
                  className="h-full bg-[#E03E36] animate-conveyor-warn transition-[width] duration-75"
                  style={{ width: `${overflowPct}%` }}
                />
              </div>
            )}

            <button
              type="button"
              onClick={handleShuffle}
              disabled={shufflesLeft <= 0 || phase !== 'PLAYING'}
              className={`h-7 px-2 rounded-lg border-2 font-bold text-[11px] flex items-center gap-1 whitespace-nowrap shrink-0 transition-transform cursor-pointer ${
                shufflesLeft > 0
                  ? 'bg-[#F5B727] hover:bg-[#E7A818] border-[#472A15] text-[#472A15] shadow-[0_2px_0_#472A15] active:translate-y-0.5'
                  : 'bg-[#A68B6B] border-[#5C3419] text-[#EFE3CE] opacity-70 cursor-not-allowed'
              }`}
              aria-label={`Acak rak darurat (${shufflesLeft} tersisa)`}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span className="tabular-nums">Acak ({shufflesLeft})</span>
            </button>
          </div>

          {/* Dark rubber conveyor belt */}
          <div
            className={`conveyor-belt ${
              phase !== 'PLAYING' ? 'conveyor-belt-paused' : ''
            } rounded-lg border-2 border-[#2B2D30] shadow-[inset_0_3px_6px_rgba(0,0,0,0.45)] h-[78px] sm:h-[84px] grid grid-cols-5 gap-1.5 px-1.5 items-center relative overflow-hidden`}
          >
            {Array.from({ length: CONVEYOR_MAX }).map((_, slotIdx) => {
              const item = conveyor[slotIdx];
              const isDraggingThis =
                item && drag?.hasMoved && drag.source.uid === item.uid;
              const isSelectedThis = item && selected?.uid === item.uid;
              const isWanted = item && wantedSkus.has(item.sku);

              return (
                <div
                  key={item ? item.uid : `empty-${slotIdx}`}
                  className="h-[68px] sm:h-[72px] rounded-md bg-black/22 border border-white/10 flex items-center justify-center relative"
                >
                  {item && (
                    <button
                      type="button"
                      onPointerDown={(e) =>
                        beginItemPointer(e, {
                          kind: 'conveyor',
                          uid: item.uid,
                          sku: item.sku,
                        })
                      }
                      aria-label={`Ambil ${SKU_CATALOG[item.sku].label}`}
                      style={{ touchAction: 'none' }}
                      className={`w-full h-full p-0.5 flex items-center justify-center select-none transition-transform duration-100 cursor-grab active:cursor-grabbing ${
                        isDraggingThis
                          ? 'opacity-25 scale-90'
                          : isSelectedThis
                          ? '-translate-y-1.5 scale-110 drop-shadow-[0_4px_5px_rgba(255,224,102,0.95)]'
                          : 'hover:-translate-y-0.5 animate-item-pop'
                      }`}
                    >
                      <ItemArtwork sku={item.sku} className="w-full h-full" />
                      {isWanted && (
                        <span
                          className="w-2 h-2 rounded-full bg-[#FFE066] border border-[#472A15] absolute top-0.5 right-0.5 pointer-events-none"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* === FLYING PACK ANIMATIONS === */}
        {flyingItems.map((fi) => (
          <FlyingItemSprite key={fi.id} item={fi} />
        ))}

        {/* === FLOATING FEEDBACK TEXT === */}
        {floaters.map((flt) => (
          <div
            key={flt.id}
            style={{ left: `${flt.xPercent}%`, top: `${flt.yPercent}%` }}
            className="absolute z-40 pointer-events-none animate-float-up text-center leading-tight whitespace-nowrap"
          >
            <div
              className="text-lg font-extrabold tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                color: flt.color,
                textShadow:
                  '0 2px 0 #472A15, 0 -1.5px 0 #472A15, 1.5px 0 0 #472A15, -1.5px 0 0 #472A15',
              }}
            >
              {flt.text}
            </div>
            {flt.subtext && (
              <div
                className="text-sm font-extrabold tabular-nums text-[#FFFDF5]"
                style={{
                  fontFamily: 'var(--font-display)',
                  textShadow: '0 1.5px 0 #472A15, 1px 0 0 #472A15, -1px 0 0 #472A15',
                }}
              >
                {flt.subtext}
              </div>
            )}
          </div>
        ))}

        {/* === DRAG GHOST === */}
        {drag?.hasMoved && stageRectForDrag && (
          <div
            className="fixed z-50 pointer-events-none w-[76px] h-[76px] -translate-x-1/2 -translate-y-1/2 scale-110 drop-shadow-[0_10px_8px_rgba(71,42,21,0.45)]"
            style={{
              left: `${drag.x}px`,
              top: `${drag.y - 16}px`,
            }}
          >
            <ItemArtwork sku={drag.source.sku} className="w-full h-full" />
          </div>
        )}

        {/* === GAME SHELL OVERLAYS === */}
        {phase === 'TITLE' && (
          <TitleOverlay
            selectedLevel={selectedLevelNum}
            onSelectLevel={(lvl) => {
              unlockAudio();
              sfx.button();
              setSelectedLevelNum(lvl);
            }}
            onStart={() => startLevel(selectedLevelNum)}
            onShowInstructions={openInstructions}
            progress={progress}
            muted={muted}
            onToggleMute={toggleMute}
          />
        )}

        {phase === 'PAUSED' && !showInstructions && (
          <PauseModal
            level={levelConfig}
            onResume={() => {
              unlockAudio();
              sfx.button();
              lastTickRef.current = performance.now();
              setPhase('PLAYING');
            }}
            onShowInstructions={openInstructions}
            onRestart={() => startLevel(levelConfig.level)}
            onMenu={() => {
              unlockAudio();
              sfx.button();
              setPhase('TITLE');
            }}
          />
        )}

        {showInstructions && <InstructionsModal onClose={closeInstructions} />}

        {showSplash && (
          <SplashScreen
            onDone={() => {
              unlockAudio();
              setShowSplash(false);
            }}
          />
        )}

        {phase === 'LEVEL_CLEAR' && (
          <LevelClearModal
            level={levelConfig}
            score={score}
            bestScore={Math.max(progress.bestScore, score)}
            boxesSold={boxesSold}
            maxCombo={maxCombo}
            customersServed={customersServed}
            hasNextLevel={levelConfig.level < LEVELS.length}
            onNext={() => startLevel(levelConfig.level + 1)}
            onRestart={() => startLevel(levelConfig.level)}
            onMenu={() => {
              unlockAudio();
              sfx.button();
              setPhase('TITLE');
            }}
          />
        )}

        {phase === 'GAME_OVER' && (
          <GameOverModal
            reason={gameOverReason}
            score={score}
            boxesSold={boxesSold}
            targetBoxes={levelConfig.targetBoxes}
            canRevive={!reviveUsed}
            onRevive={handleRevive}
            onRestart={() => startLevel(levelConfig.level)}
            onMenu={() => {
              unlockAudio();
              sfx.button();
              setPhase('TITLE');
            }}
          />
        )}
      </main>
    </div>
  );
}

/**
 * Smooth compositor-only flying sprite that arcs from a matched cubby
 * right into the corrugated cardboard packing box.
 */
const FlyingItemSprite: React.FC<{ item: FlyingItem }> = ({ item }) => {
  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setLaunched(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="absolute z-30 pointer-events-none w-12 h-12 -ml-6 -mt-6"
      style={{
        left: `${item.startX}px`,
        top: `${item.startY}px`,
        transform: launched
          ? `translate(${item.targetX - item.startX}px, ${item.targetY - item.startY}px) scale(0.45) rotate(12deg)`
          : 'translate(0px, 0px) scale(1.05)',
        opacity: launched ? 0.15 : 1,
        transition: `transform 310ms cubic-bezier(0.32, 0, 0.25, 1) ${item.delayMs}ms, opacity 310ms ease-in ${item.delayMs}ms`,
      }}
    >
      <ItemArtwork sku={item.sku} className="w-full h-full" />
    </div>
  );
};
