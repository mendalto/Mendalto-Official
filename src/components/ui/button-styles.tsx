/* Shared button styles: safe to import from server and client components. */

export type Variant = "primary" | "secondary";
export type Tone = "ink" | "paper"; // section background the button sits on

const base =
  "group relative inline-flex min-h-14 items-center justify-center gap-2 overflow-hidden rounded-[12px] px-7 text-base font-semibold transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out-quint)] active:scale-[0.98] select-none";

export function buttonClass(variant: Variant, tone: Tone) {
  if (variant === "primary") return `${base} bg-sunrise text-ink`;
  return tone === "ink"
    ? `${base} border border-paper/70 text-paper hover:border-paper hover:bg-paper/[0.06]`
    : `${base} border border-ink/80 text-ink hover:border-ink hover:bg-ink/[0.04]`;
}

/** Primary fill sweep: Sunrise-600 slides in from the left on hover. */
export function Sweep() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 origin-left scale-x-0 bg-sunrise-600 transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:scale-x-100"
    />
  );
}

