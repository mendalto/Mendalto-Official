"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { buttonClass, Sweep } from "@/components/ui/button-styles";
import { diagnostic, type PackageId } from "@/content/site";
import { track } from "@/lib/analytics";
import { prefillBrief, selectPackage } from "@/lib/package-bus";
import { MARK_DOT, MARK_DOT_R, MARK_PATH, MARK_STROKE, MARK_VIEWBOX, tangleState, threadPath } from "@/lib/thread";

type Card = (typeof diagnostic.cards)[number];
type Answer = { card: Card; yes: boolean };

const EASE = [0.22, 1, 0.36, 1] as const;
const SWIPE_DISTANCE = 110;
const SWIPE_VELOCITY = 600;

/* A small knot drawn from the same thread geometry as the scroll story. */
const MINI_KNOT = threadPath(tangleState(1));

/** Exiting card flies off in the swipe direction (custom = -1 | 1). */
const cardVariants = {
  enter: { opacity: 0, scale: 0.96, y: 14 },
  center: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
  exit: (dir: number) => ({
    x: dir * 640,
    rotate: dir * 18,
    opacity: 0,
    transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

function CardFace({ card, index, total }: { card: Card; index: number; total: number }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[24px] bg-paper p-7 text-ink sm:p-9">
      {/* Sunrise accent: the 10% */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-sunrise" />
      <p className="t-eyebrow tabular text-slate">
        Problem {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>
      <p className="t-h2 mt-6 text-ink">“{card.problem}”</p>
      <p className="t-body mt-4 text-slate">{card.detail}</p>
      <svg
        viewBox="250 40 500 300"
        aria-hidden="true"
        className="pointer-events-none mt-auto h-20 w-auto self-end opacity-90 sm:h-24"
      >
        <path
          d={MINI_KNOT}
          fill="none"
          stroke="var(--ink)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/** The top card: draggable with spring physics, tilts and shows a stamp as it moves. */
function SwipeCard({
  card,
  index,
  total,
  onDecide,
}: {
  card: Card;
  index: number;
  total: number;
  onDecide: (yes: boolean) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-260, 260], [-14, 14]);
  const yesOpacity = useTransform(x, [24, SWIPE_DISTANCE], [0, 1]);
  const noOpacity = useTransform(x, [-SWIPE_DISTANCE, -24], [1, 0]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) onDecide(true);
    else if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) onDecide(false);
  };

  return (
    <m.div
      className="absolute inset-0 z-10 cursor-grab touch-pan-y active:cursor-grabbing"
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      dragTransition={{ bounceStiffness: 320, bounceDamping: 22 }}
      onDragEnd={onDragEnd}
      variants={cardVariants}
      initial="enter"
      animate="center"
      exit="exit"
      whileTap={{ scale: 1.01 }}
    >
      <CardFace card={card} index={index} total={total} />
      {/* Stamps */}
      <m.span
        aria-hidden="true"
        style={{ opacity: yesOpacity }}
        className="t-eyebrow pointer-events-none absolute bottom-8 left-7 -rotate-6 rounded-[8px] border-2 border-sunrise bg-paper px-3 py-1.5 text-[0.875rem] text-ink sm:bottom-9 sm:left-9"
      >
        This is me
      </m.span>
      <m.span
        aria-hidden="true"
        style={{ opacity: noOpacity }}
        className="t-eyebrow pointer-events-none absolute bottom-8 left-7 rotate-6 rounded-[8px] border-2 border-slate bg-paper px-3 py-1.5 text-[0.875rem] text-slate sm:bottom-9 sm:left-9"
      >
        Not me
      </m.span>
    </m.div>
  );
}

/** Final screen: the thread draws and the dot lights up. */
function Match({ answers, onRestart }: { answers: Answer[]; onRestart: () => void }) {
  const matched = answers.filter((a) => a.yes);
  const any = matched.length > 0;

  const go = () => {
    const pkg: PackageId = matched[0]?.card.package ?? "unsure";
    if (any) {
      prefillBrief(
        `From the founder diagnostic: ${matched.map((a) => a.card.problem.replace(/\.$/, "")).join("; ")}.\n\nMore about my startup: `,
      );
    }
    track("cta_click", { location: "diagnostic_match" });
    selectPackage(pkg);
  };

  return (
    <m.div
      key="match"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="relative flex min-h-[25rem] flex-col overflow-hidden rounded-[24px] bg-paper p-7 text-ink sm:min-h-[26rem] sm:p-9"
      role="status"
      aria-live="polite"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-sunrise" />
      <div className="flex items-start justify-between gap-6">
        <p className="t-eyebrow text-slate">{diagnostic.match.eyebrow}</p>
        <svg viewBox={MARK_VIEWBOX} className="h-14 w-auto shrink-0 overflow-visible" aria-hidden="true">
          <m.path
            d={MARK_PATH}
            fill="none"
            stroke="var(--ink)"
            strokeWidth={MARK_STROKE}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
          />
          <m.circle
            cx={MARK_DOT.cx}
            cy={MARK_DOT.cy}
            r={MARK_DOT_R}
            fill="var(--sunrise)"
            style={{ transformOrigin: `${MARK_DOT.cx}px ${MARK_DOT.cy}px`, transformBox: "view-box" }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.2 }}
          />
        </svg>
      </div>

      <h3 className="t-h2 mt-4 text-ink">{any ? diagnostic.match.title : diagnostic.match.none}</h3>

      {any && (
        <ul className="mt-6 space-y-2.5">
          {matched.map((a, i) => (
            <m.li
              key={a.card.id}
              className="t-small flex gap-3 text-ink"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.08, duration: 0.4, ease: EASE }}
            >
              <Check aria-hidden="true" className="mt-[3px] size-4 shrink-0 text-ink" strokeWidth={2.5} />
              {a.card.problem}
            </m.li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:items-center">
        <a
          href="#contact"
          data-cursor="primary"
          onClick={(e) => {
            e.preventDefault();
            go();
          }}
          className={`${buttonClass("primary", "paper")} min-h-16 w-full px-8 text-lg sm:w-auto`}
        >
          <Sweep />
          <span className="relative transition-colors duration-200 group-hover:text-paper">
            {diagnostic.match.cta}
          </span>
          <ArrowRight aria-hidden="true" className="relative size-5 transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-paper" />
        </a>
        <button
          type="button"
          onClick={onRestart}
          className="t-small inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px] px-4 font-semibold text-slate hover:text-ink"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          {diagnostic.match.restart}
        </button>
      </div>
    </m.div>
  );
}

export function Diagnostic() {
  const cards = diagnostic.cards;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [dir, setDir] = useState<1 | -1>(1);
  const deckRef = useRef<HTMLDivElement>(null);
  const done = index >= cards.length;
  const last = answers[answers.length - 1];

  const decide = (yes: boolean) => {
    if (done) return;
    const card = cards[index];
    setDir(yes ? 1 : -1);
    setAnswers((a) => [...a, { card, yes }]);
    setIndex((i) => i + 1);
    track("diagnostic_answer", { card: card.id, answer: yes ? "yes" : "no" });
    if (index + 1 >= cards.length) {
      track("diagnostic_complete", { matches: answers.filter((a) => a.yes).length + (yes ? 1 : 0) });
    }
  };

  const restart = () => {
    setAnswers([]);
    setIndex(0);
    deckRef.current?.focus();
  };

  return (
    <section
      id="diagnostic"
      data-header-theme="ink"
      aria-labelledby="diagnostic-title"
      className="relative bg-ink pb-16 pt-12 text-paper lg:pb-24 lg:pt-16"
    >
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
        {/* Left: heading, progress, Mendalto solution */}
        <div className="lg:col-span-5">
          <Eyebrow tone="ink">{diagnostic.eyebrow}</Eyebrow>
          <RevealLines id="diagnostic-title" lines={diagnostic.headlineLines} className="t-h1 mt-5 text-paper" />
          <Reveal delay={0.1}>
            <p className="t-body-l mt-6 max-w-md text-paper">{diagnostic.lead}</p>
          </Reveal>

          {/* Progress: one segment per card */}
          <div className="mt-8 flex max-w-xs gap-2" aria-hidden="true">
            {cards.map((c, i) => (
              <span key={c.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-paper/[0.12]">
                <m.span
                  className={`block h-full origin-left ${answers[i]?.yes ? "bg-sunrise" : "bg-paper"}`}
                  initial={false}
                  animate={{ scaleX: i < index ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </span>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {done ? "All cards answered." : `Card ${index + 1} of ${cards.length}: ${cards[index].problem}`}
          </p>

          {/* The Mendalto solution fades in for the card just swiped */}
          <div className="mt-10 min-h-[11rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              {last ? (
                <m.div
                  key={last.card.id + String(answers.length)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: EASE, delay: 0.15 }}
                  className="border-l-2 border-glow pl-5"
                >
                  <p className="t-eyebrow text-glow">{last.yes ? "The Mendalto solution" : "Not you? If it ever is:"}</p>
                  <p className="t-small mt-2 font-semibold text-slate-300">“{last.card.problem}”</p>
                  <p className="t-body mt-3 max-w-md text-paper">{last.card.solution}</p>
                </m.div>
              ) : (
                <m.p
                  key="hint"
                  className="t-small max-w-sm text-slate-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Drag the card, use the buttons, or press ← and → on your keyboard. Each answer shows how we&rsquo;d
                  fix it.
                </m.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: the deck */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div
            ref={deckRef}
            tabIndex={0}
            role="group"
            aria-roledescription="card deck"
            aria-label="Founder problems. Use left and right arrow keys to answer."
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                decide(true);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                decide(false);
              }
            }}
            className={`relative mx-auto w-full max-w-[30rem] rounded-[24px] outline-offset-4 ${
              done ? "min-h-[25rem] sm:min-h-[26rem]" : "h-[25rem] sm:h-[26rem]"
            }`}
          >
            {done ? (
              <Match answers={answers} onRestart={restart} />
            ) : (
              <>
                {/* Cards waiting underneath: depth without shadows */}
                {/* Next card shows its face (inert); the one after is a plain edge */}
                {cards.slice(index + 1, index + 3).map((c, k) => (
                  <m.div
                    key={c.id}
                    aria-hidden="true"
                    inert
                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] bg-paper-200"
                    initial={false}
                    animate={{ y: (k + 1) * 14, scale: 1 - (k + 1) * 0.05, opacity: k === 0 ? 1 : 0.5 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    style={{ zIndex: 5 - k }}
                  >
                    {k === 0 && (
                      <div className="h-full opacity-60">
                        <CardFace card={c} index={index + 1} total={cards.length} />
                      </div>
                    )}
                  </m.div>
                ))}
                <AnimatePresence custom={dir} initial={false}>
                  <SwipeCard
                    key={cards[index].id}
                    card={cards[index]}
                    index={index}
                    total={cards.length}
                    onDecide={decide}
                  />
                </AnimatePresence>
              </>
            )}
          </div>

          {!done && (
            <div className="mx-auto mt-12 flex w-full max-w-[30rem] gap-3">
              <button
                type="button"
                onClick={() => decide(false)}
                className={`${buttonClass("secondary", "ink")} flex-1`}
              >
                <X aria-hidden="true" className="size-4" />
                Not me
              </button>
              <button
                type="button"
                data-cursor="primary"
                onClick={() => decide(true)}
                className={`${buttonClass("primary", "ink")} flex-1`}
              >
                <Sweep />
                <Check aria-hidden="true" className="relative size-4 transition-colors duration-200 group-hover:text-paper" />
                <span className="relative transition-colors duration-200 group-hover:text-paper">This is me</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
                                            }
