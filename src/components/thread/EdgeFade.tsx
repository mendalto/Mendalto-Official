/**
 * Fades a thread into the section background at its edges. A painted
 * gradient on top costs nothing per frame, unlike a CSS mask, which makes
 * the browser re-composite the whole morphing SVG on every scroll frame.
 */
export function EdgeFade({
  tone,
  left = "8%",
  right,
}: {
  /** the section background the thread sits on */
  tone: "paper" | "ink";
  left?: string;
  right?: string;
}) {
  const bg = tone === "paper" ? "var(--paper)" : "var(--ink)";
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10"
        style={{ width: left, background: `linear-gradient(to right, ${bg}, transparent)` }}
      />
      {right && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10"
          style={{ width: right, background: `linear-gradient(to left, ${bg}, transparent)` }}
        />
      )}
    </>
  );
}
