"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight, RotateCw } from "lucide-react";
import { submitBrief } from "@/app/actions";
import { contact, packageLabels, site, type PackageId } from "@/content/site";
import {
  isFreeMail,
  REQUIRED_FIELDS,
  TANGLE_MAX,
  validateBrief,
  validateField,
  type BriefErrors,
  type BriefField,
  type BriefInput,
} from "@/lib/brief";
import { track } from "@/lib/analytics";
import { useFinePointer } from "@/lib/hooks";
import { PACKAGE_EVENT, PREFILL_EVENT } from "@/lib/package-bus";
import { MARK_DOT, MARK_DOT_R, MARK_PATH, MARK_STROKE, MARK_VIEWBOX } from "@/lib/thread";
import { Field, FieldMessage, SelectField, ThreadCheck } from "./Field";

const EMPTY: BriefInput = {
  name: "",
  email: "",
  company: "",
  need: "",
  tangle: "",
  budget: "",
  timeline: "",
  consent: false,
};

const NEEDS: PackageId[] = ["mvp", "rescue", "cto", "unsure"];

type Status = "idle" | "submitting" | "success" | "error";

/* -------------------------------------------------------------------------- */

/** Thin line along the form's left edge; rises as required fields become valid. */
function ProgressThread({ ratio }: { ratio: number }) {
  const complete = ratio >= 1;
  return (
    <div aria-hidden="true" className="absolute -left-6 top-2 bottom-2 hidden w-3 md:block lg:-left-10">
      <div className="absolute left-1/2 top-3 bottom-0 w-px -translate-x-1/2 bg-paper/10" />
      <m.div
        className="absolute bottom-0 left-1/2 top-3 w-px origin-bottom -translate-x-1/2 bg-paper"
        initial={false}
        animate={{ scaleY: ratio }}
        transition={{ type: "spring", stiffness: 120, damping: 22 }}
      />
      <span className="absolute left-1/2 top-0 block size-3 -translate-x-1/2 rounded-full bg-paper/[0.12]" />
      <m.span
        className="absolute left-1/2 top-0 block size-3 -translate-x-1/2 rounded-full bg-sunrise"
        initial={false}
        animate={{ opacity: complete ? 1 : 0, scale: complete ? [1, 1.35, 1] : 0.6 }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
}

/** Drawing-thread spinner for the submitting state. */
function ThreadSpinner() {
  return (
    <svg viewBox="0 0 40 20" className="h-5 w-10" aria-hidden="true">
      <m.path
        d="M2 14 C 8 14, 11 12, 13 8 C 15 3, 9 2, 8 6 C 7 10, 13 12, 18 9 L 30 4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1], opacity: [1, 1, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", times: [0, 0.75, 1] }}
      />
    </svg>
  );
}

/** "Send the brief": fill sweep, nudging arrow, magnetic pull within 40px. */
function SubmitButton({ busy }: { busy: boolean }) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  useEffect(() => {
    if (!fine || reduce) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const outside = Math.max(Math.abs(dx) - r.width / 2, Math.abs(dy) - r.height / 2, 0);
      if (outside < 40) {
        x.set(dx * 0.12);
        y.set(dy * 0.2);
      } else {
        x.set(0);
        y.set(0);
      }
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine, reduce, x, y]);

  return (
    <m.button
      ref={ref}
      type="submit"
      disabled={busy}
      aria-disabled={busy}
      data-cursor="primary"
      style={{ x: sx, y: sy }}
      className="group relative inline-flex min-h-14 w-full min-w-56 items-center justify-center overflow-hidden rounded-[12px] bg-sunrise px-7 font-semibold text-ink transition-transform duration-150 active:scale-[0.98] disabled:cursor-progress sm:w-auto"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 bg-sunrise-600 transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:scale-x-100 group-disabled:scale-x-0"
      />
      {/* both states share one grid cell so the width never changes */}
      <span className="relative grid place-items-center">
        <span
          className={`col-start-1 row-start-1 inline-flex items-center gap-2 transition-[opacity,color] duration-200 group-hover:text-paper ${busy ? "opacity-0" : "opacity-100"}`}
        >
          Send the brief
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
        <span className={`col-start-1 row-start-1 inline-flex items-center gap-2 ${busy ? "opacity-100" : "opacity-0"}`}>
          {busy && <ThreadSpinner />}
          <span className="sr-only">Sending</span>
        </span>
      </span>
    </m.button>
  );
}

