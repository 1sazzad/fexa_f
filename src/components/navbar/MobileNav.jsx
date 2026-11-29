import NavLinks from "./NavLinks";
import PlatformMenu from "./PlatformMenu";
import NavActions from "./NavActions";

export default function MobileNav({ open, onNavigate }) {
  return (
    <nav id="mobile-navigation" className="fx-nav-mobile" aria-label="Mobile navigation" hidden={!open}>
      <PlatformMenu id="mobile-platform" onNavigate={onNavigate} />
      <div className="fx-nav-mobile-links"><NavLinks onNavigate={onNavigate} /></div>
      <NavActions onNavigate={onNavigate} />
    </nav>
  );
}
