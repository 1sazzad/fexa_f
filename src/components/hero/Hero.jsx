import { ArrowRight, MessageCircle, Users, Phone } from "lucide-react";
import { ROUTES } from "../../config/routes";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import SalesButton from "../common/SalesButton";
import DashboardMock from "./DashboardMock";

const AGENTS = [
  { icon: MessageCircle, label: "Customer conversations" },
  { icon: Users, label: "Recruitment workflows" },
  { icon: Phone, label: "Voice automation" },
];

export default function Hero() {
  return (
    <section className="fx-hero" aria-labelledby="home-hero-title">
      <Container>
        <SectionHeading as="h1" id="home-hero-title" size="hero"
          eyebrow="AI agents for business" title="Automate today." accent="Grow tomorrow."
          description="Bring customer conversations, recruitment and voice automation together with intelligent AI agents." />
        <div className="fx-actions">
          <SalesButton design>Book a Demo <ArrowRight size={16} aria-hidden="true" /></SalesButton>
          <Button variant="secondary" to={ROUTES.solutions}>Explore Solutions <ArrowRight size={16} aria-hidden="true" /></Button>
        </div>
        <ul className="fx-agent-strip" aria-label="Fexa agent capabilities">
          {AGENTS.map(({ icon: Icon, label }) => (
            <li key={label}><Icon size={16} aria-hidden="true" />{label}</li>
          ))}
        </ul>
        <figure className="fx-hero-preview">
          <DashboardMock />
          <figcaption>Illustrative preview of the Fexa Agent workspace.</figcaption>
        </figure>
      </Container>
    </section>
  );
}
