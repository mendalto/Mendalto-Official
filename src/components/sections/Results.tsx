import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { Mark } from "@/components/thread/Mark";
import { results } from "@/content/site";

/**
 * Social proof: Ink case-study cards on Paper (the 30% inside the 60%), each
 * metric in Glow (Glow only ever on Ink). Hover matches the sprint cards:
 * lift plus a Sunrise top border drawn left to right.
 */
export function Results() {
  return (
    <section
      id="results"
      data-header-theme="paper"
      aria-labelledby="results-title"
      className="on-paper relative bg-paper pb-16 pt-12 text-ink lg:pb-24 lg:pt-16"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow tone="paper">{results.eyebrow}</Eyebrow>
            <RevealLines id="results-title" lines={results.headlineLines} className="t-h1 mt-5 text-ink" />
          </div>
          <Reveal className="lg:col-span-4" delay={0.15}>
            <p className="t-body text-slate">{results.lead}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 lg:mt-20 lg:grid-cols-2 lg:gap-6">
          {results.cases.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08} className="h-full">
              <article
                tabIndex={0}
                aria-labelledby={`case-${i}`}
                className="group/case relative flex h-full flex-col overflow-hidden rounded-[24px] bg-ink p-7 text-paper outline-offset-4 transition-transform duration-250 ease-[var(--ease-out-quint)] hover:-translate-y-1 focus-visible:-translate-y-1 lg:p-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-sunrise transition-transform duration-250 ease-[var(--ease-out-quint)] group-hover/case:scale-x-100 group-focus-visible/case:scale-x-100"
                />
                <div className="flex items-start justify-between gap-6">
                  <p className="t-eyebrow text-slate-300">
                    {c.sector} · {c.stage}
                  </p>
                  <Mark tone="paper" className="h-8 w-auto shrink-0" />
                </div>
                <h3 id={`case-${i}`} className="t-h2 mt-8 max-w-[22ch] text-paper">
                  {c.title}
                </h3>
                <p className="t-body mt-5 max-w-[52ch] text-slate-300">{c.body}</p>
                <div aria-hidden="true" className="min-h-8 flex-1" />
                <div className="flex flex-wrap items-end justify-between gap-6 border-t border-paper/[0.08] pt-6">
                  <div>
                    <p className="text-[clamp(2.5rem,2rem+2vw,3.5rem)] font-semibold leading-none tracking-[-0.03em] text-glow">
                      {c.metric.value}
                    </p>
                    <p className="t-small mt-2 text-slate-300">{c.metric.label}</p>
                  </div>
                  <span className="t-eyebrow rounded-full border border-paper/25 px-3 py-1.5 text-[0.6875rem] text-paper">
                    {c.sprint}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
        <p className="t-small mt-6 text-slate">{results.note}</p>
      </div>
    </section>
  );
}
