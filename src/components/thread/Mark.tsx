import { MARK_DOT, MARK_DOT_R, MARK_PATH, MARK_STROKE, MARK_VIEWBOX } from "@/lib/thread";

/**
 * Rising Thread mark with the exact path, stroke (10) and dot (r 9) of the
 * supplied mendalto-mark-navy/cream.svg files, inlined so it can be coloured
 * from tokens.
 */
export function Mark({
  tone = "ink",
  className,
  strokeWidth = MARK_STROKE,
  title,
}: {
  tone?: "ink" | "paper";
  className?: string;
  strokeWidth?: number;
  title?: string;
}) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path
        d={MARK_PATH}
        fill="none"
        stroke={tone === "ink" ? "var(--ink)" : "var(--paper)"}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT_R} fill="var(--sunrise)" />
    </svg>
  );
}
