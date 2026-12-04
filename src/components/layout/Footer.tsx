import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { contact, nav, site } from "@/content/site";
import { Social } from "./Social";

/** Footer (PRD §5.7): the thread runs along the top edge and ends in the bright point. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-ink-900 text-paper" data-header-theme="ink">
      <div aria-hidden="true" className="container-site relative h-px">
        <svg viewBox="0 0 1000 24" preserveAspectRatio="none" className="absolute inset-x-[var(--gutter-outer)] -top-3 h-6 w-[calc(100%-2*var(--gutter-outer))] overflow-visible">
          <path
            d="M0 12 L 820 12 C 880 12, 905 12, 940 4"
            fill="none"
            stroke="var(--paper)"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute right-[calc(var(--gutter-outer)+5.4%)] -top-[13px] block size-3 rounded-full bg-sunrise" />
      </div>

      <div className="container-site grid grid-cols-1 gap-12 pb-10 pt-20 md:grid-cols-12 md:gap-6 lg:pt-24">
        <div className="md:col-span-12 lg:col-span-5">
          <Logo tone="dark" tagline size="lg" />
          <p className="t-h3 mt-10 text-paper">{site.brandLine}</p>
          <Link href="/#contact" className="link-draw t-body mt-4 inline-block font-semibold text-glow">
            Start a brief
          </Link>
        </div>

        <nav aria-label="Footer" className="md:col-span-4 lg:col-span-2 lg:col-start-7">
          <p className="t-eyebrow text-slate-300">Explore</p>
          <ul className="mt-5 space-y-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={`/${n.href}`} className="link-draw t-small text-paper">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#contact" className="link-draw t-small text-paper">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-8 lg:col-span-4">
          <p className="t-eyebrow text-slate-300">Write to us</p>
          <ul className="mt-5 space-y-3">
            {site.emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="link-draw t-small text-paper [overflow-wrap:anywhere]">
                  {e}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-3">
            <Social kind="youtube" url={site.socials.youtube} />
            <Social kind="instagram" url={site.socials.instagram} />
          </div>
        </div>
      </div>

      <div className="container-site flex flex-col gap-4 border-t border-paper/[0.08] py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-small text-slate-300">© {year} mendalto. All rights reserved.</p>
        <ul className="flex gap-6">
          <li>
            <Link href="/privacy" className="link-draw t-small text-slate-300 hover:text-paper">
              Privacy
            </Link>
          </li>
          <li>
            <Link href="/terms" className="link-draw t-small text-slate-300 hover:text-paper">
              Terms
            </Link>
          </li>
        </ul>
      </div>

      {/* Established companies: kept quiet so it doesn't distract founders */}
      <div className="container-site pb-8">
        <p className="text-[0.75rem] leading-relaxed text-slate-300/80">
          {contact.enterprise.text}{" "}
          <a
            href={`mailto:${site.emails[0]}?subject=${encodeURIComponent(contact.enterprise.subject)}`}
            className="underline decoration-paper/30 underline-offset-2 transition-colors hover:text-paper hover:decoration-paper"
          >
            {contact.enterprise.link}
          </a>
        </p>
      </div>
    </footer>
  );
}
