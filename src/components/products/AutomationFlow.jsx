import { ArrowRight, Bot, MessageCircle, Zap } from "lucide-react";
import Reveal from "../common/Reveal";

function FlowNode({
  icon: Icon,
  label,
  sub,
  active = false,
}) {
  return (
    <div
      className={`relative flex w-full min-w-0 sm:w-auto flex-col items-center rounded-2xl border px-5 py-4 text-center transition-all duration-500 ${
        active
          ? "border-emerald-400/30 bg-emerald-400/[0.06] shadow-[0_0_35px_rgba(52,211,153,0.06)]"
          : "border-white/10 bg-slate-900/[0.025]"
      }`}
    >
      <div
        className={`mb-2 flex h-10 w-10 items-center justify-center rounded-xl ${
          active
            ? "bg-emerald-400/10"
            : "bg-slate-900/[0.035]"
        }`}
      >
        <Icon
          size={18}
          className={
            active
              ? "text-emerald-700"
              : "text-slate-400"
          }
        />
      </div>

      <span className="text-xs font-semibold text-slate-900">
        {label}
      </span>

      <span className="mt-1 text-[9px] text-slate-500">
        {sub}
      </span>

      {active && (
        <span className="absolute -right-1 -top-1 h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
      )}
    </div>
  );
}

function FlowArrow() {
  return (
    <div className="relative flex h-7 w-10 items-center justify-center">
      <div className="hidden h-px w-full bg-gradient-to-r from-white/10 via-emerald-400/40 to-white/10 sm:block" />

      <ArrowRight
        size={14}
        className="relative z-10 rotate-90 text-emerald-400/70 sm:rotate-0"
      />

      <span className="absolute h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
    </div>
  );
}

export default function AutomationFlow() {
  return (
    <Reveal delay={250}>
        <div className="relative z-10 mx-auto mt-16 max-w-4xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/[0.025] p-6 sm:p-8">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.04] via-transparent to-cyan-500/[0.04]" />

            <div className="relative mb-6 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400/70">
                How automation works
              </p>

              <h3 className="mt-2 text-lg font-bold text-slate-900">
                From customer message to action —
                automatically.
              </h3>
            </div>

            <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3">
              <FlowNode
                icon={MessageCircle}
                label="Customer"
                sub="asks a question"
              />

              <FlowArrow />

              <FlowNode
                icon={Bot}
                label="Fexa AI"
                sub="understands & responds"
                active
              />

              <FlowArrow />

              <FlowNode
                icon={Zap}
                label="Business"
                sub="gets the result"
              />
            </div>
          </div>
        </div>
      </Reveal>
  );
}
