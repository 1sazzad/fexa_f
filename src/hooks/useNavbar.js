import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

export const DESKTOP_NAV_QUERY = "(min-width: 1024px)";

export default function useNavbar() {
  const [menu, setMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const rootRef = useRef(null);
  const desktopTriggerRef = useRef(null);
  const mobileTriggerRef = useRef(null);
  const location = useLocation();
  const close = useCallback(() => setMenu(null), []);
  const toggle = useCallback((name) => setMenu(current => current === name ? null : name), []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Close menus on route changes, including browser back and forward.
  useEffect(() => { close(); }, [location.key, close]);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_NAV_QUERY);
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, [close]);

  useEffect(() => {
    if (!menu) return;
    const outside = event => {
      if (!rootRef.current?.contains(event.target)) close();
    };
    const keyboard = event => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      close();
      (menu === "desktop" ? desktopTriggerRef : mobileTriggerRef).current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", keyboard);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", keyboard);
    };
  }, [menu, close]);

  return { menu, scrolled, rootRef, desktopTriggerRef, mobileTriggerRef, close, toggle };
}
