import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Volume2, VolumeX} from 'lucide-react';
import {
  DEFAULT_CODING_FRAMES,
  DESK_STATES,
  DeskStateId,
  SCENE_BASE_FRAMES,
  SCENE_CYCLE_ORDER,
  ScenePhaseId,
} from '../data/deskStates';
import {useScene} from '../context/SceneContext';
import {usePrefersReducedMotion} from '../hooks/usePrefersReducedMotion';
import {
  playDeskSound,
  setTypingAudioActive,
  startAmbientSoundscape,
  stopAmbientSoundscape,
  updateSceneAudioPhase,
} from '../utils/soundEffects';

const CANVAS_W = 448;
const CANVAS_H = 600;

// Smooth unhurried scene timing (9.5s hold + 4.5s GPU opacity dissolve)
const SCENE_HOLD_MS = 9500;

export function PixelDeskStudio() {
  const reducedMotion = usePrefersReducedMotion();

  const [hoveredState, setHoveredState] = useState<DeskStateId | null>(null);
  const [keyboardFocusedState, setKeyboardFocusedState] = useState<DeskStateId | null>(null);
  const [touchPinnedState, setTouchPinnedState] = useState<DeskStateId | null>(null);

  const [cycleIndex, setCycleIndex] = useState<number>(0);
  const [typingBeat, setTypingBeat] = useState<0 | 1>(0);
  const [phoneBeat, setPhoneBeat] = useState<0 | 1>(0);
  const [mouseClicked, setMouseClicked] = useState<boolean>(false);

  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [interactiveStackReady, setInteractiveStackReady] = useState<boolean>(false);

  const clearNightHandsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dawnHandsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const monitorCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const preloadedImagesRef = useRef<Record<string, HTMLImageElement>>({});
  const lastPointerTypeRef = useRef<string>('mouse');
  const lastSoundStateRef = useRef<DeskStateId>('default');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const fgParallaxRef = useRef<HTMLDivElement | null>(null);
  const parallaxTargetRef = useRef({ x: 0, y: 0 });
  const parallaxCurrentRef = useRef({ x: 0, y: 0 });
  const parallaxRafRef = useRef(0);
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  const activeState: DeskStateId =
    hoveredState ?? keyboardFocusedState ?? touchPinnedState ?? 'default';

  const currentScene: ScenePhaseId = SCENE_CYCLE_ORDER[cycleIndex] ?? 'rainyNight';
  const {setScene} = useScene();

  useEffect(() => {
    setScene(currentScene);
  }, [currentScene, setScene]);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)');
    const update = () => setIsCoarsePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const activeConfig = useMemo(
    () => DESK_STATES.find((s) => s.id === activeState) ?? DESK_STATES[0],
    [activeState]
  );

  const interactiveStates = useMemo(
    () => DESK_STATES.filter((s) => s.interactive && s.hitbox),
    []
  );

  // Prioritize core base coding frames immediately, then stagger interactive hover poses during idle time
  useEffect(() => {
    const coreUrls = [
      SCENE_BASE_FRAMES.rainyNight.typingA,
      SCENE_BASE_FRAMES.rainyNight.typingB,
      SCENE_BASE_FRAMES.clearNight.typingA,
      SCENE_BASE_FRAMES.dawn.typingA,
      SCENE_BASE_FRAMES.dawn.typingB,
    ];

    const retained: Record<string, HTMLImageElement> = {};
    const preloadList = (list: string[]) => {
      list.forEach((url) => {
        if (retained[url]) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
        retained[url] = img;
      });
    };

    preloadList(coreUrls);
    preloadedImagesRef.current = retained;

    const secondaryUrls: string[] = [];
    for (const s of DESK_STATES) {
      if (!coreUrls.includes(s.imagePath)) secondaryUrls.push(s.imagePath);
      if (s.secondaryImagePath && !coreUrls.includes(s.secondaryImagePath)) {
        secondaryUrls.push(s.secondaryImagePath);
      }
      if (!coreUrls.includes(s.dawnImagePath)) secondaryUrls.push(s.dawnImagePath);
      if (s.dawnSecondaryImagePath && !coreUrls.includes(s.dawnSecondaryImagePath)) {
        secondaryUrls.push(s.dawnSecondaryImagePath);
      }
    }

    let timeoutId = 0;
    let idleId = 0;
    const warmSecondary = () => {
      preloadList(secondaryUrls);
      setInteractiveStackReady(true);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(warmSecondary, { timeout: 600 });
    } else {
      timeoutId = window.setTimeout(warmSecondary, 350);
    }

    return () => {
      if (idleId && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  // Slow, unhurried cycle: Rainy Night -> Clear Night -> Dawn -> Clear Night -> Rainy Night
  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      if (activeState !== 'default') return;
      setCycleIndex((prev) => (prev + 1) % SCENE_CYCLE_ORDER.length);
    }, SCENE_HOLD_MS);

    return () => window.clearInterval(interval);
  }, [activeState, reducedMotion]);

  // Continuous typing alternation strictly while in default coding state
  useEffect(() => {
    if (activeState !== 'default' || reducedMotion) {
      setTypingBeat(0);
      return;
    }

    const interval = window.setInterval(() => {
      setTypingBeat((prev) => (prev === 0 ? 1 : 0));
    }, 240);

    return () => window.clearInterval(interval);
  }, [activeState, reducedMotion]);

  // Draw Clear Night & Dawn typing hands strictly within the keyboard/hands patch
  // so Maisha's face, eyes, and bookshelf stay 100% still with zero flicker!
  useEffect(() => {
    const clearCanvas = clearNightHandsCanvasRef.current;
    if (clearCanvas) {
      const ctx = clearCanvas.getContext('2d');
      if (ctx) {
        clearCanvas.width = CANVAS_W;
        clearCanvas.height = CANVAS_H;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

        if (activeState === 'default' && !reducedMotion && typingBeat === 1) {
          const typingBImg = preloadedImagesRef.current[DEFAULT_CODING_FRAMES.typingB];
          if (typingBImg && typingBImg.complete && typingBImg.naturalWidth > 0) {
            const sx = (164 / CANVAS_W) * typingBImg.naturalWidth;
            const sy = (358 / CANVAS_H) * typingBImg.naturalHeight;
            const sw = (84 / CANVAS_W) * typingBImg.naturalWidth;
            const sh = (48 / CANVAS_H) * typingBImg.naturalHeight;
            ctx.drawImage(typingBImg, sx, sy, sw, sh, 164, 358, 84, 48);
          }
        }
      }
    }

    const dawnCanvas = dawnHandsCanvasRef.current;
    if (dawnCanvas) {
      const dCtx = dawnCanvas.getContext('2d');
      if (dCtx) {
        dawnCanvas.width = CANVAS_W;
        dawnCanvas.height = CANVAS_H;
        dCtx.imageSmoothingEnabled = false;
        dCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);

        if (activeState === 'default' && !reducedMotion && typingBeat === 1) {
          const dawnBImg = preloadedImagesRef.current[SCENE_BASE_FRAMES.dawn.typingB];
          if (dawnBImg && dawnBImg.complete && dawnBImg.naturalWidth > 0) {
            const dx = 160;
            const dy = 356;
            const dw = 94;
            const dh = 52;
            const sx = (dx / CANVAS_W) * dawnBImg.naturalWidth;
            const sy = (dy / CANVAS_H) * dawnBImg.naturalHeight;
            const sw = (dw / CANVAS_W) * dawnBImg.naturalWidth;
            const sh = (dh / CANVAS_H) * dawnBImg.naturalHeight;
            dCtx.drawImage(dawnBImg, sx, sy, sw, sh, dx, dy, dw, dh);
          }
        }
      }
    }
  }, [activeState, reducedMotion, typingBeat]);

  // Lightweight live monitor typing, neural node pulses & subtle eyelid blink during coding
  useEffect(() => {
    const canvas = monitorCanvasRef.current;
    if (!canvas || activeState !== 'default' || reducedMotion) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
    ctx.imageSmoothingEnabled = false;

    let cancelled = false;
    let rafId = 0;
    let lastDraw = 0;
    let tick = 0;

    const render = (now: number) => {
      if (cancelled) return;
      rafId = window.requestAnimationFrame(render);
      if (now - lastDraw < 50) return;
      lastDraw = now;
      tick += 1;

      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

      // 1. Live Monitor Code Typing & Blinking Cursor
      const lineIdx = Math.floor(tick / 14) % 7;
      const lineY = 251 + lineIdx * 9;
      const typedW = 8 + ((tick * 3.2) % 54);

      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.fillRect(97, lineY - 2, 67, 5);

      ctx.fillStyle = 'rgba(125, 211, 252, 0.6)';
      ctx.fillRect(99, lineY, Math.min(typedW, 60), 2);

      if (Math.floor(tick / 7) % 2 === 0) {
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(101 + Math.min(typedW, 60), lineY - 1, 2, 4);
      }

      // 2. Neural Network Node Pulses
      const netStep = Math.floor(tick / 8) % 3;
      const netXs = [177, 194, 210];
      const netYs = [248, 257, 266];
      ctx.fillStyle = 'rgba(56, 189, 248, 0.8)';
      ctx.fillRect(netXs[netStep], netYs[(Math.floor(tick / 5) + netStep) % 3], 3, 3);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.65)';
      ctx.fillRect(netXs[(netStep + 1) % 3], netYs[(netStep + 2) % 3], 3, 3);

      // 3. Training Curve Tracking Dot
      const graphX = 174 + ((tick * 1.4) % 46);
      const graphY = 309 + Math.sin(graphX * 0.16) * 7;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.fillRect(Math.round(graphX), Math.round(graphY), 2, 2);

      // 4. Natural Eye Blink matched to active night or dawn cheek tone
      const blinkCycle = tick % 95;
      const isBlinkFull =
        (blinkCycle >= 78 && blinkCycle <= 81) ||
        (blinkCycle >= 88 && blinkCycle <= 90);
      const isBlinkHalf =
        blinkCycle === 77 || blinkCycle === 82 || blinkCycle === 87 || blinkCycle === 91;

      const isDawn = currentScene === 'dawn';
      if (isBlinkFull) {
        ctx.fillStyle = isDawn ? '#B68364' : '#9D7B5E';
        ctx.fillRect(283, 259, 8, 3);
        ctx.fillStyle = '#181C24';
        ctx.fillRect(283, 262, 9, 1);
        ctx.fillStyle = isDawn ? '#895E46' : '#755A44';
        ctx.fillRect(283, 263, 8, 1);
      } else if (isBlinkHalf) {
        ctx.fillStyle = isDawn ? '#9B6C51' : '#82644B';
        ctx.fillRect(283, 259, 8, 2);
        ctx.fillStyle = '#181C24';
        ctx.fillRect(283, 261, 9, 1);
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    };
  }, [activeState, reducedMotion, currentScene]);

  // Sync Web Audio soundscape & weather/birds timing
  useEffect(() => {
    const isTyping = activeState === 'default';
    if (soundEnabled) {
      startAmbientSoundscape(isTyping, currentScene);
      setTypingAudioActive(isTyping);
      updateSceneAudioPhase(currentScene);
    } else {
      stopAmbientSoundscape();
    }
  }, [soundEnabled, activeState, currentScene]);

  useEffect(() => {
    return () => {
      stopAmbientSoundscape();
    };
  }, []);

  // Phone scrolling beat alternation
  useEffect(() => {
    if (activeState !== 'phone' || reducedMotion) {
      setPhoneBeat(0);
      return;
    }
    const interval = window.setInterval(() => {
      setPhoneBeat((prev) => (prev === 0 ? 1 : 0));
    }, 1600);
    return () => window.clearInterval(interval);
  }, [activeState, reducedMotion]);

  useEffect(() => {
    if (activeState !== 'mouse') {
      setMouseClicked(false);
    }
  }, [activeState]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setHoveredState(null);
        setKeyboardFocusedState(null);
        setTouchPinnedState(null);
        setMouseClicked(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerSound = useCallback(
    (nextState: DeskStateId) => {
      if (soundEnabled && nextState !== lastSoundStateRef.current) {
        playDeskSound(nextState);
      }
      lastSoundStateRef.current = nextState;
    },
    [soundEnabled]
  );

  useEffect(() => {
    triggerSound(activeState);
  }, [activeState, triggerSound]);

  const parallaxEnabled = !reducedMotion && !isCoarsePointer;

  const applyParallax = useCallback((nx: number, ny: number) => {
    const bg = bgParallaxRef.current;
    const fg = fgParallaxRef.current;
    if (bg) {
      const bx = (nx * 2.5).toFixed(2);
      const by = (ny * 2.5).toFixed(2);
      bg.style.transform = `translate3d(${bx}px, ${by}px, 0) scale(1.022)`;
    }
    if (fg) {
      const fx = (nx * 5.5).toFixed(2);
      const fy = (ny * 5.5).toFixed(2);
      fg.style.transform = `translate3d(${fx}px, ${fy}px, 0) scale(1.022)`;
    }
  }, []);

  const stepParallax = useCallback(() => {
    const target = parallaxTargetRef.current;
    const current = parallaxCurrentRef.current;
    const dx = target.x - current.x;
    const dy = target.y - current.y;

    if (Math.abs(dx) < 0.008 && Math.abs(dy) < 0.008) {
      current.x = target.x;
      current.y = target.y;
      applyParallax(current.x, current.y);
      parallaxRafRef.current = 0;
      return;
    }

    current.x += dx * 0.14;
    current.y += dy * 0.14;
    applyParallax(current.x, current.y);
    parallaxRafRef.current = window.requestAnimationFrame(stepParallax);
  }, [applyParallax]);

  const scheduleParallax = useCallback(() => {
    if (!parallaxEnabled || parallaxRafRef.current !== 0) return;
    parallaxRafRef.current = window.requestAnimationFrame(stepParallax);
  }, [parallaxEnabled, stepParallax]);

  useEffect(() => {
    if (!parallaxEnabled) {
      if (parallaxRafRef.current !== 0) {
        window.cancelAnimationFrame(parallaxRafRef.current);
        parallaxRafRef.current = 0;
      }
      parallaxTargetRef.current = { x: 0, y: 0 };
      parallaxCurrentRef.current = { x: 0, y: 0 };
      if (bgParallaxRef.current) {
        bgParallaxRef.current.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
      }
      if (fgParallaxRef.current) {
        fgParallaxRef.current.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
      }
    }
  }, [parallaxEnabled]);

  useEffect(() => {
    return () => {
      if (parallaxRafRef.current !== 0) {
        window.cancelAnimationFrame(parallaxRafRef.current);
      }
    };
  }, []);

  const handleStageMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!parallaxEnabled || lastPointerTypeRef.current === 'touch') return;
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      parallaxTargetRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
      scheduleParallax();
    },
    [parallaxEnabled, scheduleParallax]
  );

  const handleStageMouseLeave = useCallback(() => {
    setHoveredState(null);
    setMouseClicked(false);
    parallaxTargetRef.current = { x: 0, y: 0 };
    scheduleParallax();
  }, [scheduleParallax]);

  const toggleSound = () => {
    setSoundEnabled((prev) => !prev);
  };

  const showRainyTypingB =
    activeState === 'default' && currentScene === 'rainyNight' && typingBeat === 1;

  const interactivePoseSrc = useMemo(() => {
    if (activeState === 'default') return null;

    if (currentScene === 'dawn') {
      if (activeState === 'phone') {
        return phoneBeat === 1
          ? activeConfig.dawnSecondaryImagePath ?? activeConfig.dawnImagePath
          : activeConfig.dawnImagePath;
      }
      if (activeState === 'mouse') {
        return mouseClicked
          ? activeConfig.dawnSecondaryImagePath ?? activeConfig.dawnImagePath
          : activeConfig.dawnImagePath;
      }
      return activeConfig.dawnImagePath;
    }

    if (activeState === 'phone') {
      return phoneBeat === 1
        ? activeConfig.secondaryImagePath ?? activeConfig.imagePath
        : activeConfig.imagePath;
    }
    if (activeState === 'mouse') {
      return mouseClicked
        ? activeConfig.secondaryImagePath ?? activeConfig.imagePath
        : activeConfig.imagePath;
    }
    return activeConfig.imagePath;
  }, [
    activeConfig.dawnImagePath,
    activeConfig.dawnSecondaryImagePath,
    activeConfig.imagePath,
    activeConfig.secondaryImagePath,
    activeState,
    currentScene,
    mouseClicked,
    phoneBeat,
  ]);

  const interactivePoseUrls = useMemo(() => {
    const urls = new Set<string>();
    for (const s of DESK_STATES) {
      if (!s.interactive) continue;
      urls.add(s.imagePath);
      if (s.secondaryImagePath) urls.add(s.secondaryImagePath);
      urls.add(s.dawnImagePath);
      if (s.dawnSecondaryImagePath) urls.add(s.dawnSecondaryImagePath);
    }
    return Array.from(urls);
  }, []);

  const showClearNightLayer =
    currentScene === 'clearNight' || currentScene === 'dawn';
  const showDawnLayer = currentScene === 'dawn';

  const liveAnnouncement =
    activeState === 'mouse' && mouseClicked
      ? 'Maisha clicked the mouse while debugging'
      : activeState === 'default'
        ? `${activeConfig.announcement} (${SCENE_BASE_FRAMES[currentScene].label})`
        : activeConfig.announcement;

  return (
    <section
      aria-label="Maisha's interactive desk"
      className="relative flex items-center justify-center"
    >
      <p className="sr-only">
        Maisha is continuously coding at her keyboard as the weather clears from
        rainy night into early dawn. Hover or tab to her Coffee Mug, Smartphone,
        Desk Mouse, Chair, Notebook, or Desk Lamp to interact.
      </p>

      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {liveAnnouncement}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl blur-3xl transition-colors duration-[4500ms] ease-in-out"
        style={{
          background:
            'radial-gradient(ellipse 75% 75% at 50% 48%, var(--scene-glow-1), var(--scene-glow-2) 55%, transparent 80%)',
        }}
      />

      <div
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        className="relative aspect-[896/1200] w-full max-w-[560px] overflow-hidden rounded-2xl border border-[var(--border-hairline)] shadow-xl dark:shadow-2xl bg-[#132134]"
      >
        {/* Volume Toggle Button */}
        <button
          type="button"
          aria-pressed={soundEnabled}
          aria-label={
            soundEnabled
              ? 'Mute ambient desk and keyboard soundscape'
              : 'Enable ambient desk and keyboard soundscape'
          }
          onClick={toggleSound}
          className={`absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border backdrop-blur-sm transition-colors ${
            soundEnabled
              ? 'border-[var(--accent-cyan)]/70 bg-[#0E1324]/80 text-[var(--accent-cyan)]'
              : 'border-[#30363D]/90 bg-[#0E1324]/75 text-[#CBD5E1] hover:border-[#94A3B8] hover:text-[#F8FAFC]'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        {/* Discoverability hint (does not block the hotspots underneath) */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0E1324]/75 px-3 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="animate-soft-glow h-1.5 w-1.5 rounded-full bg-[var(--accent-amber)]"
          />
          <span className="hidden sm:inline">hover the desk, or press Tab</span>
          <span className="sm:hidden">tap the desk</span>
        </div>

        {/* Background / Room Base Layers (subtle parallax ±3.5px) */}
        <div
          ref={bgParallaxRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{
            transform: parallaxEnabled
              ? 'translate3d(0px, 0px, 0) scale(1.022)'
              : 'translate3d(0px, 0px, 0) scale(1)',
          }}
        >
          {/* Layer 0: Persistent Rainy Night Base (static-src pair for zero decode glitch) */}
          <img
            src={SCENE_BASE_FRAMES.rainyNight.typingA}
            alt={activeState === 'default' && currentScene === 'rainyNight' ? activeConfig.altText : ''}
            aria-hidden={currentScene !== 'rainyNight' || activeState !== 'default'}
            referrerPolicy="no-referrer"
            decoding="sync"
            fetchPriority="high"
            className="pixelated absolute inset-0 z-0 h-full w-full select-none object-cover"
            draggable={false}
          />
          <img
            src={SCENE_BASE_FRAMES.rainyNight.typingB}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            decoding="async"
            className={`pixelated pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover ${
              showRainyTypingB ? 'opacity-100' : 'opacity-0'
            }`}
            draggable={false}
          />

          {/* Layer 1: Persistent Clear Night Layer + Nested Typing Hands Canvas (fades cleanly under Dawn!) */}
          <div
            aria-hidden={currentScene !== 'clearNight' || activeState !== 'default'}
            className={`pointer-events-none absolute inset-0 z-[1] transition-opacity duration-[4500ms] ease-in-out ${
              showClearNightLayer ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={SCENE_BASE_FRAMES.clearNight.typingA}
              alt={activeState === 'default' && currentScene === 'clearNight' ? activeConfig.altText : ''}
              referrerPolicy="no-referrer"
              decoding="async"
              className="pixelated h-full w-full select-none object-cover"
              draggable={false}
            />
            <canvas
              ref={clearNightHandsCanvasRef}
              aria-hidden="true"
              className="pixelated absolute inset-0 h-full w-full"
            />
          </div>

          {/* Layer 2: Persistent Dawn Coding Layer + Nested Hands-Only Canvas (face & bookshelf remain rock solid!) */}
          <div
            aria-hidden={currentScene !== 'dawn' || activeState !== 'default'}
            className={`pointer-events-none absolute inset-0 z-[2] transition-opacity duration-[4500ms] ease-in-out ${
              showDawnLayer ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={SCENE_BASE_FRAMES.dawn.typingA}
              alt={activeState === 'default' && currentScene === 'dawn' ? activeConfig.altText : ''}
              referrerPolicy="no-referrer"
              decoding="async"
              className="pixelated h-full w-full select-none object-cover"
              draggable={false}
            />
            <canvas
              ref={dawnHandsCanvasRef}
              aria-hidden="true"
              className="pixelated absolute inset-0 h-full w-full"
            />
          </div>

          {/* Layer 3: Subtle Cyan Monitor Typing, Neural Pulses & Eye Blink during Coding */}
          {activeState === 'default' && !reducedMotion && (
            <canvas
              ref={monitorCanvasRef}
              aria-hidden="true"
              className="pixelated pointer-events-none absolute inset-0 z-[3] h-full w-full"
            />
          )}
        </div>

        {/* Foreground Layer + Interactive Hitboxes (synchronized parallax ±5.5px so hitboxes never drift) */}
        <div
          ref={fgParallaxRef}
          className="absolute inset-0 z-[4] will-change-transform"
          style={{
            transform: parallaxEnabled
              ? 'translate3d(0px, 0px, 0) scale(1.022)'
              : 'translate3d(0px, 0px, 0) scale(1)',
          }}
        >
          {/* Layer 4: Pre-Mounted GPU-Hot Interactive Pose Stack (mounted once idle or interacted with) */}
          {(interactiveStackReady || activeState !== 'default') &&
            interactivePoseUrls.map((url) => {
              const isCurrentPose = interactivePoseSrc === url;
              return (
                <img
                  key={url}
                  src={url}
                  alt={isCurrentPose ? activeConfig.altText : ''}
                  aria-hidden={!isCurrentPose}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className={`pixelated pointer-events-none absolute inset-0 z-[4] h-full w-full select-none object-cover ${
                    isCurrentPose ? 'opacity-100' : 'opacity-0'
                  }`}
                  draggable={false}
                />
              );
            })}

          {/* Coffee Steam Effect */}
          {!reducedMotion && activeState === 'coffee' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[54%] top-[33%] z-10 h-[15%] w-[10%]"
            >
              <span
                className="animate-pixel-steam absolute bottom-0 left-[22%] h-2 w-2 bg-[#E2E8F0]/60"
                style={{animationDelay: '0ms'}}
              />
              <span
                className="animate-pixel-steam absolute bottom-1 left-[52%] h-1.5 w-1.5 bg-[#38BDF8]/50"
                style={{animationDelay: '750ms'}}
              />
              <span
                className="animate-pixel-steam absolute bottom-0 left-[38%] h-2 w-2 bg-[#F0F6FC]/55"
                style={{animationDelay: '1450ms'}}
              />
            </div>
          )}

          {/* Notebook Soft Page Glow */}
          {!reducedMotion && activeState === 'notebook' && (
            <div
              aria-hidden="true"
              className="animate-soft-glow pointer-events-none absolute left-[44%] top-[53%] z-10 h-[15%] w-[20%] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(245, 158, 11, 0.28) 0%, rgba(245, 158, 11, 0) 70%)',
              }}
            />
          )}

          {/* Desk Lamp Warm Amber Lighting Shift */}
          {!reducedMotion && activeState === 'lamp' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  'radial-gradient(circle at 22% 58%, rgba(245, 158, 11, 0.22) 0%, rgba(245, 158, 11, 0.06) 45%, transparent 75%)',
              }}
            />
          )}

          {/* Phone Screen Glow */}
          {!reducedMotion && activeState === 'phone' && (
            <div
              aria-hidden="true"
              className="animate-soft-glow pointer-events-none absolute left-[45%] top-[47%] z-10 h-[22%] w-[14%] rounded-full"
              style={{
                background:
                  phoneBeat === 1
                    ? 'linear-gradient(180deg, rgba(244, 114, 182, 0.26) 0%, rgba(56, 189, 248, 0.08) 100%)'
                    : 'linear-gradient(180deg, rgba(56, 189, 248, 0.28) 0%, rgba(56, 189, 248, 0.05) 100%)',
                filter: 'blur(6px)',
              }}
            />
          )}

          {/* Interactive Desk Hitboxes */}
          {interactiveStates.map((state) => {
            const rect = state.hitbox!;
            const isActive = activeState === state.id;

            return (
              <button
                key={state.id}
                type="button"
                aria-label={
                  state.id === 'mouse'
                    ? 'Desk Mouse: Hover to hold mouse, click to click mouse'
                    : state.id === 'chair'
                      ? 'Chair: Hover or click to lean back and rest'
                      : `${state.objectName}: ${state.announcement}`
                }
                aria-pressed={isActive}
                onPointerDown={(e) => {
                  lastPointerTypeRef.current = e.pointerType;
                }}
                onMouseEnter={() => {
                  setTouchPinnedState(null);
                  setHoveredState(state.id);
                }}
                onMouseLeave={() => {
                  setHoveredState((prev) => (prev === state.id ? null : prev));
                  if (state.id === 'mouse') {
                    setMouseClicked(false);
                  }
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(':focus-visible')) {
                    setKeyboardFocusedState(state.id);
                  }
                }}
                onBlur={() => {
                  setKeyboardFocusedState((prev) => (prev === state.id ? null : prev));
                  if (state.id === 'mouse') {
                    setMouseClicked(false);
                  }
                }}
                onClick={() => {
                  if (state.id === 'mouse') {
                    setMouseClicked((prev) => !prev);
                    if (lastPointerTypeRef.current === 'touch') {
                      setTouchPinnedState('mouse');
                    }
                    if (soundEnabled) {
                      playDeskSound('mouse');
                    }
                    return;
                  }
                  if (lastPointerTypeRef.current === 'touch') {
                    setTouchPinnedState((prev) => (prev === state.id ? null : state.id));
                  }
                }}
                style={{
                  left: `${rect.left}%`,
                  top: `${rect.top}%`,
                  width: `${rect.width}%`,
                  height: `${rect.height}%`,
                }}
                className={`group absolute z-10 cursor-pointer rounded-md transition-colors duration-150 ${
                  isActive
                    ? state.accent === 'amber'
                      ? 'border border-[#F59E0B]/55 bg-[#F59E0B]/5'
                      : 'border border-[#38BDF8]/55 bg-[#38BDF8]/5'
                    : 'border border-transparent hover:border-[#38BDF8]/45 hover:bg-[#38BDF8]/5'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-3 w-3 items-center justify-center"
                >
                  {!reducedMotion && !isActive && (
                    <span
                      className={`absolute inline-flex h-full w-full rounded-full opacity-55 animate-ping ${
                        state.accent === 'amber'
                          ? 'bg-[var(--accent-amber)]'
                          : 'bg-[var(--accent-cyan)]'
                      }`}
                    />
                  )}
                  <span
                    className={`relative inline-flex h-1.5 w-1.5 rounded-full shadow-sm transition-transform duration-150 group-hover:scale-125 group-focus-visible:scale-125 ${
                      state.accent === 'amber'
                        ? 'bg-[var(--accent-amber)]'
                        : 'bg-[var(--accent-cyan)]'
                    } ${isActive ? 'opacity-95 scale-125' : 'opacity-80'}`}
                  />
                </span>
                <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded bg-[#0E1324]/90 px-2 py-0.5 font-mono text-[11px] font-medium text-[#F4F3FB] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 whitespace-nowrap">
                  {state.id === 'mouse'
                    ? mouseClicked
                      ? 'Click again'
                      : 'Click Mouse'
                    : state.id === 'chair'
                      ? 'Lean Back'
                      : state.objectName}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
