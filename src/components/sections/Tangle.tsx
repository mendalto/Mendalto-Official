"use client";

import { useRef } from "react";
import { m, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { EdgeFade } from "@/components/thread/EdgeFade";
import { StoryThread } from "@/components/thread/StoryThread";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealLines } from "@/components/ui/Reveal";
import { tangle } from "@/content/site";
import { usePinned, useStoryProgress } from "@/lib/hooks";
import { tangleState } from "@/lib/thread";

/** A thread underline with one loop in it, drawn under the word "knot". */
function KnotWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        viewBox="0 0 120 26"
        className="absolute -bottom-[0.15em] left-[-4%] h-[0.32em] w-[108%] overflow-visible"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="none"
      >
        <m.path
          data-draw
          d="M2 18 C 22 18, 36 17, 50 13 C 64 9, 66 1, 58 2 C 50 3, 52 16, 66 18 C 80 20, 98 17, 118 15"
          fill="none"
          stroke="var(--sunrise)"
          strokeWidth={3}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1.1, delay: 0.9, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </span>
  );
}

function Symptom({
  text,
  index,
  progress,
  onHover,
}: {
  text: string;
  index: number;
  progress: MotionValue<number>;
  onHover: (i: number | null) => void;
}) {
  const start = 0.12 + index * 0.16;
  const opacity = useTransform(progress, [start, start + 0.1], [0.4, 1]);
  const x = useTransform(progress, [start, start + 0.1], [12, 0]);
  const bar = useTransform(progress, [start, start + 0.1], [0, 1]);
  return (
    <m.li
      style={{ opacity, x }}
      onPointerEnter={() => onHover(index)}
      onPointerLeave={() => onHover(null)}
      className="relative grid grid-cols-[auto_1fr] gap-4 py-3"
    >
      <span className="relative mt-[0.7em] block h-px w-6 overflow-hidden bg-paper-200" aria-hidden="true">
        <m.span className="absolute inset-0 origin-left bg-ink" style={{ scaleX: bar }} />
      </span>
      <p className="t-body text-ink">{text}</p>
    </m.li>
  );
}

export function Tangle() {
  const trackRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const progress = useStoryProgress(trackRef, { viewRef: artRef });
  const isDesktop = usePinned();
  const settled = useMotionValue(1); // phones: symptoms are simply all shown
  const rotate = useTransform(progress, [0, 1], [-3, 0]);
  const scale = useTransform(progress, [0, 1], [0.97, 1]);
  const exitOpacity = useTransform(progress, [0.78, 0.92], [0, 1]);
  const exitY = useTransform(progress, [0.78, 0.92], [12, 0]);

  // Hovering a symptom gently tightens the loop it's attached to.
  const t0 = useMotionValue(0);
  const t1 = useMotionValue(0);
  const t2 = useMotionValue(0);
  const t3 = useMotionValue(0);
  const raw = [t0, t1, t2, t3];
  const s0 = useSpring(t0, { stiffness: 120, damping: 18 });
  const s1 = useSpring(t1, { stiffness: 120, damping: 18 });
  const s2 = useSpring(t2, { stiffness: 120, damping: 18 });
  const s3 = useSpring(t3, { stiffness: 120, damping: 18 });
  const onHover = (i: number | null) => raw.forEach((mv, k) => mv.set(k === i ? 1 : 0));

  return (
    <section
      id="tangle"
      data-header-theme="paper"
      aria-labelledby="tangle-title"
      className="on-paper relative bg-paper text-ink"
    >
      <div ref={trackRef} className="story-track" style={{ ["--track-h" as string]: "260vh" }}>
        <div className="story-stage flex items-center">
          <div className="container-site w-full py-24 lg:py-0">
            <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:items-start lg:gap-x-6">
              <div className="lg:col-span-8">
                <Eyebrow tone="paper">{tangle.eyebrow}</Eyebrow>
                <RevealLines
                  id="tangle-title"
                  lines={tangle.headlineLines}
                  className="t-h1 lg:t-h1-stage mt-5 text-ink"
                  render={(line) => {
                    const at = line.indexOf("knot");
                    if (at < 0) return line;
                    return (
                      <>
                        {line.slice(0, at)}
                        <KnotWord>knot</KnotWord>
                        {line.slice(at + 4)}
                      </>
                    );
                  }}
                />
              </div>
              <div className="lg:col-span-4 lg:pt-9">
                <p className="t-small font-semibold text-slate">Sound familiar?</p>
                <ul className="mt-3 divide-y divide-paper-200 border-y border-paper-200" aria-label="Sound familiar?">
                  {tangle.symptoms.map((s, i) => (
                    <Symptom
                      key={`${i}-${isDesktop}`}
                      text={s}
                      index={i}
                      progress={isDesktop ? progress : settled}
                      onHover={onHover}
                    />
                  ))}
                </ul>
              </div>
            </div>

            {/* The knot: full-width, continuous with the Mend that follows */}
            <div ref={artRef} className="relative mt-8 lg:mt-4">
              <m.div
                style={{ scale }}
                className="relative -mx-[var(--gutter-outer)] overflow-hidden"
              >
                <EdgeFade tone="paper" right="8%" />
                <StoryThread
                  progress={progress}
                  extra={[s0, s1, s2, s3]}
                  stateAt={(p, tight) => tangleState(p, tight)}
                  rotate={rotate}
                  strokeWidth={2.75}
                  viewBox="0 36 1000 300"
                  className="mx-auto h-auto max-h-[30vh] w-full max-w-[1040px]"
                />
              </m.div>
              <m.p
                style={{ opacity: exitOpacity, y: exitY }}
                className="t-h3 mt-2 text-center text-ink"
              >
                {tangle.exit}
              </m.p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
