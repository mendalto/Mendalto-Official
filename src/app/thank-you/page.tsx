import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { Mark } from "@/components/thread/Mark";
import { buttonClass } from "@/components/ui/button-styles";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Brief received",
  description: "Thanks for your brief. We'll be in touch within one business day.",
  robots: { index: false },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <PageShell>
      <section className="container-site flex min-h-[70vh] flex-col justify-center py-24">
        <Mark className="w-28" />
        <h1 className="t-h1 mt-10 text-ink">{contact.success.title}</h1>
        <p className="t-body-l mt-3 text-slate">{contact.success.body}</p>
        <ol className="mt-10 max-w-xl space-y-4 border-t border-paper-200 pt-8">
          {contact.success.next.map((s, i) => (
            <li key={s} className="t-body flex gap-4 text-slate">
              <span className="tabular t-small mt-1 text-slate">0{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <Link href="/" className={buttonClass("secondary", "paper")}>
            Back to the home page
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
