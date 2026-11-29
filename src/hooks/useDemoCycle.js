import { useEffect, useState } from "react";

// Keep animated previews static when reduced motion is requested.
export default function useDemoCycle(steps, interval) {
  const [step, setStep] = useState(steps - 1);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    const update = () => {
      clearInterval(timer);
      if (media.matches) { setStep(steps - 1); return; }
      timer = setInterval(() => setStep(value => (value + 1) % steps), interval);
    };
    update();
    media.addEventListener("change", update);
    return () => { clearInterval(timer); media.removeEventListener("change", update); };
  }, [steps, interval]);
  return step;
}
