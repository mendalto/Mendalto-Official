"use client";

import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics";

import { buttonClass, Sweep, type Tone, type Variant } from "./button-styles";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  tone = "ink",
  className = "",
  arrow = false,
  trackLocation,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  tone?: Tone;
  className?: string;
  arrow?: boolean;
  trackLocation?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      data-cursor={variant === "primary" ? "primary" : "link"}
      className={`${buttonClass(variant, tone)} ${className}`}
      onClick={(e) => {
        if (trackLocation) track("cta_click", { location: trackLocation });
        onClick?.(e);
      }}
    >
      {variant === "primary" && <Sweep />}
      <span className={`relative ${variant === "primary" ? "transition-colors duration-200 group-hover:text-paper" : ""}`}>
        {children}
      </span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className={`relative size-4 transition-[transform,color] duration-200 group-hover:translate-x-1 ${variant === "primary" ? "group-hover:text-paper" : ""}`}
        />
      )}
    </a>
  );
}

export { buttonClass, Sweep };
