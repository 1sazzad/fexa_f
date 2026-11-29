import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import PremiumButton from "../common/Button";
import { SALES_URL, SIGN_IN_URL } from "../../config/routes";

export default function NavActions({ onNavigate }) {
  return (
    <div className="fx-nav-actions">
      <Button variant="secondary" href={SIGN_IN_URL || undefined} disabled={!SIGN_IN_URL}
        title={!SIGN_IN_URL ? "Sign in is not available yet" : undefined} onClick={onNavigate}>Sign in</Button>
      <PremiumButton className="fx-nav-demo" href={SALES_URL || undefined} disabled={!SALES_URL}
        title={!SALES_URL ? "Demo booking is not available yet" : undefined} onClick={onNavigate}>
        Book a Demo <ArrowRight size={15} aria-hidden="true" />
      </PremiumButton>
      {(!SIGN_IN_URL || !SALES_URL) && <span className="fx-nav-availability">Coming soon</span>}
    </div>
  );
}
