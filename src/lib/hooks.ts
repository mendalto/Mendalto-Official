"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  type MotionValue,
} from "framer-motion";

function subscribeMedia(query: string) {
  return (cb: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  };
}

/** SSR-safe media query. Returns `fallback` on the server. */
export function useMedia(query: string, fallback = false) {
  return useSyncExternalStore(
    subscribeMedia(query),
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}

/** Matches the CSS that pins story stages (globals.css .story-stage). */
export const PIN_QUERY = "(min-width: 1024px) and (min-height: 680px)";
export const useIsDesktop = () => useMedia(PIN_QUERY);
export const useFinePointer = () => useMedia("(hover: hover) and (pointer: fine)");

const noSubscribe = () => () => {};
/** True when the visitor already scrolled the story on an earlier visit (src/lib/seen.ts). */
export function useSeen() {
  return useSyncExternalStore(
    noSubscribe,
    () => document.documentElement.hasAttribute("data-seen"),
    () => false,
  );
}

/** Story stages are pinned and scrubbed: desktop, and not seen before. */
export function usePinned() {
  const isDesktop = useIsDesktop();
  const seen = useSeen();
  return isDesktop && !seen;
}

/**
 * Progress (0..1) for a scroll-story section (PRD §5.3):
 * - desktop: scrubbed by scroll through the pinned track
 * - phone: a short self-playing sequence once 40% of the section is visible
 * - reduced motion / story already seen / server: the end state (1)
 */
export function useStoryProgress(
  ref: React.RefObject<HTMLElement | null>,
  {
    duration = 2.2,
    viewRef,
  }: {
    duration?: number;
    /** element whose visibility triggers the phone sequence (defaults to ref) */
    viewRef?: React.RefObject<HTMLElement | null>;
  } = {},
): MotionValue<number> {
  const progress = useMotionValue(1);
  const reduce = useReducedMotion();
  const isDesktop = useIsDesktop();
  const seen = useSeen();
  const inView = useInView(viewRef ?? ref, { amount: 0.4, once: true });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    if (reduce || seen) {
      progress.set(1);
      return;
    }
    if (isDesktop) {
      progress.set(scrollYProgress.get());
      return scrollYProgress.on("change", (v) => progress.set(v));
    }
    if (!inView) {
      progress.set(0);
      return;
    }
    const controls = animate(progress, 1, {
      from: 0,
      duration,
      ease: [0.65, 0, 0.35, 1],
    });
    return () => controls.stop();
  }, [reduce, seen, isDesktop, inView, scrollYProgress, progress, duration]);

  return progress;
}
