// Procedural Web Audio API sound effects + cozy relaxing Warung background music (BGM)
// + safe mobile haptic wrapper.
// Routed through a DynamicsCompressor limiter so all SFX and BGM sound LOUD, warm, and
// crystal clear on phone speakers without clipping or external MP3 files (Capacitor-ready).

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let compressor: DynamicsCompressorNode | null = null;
let sfxBus: GainNode | null = null;
let bgmBus: GainNode | null = null;
let mutedState = false;
let bgmDucked = false;

// BGM scheduler state
let bgmTimer: number | null = null;
let bgmStep = 0;

// Warm, relaxing Indonesian café/warung vibe in F major / D minor pentatonic (~92 BPM)
const STEP_MS = 325; // eighth-note feel at ~92 BPM

// 4-bar chord pad progression (each bar = 8 steps = 32 steps total)
const CHORD_BARS: number[][] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [196.0, 246.94, 293.66, 349.23], // G7 warm lift -> C
  [130.81, 196.0, 246.94, 293.66], // Cmaj9
];

// Gentle plucked kalimba/marimba melody (Hz or 0 for rest) over 32 steps
const MELODY_PATTERN: number[] = [
  // Bar 1 (Fmaj7)
  523.25, 0, 659.25, 0, 587.33, 523.25, 440.0, 0,
  // Bar 2 (Dm7)
  523.25, 0, 440.0, 0, 392.0, 440.0, 523.25, 0,
  // Bar 3 (G)
  587.33, 0, 659.25, 0, 783.99, 659.25, 587.33, 0,
  // Bar 4 (Cmaj9)
  523.25, 0, 392.0, 440.0, 523.25, 0, 392.0, 0,
];

// Soft warm bass pulse
const BASS_PATTERN: number[] = [
  174.61, 0, 0, 0, 130.81, 0, 0, 0,
  146.83, 0, 0, 0, 110.0, 0, 0, 0,
  196.0, 0, 0, 0, 146.83, 0, 0, 0,
  130.81, 0, 0, 0, 196.0, 0, 0, 0,
];

function ensureAudioGraph(): AudioContext | null {
  if (mutedState) return null;
  if (typeof window === 'undefined') return null;

  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtor) return null;

  if (!audioCtx) {
    audioCtx = new AudioCtor();

    // Soft limiter so loud mobile volume stays clean and distortion-free
    compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-10, audioCtx.currentTime);
    compressor.knee.setValueAtTime(14, audioCtx.currentTime);
    compressor.ratio.setValueAtTime(6, audioCtx.currentTime);
    compressor.attack.setValueAtTime(0.004, audioCtx.currentTime);
    compressor.release.setValueAtTime(0.18, audioCtx.currentTime);

    masterGain = audioCtx.createGain();
    // Loud master output boost for crisp mobile speaker playback
    masterGain.gain.setValueAtTime(1.45, audioCtx.currentTime);

    sfxBus = audioCtx.createGain();
    sfxBus.gain.setValueAtTime(1.35, audioCtx.currentTime);

    bgmBus = audioCtx.createGain();
    bgmBus.gain.setValueAtTime(bgmDucked ? 0.28 : 0.46, audioCtx.currentTime);

    sfxBus.connect(masterGain);
    bgmBus.connect(masterGain);
    masterGain.connect(compressor);
    compressor.connect(audioCtx.destination);
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Ignore autoplay resume rejections before user gesture
    });
  }

  return audioCtx;
}

function playSfxTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.22,
  slideToFreq?: number,
  delay = 0
): void {
  const ctx = ensureAudioGraph();
  if (!ctx || !sfxBus) return;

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
  gain.gain.linearRampToValueAtTime(gainPeak, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(sfxBus);
  osc.start(start);
  osc.stop(start + duration + 0.025);
}

function playBgmChord(freqs: number[], durationSec: number): void {
  const ctx = audioCtx;
  if (!ctx || !bgmBus || mutedState || ctx.state !== 'running') return;
  const now = ctx.currentTime;

  for (const f of freqs) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(bgmBus);
    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }
}

function playKalimbaNote(freq: number, gainPeak = 0.14, durationSec = 0.55): void {
  const ctx = audioCtx;
  if (!ctx || !bgmBus || mutedState || ctx.state !== 'running') return;
  const now = ctx.currentTime;

  // Fundamental + gentle harmonic overtone for cozy wooden marimba/kalimba feel
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();
  const ovGain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  ovGain.gain.setValueAtTime(0.0001, now);
  ovGain.gain.linearRampToValueAtTime(gainPeak * 0.22, now + 0.008);
  ovGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.38);

  osc.connect(gain);
  overtone.connect(ovGain);
  ovGain.connect(gain);
  gain.connect(bgmBus);

  osc.start(now);
  overtone.start(now);
  osc.stop(now + durationSec + 0.03);
  overtone.stop(now + durationSec * 0.45 + 0.03);
}

