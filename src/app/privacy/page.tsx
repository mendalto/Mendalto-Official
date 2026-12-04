import type { Metadata } from "next";
import { LegalArticle, PageShell } from "@/components/layout/PageShell";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How mendalto handles the details you send through the brief form.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <LegalArticle eyebrow="Legal" title="Privacy policy" updated="4 December 2026">
        <p>
          <strong>Draft for legal review.</strong> The legal entity name and address are still to be confirmed and
          will be added here before launch.
        </p>
        <section>
          <h2>What we collect</h2>
          <p>When you send a brief, we receive the details you enter in the form:</p>
          <ul>
            <li>your name, work email and company;</li>
            <li>the package you are interested in and your description of the problem;</li>
            <li>optionally, a budget range and timeline.</li>
          </ul>
        </section>
        <section>
          <h2>How we use it</h2>
          <p>
            We use these details only to read your brief, reply to you and scope a possible engagement. We do not sell
            them, and we do not add you to marketing lists.
          </p>
        </section>
        <section>
          <h2>How long we keep it</h2>
          <p>
            The website stores nothing. Your brief is delivered as an email to our two inboxes, and an automatic
            confirmation is sent to you. We keep that correspondence only as long as needed to respond and, if we work
            together, to run the engagement.
          </p>
        </section>
        <section>
          <h2>Cookies and analytics</h2>
          <p>
            This site sets no tracking cookies. We may use privacy-friendly, cookie-free analytics to count visits and
            form submissions in aggregate.
          </p>
        </section>
        <section>
          <h2>Your rights</h2>
          <p>
            You can ask us to see, correct or delete the details you sent at any time by writing to{" "}
            <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a> or{" "}
            <a href={`mailto:${site.emails[1]}`}>{site.emails[1]}</a>.
          </p>
        </section>
      </LegalArticle>
    </PageShell>
  );
}
