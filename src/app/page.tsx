import { Cursor } from "@/components/layout/Cursor";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/JsonLd";
import { Alto } from "@/components/sections/Alto";
import { Contact } from "@/components/sections/Contact";
import { Diagnostic } from "@/components/sections/Diagnostic";
import { Founder } from "@/components/sections/Founder";
import { Hero } from "@/components/sections/Hero";
import { Mend } from "@/components/sections/Mend";
import { Results } from "@/components/sections/Results";
import { Services } from "@/components/sections/Services";
import { Tangle } from "@/components/sections/Tangle";
import { SectionWipe } from "@/components/ui/SectionWipe";
import { StorySeen } from "@/components/layout/StorySeen";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <SectionWipe from="ink" to="paper" />
        <Tangle />
        <Mend />
        <SectionWipe from="paper" to="ink" />
        <Alto />
        <SectionWipe from="ink" to="paper" />
        <Results />
        <Services />
        <SectionWipe from="paper" to="ink" />
        <Diagnostic />
        {/* Diagnostic and Contact share one Ink chapter: decide, then brief */}
        <div aria-hidden="true" className="bg-ink" data-header-theme="ink">
          <div className="container-site">
            <div className="h-px bg-paper/[0.08]" />
          </div>
        </div>
        <Contact />
        <SectionWipe from="ink" to="paper" />
        <Founder />
      </main>
      <Footer />
      <Cursor />
      <StorySeen after="results" />
    </>
  );
}
