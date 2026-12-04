import { services, site, founder } from "@/content/site";

/** Organization, ProfessionalService, WebSite and FAQPage schema (PRD §7.3). */
export function JsonLd() {
  const org = {
    "@type": "Organization",
    founder: { "@type": "Person", name: founder.name, url: founder.portfolio.url },
    "@id": `${site.url}/#org`,
    name: "mendalto",
    url: site.url,
    logo: `${site.url}/icons/app-icon-512.png`,
    slogan: site.tagline,
    email: site.emails[0],
    contactPoint: site.emails.map((email) => ({
      "@type": "ContactPoint",
      contactType: "sales",
      email,
    })),
  };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#service`,
        name: "mendalto",
        url: site.url,
        description: site.description,
        provider: { "@id": `${site.url}/#org` },
        serviceType: "Technical co-founder services for non-technical founders: 4-week MVP sprints, technical rescue and fractional CTO",
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: "mendalto",
        publisher: { "@id": `${site.url}/#org` },
      },
      {
        "@type": "FAQPage",
        mainEntity: services.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
