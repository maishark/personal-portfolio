import { useEffect, useRef } from 'react';

export interface ScrollState {
  scrollY: number;
  velocity: number;
  deltaY: number;
}

type ScrollSubscriber = (state: ScrollState) => void;

const subscribers = new Set<ScrollSubscriber>();

let isListening = false;
let lastScrollY = 0;
let lastTimestamp = 0;
let currentVelocity = 0;

function decayVelocity(now: number): number {
  const dt = now - lastTimestamp;
  if (dt <= 0) return currentVelocity;
  // Exponential decay over idle time so velocity naturally settles to 0
  const decay = Math.exp(-dt / 140);
  return Math.abs(currentVelocity * decay) < 0.01 ? 0 : currentVelocity * decay;
}

function handleWindowScroll() {
  const now = performance.now();
  const nextY = window.scrollY;
  const deltaY = nextY - lastScrollY;
  const dt = Math.max(8, now - lastTimestamp);

  lastScrollY = nextY;
  lastTimestamp = now;

  // Normalized pixels-per-frame (~16.67ms) velocity, clamped to avoid wheel spikes
  const instantVel = (deltaY / dt) * 16.67;
  currentVelocity = Math.max(-45, Math.min(45, currentVelocity * 0.45 + instantVel * 0.55));

  const snapshot: ScrollState = {
    scrollY: nextY,
    velocity: currentVelocity,
    deltaY,
  };

  subscribers.forEach((cb) => cb(snapshot));
}

function attachListener() {
  if (isListening || typeof window === 'undefined') return;
  lastScrollY = window.scrollY;
  lastTimestamp = performance.now();
  currentVelocity = 0;
  window.addEventListener('scroll', handleWindowScroll, { passive: true });
  isListening = true;
}

function detachListener() {
  if (!isListening || typeof window === 'undefined') return;
  window.removeEventListener('scroll', handleWindowScroll);
  isListening = false;
  currentVelocity = 0;
}

export function subscribeScroll(cb: ScrollSubscriber): () => void {
  subscribers.add(cb);
  if (subscribers.size === 1) {
    attachListener();
  }
  return () => {
    subscribers.delete(cb);
    if (subscribers.size === 0) {
      detachListener();
    }
  };
}

export function getScrollVelocity(): number {
  if (typeof performance === 'undefined') return 0;
  return decayVelocity(performance.now());
}

/**
 * Subscribes to the single shared passive scroll listener without forcing React re-renders.
 */
export function useScrollVelocity(onScroll: ScrollSubscriber, enabled = true): void {
  const callbackRef = useRef<ScrollSubscriber>(onScroll);
  callbackRef.current = onScroll;

  useEffect(() => {
    if (!enabled) return;
    return subscribeScroll((state) => {
      callbackRef.current(state);
    });
  }, [enabled]);
}
