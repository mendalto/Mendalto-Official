import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { contact, site } from "@/content/site";
import { ContactForm } from "./contact/ContactForm";
import { EmailCopy } from "./contact/EmailCopy";

export function Contact() {
  return (
    <section
      id="contact"
      data-header-theme="ink"
      aria-labelledby="contact-title"
      className="relative bg-ink pb-24 pt-12 text-paper lg:pb-40 lg:pt-16"
    >
      <div className="container-site">
        <div className="max-w-3xl">
          <Eyebrow tone="ink">{contact.eyebrow}</Eyebrow>
          <RevealLines id="contact-title" lines={contact.headlineLines} className="t-h1 mt-5 text-paper" />
          <Reveal delay={0.1}>
            <p className="t-body-l measure mt-6 text-paper">{contact.lead}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7 md:pl-6 lg:pl-10">
            <ContactForm />
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="prefer-email">
            <div className="rounded-[24px] border border-paper/[0.08] p-7 lg:sticky lg:top-28 lg:p-9">
              <h3 id="prefer-email" className="t-h3 text-paper">
                Prefer email?
              </h3>
              <p className="t-small mt-2 text-slate-300">Write to either inbox. Both reach the same team.</p>
              <div className="mt-5 border-t border-paper/[0.08]">
                {site.emails.map((e) => (
                  <EmailCopy key={e} email={e} />
                ))}
              </div>
              <div className="mt-8 flex items-start gap-3">
                <span aria-hidden="true" className="mt-[9px] size-2 shrink-0 rounded-full bg-glow" />
                <p className="t-body text-paper">
                  {site.responsePromise}
                  <span className="t-small mt-1 block text-slate-300">
                    A real reply from the team, not an auto-responder.
                  </span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
