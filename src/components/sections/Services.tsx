"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { buttonClass, Sweep } from "@/components/ui/button-styles";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { packages, services } from "@/content/site";
import { selectPackage } from "@/lib/package-bus";
import { MARK_PATH, MARK_STROKE, MARK_VIEWBOX } from "@/lib/thread";

/* Same command structure as the mark, with every point on the straight
   diagonal: Framer Motion interpolates between them for the hover "mend". */
const MENDED_PATH =
  "M14 98 C 35.5 81, 44.1 74.2, 52.7 67.4 C 57 64, 61.3 60.6, 65.6 57.2 C 69.9 53.8, 74.2 50.4, 78.5 47 L 100 30";

function MiniThread({ mended }: { mended: boolean }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className="h-10 w-auto" aria-hidden="true" focusable="false">
      <m.path
        initial={false}
        animate={{ d: mended ? MENDED_PATH : MARK_PATH }}
        transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
        fill="none"
        stroke="var(--ink)"
        strokeWidth={MARK_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PackageCard({ pkg, index }: { pkg: (typeof packages)[number]; index: number }) {
  const [hover, setHover] = useState(false);
  const featured = !!pkg.featured;
  return (
    <Reveal
      as="li"
      delay={index * 0.08}
      className="h-full"
    >
      <article
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setHover(false);
        }}
        aria-labelledby={`pkg-${pkg.id}`}
        className="group/card relative flex h-full flex-col overflow-hidden rounded-[24px] border border-paper-200 bg-paper p-7 transition-[transform,border-color] duration-250 ease-[var(--ease-out-quint)] hover:-translate-y-1 focus-within:-translate-y-1 lg:p-9"
      >
        {/* Sunrise top border draws left to right on hover/focus */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-sunrise transition-transform duration-250 ease-[var(--ease-out-quint)] group-hover/card:scale-x-100 group-focus-within/card:scale-x-100"
        />
        <div className="flex items-start justify-between gap-4">
          <MiniThread mended={hover} />
          {featured && (
            <span className="t-eyebrow rounded-full border border-ink/80 px-3 py-1.5 text-[0.6875rem] text-ink">
              Most chosen
            </span>
          )}
        </div>
        <h3 id={`pkg-${pkg.id}`} className="t-h2 mt-8 text-ink">
          {pkg.name}
        </h3>
        <p className="t-small mt-1 font-semibold text-slate">{pkg.kind}</p>
        <p className="t-body mt-5 text-slate">{pkg.forQuote}</p>

        <ul className="mt-6 space-y-3 border-t border-paper-200 pt-6">
          {pkg.includes.map((item) => (
            <li key={item} className="t-small flex gap-3 text-ink">
              <Check aria-hidden="true" className="mt-[3px] size-4 shrink-0 text-slate" strokeWidth={2.25} />
              {item}
            </li>
          ))}
        </ul>

        <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-paper-200 pt-6">
          <div>
            <dt className="t-small text-slate">Duration</dt>
            <dd className="t-body mt-0.5 font-semibold text-ink">{pkg.duration}</dd>
          </div>
          <div>
            <dt className="t-small text-slate">Price</dt>
            <dd className="t-body mt-0.5 font-semibold text-ink">{pkg.price}</dd>
          </div>
        </dl>

        <div className="mt-auto pt-8">
          <a
            href="#contact"
            data-cursor={featured ? "primary" : "link"}
            onClick={(e) => {
              e.preventDefault();
              selectPackage(pkg.id);
            }}
            className={`${buttonClass(featured ? "primary" : "secondary", "paper")} w-full`}
            aria-label={`Start with ${pkg.name}`}
          >
            {featured && <Sweep />}
            <span className={`relative ${featured ? "transition-colors duration-200 group-hover:text-paper" : ""}`}>
              Start with this
            </span>
            <ArrowRight
              aria-hidden="true"
              className={`relative size-4 transition-transform duration-200 group-hover:translate-x-1 ${featured ? "group-hover:text-paper" : ""}`}
            />
          </a>
        </div>
      </article>
    </Reveal>
  );
}

function Timeline() {
  const n = services.timeline.length;
  return (
    <div className="mt-20 lg:mt-28">
      <h3 className="t-h3 text-ink">What an engagement looks like</h3>
      <ol className="relative mt-10 grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6" aria-label="Engagement timeline">
        {/* base and progress lines (horizontal on md+, vertical on phones) */}
        <span aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-px bg-paper-200 md:left-0 md:right-0 md:top-[7px] md:bottom-auto md:h-px md:w-auto" />
        <m.span
          aria-hidden="true"
          data-reveal
          className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-ink md:hidden"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
        />
        <m.span
          aria-hidden="true"
          data-reveal
          className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-ink md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
        />
        {services.timeline.map((s, i) => (
          <li key={s.name} className="relative pl-10 md:pl-0 md:pt-10">
            <m.span
              aria-hidden="true"
              data-reveal
              className={`absolute left-0 top-0 block size-[15px] rounded-full border-2 ${
                i === n - 1 ? "border-sunrise bg-sunrise" : "border-ink bg-paper"
              }`}
              initial={{ scale: 0.4, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ delay: 0.2 + (i / (n - 1)) * 1.4, type: "spring", stiffness: 300, damping: 20 }}
            />
            <p className="t-small tabular text-slate">Step 0{i + 1}</p>
            <p className="t-h3 mt-1 text-ink">{s.name}</p>
            <p className="t-small mt-1 text-slate">{s.note}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function PlusMinus({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative block size-4 shrink-0">
      <span className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 rounded-full bg-current" />
      <m.span
        className="absolute left-1/2 top-0 h-4 w-[2px] -translate-x-1/2 rounded-full bg-current"
        initial={false}
        animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </span>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mt-20 grid grid-cols-1 gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-4">
        <h3 className="t-h2 text-ink">Questions, answered.</h3>
        <p className="t-body mt-4 max-w-sm text-slate">
          Still unsure? Send a brief anyway. A scoping call costs nothing.
        </p>
      </div>
      <div className="lg:col-span-8">
        <ul className="border-t border-paper-200">
          {services.faq.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b border-paper-200">
                <h4>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left t-body font-semibold text-ink"
                  >
                    {f.q}
                    <PlusMinus open={isOpen} />
                  </button>
                </h4>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ height: { type: "spring", stiffness: 260, damping: 32 }, opacity: { duration: 0.2 } }}
                      className="overflow-hidden"
                    >
                      <p className="t-body measure pb-6 pr-10 text-slate">{f.a}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section
      id="services"
      data-header-theme="paper"
      aria-labelledby="services-title"
      className="on-paper relative bg-paper pb-16 pt-12 text-ink lg:pb-20 lg:pt-16"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow tone="paper">{services.eyebrow}</Eyebrow>
            <RevealLines id="services-title" lines={services.headlineLines} className="t-h1 mt-5 text-ink" />
          </div>
          <Reveal className="lg:col-span-4" delay={0.15}>
            <p className="t-body text-slate">{services.lead}</p>
          </Reveal>
        </div>

        <ul className="mx-auto mt-14 grid max-w-xl grid-cols-1 gap-5 lg:mt-20 lg:max-w-none lg:grid-cols-3 lg:gap-6">
          {packages.map((p, i) => (
            <PackageCard key={p.id} pkg={p} index={i} />
          ))}
        </ul>
        <p className="t-small mt-6 text-slate">{services.priceNote}</p>

        <Timeline />
        <Faq />
      </div>
    </section>
  );
}
