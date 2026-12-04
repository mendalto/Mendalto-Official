"use client";

import { useEffect, useState } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useFinePointer } from "@/lib/hooks";

type Mode = "default" | "link" | "primary";

/**
 * Custom cursor (PRD §5.6): a small dot that grows into a ring over
 * interactive elements and turns Sunrise over the primary CTA. The native
 * cursor stays visible. Fine pointers only; off under reduced motion.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });
  const [mode, setMode] = useState<Mode>("default");
  const [dark, setDark] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!fine || reduce) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as HTMLElement | null;
      const interactive = t?.closest<HTMLElement>("a, button, [role='button'], input, select, textarea, label, summary");
      const explicit = t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor as Mode | undefined;
      setMode(explicit ?? (interactive ? "link" : "default"));
      const section = t?.closest<HTMLElement>("[data-header-theme]");
      setDark(section ? section.dataset.headerTheme === "ink" : true);
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [fine, reduce, x, y]);

  if (!fine || reduce) return null;

  const ring = mode !== "default";
  const tone = dark ? "bg-paper" : "bg-ink";
  const ringTone = mode === "primary" ? "border-sunrise" : dark ? "border-paper" : "border-ink";

  return (
    <m.div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[100] transition-opacity duration-200 ${visible ? "opacity-100" : "opacity-0"}`}
      style={{ x: sx, y: sy }}
    >
      <span
        className={`absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[transform,opacity,background-color] duration-200 ${tone} ${
          ring ? "scale-0 opacity-0" : "scale-100 opacity-90"
        }`}
      />
      <span
        className={`absolute size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] transition-[transform,opacity,border-color] duration-200 ease-[var(--ease-out-quint)] ${ringTone} ${
          ring ? "scale-100 opacity-100" : "scale-[0.2] opacity-0"
        }`}
      />
    </m.div>
  );
}
