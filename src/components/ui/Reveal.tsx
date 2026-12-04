"use client";

import { m } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const lineVariants = (delay: number) => ({
  hidden: { y: "105%", opacity: 0 },
  shown: {
    y: "0%",
    opacity: 1,
    transition: {
      y: { duration: 0.9, ease: EASE, delay },
      opacity: { duration: 0.2, delay },
    },
  },
});

/**
 * Headline that reveals line by line with a masked slide-up (PRD §5.1).
 * `lines` are authored phrases; each phrase is masked as one block so
 * wrapping on narrow screens never breaks the effect.
 */
export function RevealLines({
  as = "h2",
  lines,
  className = "",
  id,
  delay = 0,
  render,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  lines: readonly string[];
  className?: string;
  id?: string;
  delay?: number;
  /** optional custom renderer for a line's content */
  render?: (line: string, i: number) => React.ReactNode;
}) {
  // The heading itself is observed: the masked lines start clipped by their
  // overflow-hidden wrappers, so an observer on them would never fire.
  const Tag = m[as];
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
    >
      {/* Phones: one masked block, so text wraps naturally */}
      <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em] lg:hidden">
        <m.span data-reveal className="block" variants={lineVariants(delay)}>
          {lines.map((line, i) => (
            <span key={i}>
              {i > 0 && " "}
              {render ? render(line, i) : line}
            </span>
          ))}
        </m.span>
      </span>
      {/* Desktop: authored lines, each revealed by its own mask */}
      {lines.map((line, i) => (
        <span key={i} className="hidden overflow-hidden pb-[0.18em] -mb-[0.18em] lg:block">
          <m.span data-reveal className="block" variants={lineVariants(delay + i * 0.08)}>
            {render ? render(line, i) : line}
          </m.span>
        </span>
      ))}
    </Tag>
  );
}

/** Fade-up entrance for supporting content. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "p" | "section" | "article";
  y?: number;
}) {
  const Comp = m[as];
  return (
    <Comp
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}
