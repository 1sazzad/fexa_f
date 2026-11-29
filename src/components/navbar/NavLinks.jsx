import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../../config/navigation";

export default function NavLinks({ onNavigate }) {
  const { pathname, hash } = useLocation();
  return NAV_LINKS.map(({ label, to }) => to ? (
    <Link key={label} to={to} onClick={onNavigate} className="fx-nav-link"
      aria-current={hash && pathname + hash === to ? "location" : undefined}>{label}</Link>
  ) : (
    <span key={label} className="fx-nav-link" aria-disabled="true" title="Link not configured">{label}</span>
  ));
}
