import { About } from "./components/about";
import { ScrollProgress } from "./components/motion-bits";
import { ContactSection } from "./components/contact-form";
import { Hero } from "./components/hero";
import { SiteHeader } from "./components/header";
import { Narrative } from "./components/narrative";
import { Partners } from "./components/partners";
import { Services } from "./components/services";
import { SiteFooter } from "./components/site-footer";
import { WorkSection } from "./components/work-grid";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[70] focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Hero />
        <Partners />
        <About />
        <Services />
        <Narrative />
        <WorkSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
