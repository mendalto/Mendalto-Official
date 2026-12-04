"use client";

import { useEffect, useRef } from "react";
import { animate, m, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { EdgeFade } from "@/components/thread/EdgeFade";
import { StoryThread } from "@/components/thread/StoryThread";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { alto } from "@/content/site";
import { useSeen, useStoryProgress } from "@/lib/hooks";
import { altoState, threadEnd } from "@/lib/thread";

/** "Up" enacts its meaning: it rises above the baseline, in Glow. */
function UpWord() {
  return (
    <m.span
      className="inline-block text-glow"
      initial={{ y: "0.2em" }}
      whileInView={{ y: "-0.14em" }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      Up
    </m.span>
  );
}

/** Counts up once when half visible; tabular numerals so nothing jitters. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const seen = useSeen();
  const count = useMotionValue(value); // server/no-JS: the final figure
  const shown = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (reduce || seen) {
      count.set(value);
      return;
    }
    if (!inView) {
      count.set(0);
      return;
    }
    const c = animate(count, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [inView, reduce, seen, value, count]);

  return (
    <span ref={ref} className="tabular">
      <span aria-hidden="true">
        <m.span>{shown}</m.span>
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
}

export function Alto() {
  const trackRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const progress = useStoryProgress(trackRef, { viewRef: artRef, duration: 2.4 });

  const dotX = useTransform(progress, (p) => threadEnd(altoState(p))[0]);
  const dotY = useTransform(progress, (p) => threadEnd(altoState(p))[1]);
  const dotScale = useTransform(progress, [0.62, 0.86], [0, 1]);
  const lit = useTransform(progress, [0.86, 1], [0, 1]);
  const haloOpacity = useTransform(lit, [0, 1], [0, 0.12]);

  return (
    <section
      id="alto"
      data-header-theme="ink"
      aria-labelledby="alto-title"
      className="relative bg-ink text-paper"
    >
      <div ref={trackRef} className="story-track" style={{ ["--track-h" as string]: "200vh" }}>
        <div className="story-stage flex items-center">
          <div className="container-site w-full pt-16 lg:py-0">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <Eyebrow tone="ink">{alto.eyebrow}</Eyebrow>
                <RevealLines
                  id="alto-title"
                  lines={alto.headlineLines}
                  className="t-h1 lg:t-h1-stage mt-5 text-paper"
                  render={(line) =>
                    line.startsWith("Up") ? (
                      <>
                        <UpWord /> is the point.
                      </>
                    ) : (
                      line
                    )
                  }
                />
              </div>
              <Reveal className="lg:col-span-5" delay={0.15}>
                <p className="t-body-l text-paper">{alto.lead}</p>
              </Reveal>
            </div>

            <div
              ref={artRef}
              className="relative -mx-[var(--gutter-outer)] mt-6 overflow-hidden"
            >
              <EdgeFade tone="ink" left="10%" />
              <StoryThread
                progress={progress}
                stateAt={(p) => altoState(p)}
                tone="paper"
                strokeWidth={2.75}
                viewBox="0 -20 1000 460"
                className="mx-auto h-auto max-h-[44vh] w-full max-w-[1180px]"
              >
                {/* the bright point: lights in Glow when the line arrives */}
                <defs>
                  <radialGradient id="alto-halo">
                    <stop offset="0%" stopColor="var(--glow)" stopOpacity="1" />
                    <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <m.circle cx={dotX} cy={dotY} r={90} fill="url(#alto-halo)" style={{ opacity: haloOpacity }} />
                <m.circle
                  cx={dotX}
                  cy={dotY}
                  r={11}
                  fill="var(--sunrise)"
                  style={{ scale: dotScale, transformBox: "fill-box", transformOrigin: "center" }}
                />
                <m.circle
                  cx={dotX}
                  cy={dotY}
                  r={11}
                  fill="var(--glow)"
                  style={{ opacity: lit, scale: dotScale, transformBox: "fill-box", transformOrigin: "center" }}
                />
              </StoryThread>
            </div>
          </div>
        </div>
      </div>

      {/* Outcome pillars */}
      <div className="alto-pillars container-site pb-24 pt-10 lg:pb-32">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {alto.pillars.map((p, i) => (
            <Reveal
              as="li"
              key={p.name}
              delay={i * 0.08}
              className="flex flex-col rounded-[24px] border border-paper/[0.08] p-7 lg:p-9"
            >
              <p className="t-eyebrow text-slate-300">Outcome 0{i + 1}</p>
              <h3 className="t-h3 mt-3 text-paper">{p.name}</h3>
              <p className="mt-6 text-[clamp(3rem,2.4rem+2.6vw,4.5rem)] font-semibold leading-none tracking-[-0.03em] text-glow">
                <Counter value={p.metric.value} suffix={p.metric.suffix} />
              </p>
              <p className="t-small mt-3 text-slate-300">{p.metric.label}</p>
              <p className="t-body mt-6 border-t border-paper/[0.08] pt-6 text-paper">{p.body}</p>
            </Reveal>
          ))}
        </ul>
        <p className="t-small mt-6 text-slate-300">
          <span aria-hidden="true">* </span>
          {alto.metricsNote}
        </p>
      </div>
    </section>
  );
}
