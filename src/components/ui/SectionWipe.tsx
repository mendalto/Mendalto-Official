"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";

/**
 * Ink ↔ Paper chapter change as a clip-path wipe tied to scroll (PRD §5.6).
 * The incoming colour rises along a diagonal, echoing the rising thread.
 */
export function SectionWipe({ from, to }: { from: "ink" | "paper"; to: "ink" | "paper" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 45%"] });
  const clip = useTransform(scrollYProgress, (p) => {
    const left = 100 - Math.min(1, p) * 100;
    const right = 100 - Math.min(1, p * 1.9) * 100;
    return `polygon(0% ${left}%, 100% ${right}%, 100% 100%, 0% 100%)`;
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-header-theme={from}
      className={`relative h-24 md:h-40 ${from === "ink" ? "bg-ink" : "bg-paper"}`}
    >
      <m.div
        data-wipe
        className={`absolute inset-0 motion-reduce:[clip-path:none]! ${to === "ink" ? "bg-ink" : "bg-paper"}`}
        style={{ clipPath: clip }}
      />
    </div>
  );
}
