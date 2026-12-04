"use client";

import { useRef, useState } from "react";
import { m, useMotionValueEvent } from "framer-motion";
import { EdgeFade } from "@/components/thread/EdgeFade";
import { StoryThread } from "@/components/thread/StoryThread";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { mend } from "@/content/site";
import { useStoryProgress } from "@/lib/hooks";
import { mendState, mendStepIndex } from "@/lib/thread";

/** "straight" is underlined by a perfectly straight Sunrise line. */
function StraightWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <m.span
        aria-hidden="true"
        data-reveal
        className="absolute -bottom-[0.06em] left-0 h-[3px] w-full origin-left rounded-full bg-sunrise"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.9, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
      />
    </span>
  );
}

export function Mend() {
  const trackRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const progress = useStoryProgress(trackRef, { viewRef: artRef, duration: 3.2 });
  const [active, setActive] = useState(3);
  const activeRef = useRef(3);
  useMotionValueEvent(progress, "change", (p) => {
    const i = mendStepIndex(p);
    if (i !== activeRef.current) {
      activeRef.current = i;
      setActive(i);
    }
  });

  return (
    <section
      id="mend"
      data-header-theme="paper"
      aria-labelledby="mend-title"
      className="on-paper relative bg-paper text-ink"
    >
      <div ref={trackRef} className="story-track" style={{ ["--track-h" as string]: "320vh" }}>
        <div className="story-stage flex items-center">
          <div className="container-site w-full py-24 lg:py-0">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Eyebrow tone="paper">{mend.eyebrow}</Eyebrow>
                <RevealLines
                  id="mend-title"
                  lines={mend.headlineLines}
                  className="t-h1 lg:t-h1-stage mt-5 text-ink"
                  render={(line) =>
                    line.endsWith("straight.") ? (
                      <>
                        pull it <StraightWord>straight</StraightWord>.
                      </>
                    ) : (
                      line
                    )
                  }
                />
              </div>
              <Reveal className="lg:col-span-4" delay={0.15}>
                <p className="t-body text-slate">{mend.lead}</p>
              </Reveal>
            </div>

            {/* The thread unties one loop per step */}
            <div
              ref={artRef}
              className="relative -mx-[var(--gutter-outer)] my-6 overflow-hidden lg:my-2"
            >
              <EdgeFade tone="paper" right="8%" />
              <StoryThread
                progress={progress}
                stateAt={(p) => mendState(p)}
                strokeWidth={2.75}
                viewBox="0 36 1000 300"
                className="mx-auto h-auto max-h-[30vh] w-full max-w-[1040px]"
              />
            </div>

            {/* Method rail */}
            <ol className="relative grid grid-cols-1 gap-0 border-t border-paper-200 sm:grid-cols-2 lg:grid-cols-4" aria-label="Our method">
              {mend.steps.map((step, i) => {
                const isActive = i === active;
                const done = i < active;
                return (
                  <li
                    key={step.name}
                    aria-current={isActive ? "step" : undefined}
                    className="relative border-b border-paper-200 py-5 sm:pr-6 lg:border-b-0 lg:py-6"
                  >
                    {/* active-step indicator in Sunrise */}
                    <span
                      aria-hidden="true"
                      className={`absolute -top-px left-0 h-[3px] origin-left transition-[transform,background-color] duration-500 ease-[var(--ease-out-quint)] ${
                        isActive ? "w-full scale-x-100 bg-sunrise" : done ? "w-full scale-x-100 bg-ink" : "w-full scale-x-0 bg-ink"
                      }`}
                    />
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="t-h3 text-ink">
                        <span className="tabular mr-3 text-slate">0{i + 1}</span>
                        {step.name}
                      </h3>
                      <span className="t-small whitespace-nowrap text-slate">{step.duration}</span>
                    </div>
                    <p className="t-small mt-3 text-slate lg:min-h-[4.25rem]">{step.what}</p>
                    <p className="t-small mt-3 text-ink">
                      <span className="text-slate">You get: </span>
                      <span className="font-semibold">{step.deliverable}</span>
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
