import { MessageCircle, Phone, Zap } from "lucide-react";
import useDemoCycle from "../../hooks/useDemoCycle";

export default function VoiceMock() {
  const [step, previewRef] = useDemoCycle(2, 2200);
  const active = step === 0;



  return (
    <div ref={previewRef} className="relative mx-auto w-full max-w-[390px]">
      <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-100">
              <Phone
                size={16}
                className="text-cyan-600"
              />
            </div>

            <div>
              <p className="text-[11px] font-bold text-slate-900">
                Fexa Voice Agent
              </p>

              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

                <span className="text-[8px] text-slate-400">
                  Call in progress
                </span>
              </div>
            </div>
          </div>

          <span className="text-[9px] font-semibold text-cyan-600">
            02:48
          </span>
        </div>

        {/* Voice visualization */}
        <div className="flex h-[245px] flex-col items-center justify-center bg-slate-50">
          <div className="relative flex h-28 w-28 items-center justify-center">
            <span
              className={`absolute inset-0 rounded-full border border-cyan-400/20 ${
                active ? "animate-ping" : ""
              }`}
            />

            <span className="absolute inset-3 rounded-full border border-cyan-400/20" />

            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-slate-950 shadow-xl">
              <Phone
                size={22}
                className="text-cyan-600"
              />
            </div>
          </div>

          <p className="mt-5 text-xs font-bold text-slate-800">
            Listening...
          </p>

          <p className="mt-1 text-[9px] text-slate-400">
            Fexa is understanding the customer
          </p>

          {/* Audio bars */}
          <div className="mt-5 flex h-8 items-center gap-1">
            {[4, 8, 14, 22, 13, 8, 18, 10, 5].map(
              (height, index) => (
                <span
                  key={index}
                  className="w-1 rounded-full bg-cyan-400"
                  style={{
                    height: `${active ? height : 4}px`,
                    transition:
                      "height 300ms ease",
                    animation:
                      active
                        ? `voiceBar ${
                            0.6 + index * 0.08
                          }s ease-in-out infinite alternate`
                        : "none",
                    animationDelay: `${index * 0.08}s`,
                  }}
                />
              )
            )}
          </div>
        </div>

        {/* Call controls */}
        <div className="flex items-center justify-center gap-3 border-t border-slate-200 bg-white p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100">
            <MessageCircle
              size={14}
              className="text-slate-500"
            />
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500">
            <Phone
              size={15}
              className="rotate-[135deg] text-slate-900"
            />
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100">
            <Zap
              size={14}
              className="text-slate-500"
            />
          </div>
        </div>
      </div>

      {/* Floating language badge */}
      <div className="absolute -bottom-4 left-0 sm:-left-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/95 px-3 py-2 shadow-2xl backdrop-blur-xl">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

        <span className="text-[9px] font-medium text-slate-600">
          Multi-language AI
        </span>
      </div>
    </div>
  );
}
