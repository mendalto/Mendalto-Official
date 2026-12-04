"use client";

import { useEffect } from "react";
import { SEEN_KEY } from "@/lib/seen";

/**
 * Remembers that the visitor scrolled past the story (the section with id
 * `after` came into view). Only takes effect on the next visit, so nothing
 * changes under the visitor mid-scroll.
 */
export function StorySeen({ after }: { after: string }) {
  useEffect(() => {
    const el = document.getElementById(after);
    if (!el) return;
    try {
      if (localStorage.getItem(SEEN_KEY) === "1") return;
    } catch {
      return; // storage blocked: always show the full story
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        try {
          localStorage.setItem(SEEN_KEY, "1");
        } catch {
          /* private mode */
        }
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [after]);
  return null;
}
