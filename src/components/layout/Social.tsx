"use client";

import { useState } from "react";

const ICONS = {
  youtube: (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.5 9.5v5l4.25-2.5z" fill="currentColor" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  ),
};

const LABEL = { youtube: "YouTube", instagram: "Instagram" };

/**
 * Social icon (PRD §5.7). With no URL it is inactive: 60% Slate-300, no href,
 * not announced as a link, "Coming soon" tooltip on hover/focus.
 * Setting a URL in content/site.ts makes it live with no redesign.
 */
export function Social({ kind, url }: { kind: keyof typeof ICONS; url: string }) {
  const [tip, setTip] = useState(false);
  const cls =
    "inline-flex size-11 items-center justify-center rounded-[12px] border border-paper/[0.08] text-slate-300";

  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={LABEL[kind]} className={`${cls} hover:text-paper`}>
        {ICONS[kind]}
      </a>
    );
  }
  return (
    <span className="relative">
      <button
        type="button"
        aria-disabled="true"
        aria-label={`${LABEL[kind]}, coming soon`}
        onPointerEnter={() => setTip(true)}
        onPointerLeave={() => setTip(false)}
        onFocus={() => setTip(true)}
        onBlur={() => setTip(false)}
        className={`${cls} cursor-default opacity-60`}
      >
        {ICONS[kind]}
      </button>
      <span
        aria-hidden="true"
        className={`t-small pointer-events-none absolute bottom-full left-0 mb-2 whitespace-nowrap rounded-[8px] bg-paper px-2.5 py-1 font-semibold text-ink transition-[opacity,transform] duration-150 ${
          tip ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        }`}
      >
        Coming soon
      </span>
    </span>
  );
}