/** Success: the form collapses and the full Rising Thread draws; the dot lights in Glow. */
function Success({ name }: { name: string }) {
  const reduce = useReducedMotion();
  const first = name.trim().split(/\s+/)[0];
  return (
    <m.div
      key="success"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="relative flex flex-col items-start py-6"
    >
      <div className="relative w-36 md:w-44">
        <m.div
          aria-hidden="true"
          className="absolute -right-[18%] -top-[30%] aspect-square w-[70%] rounded-full"
          style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12 }}
          transition={{ delay: reduce ? 0 : 1.4, duration: 0.8 }}
        />
        <svg viewBox={MARK_VIEWBOX} className="relative w-full overflow-visible" aria-hidden="true">
          <m.path
            d={MARK_PATH}
            fill="none"
            stroke="var(--paper)"
            strokeWidth={MARK_STROKE}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
          />
          <m.g
            style={{ transformOrigin: `${MARK_DOT.cx}px ${MARK_DOT.cy}px`, transformBox: "view-box" }}
            initial={{ scale: reduce ? 1 : 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: reduce ? 0 : 1.2 }}
          >
            <circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT_R} fill="var(--sunrise)" />
            {/* the dot lights up in Glow */}
            <m.circle
              cx={MARK_DOT.cx}
              cy={MARK_DOT.cy}
              r={MARK_DOT_R}
              fill="var(--glow)"
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: reduce ? 0 : 1.5 }}
            />
          </m.g>
        </svg>
      </div>
      <h3 className="t-h2 mt-8 text-paper" tabIndex={-1} id="brief-success">
        {contact.success.title}
      </h3>
      <p className="t-body-l mt-2 text-paper">
        {first ? `Thanks, ${first}. ` : ""}
        {contact.success.body}
      </p>
      <ol className="mt-8 space-y-4 border-t border-paper/[0.08] pt-8">
        {contact.success.next.map((step, i) => (
          <li key={step} className="t-body flex gap-4 text-paper">
            <span className="tabular t-small mt-1 text-slate-300">0{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </m.div>
  );
}

/* -------------------------------------------------------------------------- */

export function ContactForm() {
  const [values, setValues] = useState<BriefInput>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<BriefField, boolean>>>({});
  const [errors, setErrors] = useState<BriefErrors>({});
  const [shake, setShake] = useState<Partial<Record<BriefField, number>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [pulseNeed, setPulseNeed] = useState(0);
  const [, startTransition] = useTransition();
  const started = useRef(false);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Card CTA pre-selects the package, with a brief highlight pulse.
  useEffect(() => {
    const onPkg = (e: Event) => {
      const id = (e as CustomEvent<PackageId>).detail;
      setValues((v) => ({ ...v, need: id }));
      setTouched((t) => ({ ...t, need: true }));
      setErrors((er) => ({ ...er, need: undefined }));
      setPulseNeed((n) => n + 1);
    };
    // Founder diagnostic → pre-fill the description if it's still empty.
    const onPrefill = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      setValues((v) => (v.tangle.trim() ? v : { ...v, tangle: text }));
    };
    window.addEventListener(PACKAGE_EVENT, onPkg);
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => {
      window.removeEventListener(PACKAGE_EVENT, onPkg);
      window.removeEventListener(PREFILL_EVENT, onPrefill);
    };
  }, []);

  const markStarted = () => {
    if (!started.current) {
      started.current = true;
      track("form_start");
    }
  };

  const reportError = (field: BriefField, msg: string | undefined) => {
    if (msg) track("form_field_error", { field });
  };

  const set = <K extends BriefField>(field: K, value: BriefInput[K]) => {
    markStarted();
    const next = { ...values, [field]: value };
    setValues(next);
    // validate live once a field has been touched
    if (touched[field]) setErrors((er) => ({ ...er, [field]: validateField(field, next) }));
  };

  const blur = (field: BriefField) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const msg = validateField(field, values);
    if (msg && !errors[field]) {
      setShake((s) => ({ ...s, [field]: (s[field] ?? 0) + 1 }));
      reportError(field, msg);
    }
    setErrors((er) => ({ ...er, [field]: msg }));
  };

  const validCount = REQUIRED_FIELDS.filter((f) => !validateField(f, values)).length;
  const ratio = validCount / REQUIRED_FIELDS.length;
  const isValid = (f: BriefField) => !!touched[f] && !validateField(f, values);
  const emailWarning =
    isValid("email") && isFreeMail(values.email)
      ? "Looks like a personal address. That's fine, a work email just helps us reply faster."
      : undefined;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    const all = validateBrief(values);
    setTouched(Object.fromEntries(REQUIRED_FIELDS.map((f) => [f, true])));
    setErrors(all);
    const bad = Object.keys(all) as BriefField[];
    if (bad.length) {
      setShake((s) => {
        const n = { ...s };
        bad.forEach((f) => (n[f] = (n[f] ?? 0) + 1));
        return n;
      });
      bad.forEach((f) => reportError(f, all[f]));
      // focus the first invalid control
      const first = formRef.current?.querySelector<HTMLElement>(`[name="${bad[0]}"]`);
      first?.focus();
      return;
    }

    setStatus("submitting");
    setServerMsg("");
    startTransition(async () => {
      try {
        const res = await submitBrief({ ...values, website: honeypot.current?.value ?? "" });
        if (res.ok) {
          setStatus("success");
          track("form_submit", { package: values.need });
          requestAnimationFrame(() => document.getElementById("brief-success")?.focus());
          return;
        }
        if (res.reason === "invalid") {
          setErrors(res.errors);
          setStatus("idle");
          return;
        }
        setServerMsg(
          res.reason === "rate_limited"
            ? "You've sent several briefs in a short time. Please wait a little, or email us directly."
            : "Something went wrong on our side and the brief didn't send. Your details are still here.",
        );
        setStatus("error");
      } catch {
        setServerMsg("We couldn't reach the server. Check your connection; your details are still here.");
        setStatus("error");
      }
      requestAnimationFrame(() => statusRef.current?.focus());
    });
  };

  const tangleLen = values.tangle.trim().length;

  return (
    <div className="relative">
      <div aria-live="polite" className="sr-only">
        {status === "success" ? `${contact.success.title} ${contact.success.body}` : ""}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <Success name={values.name} />
        ) : (
          <m.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={submit}
            aria-label="Start a brief"
            exit={{ opacity: 0, height: 0, transition: { duration: 0.45, ease: [0.65, 0, 0.35, 1] } }}
            className="relative"
          >
            <ProgressThread ratio={ratio} />

            {/* Honeypot: hidden from people and assistive tech */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Website
                <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <AnimatePresence>
              {status === "error" && (
                <m.div
                  ref={statusRef}
                  tabIndex={-1}
                  role="alert"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-6 rounded-[12px] border border-error/70 bg-error/10 p-5"
                >
                  <p className="t-body text-paper">{serverMsg}</p>
                  <p className="t-small mt-2 text-slate-300">
                    You can also email us at{" "}
                    <a className="link-draw text-paper" href={`mailto:${site.emails[0]}`}>
                      {site.emails[0]}
                    </a>{" "}
                    or{" "}
                    <a className="link-draw text-paper" href={`mailto:${site.emails[1]}`}>
                      {site.emails[1]}
                    </a>
                    .
                  </p>
                  <button
                    type="submit"
                    className="t-small mt-4 inline-flex min-h-11 items-center gap-2 rounded-[12px] border border-paper/70 px-4 font-semibold text-paper hover:bg-paper/[0.06]"
                  >
                    <RotateCw aria-hidden="true" className="size-4" /> Try again
                  </button>
                </m.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
              <Field
                label="Full name"
                name="name"
                autoComplete="name"
                required
                value={values.name}
                onChange={(v) => set("name", v)}
                onBlur={() => blur("name")}
                error={touched.name ? errors.name : undefined}
                valid={isValid("name")}
                shakeKey={shake.name}
                maxLength={80}
              />
              <Field
                label="Work email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={(v) => set("email", v)}
                onBlur={() => blur("email")}
                error={touched.email ? errors.email : undefined}
                warning={emailWarning}
                valid={isValid("email")}
                shakeKey={shake.email}
                maxLength={254}
              />
            </div>
            <div className="mt-2">
              <Field
                label="Company"
                name="company"
                autoComplete="organization"
                required
                value={values.company}
                onChange={(v) => set("company", v)}
                onBlur={() => blur("company")}
                error={touched.company ? errors.company : undefined}
                valid={isValid("company")}
                shakeKey={shake.company}
                maxLength={120}
              />
            </div>

            {/* What do you need? segmented chips (native radios: keyboard-ready) */}
            <fieldset className="mt-4 min-w-0" aria-describedby="need-msg">
              <legend className="t-small mb-3 flex items-center gap-3 text-slate-300">
                <span>
                  What do you need?<span aria-hidden="true"> *</span>
                </span>
                <ThreadCheck show={isValid("need")} />
              </legend>
              <div className="relative">
              {pulseNeed > 0 && (
                <m.span
                  key={pulseNeed}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-[16px] border-2 border-glow"
                  initial={{ opacity: 0.9, scale: 1 }}
                  animate={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 1.1, delay: 0.5, ease: "easeOut" }}
                />
              )}
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {NEEDS.map((id) => {
                  const checked = values.need === id;
                  return (
                    <label
                      key={id}
                      className={`relative inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center rounded-full border px-5 text-sm font-semibold transition-colors duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-glow ${
                        checked
                          ? "border-paper bg-paper text-ink"
                          : errors.need && touched.need
                            ? "border-error text-paper"
                            : "border-slate text-paper hover:border-slate-300/60"
                      }`}
                    >
                      <input
                        type="radio"
                        name="need"
                        value={id}
                        checked={checked}
                        onChange={() => {
                          set("need", id);
                          setTouched((t) => ({ ...t, need: true }));
                          setErrors((er) => ({ ...er, need: undefined }));
                        }}
                        className="sr-only"
                      />
                      {packageLabels[id]}
                    </label>
                  );
                })}
              </div>
              </div>
              <FieldMessage id="need-msg" error={touched.need ? errors.need : undefined} />
            </fieldset>

            <div className="mt-2">
              <Field
                label="Describe the tangle"
                name="tangle"
                multiline
                required
                value={values.tangle}
                onChange={(v) => set("tangle", v)}
                onBlur={() => blur("tangle")}
                error={touched.tangle ? errors.tangle : undefined}
                valid={isValid("tangle")}
                shakeKey={shake.tangle}
                maxLength={TANGLE_MAX}
                helper={
                  <span className="tabular" aria-label={`${tangleLen} of ${TANGLE_MAX} characters`}>
                    {tangleLen.toLocaleString("en")} / {TANGLE_MAX.toLocaleString("en")}
                  </span>
                }
              />
            </div>

            {/* Budget qualifier: radio cards, keyboard-ready */}
            <fieldset className="mt-4 min-w-0" aria-describedby="budget-msg">
              <legend className="t-small mb-3 flex items-center gap-3 text-slate-300">
                <span>
                  {contact.budgetLabel}
                  <span aria-hidden="true"> *</span>
                </span>
                <ThreadCheck show={isValid("budget")} />
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {contact.budgets.map((b) => {
                  const checked = values.budget === b;
                  return (
                    <label
                      key={b}
                      className={`relative flex min-h-14 cursor-pointer items-center gap-3 rounded-[12px] border px-4 py-3 text-sm font-semibold transition-colors duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-glow ${
                        checked
                          ? "border-paper bg-paper text-ink"
                          : errors.budget && touched.budget
                            ? "border-error text-paper"
                            : "border-slate bg-paper/[0.04] text-paper hover:border-slate-300/60"
                      }`}
                    >
                      <input
                        type="radio"
                        name="budget"
                        value={b}
                        checked={checked}
                        onChange={() => {
                          set("budget", b);
                          setTouched((t) => ({ ...t, budget: true }));
                          setErrors((er) => ({ ...er, budget: undefined }));
                        }}
                        className="sr-only"
                      />
                      {/* radio dot: fills Sunrise when chosen */}
                      <span
                        aria-hidden="true"
                        className={`grid size-4 shrink-0 place-items-center rounded-full border transition-colors ${
                          checked ? "border-sunrise" : "border-slate-300"
                        }`}
                      >
                        <m.span
                          className="block size-2 rounded-full bg-sunrise"
                          initial={false}
                          animate={{ scale: checked ? 1 : 0 }}
                          transition={{ type: "spring", stiffness: 420, damping: 22 }}
                        />
                      </span>
                      <span className="tabular">{b}</span>
                    </label>
                  );
                })}
              </div>
              <FieldMessage id="budget-msg" error={touched.budget ? errors.budget : undefined} />
            </fieldset>

            <div className="mt-2">
              <SelectField
                label="Timeline"
                name="timeline"
                value={values.timeline}
                onChange={(v) => set("timeline", v)}
                options={contact.timelines}
              />
            </div>

            <div className="mt-6">
              <label className="group flex cursor-pointer items-start gap-3">
                <span className="relative mt-0.5 inline-flex size-6 shrink-0 items-center justify-center">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={values.consent}
                    aria-describedby="consent-msg"
                    aria-invalid={touched.consent && errors.consent ? true : undefined}
                    onChange={(e) => {
                      set("consent", e.target.checked);
                      setTouched((t) => ({ ...t, consent: true }));
                      setErrors((er) => ({
                        ...er,
                        consent: e.target.checked ? undefined : validateField("consent", { ...values, consent: false }),
                      }));
                    }}
                    className={`peer size-6 cursor-pointer appearance-none rounded-[6px] border bg-paper/[0.04] transition-colors checked:border-sunrise checked:bg-sunrise ${
                      touched.consent && errors.consent ? "border-error" : "border-slate"
                    }`}
                  />
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="pointer-events-none absolute size-4 opacity-0 transition-opacity peer-checked:opacity-100"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="t-small text-slate-300">
                  I&rsquo;m happy for Mendalto to use these details to reply to my brief, as described in the{" "}
                  <a href="/privacy" className="link-draw font-semibold text-paper" target="_blank" rel="noopener">
                    privacy policy
                  </a>
                  . <span aria-hidden="true">*</span>
                </span>
              </label>
              <FieldMessage id="consent-msg" error={touched.consent ? errors.consent : undefined} />
            </div>

            <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <SubmitButton busy={status === "submitting"} />
              <p className="t-small text-slate-300">
                <span aria-hidden="true">* </span>Required. {site.responsePromise}
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
