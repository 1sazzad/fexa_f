import Hero from "../components/hero/Hero";
import LogoStrip from "../components/sections/LogoStrip";
import GlobeSection from "../components/sections/GlobeSection";
import ActionSection from "../components/sections/ActionSection";
import ProblemSection from "../components/sections/ProblemSection";
import ProductsSection from "../components/sections/ProductsSection";
import GrowSection from "../components/sections/GrowSection";
import IntegrationsSection from "../components/sections/IntegrationsSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import FaqSection from "../components/sections/FaqSection";
import FinalCta from "../components/sections/FinalCta";
import Footer from "../components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <LogoStrip />
        <GlobeSection />
        <div id="learn" className="scroll-mt-28"><ActionSection /></div>
        <ProblemSection />
        <div id="solutions" className="scroll-mt-28"><ProductsSection /></div>
        <div id="features" className="scroll-mt-28"><GrowSection /></div>
        <div id="integrations" className="scroll-mt-28"><IntegrationsSection /></div>
        <TestimonialsSection />
        <div id="faq" className="scroll-mt-28"><FaqSection /></div>
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
