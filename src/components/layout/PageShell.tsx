import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Footer } from "./Footer";

/** Simple shell for legal and utility pages: light header, Paper body. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="on-paper border-b border-paper-200 bg-paper" data-header-theme="paper">
        <nav aria-label="Primary" className="container-site flex h-[var(--header-h)] items-center justify-between">
          <Link href="/" aria-label="mendalto home" className="-m-2 rounded-lg p-2">
            <Logo tone="light" />
          </Link>
          <Link href="/#contact" className="link-draw t-small font-semibold text-ink">
            Start a brief
          </Link>
        </nav>
      </header>
      <main id="main" tabIndex={-1} className="on-paper bg-paper text-ink outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}

export function LegalArticle({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <article className="container-site py-20 lg:py-32">
      <div className="max-w-[68ch]">
        <p className="t-eyebrow text-slate">{eyebrow}</p>
        <h1 className="t-h1 mt-5 text-ink">{title}</h1>
        <p className="t-small mt-4 text-slate">Last updated {updated}</p>
        <div className="legal mt-12 space-y-10 [&_h2]:t-h3 [&_h2]:text-ink [&_p]:t-body [&_p]:mt-3 [&_p]:text-slate [&_li]:t-body [&_li]:text-slate [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </div>
      </div>
    </article>
  );
}
