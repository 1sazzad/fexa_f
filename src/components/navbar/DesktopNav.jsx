import { ChevronDown } from "lucide-react";
import NavLinks from "./NavLinks";
import PlatformMenu from "./PlatformMenu";

export default function DesktopNav({ open, toggle, close, triggerRef }) {
  return (
    <nav className="fx-nav-desktop" aria-label="Main navigation">
      <div className="fx-nav-disclosure">
        <button ref={triggerRef} type="button" className="fx-nav-link"
          aria-expanded={open} aria-controls="desktop-platform" onClick={toggle}>
          Platform <ChevronDown size={16} aria-hidden="true" />
        </button>
        <div className="fx-nav-dropdown" hidden={!open}>
          <PlatformMenu id="desktop-platform" onNavigate={close} />
        </div>
      </div>
      <NavLinks onNavigate={close} />
    </nav>
  );
}
