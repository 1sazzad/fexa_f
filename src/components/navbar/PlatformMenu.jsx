import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PLATFORM_GROUPS } from "../../config/navigation";

function PlatformItem({ item, onNavigate }) {
  const { label, to, icon: Icon, description } = item;
  const content = <>
    <span className="fx-nav-icon"><Icon size={18} aria-hidden="true" /></span>
    <span className="fx-nav-copy"><strong>{label}</strong><small>{description}</small></span>
    {to && <ArrowRight size={15} aria-hidden="true" className="fx-nav-arrow" />}
  </>;
  // Retain unavailable features without creating broken destinations.
  return to ? <Link to={to} onClick={onNavigate} className="fx-nav-platform-link">{content}</Link> :
    <span className="fx-nav-platform-link" aria-disabled="true">{content}</span>;
}

export default function PlatformMenu({ id, onNavigate }) {
  return (
    <div id={id} className="fx-nav-platform">
      {PLATFORM_GROUPS.map(({ title, links }) => (
        <div key={title} className="fx-nav-group">
          <p className="fx-nav-group-title">{title}</p>
          {links.map(item => <PlatformItem key={item.label} item={item} onNavigate={onNavigate} />)}
        </div>
      ))}
    </div>
  );
}
