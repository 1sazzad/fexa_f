import {
  ArrowRight,
  Bot,
  MessageCircle,
  Mic,
  Play,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { useRef, useState } from "react";
import { VIDEO_CARDS, OVERVIEW_VIDEO } from "../../data/demoVideos";
import VideoDialog from "../ui/VideoDialog";
import "./ActionSection.css";
import Reveal from "../common/Reveal";
import Eyebrow from "../common/Eyebrow";
import PrimaryButton from "../common/PrimaryButton";

const NETWORK_NODES = [
  {
    icon: MessageCircle,
    label: "Chat Agent",
    position: "left-0 top-2",
    delay: "0s",
  },
  {
    icon: Users,
    label: "Recruitment Agent",
    position: "right-0 top-2",
    delay: "1.2s",
  },
  {
    icon: Mic,
    label: "Voice Agent",
    position: "right-6 bottom-0",
    delay: "2.2s",
  },
];

function ActionSection() {
 const [activeCard, setActiveCard] = useState(null);
 const [selectedVideo, setSelectedVideo] = useState(null);
 const glowRef = useRef(null);

 const handleMouseMove = (event) => {
    // Update decorative glow without rendering every card on pointer movement.
    if (event.pointerType !== "mouse" || !glowRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    glowRef.current.style.left = `${((event.clientX - rect.left) / rect.width) * 100}%`;
    glowRef.current.style.top = `${((event.clientY - rect.top) / rect.height) * 100}%`;
  };

  return (
    <section
      className="action-premium-section relative overflow-hidden bg-slate-950 py-24 sm:py-28"
      onPointerMove={handleMouseMove}
    >
      {/* =========================================================
          BACKGROUND ATMOSPHERE
         ========================================================= */}

      <div className="pointer-events-none absolute inset-0">
        {/* Mouse-follow glow */}
        <div
          ref={glowRef}
          className="action-mouse-glow absolute h-[420px] w-[420px] rounded-full"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* Main emerald glow */}
        <div className="action-main-glow absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full" />

        {/* Left ambient glow */}
        <div className="action-side-glow absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full" />

        {/* Right ambient glow */}
        <div className="action-side-glow action-side-glow-right absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full" />

        {/* Grid */}
        <div className="action-grid absolute inset-0 opacity-30" />

        {/* Floating particles */}
        <span className="action-particle action-particle-1" />
        <span className="action-particle action-particle-2" />
        <span className="action-particle action-particle-3" />
        <span className="action-particle action-particle-4" />
        <span className="action-particle action-particle-5" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        {/* =========================================================
            HEADER
           ========================================================= */}

        <Reveal>
          <div className="inline-flex items-center gap-2">
            <Eyebrow>
              <span className="inline-flex items-center gap-2">
                <Sparkles size={13} />
                Watch &amp; Learn
              </span>
            </Eyebrow>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="fexa-title fexa-title-center">
<span>See Fexa Agent</span>
<strong>in Action</strong>
</h2>
        </Reveal>

        <Reveal delay={150}>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Watch how each AI agent works and discover how Fexa Agent can help
            your business automate, engage and grow — effortlessly.
          </p>
        </Reveal>

        {/* =========================================================
            VIDEO CARDS
           ========================================================= */}

        <div className="mt-12 grid grid-cols-1 gap-6 text-left lg:grid-cols-3 sm:grid-cols-2">
          {VIDEO_CARDS.map((video, index) => {
            const Icon = video.icon;
            const isActive = activeCard === index;

            return (
              <Reveal delay={index * 120} key={video.title}>
                <div
                  className={`action-video-card group relative overflow-hidden rounded-3xl border transition-all duration-500 ${
                    isActive
                      ? "border-emerald-400/50"
                      : "border-white/10"
                  }`}
                  onMouseEnter={() => setActiveCard(index)}
                  onMouseLeave={() => setActiveCard(null)}
                >
                  {/* Card glow */}
                  <div
                    className={`absolute -inset-20 rounded-full bg-emerald-400/10 blur-3xl transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Video preview */}
                  <div className="action-video-preview relative flex h-48 items-center justify-center overflow-hidden">
                    {/* Animated rings */}
                    <span className="action-video-ring action-video-ring-1" />
                    <span className="action-video-ring action-video-ring-2" />
                    <span className="action-video-ring action-video-ring-3" />

                    {/* Top line */}
                    <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-700/70">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                        Live Preview
                      </span>

                      <span className="rounded-full border border-white/10 bg-white/70 px-2.5 py-1 text-[10px] text-slate-600 backdrop-blur-md">
                        {video.time}
                      </span>
                    </div>

                    {/* Main play button */}
                    <button
                      type="button"
                      aria-label={`Watch ${video.title}`}
                      onClick={() => setSelectedVideo(video)}
                      className="action-play-button relative z-10"
                    >
                      <span className="action-play-pulse" />
                      <span className="action-play-pulse action-play-pulse-delay" />

                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-950 shadow-[0_0_40px_rgba(255,255,255,0.25)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_55px_rgba(52,211,153,0.45)]">
                        <Play size={21} fill="currentColor" className="ml-1" />
                      </span>
                    </button>

                    {/* Background icon */}
                    <Icon
                      size={125}
                      strokeWidth={1}
                      className="absolute -bottom-8 -right-7 text-emerald-700/[0.07] transition-all duration-700 group-hover:scale-125 group-hover:text-emerald-700/[0.13]"
                    />

                    {/* Scan line */}
                    <div className="action-scan-line absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
                  </div>

                  {/* Card content */}
                  <div className="relative bg-gradient-to-b from-white to-white/90 p-5 action-video-copy">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-700 transition-all duration-300 group-hover:scale-110 group-hover:border-emerald-400/40 group-hover:bg-emerald-400/15">
                          <Icon size={18} />
                        </span>

                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {video.title}
                          </div>

                          <div className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-emerald-400/60">
                            AI Agent
                          </div>
                        </div>
                      </div>

                      <span className="text-xs font-semibold text-emerald-400/40">
                        {video.number}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-slate-600">
                      {video.desc}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <button type="button" onClick={() => setSelectedVideo(video)} className="action-watch-link inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 transition-all duration-300 group-hover:gap-2.5">
                        Watch Video
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>

                      <span className="text-[10px] text-slate-600">
                        {video.time}
                      </span>
                    </div>

                    {/* Bottom animated line */}
                    <div className="action-card-line absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-transparent via-emerald-400 to-transparent transition-all duration-700 group-hover:w-full" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* =========================================================
            FULL OVERVIEW
           ========================================================= */}

        <Reveal delay={250}>
          <div className="action-overview-card relative mt-8 overflow-hidden rounded-3xl border border-emerald-400/20 p-7 text-left sm:p-9 lg:p-10">
            {/* Card ambient light */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-emerald-400/10 blur-[100px]" />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
              {/* Left */}
              <div className="relative z-10">
                <Eyebrow>
                  <span className="inline-flex items-center gap-2">
                    <Zap size={13} />
                    Full Overview
                  </span>
                </Eyebrow>

                <h3 className="fexa-title fexa-title-md">
<span>See All 3 Agents</span>
<strong>Together</strong>
</h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
                  Watch how Fexa Agent&apos;s AI Chat, Recruitment and Voice
                  Agents work together to automate your entire business
                  workflow.
                </p>

                <PrimaryButton onClick={() => setSelectedVideo(OVERVIEW_VIDEO)} className="mt-6 !px-5 !py-2.5 text-xs">
                  <Play size={12} fill="currentColor" />
                  Play Full Video · 03:45
                </PrimaryButton>

                {/* Mini stats */}
                <div className="mt-7 flex flex-wrap gap-5">
                  <div>
                    <div className="text-lg font-bold text-emerald-400">
                      3
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-600">
                      AI Agents
                    </div>
                  </div>

                  <div className="h-9 w-px bg-slate-900/[0.06]" />

                  <div>
                    <div className="text-lg font-bold text-emerald-400">
                      24/7
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-600">
                      Automation
                    </div>
                  </div>

                  <div className="h-9 w-px bg-slate-900/[0.06]" />

                  <div>
                    <div className="text-lg font-bold text-emerald-400">
                      1
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-600">
                      Platform
                    </div>
                  </div>
                </div>
              </div>

              {/* Right network */}
              <div className="relative mx-auto h-64 w-full max-w-[360px] sm:h-72">
                {/* Orbit glow */}
                <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/10 blur-[60px]" />

                {/* Orbit rings */}
                <div className="action-orbit action-orbit-1 absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/15" />

                <div className="action-orbit action-orbit-2 absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-emerald-400/15" />

                <div className="action-orbit action-orbit-3 absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/10" />

                {/* SVG connections */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 360 288"
                  fill="none"
                >
                  <path
                    d="M180 144 L54 55"
                    stroke="rgba(52,211,153,0.25)"
                    strokeWidth="1"
                    strokeDasharray="5 6"
                    className="action-network-line"
                  />

                  <path
                    d="M180 144 L306 55"
                    stroke="rgba(52,211,153,0.25)"
                    strokeWidth="1"
                    strokeDasharray="5 6"
                    className="action-network-line action-network-line-delay"
                  />

                  <path
                    d="M180 144 L300 230"
                    stroke="rgba(52,211,153,0.25)"
                    strokeWidth="1"
                    strokeDasharray="5 6"
                    className="action-network-line"
                  />

                  {/* Traveling particles */}
                  <circle
                    r="3"
                    fill="#35ffc0"
                    className="action-travel-dot action-travel-dot-1"
                  />

                  <circle
                    r="3"
                    fill="#35ffc0"
                    className="action-travel-dot action-travel-dot-2"
                  />

                  <circle
                    r="3"
                    fill="#35ffc0"
                    className="action-travel-dot action-travel-dot-3"
                  />
                </svg>

                {/* Agent nodes */}
                {NETWORK_NODES.map((node) => {
                  const NodeIcon = node.icon;

                  return (
                    <div
                      key={node.label}
                      className={`absolute ${node.position} z-20 flex flex-col items-center gap-2`}
                      style={{
                        animation: `actionNodeFloat 4s ease-in-out ${node.delay} infinite`,
                      }}
                    >
                      <div className="action-node">
                        <NodeIcon size={17} />
                      </div>

                      <span className="whitespace-nowrap rounded-full border border-slate-900/5 bg-slate-50/80 px-2.5 py-1 text-[9px] font-medium text-slate-400 backdrop-blur-md">
                        {node.label}
                      </span>
                    </div>
                  );
                })}

                {/* Center Fexa */}
                <div className="absolute left-1/2 top-1/2 z-30 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                  <div className="action-center-orb relative flex h-20 w-20 items-center justify-center rounded-full">
                    <div className="action-center-ring absolute inset-[-10px] rounded-full border border-emerald-400/10" />

                    <div className="action-center-ring action-center-ring-2 absolute inset-[-20px] rounded-full border border-emerald-400/5" />

                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-emerald-300/60 bg-emerald-400 text-slate-950 shadow-[0_0_45px_rgba(52,211,153,0.45)]">
                      <Bot size={25} />
                    </div>
                  </div>

                  <span className="mt-3 whitespace-nowrap text-xs font-semibold text-slate-900">
                    Fexa Agent
                  </span>

                  <span className="mt-1 whitespace-nowrap text-[8px] tracking-wide text-slate-600">
                    One Platform · Endless Possibilities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* =========================================================
          LOCAL CSS ANIMATIONS
         ========================================================= */}

      {selectedVideo && <VideoDialog video={selectedVideo} onClose={() => setSelectedVideo(null)} />}
    </section>
  );
}

export default ActionSection;