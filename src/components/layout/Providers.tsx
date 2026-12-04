"use client";

import { LazyMotion, MotionConfig, domMax } from "framer-motion";

/**
 * LazyMotion with domMax (includes drag, used by the founder diagnostic); MotionConfig "user" makes every
 * transform animation honour prefers-reduced-motion (PRD §5.1).
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
