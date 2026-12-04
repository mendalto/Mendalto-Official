import Image from "next/image";

/**
 * Official lockups from the Concept A · Rising Thread asset pack, used as
 * supplied (PRD §4.4: never redrawn or recoloured). Header uses the
 * no-tagline lockup; hero/footer use the tagline lockup.
 */
const FILES = {
  dark: { tag: "/brand/mendalto-logo-for-dark-bg.svg", plain: "/brand/mendalto-logo-for-dark-bg-no-tagline.svg" },
  light: { tag: "/brand/mendalto-logo-for-light-bg.svg", plain: "/brand/mendalto-logo-for-light-bg-no-tagline.svg" },
} as const;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Logo({
  tone,
  tagline = false,
  className = "",
  size = "md",
  priority = false,
}: {
  tone: "light" | "dark";
  tagline?: boolean;
  className?: string;
  size?: "md" | "lg";
  priority?: boolean;
}) {
  // Intrinsic sizes from the supplied files: 660×138 (no tagline), 660×157 (tagline).
  const h = tagline ? 157 : 138;
  // Rendered widths stay above the 120 px minimum for the full lockup.
  const width = size === "lg" ? 240 : 150;
  return (
    <Image
      src={`${basePath}${FILES[tone][tagline ? "tag" : "plain"]}`}
      alt="mendalto"
      width={width}
      height={Math.round((width * h) / 660)}
      priority={priority}
      unoptimized
      className={`block h-auto ${className}`}
      style={{ width }}
    />
  );
}
