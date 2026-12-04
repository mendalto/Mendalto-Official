"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { buttonClass, Sweep } from "@/components/ui/button-styles";
import { nav } from "@/content/site";
import { track } from "@/lib/analytics";

type Theme = "ink" | "paper";

/**
 * Slim sticky header (PRD §3, §5.6): transparent over the hero, blurred bar
 * after 80px, hides on scroll down and returns on scroll up, swaps the logo
 * variant for the section underneath.
 */
export function Header() {
  const [theme, setTheme] = useState<Theme>("ink");
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  // Scroll fires every frame: only touch React state when a value flips.
  const solidRef = useRef(false);
  const hiddenRef = useRef(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const nextSolid = y > 80;
    if (nextSolid !== solidRef.current) {
      solidRef.current = nextSolid;
      setSolid(nextSolid);
    }
    const dy = y - lastY.current;
    if (Math.abs(dy) > 6) {
      lastY.current = y;
      const nextHidden = dy > 0 && y > 240;
      if (nextHidden !== hiddenRef.current) {
        hiddenRef.current = nextHidden;
        setHidden(nextHidden);
      }
    }
  });

  // Which section is under the header?
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-header-theme]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setTheme((e.target as HTMLElement).dataset.headerTheme as Theme);
        }
      },
      { rootMargin: "-36px 0px -96% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Mobile menu: Escape closes, body scroll locked, focus managed.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const btn = menuBtn.current;
    firstLink.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      btn?.focus();
    };
  }, [open]);

  const dark = open || theme === "ink";
  const show = open || !hidden;

  return (
    <>
      <m.header
        className={`fixed inset-x-0 top-0 z-50 ${dark ? "" : "on-paper"}`}
        initial={false}
        animate={{ y: show ? 0 : "-100%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`absolute inset-0 transition-[background-color,border-color] duration-200 ${
            solid && !open
              ? dark
                ? "border-b border-paper/[0.08] bg-ink/[0.96]"
                : "border-b border-paper-200 bg-paper/[0.96]"
              : "border-b border-transparent"
          }`}
        />
        <nav
          aria-label="Primary"
          className="container-site relative flex h-[var(--header-h)] items-center justify-between gap-6"
        >
          <a href="#top" className="relative -m-2 rounded-lg p-2" aria-label="mendalto, back to top">
            {/* Cross-fade between dark and light lockups (200ms) */}
            <span className={`transition-opacity duration-200 ${dark ? "opacity-100" : "opacity-0"}`}>
              <Logo tone="dark" priority />
            </span>
            <span
              className={`absolute inset-2 transition-opacity duration-200 ${dark ? "opacity-0" : "opacity-100"}`}
              aria-hidden="true"
            >
              <Logo tone="light" priority />
            </span>
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={`link-draw t-small font-semibold transition-colors duration-200 ${
                    dark ? "text-paper" : "text-ink"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              data-cursor="primary"
              onClick={() => track("cta_click", { location: "header" })}
              className={`${buttonClass("primary", "ink")} !min-h-11 whitespace-nowrap !px-4 text-sm sm:!px-5 max-[359px]:hidden ${open ? "invisible" : ""}`}
            >
              <Sweep />
              <span className="relative transition-colors duration-200 group-hover:text-paper">
                Start a brief
              </span>
            </a>
            <button
              ref={menuBtn}
              type="button"
              className={`inline-flex size-11 items-center justify-center rounded-[12px] md:hidden ${
                dark ? "text-paper" : "text-ink"
              }`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-[var(--header-h)] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="container-site flex flex-1 flex-col justify-center gap-2 pb-24">
              {nav.map((n, i) => (
                <m.li
                  key={n.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    ref={i === 0 ? firstLink : undefined}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-baseline gap-4 t-h1 text-paper"
                  >
                    <span className="t-eyebrow text-slate-300">0{i + 1}</span>
                    {n.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="container-site pb-10">
              <a
                href="#contact"
                onClick={() => {
                  setOpen(false);
                  track("cta_click", { location: "mobile_menu" });
                }}
                className={`${buttonClass("primary", "ink")} w-full`}
              >
                <Sweep />
                <span className="relative transition-colors duration-200 group-hover:text-paper">
                  Start a brief
                </span>
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
