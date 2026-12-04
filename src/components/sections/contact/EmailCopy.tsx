"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { track } from "@/lib/analytics";

/** mailto link + one-click copy with "Copied" feedback for 1.5s (PRD §5.5). */
export function EmailCopy({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback for older browsers / insecure contexts
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    track("email_copy", { email });
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex items-center justify-between gap-3 border-b border-paper/[0.08] py-3">
      <a href={`mailto:${email}`} className="link-draw t-small min-w-0 font-semibold text-paper [overflow-wrap:anywhere]">
        {email}
      </a>
      <div className="relative shrink-0">
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? `Copied ${email}` : `Copy ${email}`}
          className="inline-flex size-11 items-center justify-center rounded-[12px] border border-paper/[0.12] text-paper transition-colors hover:border-paper/40 hover:bg-paper/[0.06]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <m.span key="c" initial={{ scale: 0.4, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <Check aria-hidden="true" className="size-4 text-glow" strokeWidth={2.5} />
              </m.span>
            ) : (
              <m.span key="i" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <Copy aria-hidden="true" className="size-4" />
              </m.span>
            )}
          </AnimatePresence>
        </button>
        <AnimatePresence>
          {copied && (
            <m.span
              role="status"
              className="t-small absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-[8px] bg-paper px-2.5 py-1 font-semibold text-ink"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.18 }}
            >
              Copied
            </m.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
