"use client";

import { m, useTransform, type MotionValue } from "framer-motion";
import { STAGE_H, STAGE_W, threadPath, type ThreadState } from "@/lib/thread";

/**
 * One scroll-scrubbed thread. `stateAt` maps progress (0..1) to a thread
 * state; the path string is rebuilt per frame from the same sample count,
 * so every morph is smooth. Decorative: aria-hidden.
 */
export function StoryThread({
  progress,
  stateAt,
  tone = "ink",
  strokeWidth = 3.5,
  className = "",
  children,
  rotate,
  extra = [],
  viewBox = `0 0 ${STAGE_W} ${STAGE_H}`,
}: {
  viewBox?: string;
  progress: MotionValue<number>;
  stateAt: (p: number, extra: number[]) => Partial<ThreadState>;
  tone?: "ink" | "paper";
  strokeWidth?: number;
  className?: string;
  children?: React.ReactNode;
  rotate?: MotionValue<number>;
  /** extra motion values passed to stateAt (e.g. per-loop hover tightening) */
  extra?: MotionValue<number>[];
}) {
  const d = useTransform([progress, ...extra], (vals: number[]) => {
    const [p, ...rest] = vals;
    return threadPath(stateAt(p, rest));
  });

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      className={`block overflow-visible ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <m.g style={{ rotate, transformOrigin: "50% 50%", transformBox: "view-box" }}>
        <m.path
          d={d}
          fill="none"
          stroke={tone === "ink" ? "var(--ink)" : "var(--paper)"}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </m.g>
      {children}
    </svg>
  );
}
