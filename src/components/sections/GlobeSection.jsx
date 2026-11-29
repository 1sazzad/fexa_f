import { useEffect, useRef } from "react";
import { Star } from "lucide-react";
import "./globe/Globe.css";
import Reveal from "../common/Reveal";

function GlobeSection() {
  const globeRef = useRef(null);

  useEffect(() => {
    const container = globeRef.current;
    if (!container) return;

    let cancelled = false;
    let cleanup;
    let loading = false;
    const load = async () => {
      if (loading || cancelled) return;
      loading = true;
      observer?.disconnect();
      try {
        const { default: createGlobe } = await import("./globe/createGlobe");
        if (cancelled) return;
        cleanup = createGlobe(container);
        container.dataset.globeReady = "true";
      } catch (error) {
        if (!cancelled) {
          container.dataset.globeReady = "false";
          console.warn("Fexa globe unavailable", error);
        }
      }
    };
    // Download Three.js only when the original globe approaches the viewport.
    const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) load();
    }, { rootMargin: "300px" }) : null;
    if (observer) observer.observe(container);
    else load();
    return () => { cancelled = true; observer?.disconnect(); cleanup?.(); delete container.dataset.globeReady; };

  }, []);

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-slate-950
        pb-8
        pt-10
        text-center
      "
    >

      {/* =================================================
          REALISTIC EARTH HORIZON
          ================================================= */}

      <Reveal>
       <div
  ref={globeRef}
  role="img"
  aria-label="Earth horizon illustration"
  className="
    fx-globe-surface
    relative
    mx-auto
    h-[280px]
    w-full
    max-w-[1500px]
    overflow-hidden
  "
/>

        {/* Bottom atmospheric glow */}
       <div
  className="
    pointer-events-none
    absolute
    left-1/2
    top-[75px]
    h-[180px]
    w-[900px]
    -translate-x-1/2
    rounded-full
    bg-cyan-400/10
    blur-[110px]
  "
/>
      </Reveal>

      {/* =================================================
          TEXT
          ================================================= */}

      <Reveal delay={180}>
        <p className="mt-5 text-sm text-slate-400">
          Businesses in 30+ countries automate with Fexa Agent
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-3 px-4">

          <div className="flex -space-x-2">
            {["S", "M", "J", "R"].map((i) => (
              <span
                key={i}
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-full
                  border-2
                  border-slate-950
                  bg-emerald-500/20
                  text-xs
                  font-semibold
                  text-emerald-700
                "
              >
                {i}
              </span>
            ))}
          </div>

          <div className="flex gap-0.5">
            {Array.from({
              length: 5,
            }).map((_, i) => (
              <Star
                key={i}
                size={14}
                className="
                  fill-amber-400
                  text-amber-400
                "
              />
            ))}
          </div>

          <span className="text-xs text-slate-500">
            4.9/5 from 500+ reviews
          </span>

        </div>
      </Reveal>
    </section>
  );
}

export default GlobeSection;