function playSoftBass(freq: number, durationSec = 0.7): void {
  const ctx = audioCtx;
  if (!ctx || !bgmBus || mutedState || ctx.state !== 'running') return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(bgmBus);
  osc.start(now);
  osc.stop(now + durationSec + 0.04);
}

function tickBgm(): void {
  if (mutedState || !audioCtx || audioCtx.state !== 'running') return;

  const step = bgmStep % 32;
  bgmStep += 1;

  // Bar chord every 8 steps
  if (step % 8 === 0) {
    const chord = CHORD_BARS[Math.floor(step / 8) % CHORD_BARS.length];
    playBgmChord(chord, (STEP_MS * 7.8) / 1000);
  }

  // Soft kalimba melody
  const note = MELODY_PATTERN[step];
  if (note > 0) {
    playKalimbaNote(note, bgmDucked ? 0.1 : 0.16, 0.56);
  }

  // Warm bass pulse
  const bass = BASS_PATTERN[step];
  if (bass > 0) {
    playSoftBass(bass, 0.85);
  }
}

export function startBgm(): void {
  if (mutedState) return;
  const ctx = ensureAudioGraph();
  if (!ctx) return;
  if (bgmTimer !== null) return;

  // Kick off immediately so music feels warm right after the first tap
  tickBgm();
  bgmTimer = window.setInterval(tickBgm, STEP_MS);
}

export function stopBgm(): void {
  if (bgmTimer !== null) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

export function setBgmDucked(ducked: boolean): void {
  bgmDucked = ducked;
  if (audioCtx && bgmBus) {
    bgmBus.gain.setTargetAtTime(ducked ? 0.24 : 0.48, audioCtx.currentTime, 0.15);
  }
}

export function setMuted(muted: boolean): void {
  mutedState = muted;
  if (muted) {
    stopBgm();
    if (audioCtx && masterGain) {
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.04);
    }
  } else {
    ensureAudioGraph();
    if (audioCtx && masterGain) {
      masterGain.gain.setTargetAtTime(1.45, audioCtx.currentTime, 0.05);
    }
    startBgm();
  }
}

export function isMuted(): boolean {
  return mutedState;
}

export function unlockAudio(): void {
  if (mutedState) return;
  ensureAudioGraph();
  startBgm();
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
    playSfxTone(520, 0.09, 'triangle', 0.24, 700);
    vibrate(10);
  },
  drop(): void {
    playSfxTone(270, 0.11, 'sine', 0.3, 175);
    playSfxTone(440, 0.07, 'triangle', 0.14, 340, 0.015);
    vibrate(14);
  },
  swap(): void {
    playSfxTone(380, 0.09, 'triangle', 0.22, 500);
    playSfxTone(500, 0.09, 'triangle', 0.2, 380, 0.06);
    vibrate(16);
  },
  invalid(): void {
    playSfxTone(190, 0.15, 'sawtooth', 0.14, 130);
    vibrate([15, 25, 15]);
  },
  pack(combo: number): void {
    // Loud, joyful wooden marimba chime scaled by combo
    const semitoneShift = Math.min(combo - 1, 5) * 1.5;
    const mul = Math.pow(2, semitoneShift / 12);
    playSfxTone(523.25 * mul, 0.18, 'triangle', 0.32, 523.25 * mul, 0);
    playSfxTone(659.25 * mul, 0.18, 'triangle', 0.3, 659.25 * mul, 0.055);
    playSfxTone(783.99 * mul, 0.26, 'sine', 0.34, 825 * mul, 0.11);
    playSfxTone(1046.5 * mul, 0.32, 'sine', 0.22, 1046.5 * mul, 0.16);
    vibrate([18, 20, 28]);
  },
  customerHappy(): void {
    playSfxTone(659.25, 0.15, 'sine', 0.28, 659.25, 0);
    playSfxTone(880, 0.18, 'sine', 0.28, 880, 0.08);
    playSfxTone(1174.66, 0.3, 'triangle', 0.3, 1174.66, 0.16);
  },
  shuffle(): void {
    playSfxTone(320, 0.08, 'triangle', 0.24, 480, 0);
    playSfxTone(400, 0.08, 'triangle', 0.24, 580, 0.05);
    playSfxTone(480, 0.1, 'triangle', 0.26, 690, 0.1);
    vibrate([10, 15, 10]);
  },
  tick(): void {
    playSfxTone(880, 0.055, 'square', 0.1, 640);
  },
  levelClear(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      playSfxTone(n, 0.34, 'triangle', 0.32, n, idx * 0.085);
    });
    vibrate([30, 35, 30, 35, 60]);
  },
  gameOver(): void {
    playSfxTone(392, 0.24, 'triangle', 0.3, 340, 0);
    playSfxTone(329.63, 0.24, 'triangle', 0.3, 280, 0.16);
    playSfxTone(261.63, 0.44, 'triangle', 0.32, 210, 0.34);
    vibrate([40, 50, 60]);
  },
  button(): void {
    playSfxTone(620, 0.065, 'sine', 0.2, 780);
  },
};
