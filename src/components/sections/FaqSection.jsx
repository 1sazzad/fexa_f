import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Accordion from "../ui/Accordion";
import { FAQS } from "../../data/faq";

export default function FaqSection() {
  return (
    <Section aria-labelledby="faq-title">
      <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently asked" accent="questions"
        description="What to know before exploring Fexa Agent." />
      <Accordion items={FAQS} defaultOpen={0} />
    </Section>
  );
}
