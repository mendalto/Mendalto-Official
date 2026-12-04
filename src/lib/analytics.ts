/**
 * Privacy-friendly analytics shim (PRD §7.4). Sends to Plausible or Vercel
 * Web Analytics if either is loaded; otherwise a no-op. No cookies.
 */
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props }) => void;
    va?: (event: "event", payload: { name: string; data?: Props }) => void;
  }
}

export type AnalyticsEvent =
  | "cta_click"
  | "package_select"
  | "form_start"
  | "form_field_error"
  | "form_submit"
  | "email_copy"
  | "scroll_depth"
  | "diagnostic_answer"
  | "diagnostic_complete";

export function track(event: AnalyticsEvent, props?: Props) {
  if (typeof window === "undefined") return;
  try {
    window.plausible?.(event, props ? { props } : undefined);
    window.va?.("event", { name: event, data: props });
    if (process.env.NODE_ENV === "development") console.debug("[track]", event, props ?? "");
  } catch {
    /* analytics must never break the page */
  }
}
