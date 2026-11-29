import { useEffect, useRef, useState } from "react";

// Animate only while the preview is visible and motion is allowed.
export default function useDemoCycle(steps, interval) {
  const ref = useRef(null);
  const [step, setStep] = useState(steps - 1);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = typeof IntersectionObserver !== "function";
    let timer;
    const update = () => {
      clearInterval(timer);
      if (media.matches) { setStep(steps - 1); return; }
      if (!visible || document.hidden) return;
      timer = setInterval(() => setStep(value => (value + 1) % steps), interval);
    };
    const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }) : null;
    if (ref.current) observer?.observe(ref.current);
    update();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      observer?.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [steps, interval]);
  return [step, ref];
}
