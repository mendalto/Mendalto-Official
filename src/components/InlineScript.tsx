"use client";

/**
 * Inline script that runs during HTML parsing, before first paint
 * (Next docs: guides/preventing-flash-before-hydration). The type switch
 * stops React's dev warning about rendering <script> on the client.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
