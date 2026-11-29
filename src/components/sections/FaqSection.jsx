import Section from "../ui/Section";
import Accordion from "../ui/Accordion";
import Eyebrow from "../common/Eyebrow";
import { FAQS } from "../../data/faq";

export default function FaqSection() {
  return (
    <Section aria-labelledby="faq-title">
      <div className="text-center">
        <Eyebrow>FAQ</Eyebrow>
        <h2 id="faq-title" className="fexa-title fexa-title-center">
          <span>Frequently asked</span><strong>questions</strong>
        </h2>
        <p className="mt-3 text-slate-600">Everything you need to know about Fexa Agent.</p>
      </div>
      <Accordion items={FAQS} defaultOpen={0} />
    </Section>
  );
}
