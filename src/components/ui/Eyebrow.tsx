export function Eyebrow({
  children,
  tone,
  className = "",
}: {
  children: React.ReactNode;
  tone: "ink" | "paper";
  className?: string;
}) {
  return (
    <p
      className={`t-eyebrow flex items-center gap-3 ${tone === "ink" ? "text-slate-300" : "text-slate"} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-8 ${tone === "ink" ? "bg-slate-300/60" : "bg-slate/50"}`}
      />
      {children}
    </p>
  );
}
