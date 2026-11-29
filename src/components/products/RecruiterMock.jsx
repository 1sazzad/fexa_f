import { Bot, Check, FileText, MessageCircle, Phone, Sparkles } from "lucide-react";
import useDemoCycle from "../../hooks/useDemoCycle";

export default function RecruiterMock() {
  const [stage, previewRef] = useDemoCycle(8, 1500);

  /*
    Recruiter workflow:

    0 → Resume uploaded
    1 → AI analyzing resume
    2 → Match score generated
    3 → Admin approved
    4 → Interview email sent
    5 → AI interview
    6 → AI evaluation
    7 → Result ready
  */



  const workflow = [
    {
      label: "Resume uploaded",
      sub: "Sarah_Johnson_CV.pdf",
      icon: FileText,
    },
    {
      label: "AI analyzing resume",
      sub: "Experience • Skills • Education",
      icon: Sparkles,
    },
    {
      label: "Job compatibility calculated",
      sub: "AI matching candidate with job",
      icon: Bot,
    },
    {
      label: "Admin approved",
      sub: "Candidate moved to interview",
      icon: Check,
    },
    {
      label: "Interview invitation sent",
      sub: "Email delivered to candidate",
      icon: MessageCircle,
    },
    {
      label: "AI interview completed",
      sub: "Voice interview analyzed",
      icon: Phone,
    },
    {
      label: "AI evaluation completed",
      sub: "Strengths & weaknesses detected",
      icon: Sparkles,
    },
    {
      label: "Recruitment result ready",
      sub: "Available in admin dashboard",
      icon: Check,
    },
  ];

  const score =
    stage >= 2
      ? stage >= 3
        ? "92%"
        : "87%"
      : "—";

  return (
    <div ref={previewRef} className="relative mx-auto w-full max-w-[400px]">

      {/* ================================================================
          MAIN RECRUITER DASHBOARD
          ================================================================ */}

      <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-white shadow-2xl">

        {/* ================================================================
            HEADER
            ================================================================ */}

        <div className="border-b border-slate-200 bg-white px-4 py-3">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-2.5">

              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100">
                <Bot
                  size={17}
                  className="text-violet-600"
                />

                {stage >= 1 && stage <= 6 && (
                  <span className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-ping rounded-full bg-violet-400 opacity-70" />
                )}
              </div>

              <div>
                <p className="text-[11px] font-bold text-slate-900">
                  Fexa AI Recruiter
                </p>

                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

                  <span className="text-[8px] text-slate-400">
                    Recruitment workflow active
                  </span>
                </div>
              </div>

            </div>

            <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[8px] font-bold text-violet-500">
              AI POWERED
            </span>

          </div>

        </div>

        {/* ================================================================
            CANDIDATE
            ================================================================ */}

        <div className="border-b border-slate-100 bg-slate-50 px-4 py-3">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-slate-900 shadow-lg shadow-violet-500/20">
                SJ
              </div>

              <div>
                <p className="text-[10px] font-bold text-slate-800">
                  Sarah Johnson
                </p>

                <p className="text-[8px] text-slate-400">
                  Product Designer
                </p>
              </div>

            </div>

            {/* Score */}
            <div className="text-right">

              <p className="text-[7px] font-medium uppercase tracking-wider text-slate-400">
                Job Match
              </p>

              <p
                className={`text-lg font-black transition-all duration-700 ${
                  stage >= 2
                    ? "text-violet-600"
                    : "text-slate-600"
                }`}
              >
                {score}
              </p>

            </div>

          </div>

        </div>

        {/* ================================================================
            AI MATCH SCORE
            ================================================================ */}

        <div className="bg-white px-4 py-3">

          <div className="mb-2 flex items-center justify-between">

            <span className="text-[8px] font-semibold text-slate-500">
              Candidate compatibility
            </span>

            <span className="text-[8px] font-bold text-violet-500">
              {stage >= 2
                ? "Excellent match"
                : "Analyzing..."}
            </span>

          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-100">

            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-400 transition-all duration-1000"
              style={{
                width:
                  stage >= 3
                    ? "92%"
                    : stage >= 2
                      ? "87%"
                      : stage >= 1
                        ? "48%"
                        : "8%",
              }}
            />

          </div>

          <div className="mt-1.5 flex justify-between">

            <span className="text-[7px] text-slate-400">
              Skills
            </span>

            <span className="text-[7px] text-slate-400">
              Experience
            </span>

            <span className="text-[7px] text-slate-400">
              Education
            </span>

            <span className="text-[7px] text-slate-400">
              Job fit
            </span>

          </div>

        </div>

        {/* ================================================================
            WORKFLOW
            ================================================================ */}

        <div className="min-h-[210px] bg-slate-50 px-4 py-3">

          <div className="mb-3 flex items-center justify-between">

            <div>
              <p className="text-[9px] font-bold text-slate-700">
                Recruitment workflow
              </p>

              <p className="text-[7px] text-slate-400">
                Automated candidate journey
              </p>
            </div>

            <span className="rounded-full bg-emerald-50 px-2 py-1 text-[7px] font-bold text-emerald-500">
              LIVE
            </span>

          </div>

          <div className="relative space-y-1.5">

            {/* Vertical line */}

            <div className="absolute bottom-4 left-[11px] top-4 w-px bg-slate-200" />

            {workflow.slice(
              Math.max(0, stage - 3),
              Math.min(workflow.length, stage + 2)
            ).map((item, localIndex) => {

              const realIndex =
                Math.max(0, stage - 3) +
                localIndex;

              const Icon = item.icon;

              const completed =
                realIndex < stage;

              const current =
                realIndex === stage;

              return (
                <div
                  key={item.label}
                  className={`relative flex items-center gap-2.5 rounded-xl border px-2.5 py-2 transition-all duration-700 ${
                    current
                      ? "border-violet-200 bg-white shadow-md shadow-violet-500/5"
                      : completed
                        ? "border-slate-100 bg-white/70"
                        : "border-transparent bg-transparent"
                  }`}
                >

                  {/* Status circle */}

                  <div
                    className={`relative z-10 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                      completed
                        ? "bg-emerald-100"
                        : current
                          ? "bg-violet-100"
                          : "bg-slate-100"
                    }`}
                  >

                    {completed ? (
                      <Check
                        size={10}
                        className="text-emerald-500"
                      />
                    ) : current ? (
                      <Icon
                        size={10}
                        className="animate-pulse text-violet-600"
                      />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    )}

                  </div>

                  {/* Text */}

                  <div className="min-w-0 flex-1">

                    <p
                      className={`break-words text-[8px] font-semibold ${
                        current
                          ? "text-violet-600"
                          : completed
                            ? "text-slate-600"
                            : "text-slate-400"
                      }`}
                    >
                      {item.label}
                    </p>

                    <p className="break-words text-[7px] text-slate-400">
                      {item.sub}
                    </p>

                  </div>

                  {/* Current animation */}

                  {current && (
                    <div className="flex items-center gap-1">

                      <span className="h-1 w-1 animate-pulse rounded-full bg-violet-500" />
                      <span className="text-[6px] font-bold uppercase tracking-wider text-violet-400">
                        Processing
                      </span>

                    </div>
                  )}

                </div>
              );
            })}

          </div>

        </div>

        {/* ================================================================
            FINAL RESULT
            ================================================================ */}

        <div className="border-t border-slate-200 bg-white px-4 py-3">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-2">

              <div
                className={`flex h-7 w-7 items-center justify-center rounded-lg transition-all duration-700 ${
                  stage >= 7
                    ? "bg-emerald-100"
                    : "bg-slate-100"
                }`}
              >

                <Check
                  size={13}
                  className={
                    stage >= 7
                      ? "text-emerald-500"
                      : "text-slate-600"
                  }
                />

              </div>

              <div>

                <p className="text-[8px] font-bold text-slate-700">
                  AI evaluation
                </p>

                <p className="text-[7px] text-slate-400">
                  {stage >= 7
                    ? "Result ready for admin"
                    : "Analyzing candidate..."}
                </p>

              </div>

            </div>

            {stage >= 7 && (
              <span className="animate-pulse rounded-full bg-emerald-50 px-2.5 py-1 text-[7px] font-bold text-emerald-500">
                READY
              </span>
            )}

          </div>

        </div>

      </div>

      {/* ================================================================
          FLOATING EMAIL NOTIFICATION
          ================================================================ */}

      <div
        className={`absolute right-0 sm:-right-4 top-[30%] z-30 w-[145px] rounded-2xl border border-white/10 bg-white/95 p-3 shadow-2xl backdrop-blur-xl transition-all duration-700 ${
          stage >= 4
            ? "translate-x-0 opacity-100"
            : "translate-x-5 opacity-0"
        }`}
      >

        <div className="flex items-start gap-2">

          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
            <MessageCircle
              size={12}
              className="text-violet-400"
            />
          </div>

          <div className="min-w-0">

            <p className="text-[7px] font-bold text-slate-900">
              Interview Invitation
            </p>

            <p className="mt-1 text-[6px] leading-3 text-slate-500">
              Email sent to Sarah Johnson
            </p>

            <div className="mt-2 flex items-center gap-1">

              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

              <span className="text-[6px] font-semibold text-emerald-400">
                Delivered
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* ================================================================
          INTERVIEW RESULT CARD
          ================================================================ */}

      <div
        className={`absolute -bottom-5 left-0 sm:-left-5 z-30 w-[150px] rounded-2xl border border-white/10 bg-white/95 p-3 shadow-2xl backdrop-blur-xl transition-all duration-700 ${
          stage >= 6
            ? "translate-y-0 opacity-100"
            : "translate-y-5 opacity-0"
        }`}
      >

        <div className="mb-2 flex items-center justify-between">

          <span className="text-[7px] font-bold uppercase tracking-wider text-slate-500">
            AI Interview Result
          </span>

          <Sparkles
            size={11}
            className="text-violet-400"
          />

        </div>

        <div className="flex items-end gap-2">

          <span className="text-2xl font-black text-slate-900">
            8.7
          </span>

          <span className="mb-1 text-[7px] text-slate-500">
            / 10
          </span>

        </div>

        <div className="mt-2 space-y-1">

          <div className="flex items-center justify-between">
            <span className="text-[6px] text-slate-500">
              Communication
            </span>

            <span className="text-[6px] font-bold text-emerald-400">
              Strong
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[6px] text-slate-500">
              Technical skills
            </span>

            <span className="text-[6px] font-bold text-emerald-400">
              Strong
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[6px] text-slate-500">
              Problem solving
            </span>

            <span className="text-[6px] font-bold text-amber-400">
              Moderate
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
