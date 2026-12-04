"use client";

import { useEffect, useRef, useState } from "react";
import { m, useMotionValue, useReducedMotion, useSpring, type Transition } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { hero } from "@/content/site";
import { MARK_DOT, MARK_DOT_R, MARK_PATH, MARK_STROKE, MARK_VIEWBOX } from "@/lib/thread";
import { useFinePointer } from "@/lib/hooks";

const EASE_QUINT = [0.22, 1, 0.36, 1] as const;

/** Text before the highlight, split so its last word can stay with the highlight. */
function lead(line: string) {
  const before = line.slice(0, line.indexOf(hero.highlight));
  const k = before.trimEnd().lastIndexOf(" ");
  return { head: before.slice(0, k + 1), last: before.slice(k + 1) };
}
const SESSION_KEY = "mendalto:intro-played";

/**
 * Hero (PRD §5.2): the Rising Thread draws itself (0–1.4s), the bright point
 * springs in with one Glow pulse (1.2–1.6s), then the headline reveals line by
 * line (1.4–2.2s). Repeat visits in a session compress it to ~0.4s.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const [play, setPlay] = useState(false);
  const [speed, setSpeed] = useState(1); // 1 = full sequence, smaller = compressed
  const [settled, setSettled] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Start once Sora is loaded or after 300ms, whichever comes first.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* private mode */
    }
    const sp = reduce ? 0.0001 : seen ? 0.4 / 2.2 : 1;
    let done = false;
    const go = () => {
      if (!done) {
        done = true;
        setSpeed(sp);
        setPlay(true);
      }
    };
    const t = window.setTimeout(go, 300);
    document.fonts?.ready.then(go).catch(go);
    return () => window.clearTimeout(t);
  }, [reduce]);

  // ≤ 6px pointer parallax on the mark, desktop + fine pointer only.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 20 });
  const sy = useSpring(py, { stiffness: 80, damping: 20 });
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !fine || reduce) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      px.set(((e.clientX - r.left) / r.width - 0.5) * 12);
      py.set(((e.clientY - r.top) / r.height - 0.5) * 12);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [fine, reduce, px, py]);

  const t = (s: number) => s * speed; // scale a time to the current speed
  const instant = !!reduce;
  const fade: Transition = { duration: 0.2 };

  const lineTransition = (i: number): Transition =>
    instant
      ? fade
      : {
          y: { duration: t(0.85), ease: EASE_QUINT, delay: t(1.4 + i * 0.08) },
          opacity: { duration: t(0.25), delay: t(1.4 + i * 0.08) },
        };

  return (
    <section
      id="top"
      ref={sectionRef}
      data-header-theme="ink"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      <div className="container-site relative grid flex-1 grid-cols-1 items-center gap-6 pt-[calc(var(--header-h)+16px)] pb-28 md:grid-cols-12 md:gap-6 md:pt-[calc(var(--header-h)+24px)] md:pb-28">
        {/* The mark: first on phones (small), right column on desktop (large) */}
        <div className="relative order-1 md:order-2 md:col-span-5 lg:col-span-5 md:flex md:justify-end">
          <m.div style={{ x: sx, y: sy }} className="relative w-[112px] sm:w-[150px] md:w-full md:max-w-[460px]">
            {/* Glow halo behind the bright point (≤ 12% opacity, PRD §4.2) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-[12%] -top-[22%] aspect-square w-[70%] rounded-full opacity-[0.12]"
              style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
            />
            <svg viewBox={MARK_VIEWBOX} className="relative block w-full overflow-visible" aria-hidden="true" focusable="false">
              <m.path
                data-draw
                d={MARK_PATH}
                fill="none"
                stroke="var(--paper)"
                strokeWidth={MARK_STROKE}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={play ? { pathLength: [0, 0.34, 0.72, 1] } : undefined}
                transition={
                  instant
                    ? { duration: 0 }
                    : { duration: t(1.4), times: [0, 0.28, 0.76, 1], ease: [0.65, 0, 0.35, 1] }
                }
              />
              {/* Glow pulse ring, emitted once */}
              <m.circle
                cx={MARK_DOT.cx}
                cy={MARK_DOT.cy}
                r={MARK_DOT_R}
                fill="none"
                stroke="var(--glow)"
                strokeWidth={1.5}
                style={{ transformOrigin: `${MARK_DOT.cx}px ${MARK_DOT.cy}px`, transformBox: "view-box" }}
                initial={{ scale: 1, opacity: 0 }}
                animate={play && !instant ? { scale: [1, 3.4], opacity: [0.7, 0] } : undefined}
                transition={{ duration: 0.6, delay: t(1.3), ease: "easeOut" }}
              />
              <m.circle
                data-reveal
                cx={MARK_DOT.cx}
                cy={MARK_DOT.cy}
                r={MARK_DOT_R}
                fill="var(--sunrise)"
                style={{ transformOrigin: `${MARK_DOT.cx}px ${MARK_DOT.cy}px`, transformBox: "view-box" }}
                initial={{ scale: 0 }}
                animate={
                  play
                    ? settled && !instant
                      ? { scale: [1, 1.04, 1] }
                      : { scale: 1 }
                    : undefined
                }
                transition={
                  settled
                    ? { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    : instant
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 260, damping: 18, delay: t(1.2) }
                }
                onAnimationComplete={() => setSettled(true)}
              />
            </svg>
          </m.div>
        </div>

        <div className="relative order-2 md:order-1 md:col-span-7">
          <m.div
            data-reveal
            initial={{ opacity: 0, y: 12 }}
            animate={play ? { opacity: 1, y: 0 } : undefined}
            transition={instant ? fade : { duration: t(0.7), delay: t(1.25), ease: EASE_QUINT }}
          >
            <Eyebrow tone="ink">{hero.eyebrow}</Eyebrow>
          </m.div>

          <h1 id="hero-title" className="t-display mt-5 text-paper md:mt-7">
            {hero.headlineLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <m.span
                  data-reveal
                  className="block"
                  initial={{ y: "105%", opacity: 0 }}
                  animate={play ? { y: "0%", opacity: 1 } : undefined}
                  transition={lineTransition(i)}
                >
                  {line.includes(hero.highlight) ? (
                    <>
                      {lead(line).head}
                      {/* keep the key word with its neighbour so it never sits alone */}
                      <span className="whitespace-nowrap">
                        {lead(line).last}
                        {/* the key word enacts its meaning: it rises */}
                        <m.span
                          className="inline-block text-glow"
                          initial={{ y: 0 }}
                          animate={play && !instant ? { y: "-0.12em" } : undefined}
                          transition={{ duration: t(0.9), delay: t(2.0), ease: EASE_QUINT }}
                        >
                          {hero.highlight}
                        </m.span>
                      </span>
                      {line.slice(line.indexOf(hero.highlight) + hero.highlight.length)}
                    </>
                  ) : (
                    line
                  )}
                </m.span>
              </span>
            ))}
          </h1>

          <m.p
            data-reveal
            className="t-body-l measure mt-6 max-w-[34rem] text-paper md:mt-8"
            initial={{ opacity: 0, y: 16 }}
            animate={play ? { opacity: 1, y: 0 } : undefined}
            transition={instant ? fade : { duration: t(0.8), delay: t(1.75), ease: EASE_QUINT }}
          >
            {hero.subline}
          </m.p>

          <m.div
            data-reveal
            className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10"
            initial={{ opacity: 0, y: 16 }}
            animate={play ? { opacity: 1, y: 0 } : undefined}
            transition={instant ? fade : { duration: t(0.8), delay: t(1.9), ease: EASE_QUINT }}
          >
            <ButtonLink href="#contact" arrow trackLocation="hero_primary">
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href="#mend" variant="secondary" tone="ink" trackLocation="hero_secondary">
              {hero.secondaryCta}
            </ButtonLink>
          </m.div>
        </div>
      </div>

      {/* Scroll cue: the thread's tail continues down into the story (the only loop) */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 flex h-24 -translate-x-1/2 flex-col items-center md:h-28">
        <span className="t-eyebrow mb-3 text-[0.6875rem] text-slate-300">Scroll</span>
        <div className="relative w-px flex-1 overflow-hidden bg-paper/15">
          <m.span
            className="absolute inset-x-0 top-0 h-1/2 bg-paper motion-reduce:hidden"
            initial={{ y: "-100%" }}
            animate={play && !instant ? { y: ["-100%", "200%"] } : undefined}
            transition={{ duration: 2.2, delay: t(2.4), repeat: Infinity, ease: [0.65, 0, 0.35, 1], repeatDelay: 0.4 }}
          />
        </div>
      </div>
    </section>
  );
}
