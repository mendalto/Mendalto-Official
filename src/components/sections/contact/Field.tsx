"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, m, useAnimate, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Small thread checkmark that draws itself in `success`. */
export function ThreadCheck({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <m.svg
          key="check"
          viewBox="0 0 24 24"
          className="size-5"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <m.path
            d="M4 13.5 C 6 14, 8 16, 9.5 18 C 12 12, 15.5 8, 20 5"
            fill="none"
            stroke="var(--success)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
          />
        </m.svg>
      )}
    </AnimatePresence>
  );
}

export function FieldMessage({ id, error, warning }: { id: string; error?: string; warning?: string }) {
  const msg = error ?? warning;
  return (
    <div id={id} aria-live="polite" className="min-h-[1.375rem]">
      <AnimatePresence mode="wait" initial={false}>
        {msg && (
          <m.p
            key={msg}
            className="t-small mt-2 flex items-start gap-2 text-slate-300"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <span
              aria-hidden="true"
              className={`mt-[7px] size-1.5 shrink-0 rounded-full ${error ? "bg-error" : "bg-glow"}`}
            />
            {msg}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}

type Common = {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  onFocus?: () => void;
  error?: string;
  warning?: string;
  valid?: boolean;
  /** increments to trigger a single shake */
  shakeKey?: number;
  required?: boolean;
  helper?: React.ReactNode;
  autoComplete?: string;
};

/**
 * Floating-label field (PRD §5.5): label sits inside as a placeholder and
 * glides up on focus/fill (transform only). Slate border, Sunrise underline
 * that draws outward from the centre on focus.
 */
export function Field({
  label,
  name,
  value,
  onChange,
  onBlur,
  onFocus,
  error,
  warning,
  valid,
  shakeKey = 0,
  required,
  helper,
  autoComplete,
  type = "text",
  multiline = false,
  maxLength,
  inputMode,
}: Common & {
  type?: string;
  multiline?: boolean;
  maxLength?: number;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  const id = useId();
  const msgId = `${id}-msg`;
  const helpId = `${id}-help`;
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;
  const reduce = useReducedMotion();
  const taRef = useRef<HTMLTextAreaElement>(null);
  const [scope, animate] = useAnimate<HTMLDivElement>();

  // Invalid fields shake 4px once (skipped under reduced motion).
  useEffect(() => {
    if (shakeKey > 0 && !reduce && scope.current) {
      animate(scope.current, { x: [0, -4, 4, -4, 4, 0] }, { duration: 0.4 });
    }
  }, [shakeKey, reduce, animate, scope]);

  // Auto-grow the textarea
  useLayoutEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 420)}px`;
  }, [value]);

  const describedBy = [helper ? helpId : null, msgId].filter(Boolean).join(" ");
  const shared = {
    id,
    name,
    value,
    required,
    autoComplete,
    maxLength,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    onFocus: () => {
      setFocused(true);
      onFocus?.();
    },
    onBlur: () => {
      setFocused(false);
      onBlur?.();
    },
    className: `peer block w-full resize-none rounded-[12px] border bg-paper/[0.04] px-4 pb-2.5 pt-7 text-base text-paper outline-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow ${
      error ? "border-error" : focused ? "border-sunrise" : "border-slate hover:border-slate-300/60"
    } ${multiline ? "min-h-36" : "h-16"}`,
  };

  return (
    <div>
      <div ref={scope} className="relative">
        {multiline ? (
          <textarea
            ref={taRef}
            rows={4}
            {...shared}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : (
          <input
            type={type}
            inputMode={inputMode}
            {...shared}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 top-5 origin-left text-base transition-[transform,color] duration-200 ease-[var(--ease-out-quint)] ${
            floated ? "-translate-y-3 scale-[0.8] text-slate-300" : "text-slate-300"
          }`}
        >
          {label}
          {required ? (
            <span aria-hidden="true" className="text-slate-300">
              {"\u00a0*"}
            </span>
          ) : (
            <span className="text-slate-300"> (optional)</span>
          )}
        </label>
        {/* Sunrise underline draws outward from the centre */}
        <m.span
          aria-hidden="true"
          className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-sunrise"
          initial={false}
          animate={{ scaleX: focused && !error ? 1 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        />
        <span className="absolute right-3 top-5">
          <ThreadCheck show={!!valid && !error} />
        </span>
      </div>
      <div className="flex items-start justify-between gap-4">
        <FieldMessage id={msgId} error={error} warning={!error ? warning : undefined} />
        {helper && (
          <span id={helpId} className="t-small mt-2 shrink-0 text-slate-300">
            {helper}
          </span>
        )}
      </div>
    </div>
  );
}

export function SelectField({
  label,
  name,
  value,
  onChange,
  options,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        className={`peer block h-16 w-full appearance-none rounded-[12px] border bg-paper/[0.04] px-4 pb-2.5 pt-7 text-base text-paper outline-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow ${
          focused ? "border-sunrise" : "border-slate hover:border-slate-300/60"
        }`}
      >
        <option value="" className="bg-ink">
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-ink">
            {o}
          </option>
        ))}
      </select>
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-5 origin-left -translate-y-3 scale-[0.8] text-base text-slate-300"
      >
        {label} <span>(optional)</span>
      </label>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate-300"
      >
        <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <m.span
        aria-hidden="true"
        className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-sunrise"
        initial={false}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3, ease: EASE }}
      />
    </div>
  );
}
