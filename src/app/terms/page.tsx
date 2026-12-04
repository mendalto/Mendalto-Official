import type { Metadata } from "next";
import { LegalArticle, PageShell } from "@/components/layout/PageShell";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms for using the mendalto website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PageShell>
      <LegalArticle eyebrow="Legal" title="Terms of use" updated="4 December 2026">
        <p>
          <strong>Draft for legal review.</strong> These terms cover use of this website only. Engagements are governed
          by the written scope and agreement signed for each project.
        </p>
        <section>
          <h2>Using this site</h2>
          <p>
            You may browse this site and send us a brief. Please do not misuse the contact form, attempt to disrupt the
            site, or submit content you do not have the right to share.
          </p>
        </section>
        <section>
          <h2>Information on this site</h2>
          <p>
            Package descriptions, durations and example outcomes are for general information. Prices and scope are
            confirmed in writing after a scoping call. Example figures are illustrative and are not a promise of
            specific results.
          </p>
        </section>
        <section>
          <h2>Intellectual property</h2>
          <p>
            The mendalto name, logo, Rising Thread mark and site content belong to mendalto. Please do not reuse them
            without permission.
          </p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a>.
          </p>
        </section>
      </LegalArticle>
    </PageShell>
  );
}
