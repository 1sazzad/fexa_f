import { ArrowRight, Bot, Check, MessageCircle } from "lucide-react";
import useDemoCycle from "../../hooks/useDemoCycle";

export default function ChatMock() {
  const [step, previewRef] = useDemoCycle(4, 1800);



  return (
    <div ref={previewRef} className="relative mx-auto w-full max-w-[390px]">
      {/* Main browser/chat window */}
      <div className="overflow-hidden rounded-[24px] border border-white/10 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-950">
              <Bot size={15} className="text-emerald-400" />
            </div>

            <div>
              <p className="text-[11px] font-bold text-slate-900">
                Fexa Agents
              </p>

              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

                <span className="text-[9px] font-medium text-slate-400">
                  Online
                </span>
              </div>
            </div>
          </div>

          <MessageCircle
            size={16}
            className="text-slate-600"
          />
        </div>

        {/* Chat area */}
        <div className="min-h-[245px] bg-slate-50 p-4">
          {/* Date */}
          <div className="mb-4 text-center">
            <span className="rounded-full bg-white px-3 py-1 text-[8px] font-medium text-slate-400 shadow-sm">
              TODAY
            </span>
          </div>

          {/* User message */}
          <div
            className={`ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-slate-950 px-3.5 py-2.5 text-[10px] leading-5 text-slate-900 transition-all duration-700 ${
              step >= 1
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }`}
          >
            Hi, I'm looking for a product for my team.
          </div>

          {/* Typing */}
          <div
            className={`mt-3 flex items-center gap-1 transition-all duration-500 ${
              step === 1
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
          >
            <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 shadow-sm">
              <span className="h-1 w-1 animate-bounce rounded-full bg-slate-300 [animation-delay:-0.3s]" />
              <span className="h-1 w-1 animate-bounce rounded-full bg-slate-300 [animation-delay:-0.15s]" />
              <span className="h-1 w-1 animate-bounce rounded-full bg-slate-300" />
            </div>
          </div>

          {/* AI reply */}
          <div
            className={`mt-3 max-w-[86%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[10px] leading-5 text-slate-600 shadow-sm transition-all duration-700 ${
              step >= 2
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }`}
          >
            Absolutely! I can help you find the right solution for your team.
          </div>

          {/* Success state */}
          <div
            className={`mt-4 flex items-center gap-2 transition-all duration-700 ${
              step >= 3
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
              <Check size={12} className="text-emerald-600" />
            </div>

            <span className="text-[9px] font-medium text-emerald-600">
              Conversation handled automatically
            </span>
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-slate-200 bg-white p-3">
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
            <span className="text-[9px] text-slate-400">
              Type a message
            </span>

            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-950">
              <ArrowRight
                size={11}
                className="text-slate-900"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating status */}
      <div className="absolute -bottom-4 left-0 sm:-left-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/95 px-3 py-2 shadow-2xl backdrop-blur-xl">
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
        </span>

        <span className="text-[9px] font-medium text-slate-600">
          AI responding
        </span>
      </div>
    </div>
  );
}
