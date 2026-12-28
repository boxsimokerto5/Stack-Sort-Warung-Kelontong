// Procedural Web Audio API sound effects + safe mobile haptic wrapper.
// Unlocks cleanly on first user gesture to respect browser / Capacitor autoplay policies.

let audioCtx: AudioContext | null = null;
let mutedState = false;

function ensureCtx(): AudioContext | null {
  if (mutedState) return null;
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtor) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Ignore autoplay resume rejections before user gesture
    });
  }
  return audioCtx;
}

export function setMuted(muted: boolean): void {
  mutedState = muted;
}

export function isMuted(): boolean {
  return mutedState;
}

export function unlockAudio(): void {
  ensureCtx();
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  slideToFreq?: number,
  delay = 0
): void {
  const ctx = ensureCtx();
  if (!ctx) return;

  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideToFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, slideToFreq),
      start + duration
    );
  }
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(gainPeak, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function vibrate(pattern: number | number[]): void {
  if (mutedState) return;
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore unsupported vibration environments
  }
}

export const sfx = {
  pick(): void {
    playTone(520, 0.075, 'triangle', 0.07, 680);
    vibrate(8);
  },
  drop(): void {
    playTone(260, 0.085, 'sine', 0.09, 170);
    playTone(420, 0.055, 'triangle', 0.035, 340, 0.015);
    vibrate(12);
  },
  swap(): void {
    playTone(360, 0.07, 'triangle', 0.06, 480);
    playTone(480, 0.07, 'triangle', 0.05, 360, 0.06);
    vibrate(14);
  },
  invalid(): void {
    playTone(185, 0.13, 'sawtooth', 0.04, 130);
    vibrate([15, 25, 15]);
  },
  pack(combo: number): void {
    // Bright marimba-like wooden chime scaled by combo
    const semitoneShift = Math.min(combo - 1, 5) * 1.5;
    const mul = Math.pow(2, semitoneShift / 12);
    playTone(523.25 * mul, 0.14, 'triangle', 0.11, 523.25 * mul, 0);
    playTone(659.25 * mul, 0.14, 'triangle', 0.1, 659.25 * mul, 0.055);
    playTone(783.99 * mul, 0.22, 'sine', 0.12, 820 * mul, 0.11);
    playTone(1046.5 * mul, 0.26, 'sine', 0.07, 1046.5 * mul, 0.16);
    vibrate([18, 20, 28]);
  },
  customerHappy(): void {
    playTone(659.25, 0.12, 'sine', 0.09, 659.25, 0);
    playTone(880, 0.15, 'sine', 0.09, 880, 0.08);
    playTone(1174.66, 0.25, 'triangle', 0.09, 1174.66, 0.16);
  },
  shuffle(): void {
    playTone(300, 0.06, 'triangle', 0.07, 450, 0);
    playTone(380, 0.06, 'triangle', 0.07, 560, 0.05);
    playTone(460, 0.08, 'triangle', 0.07, 660, 0.1);
    vibrate([10, 15, 10]);
  },
  tick(): void {
    playTone(860, 0.04, 'square', 0.025, 620);
  },
  levelClear(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.28, 'triangle', 0.1, n, idx * 0.085);
    });
    vibrate([30, 35, 30, 35, 60]);
  },
  gameOver(): void {
    playTone(392, 0.2, 'triangle', 0.09, 340, 0);
    playTone(329.63, 0.2, 'triangle', 0.09, 280, 0.16);
    playTone(261.63, 0.38, 'triangle', 0.1, 210, 0.34);
    vibrate([40, 50, 60]);
  },
  button(): void {
    playTone(620, 0.05, 'sine', 0.05, 760);
  },
};
