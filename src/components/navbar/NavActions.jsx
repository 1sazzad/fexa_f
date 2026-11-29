import { ArrowRight } from "lucide-react";
import SalesButton from "../common/SalesButton";
import Button from "../ui/Button";
import { ROUTES, SALES_URL } from "../../config/routes";

export default function NavActions({ onNavigate }) {
  return (
    <div className="fx-nav-actions">
      {SALES_URL ? (
        <SalesButton design onClick={onNavigate}>Book a Demo <ArrowRight size={15} aria-hidden="true" /></SalesButton>
      ) : (
        <Button to={ROUTES.solutions} onClick={onNavigate}>Explore agents <ArrowRight size={15} aria-hidden="true" /></Button>
      )}
    </div>
  );
}
