import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PLATFORM_GROUPS } from "../../config/navigation";

export default function PlatformMenu({ id, onNavigate }) {
  return (
    <div id={id} className="fx-nav-platform">
      {PLATFORM_GROUPS.map(({ title, links }) => (
        <div key={title} className="fx-nav-group">
          <p className="fx-nav-group-title">{title}</p>
          {links.map(({ label, to, icon: Icon, description }) => (
            <Link key={label} to={to} onClick={onNavigate} className="fx-nav-platform-link">
              <span className="fx-nav-icon"><Icon size={18} aria-hidden="true" /></span>
              <span className="fx-nav-copy"><strong>{label}</strong><small>{description}</small></span>
              <ArrowRight size={15} aria-hidden="true" className="fx-nav-arrow" />
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
