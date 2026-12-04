import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Mark } from "@/components/thread/Mark";
import { founder, site } from "@/content/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Meet the founder: a short, human close before the footer. */
export function Founder() {
  return (
    <section
      id="founder"
      data-header-theme="paper"
      aria-labelledby="founder-title"
      className="on-paper relative bg-paper py-16 text-ink lg:py-24"
    >
      <div className="container-site">
        <Reveal className="mx-auto grid max-w-4xl grid-cols-1 items-center gap-8 sm:grid-cols-[auto_1fr] sm:gap-12">
          {/* Photo, or a placeholder circle with the Rising Thread until one is added */}
          <div className="relative size-32 shrink-0 overflow-hidden rounded-full bg-paper-200 ring-1 ring-ink/10 sm:size-40">
            {founder.photo ? (
              <Image
                src={`${basePath}${founder.photo}`}
                alt={founder.photoAlt}
                fill
                sizes="160px"
                className="object-cover object-[50%_20%]"
              />
            ) : (
              <div className="grid size-full place-items-center" role="img" aria-label="Photo coming soon">
                <Mark className="w-1/2" />
              </div>
            )}
          </div>
          <div>
            <Eyebrow tone="paper">{founder.eyebrow}</Eyebrow>
            <h2 id="founder-title" className="t-h2 mt-4 text-ink">
              {founder.name}
            </h2>
            <p className="t-small mt-1 font-semibold text-slate">{founder.role}</p>
            <p className="t-body-l mt-5 max-w-[56ch] text-ink">{founder.bio}</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <a
                href={founder.portfolio.url}
                target="_blank"
                rel="noopener"
                className="link-draw t-body inline-flex items-center gap-1.5 font-semibold text-ink"
              >
                {founder.portfolio.label}
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href={`mailto:${site.emails[0]}`} className="link-draw t-body inline-block font-semibold text-slate hover:text-ink">
                {founder.cta} →
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
