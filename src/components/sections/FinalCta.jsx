import { ArrowRight } from "lucide-react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Button from "../ui/Button";
import SalesButton from "../common/SalesButton";
import { ROUTES, SALES_URL, TRIAL_URL } from "../../config/routes";

export default function FinalCta() {
  return (
    <Section aria-labelledby="final-cta-title">
      <Card className="fx-cta">
        <SectionHeading id="final-cta-title" eyebrow="Ready to grow?"
          title="Let AI handle the" accent="repetitive work."
          description="Explore how Fexa can support your team's customer conversations, recruitment and voice workflows." />
        <div className="fx-actions">
          <SalesButton design>Book a Demo <ArrowRight size={16} aria-hidden="true" /></SalesButton>
          <SalesButton design trial variant="secondary">Start Free Trial</SalesButton>
          {!TRIAL_URL && <Button variant="secondary" to={ROUTES.solutions}>Explore Solutions</Button>}
        </div>
        {!TRIAL_URL && <p className="mt-4 text-center text-sm text-slate-600">Free trial registration is coming soon.</p>}
        {!SALES_URL && <p className="mt-4 text-center text-sm text-slate-600">Demo booking is not available yet. Explore our agents in the meantime.</p>}
      </Card>
    </Section>
  );
}
