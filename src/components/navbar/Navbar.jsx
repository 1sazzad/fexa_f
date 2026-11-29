import { Menu, X } from "lucide-react";
import useNavbar from "../../hooks/useNavbar";
import BrandLogo from "./BrandLogo";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import NavActions from "./NavActions";
import "./Navbar.css";

export default function Navbar() {
  const { menu, scrolled, rootRef, desktopTriggerRef, mobileTriggerRef, close, toggle } = useNavbar();
  const mobileOpen = menu === "mobile";

  return (
    <header className="fx-navbar" ref={rootRef} data-scrolled={scrolled}>
      <div className="fx-nav-shell">
        <BrandLogo onNavigate={close} />
        <DesktopNav open={menu === "desktop"} toggle={() => toggle("desktop")} close={close} triggerRef={desktopTriggerRef} />
        <div className="fx-nav-desktop-actions"><NavActions onNavigate={close} /></div>
        <button ref={mobileTriggerRef} type="button" className="fx-nav-toggle"
          aria-expanded={mobileOpen} aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          onClick={() => toggle("mobile")}>
          {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>
      <MobileNav open={mobileOpen} onNavigate={close} />
    </header>
  );
}
