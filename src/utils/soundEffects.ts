import {DeskStateId, ScenePhaseId} from '../data/deskStates';

let sharedAudioCtx: AudioContext | null = null;

// Continuous ambient soundscape state
let rainSource: AudioBufferSourceNode | null = null;
let rainLfo: OscillatorNode | null = null;
let rainMasterGain: GainNode | null = null;
let typingTimerId: number | null = null;
let birdTimerId: number | null = null;
let isAmbientRunning = false;
let isTypingActive = false;
let currentScenePhase: ScenePhaseId = 'rainyNight';
let appliedScenePhase: ScenePhaseId | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

function createPinkNoiseBuffer(ctx: AudioContext, durationSeconds = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const output = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.14;
    b6 = white * 0.115926;

    const edgeSamples = Math.floor(sampleRate * 0.08);
    let envelope = 1;
    if (i < edgeSamples) {
      envelope = i / edgeSamples;
    } else if (i > length - edgeSamples) {
      envelope = (length - i) / edgeSamples;
    }
    output[i] = pink * envelope;
  }

  return buffer;
}

function playLowMechanicalKeystroke(ctx: AudioContext): void {
  const now = ctx.currentTime;

  // Warm, creamy mechanical keycap "thock" body
  const thockOsc = ctx.createOscillator();
  const thockFilter = ctx.createBiquadFilter();
  const thockGain = ctx.createGain();

  const baseFreq = 140 + Math.random() * 28;
  thockOsc.type = 'triangle';
  thockOsc.frequency.setValueAtTime(baseFreq, now);
  thockOsc.frequency.exponentialRampToValueAtTime(68, now + 0.048);

  thockFilter.type = 'lowpass';
  thockFilter.frequency.setValueAtTime(320 + Math.random() * 65, now);

  const thockPeak = 0.022 + Math.random() * 0.007;
  thockGain.gain.setValueAtTime(0.0001, now);
  thockGain.gain.linearRampToValueAtTime(thockPeak, now + 0.005);
  thockGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

  thockOsc.connect(thockFilter);
  thockFilter.connect(thockGain);
  thockGain.connect(ctx.destination);

  thockOsc.start(now);
  thockOsc.stop(now + 0.062);

  // Rounded, gentle switch tactile brush (warm, never sharp or tinny)
  const tapFrames = Math.floor(ctx.sampleRate * 0.014);
  const tapBuffer = ctx.createBuffer(1, tapFrames, ctx.sampleRate);
  const tapData = tapBuffer.getChannelData(0);
  for (let i = 0; i < tapFrames; i++) {
    tapData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / tapFrames, 2.4);
  }

  const tapSource = ctx.createBufferSource();
  tapSource.buffer = tapBuffer;

  const tapFilter = ctx.createBiquadFilter();
  tapFilter.type = 'bandpass';
  tapFilter.frequency.setValueAtTime(560 + Math.random() * 140, now);
  tapFilter.Q.setValueAtTime(1.2, now);

  const tapGain = ctx.createGain();
  tapGain.gain.setValueAtTime(0.0001, now);
  tapGain.gain.linearRampToValueAtTime(0.0085 + Math.random() * 0.003, now + 0.002);
  tapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

  tapSource.connect(tapFilter);
  tapFilter.connect(tapGain);
  tapGain.connect(ctx.destination);

  tapSource.start(now);
}

function playLowDawnBirdChirp(ctx: AudioContext): void {
  const now = ctx.currentTime;
  const noteCount = Math.random() > 0.45 ? 2 : 3;

  for (let n = 0; n < noteCount; n++) {
    const startOffset = n * (0.12 + Math.random() * 0.06);
    const t0 = now + startOffset;
    const dur = 0.075 + Math.random() * 0.045;
    const basePitch = 2050 + Math.random() * 820;
    const endPitch = basePitch * (Math.random() > 0.5 ? 1.22 : 0.84);

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(basePitch, t0);
    osc.frequency.exponentialRampToValueAtTime(endPitch, t0 + dur);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(basePitch, t0);
    filter.Q.setValueAtTime(2.2, t0);

    // Very soft distant outside birdsong (never intrusive)
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.013 + Math.random() * 0.006, t0 + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }
}

function scheduleNextBirdChirp(): void {
  if (!isAmbientRunning) {
    birdTimerId = null;
    return;
  }

  if (currentScenePhase === 'dawn') {
    const ctx = getAudioContext();
    if (ctx) {
      playLowDawnBirdChirp(ctx);
    }
  }

  const nextDelay =
    currentScenePhase === 'dawn' ? 2400 + Math.random() * 3400 : 2800;
  birdTimerId = window.setTimeout(scheduleNextBirdChirp, nextDelay);
}

function scheduleNextKeystroke(): void {
  if (!isAmbientRunning || !isTypingActive) {
    typingTimerId = null;
    return;
  }

  const ctx = getAudioContext();
  if (ctx) {
    playLowMechanicalKeystroke(ctx);
  }

  const isMicroPause = Math.random() < 0.16;
  const delayMs = isMicroPause
    ? 380 + Math.random() * 280
    : 165 + Math.random() * 145;

  typingTimerId = window.setTimeout(scheduleNextKeystroke, delayMs);
}

