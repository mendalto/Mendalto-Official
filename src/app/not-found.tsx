import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { buttonClass } from "@/components/ui/button-styles";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/** 404 (PRD §3): a loose thread, "This page came untied". */
export default function NotFound() {
  return (
    <PageShell>
      <section className="container-site flex min-h-[72vh] flex-col justify-center py-24">
        <svg viewBox="0 0 320 120" className="w-64 md:w-80" aria-hidden="true">
          <path
            d="M6 92 C 60 92, 96 88, 120 70 C 150 46, 128 22, 112 40 C 98 56, 132 74, 168 66 C 210 56, 236 90, 268 98 C 286 102, 300 108, 312 116"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="t-eyebrow mt-10 text-slate">Error 404</p>
        <h1 className="t-h1 mt-4 text-ink">This page came untied.</h1>
        <p className="t-body-l mt-4 max-w-xl text-slate">
          The link may be old or mistyped. The thread picks up again on the home page.
        </p>
        <div className="mt-10">
          <Link href="/" className={buttonClass("primary", "paper")}>
            <span className="relative">Take me home</span>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
