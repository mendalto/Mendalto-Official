"use client";

import type { PackageId } from "@/content/site";
import { track } from "@/lib/analytics";

export const PACKAGE_EVENT = "mendalto:package";
export const PREFILL_EVENT = "mendalto:prefill";

/** Pre-fill the "Describe the tangle" field (only if the visitor left it empty). */
export function prefillBrief(text: string) {
  window.dispatchEvent(new CustomEvent<string>(PREFILL_EVENT, { detail: text }));
}

/** Card CTA → scroll to the form and pre-select the package (PRD §5.4). */
export function selectPackage(id: PackageId) {
  track("package_select", { package: id });
  window.dispatchEvent(new CustomEvent<PackageId>(PACKAGE_EVENT, { detail: id }));
  const el = document.getElementById("contact");
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", "#contact");
}
