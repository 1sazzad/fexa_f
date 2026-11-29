import { useRef } from "react";
import {
  AlertCircle,
  Clock,
  Headset,
  MessageCircle,
  Phone,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

import "./ProblemSection.css";
import Reveal from "../common/Reveal";
import Eyebrow from "../common/Eyebrow";
import Scribble from "../common/Scribble";

const PAIN_POINTS = [
  {
    icon: Headset,
    text: "Too many inquiries to handle",
    color: "cyan",
  },
  {
    icon: Clock,
    text: "Slow response times",
    color: "emerald",
  },
  {
    icon: MessageCircle,
    text: "Repetitive questions eat up time",
    color: "blue",
  },
  {
    icon: Workflow,
    text: "Manual follow-ups get forgotten",
    color: "purple",
  },
  {
    icon: Users,
    text: "Hiring takes unnecessary time",
    color: "amber",
  },
  {
    icon: Zap,
    text: "Valuable leads slip away",
    color: "green",
  },
];

function ProblemSection() {
  const visualRef = useRef(null);
  const handlePointerMove = event => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = visualRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
    element.style.transform = `perspective(1000px) rotateX(${-y * 4.2}deg) rotateY(${x * 4.2}deg)`;
  };
  const resetTilt = () => { if (visualRef.current) visualRef.current.style.transform = ""; };

  return (
    <section className="problem-premium-section bg-slate-900/40 fx-section">
      {/* Ambient background */}
      <div className="problem-bg-glow problem-bg-glow-1" />
      <div className="problem-bg-glow problem-bg-glow-2" />

      {/* Floating particles */}
      <div className="problem-particles" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="mx-auto max-w-5xl px-6">
        {/* Header */}
        <Reveal>
          <div className="problem-eyebrow-wrap">
            <Eyebrow>The Problem</Eyebrow>
            <span className="problem-live-dot">
              <span />
              Common business bottlenecks
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="fexa-title fexa-title-center">
<span>Your team is buried in</span>
<strong>repetitive work.</strong>
</h2>
        </Reveal>

        <Reveal delay={150}>
          <p className="problem-description mt-4 max-w-2xl text-slate-400">
            Every day your team spends hours on tasks that could be automated.
            It slows growth, increases costs and leads to missed opportunities.
          </p>
        </Reveal>

        {/* Main content */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          {/* Pain points */}
          <div className="problem-points-grid">
            {PAIN_POINTS.map((p, i) => {
              const Icon = p.icon;

              return (
                <Reveal delay={i * 80} key={p.text}>
                  <div
                    className={`problem-point-card problem-color-${p.color}`}
                    style={{
                      animationDelay: `${i * 180}ms`,
                    }}
                  >
                    {/* Animated shine */}
                    <div className="problem-card-shine" />

                    {/* Icon */}
                    <div className="problem-icon-box">
                      <Icon size={16} />
                    </div>

                    {/* Text */}
                    <span className="problem-point-text">
                      {p.text}
                    </span>

                    {/* Tiny status */}
                    <span className="problem-card-alert">
                      <AlertCircle size={10} />
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Visual */}
          <Reveal delay={220}>
            <div
              ref={visualRef}
              className="problem-visual-wrap"
              onPointerMove={handlePointerMove} onPointerLeave={resetTilt}
            >
              <div className="problem-visual">
                {/* Outer glow */}
                <div className="problem-visual-glow" />

                {/* Orbit rings */}
                <div className="problem-orbit problem-orbit-1">
                  <span className="problem-orbit-dot problem-dot-1" />
                </div>

                <div className="problem-orbit problem-orbit-2">
                  <span className="problem-orbit-dot problem-dot-2" />
                </div>

                <div className="problem-orbit problem-orbit-3">
                  <span className="problem-orbit-dot problem-dot-3" />
                </div>

                {/* Grid */}
                <div className="problem-visual-grid" />

                {/* Top label */}
                <div className="problem-visual-label">
                  <span className="problem-label-dot" />
                  <span>Current workload</span>
                </div>

                {/* Main person icon */}
                <div className="problem-person-area">
                  <div className="problem-person-glow" />

                  <div className="problem-person-ring">
                    <div className="problem-person">
                      <Users size={48} />
                    </div>
                  </div>

                  {/* Floating warning bubbles */}
                  <div className="problem-floating-bubble bubble-1">
                    <MessageCircle size={13} />
                    <span>23 chats</span>
                  </div>

                  <div className="problem-floating-bubble bubble-2">
                    <Phone size={13} />
                    <span>5 calls</span>
                  </div>

                  <div className="problem-floating-bubble bubble-3">
                    <Clock size={13} />
                    <span>4.8h/day</span>
                  </div>
                </div>

                {/* Missed calls badge */}
                <div className="problem-missed-calls">
                  <span className="problem-phone-icon">
                    <Phone size={12} />
                  </span>

                  <span>
                    <strong>5 missed calls</strong>
                    <small>Waiting for response</small>
                  </span>

                  <span className="problem-alert-pulse" />
                </div>

                {/* Bottom stats */}
                <div className="problem-bottom-stats">
                  <div>
                    <span className="problem-stat-value">67%</span>
                    <span className="problem-stat-label">
                      Manual work
                    </span>
                  </div>

                  <div className="problem-stat-divider" />

                  <div>
                    <span className="problem-stat-value">24/7</span>
                    <span className="problem-stat-label">
                      Pressure
                    </span>
                  </div>
                </div>

                {/* Scribble */}
                <Scribble
                  text="Sound familiar?"
                  className="problem-scribble"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom transition */}
        <Reveal delay={350}>
          <div className="problem-bottom-message">
            <div className="problem-bottom-line" />

            <div className="problem-bottom-text">
              <span className="problem-bottom-icon">
                <Zap size={13} />
              </span>

              <span>
                What if your team could focus on{" "}
                <strong>work that actually matters?</strong>
              </span>
            </div>

            <div className="problem-bottom-line" />
          </div>
        </Reveal>
      </div>

      
    </section>
  );
}

/* ----------------------------------------------------------------------- */
/* Product blocks: Chat / Recruiter / Voice                                */
/* ----------------------------------------------------------------------- */

export default ProblemSection;