export function startAmbientSoundscape(
  typing: boolean,
  initialPhase: ScenePhaseId = currentScenePhase
): void {
  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }

  currentScenePhase = initialPhase;
  isTypingActive = typing;

  if (!isAmbientRunning) {
    isAmbientRunning = true;
    appliedScenePhase = initialPhase;

    const beginPlayback = () => {
      if (!isAmbientRunning || rainSource) {
        return;
      }
      const now = ctx.currentTime;
      const noiseBuffer = createPinkNoiseBuffer(ctx, 4);

      // Gentle low window rain drizzle; initialize gain directly at near-zero before connecting
      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(980, now);

      const targetGain = currentScenePhase === 'rainyNight' ? 0.0075 : 0.001;
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.linearRampToValueAtTime(targetGain, now + 1.2);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.14, now);
      lfoGain.gain.value = 0.0004;

      lfo.connect(lfoGain);
      lfoGain.connect(masterGain.gain);

      source.connect(lowpass);
      lowpass.connect(masterGain);
      masterGain.connect(ctx.destination);

      source.start(now);
      lfo.start(now);

      rainSource = source;
      rainLfo = lfo;
      rainMasterGain = masterGain;

      birdTimerId = window.setTimeout(scheduleNextBirdChirp, 1400);
    };

    if (ctx.state === 'suspended') {
      void ctx.resume().then(beginPlayback).catch(() => {});
    } else {
      beginPlayback();
    }
  }

  if (typing && typingTimerId === null) {
    typingTimerId = window.setTimeout(scheduleNextKeystroke, 220);
  }
}

export function updateSceneAudioPhase(phase: ScenePhaseId): void {
  currentScenePhase = phase;
  if (!isAmbientRunning || !rainMasterGain || !sharedAudioCtx) {
    return;
  }
  if (appliedScenePhase === phase) {
    return;
  }
  appliedScenePhase = phase;

  const now = sharedAudioCtx.currentTime;
  const target = phase === 'rainyNight' ? 0.0075 : 0.001;
  try {
    const safeCurrent = Math.max(0.0001, Math.min(0.0085, rainMasterGain.gain.value));
    rainMasterGain.gain.cancelScheduledValues(now);
    rainMasterGain.gain.setValueAtTime(safeCurrent, now);
    // Slow 3.6s swell/fade matching the visual weather crossfade
    rainMasterGain.gain.linearRampToValueAtTime(target, now + 3.6);
  } catch {
    // Ignore audio node cleanup edge cases
  }
}

export function setTypingAudioActive(typing: boolean): void {
  isTypingActive = typing;
  if (!isAmbientRunning) {
    return;
  }
  if (typing && typingTimerId === null) {
    typingTimerId = window.setTimeout(scheduleNextKeystroke, 140);
  } else if (!typing && typingTimerId !== null) {
    window.clearTimeout(typingTimerId);
    typingTimerId = null;
  }
}

export function stopAmbientSoundscape(): void {
  isAmbientRunning = false;
  isTypingActive = false;
  appliedScenePhase = null;

  if (typingTimerId !== null) {
    window.clearTimeout(typingTimerId);
    typingTimerId = null;
  }
  if (birdTimerId !== null) {
    window.clearTimeout(birdTimerId);
    birdTimerId = null;
  }

  const ctx = sharedAudioCtx;
  if (ctx && rainMasterGain) {
    const now = ctx.currentTime;
    try {
      rainMasterGain.gain.cancelScheduledValues(now);
      rainMasterGain.gain.setValueAtTime(rainMasterGain.gain.value, now);
      rainMasterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    } catch {
      // Ignore audio node cleanup edge cases
    }
  }

  const src = rainSource;
  const lfo = rainLfo;
  rainSource = null;
  rainLfo = null;
  rainMasterGain = null;

  window.setTimeout(() => {
    try {
      src?.stop();
      src?.disconnect();
      lfo?.stop();
      lfo?.disconnect();
    } catch {
      // Already stopped
    }
  }, 220);
}

function playSoftTone(
  ctx: AudioContext,
  freqStart: number,
  freqEnd: number,
  duration: number,
  type: OscillatorType,
  peakGain: number,
  delaySeconds = 0
): void {
  const now = ctx.currentTime + delaySeconds;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2400, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playFilteredNoise(
  ctx: AudioContext,
  duration: number,
  centerFreq: number,
  peakGain: number
): void {
  const sampleRate = ctx.sampleRate;
  const frameCount = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(1, frameCount, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frameCount; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / frameCount);
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(centerFreq, ctx.currentTime);
  filter.Q.setValueAtTime(2.2, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(peakGain, ctx.currentTime + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  source.start();
}

export function playDeskSound(state: DeskStateId): void {
  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }

  switch (state) {
    case 'default':
      playLowMechanicalKeystroke(ctx);
      break;
    case 'coffee':
      playSoftTone(ctx, 987.77, 1046.5, 0.11, 'sine', 0.12);
      playSoftTone(ctx, 1480, 1396.91, 0.16, 'sine', 0.08, 0.06);
      break;
    case 'notebook':
      playFilteredNoise(ctx, 0.14, 1400, 0.13);
      playSoftTone(ctx, 520, 440, 0.09, 'triangle', 0.08, 0.025);
      break;
    case 'lamp':
      playSoftTone(ctx, 420, 190, 0.055, 'square', 0.07);
      playSoftTone(ctx, 523.25, 659.25, 0.16, 'sine', 0.1, 0.04);
      break;
    case 'phone':
      playSoftTone(ctx, 659.25, 659.25, 0.11, 'sine', 0.12);
      playSoftTone(ctx, 880, 987.77, 0.16, 'sine', 0.11, 0.08);
      break;
    case 'mouse':
      playSoftTone(ctx, 1180, 420, 0.042, 'triangle', 0.15);
      playSoftTone(ctx, 740, 290, 0.032, 'sine', 0.1, 0.032);
      break;
    case 'chair':
      playFilteredNoise(ctx, 0.18, 540, 0.11);
      playSoftTone(ctx, 349.23, 293.66, 0.24, 'sine', 0.09, 0.03);
      break;
  }
}
