import React from 'react';
import { CheckCircle, RotateCcw, Compass } from 'lucide-react';

export default function CompletionSummary({ session, onResetSession }) {
  if (!session.isRunComplete) return null;

  const label = session.understandingLabel || 'Getting Started';

  const explanation =
    label === 'Demonstrated Understanding'
      ? 'You traced the Binary Search midpoints accurately without needing hints, showing strong command of how low, high, and mid update.'
      : label === 'Developing'
        ? 'You reached the correct trace after using Socratic hints. Practicing one more example without hints will lock in the boundary updates.'
        : 'You completed the run with the worked solution. Focus on how mid = floor((low + high) / 2) halves the array each step.';

  return (
    <section
      aria-label="Completion Summary"
      className="bg-white border border-[#E4E4E7] rounded-lg p-6 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E4E7] pb-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-[#71717A]">
              Run Complete
            </div>
            <h2 className="text-lg font-semibold text-[#18181B]">{label}</h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onResetSession}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-medium transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Start New Run</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3">
          <div className="text-[11px] text-[#71717A]">Learner Turns</div>
          <div className="text-base font-semibold text-[#18181B]">
            {session.turnCount}/3
          </div>
        </div>
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3">
          <div className="text-[11px] text-[#71717A]">Hints Used</div>
          <div className="text-base font-semibold text-[#18181B]">
            {session.hintsUsed}/2
          </div>
        </div>
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3">
          <div className="text-[11px] text-[#71717A]">Clarifications</div>
          <div className="text-base font-semibold text-[#18181B]">
            {session.clarificationsUsed}/1
          </div>
        </div>
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3">
          <div className="text-[11px] text-[#71717A]">Mids Inspected</div>
          <div className="text-base font-semibold text-[#18181B]">3</div>
        </div>
      </div>

      <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-4 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#18181B]">
          <Compass className="w-4 h-4 text-[#2563EB]" />
          <span>Personalized Feedback</span>
        </div>
        <p className="text-sm text-[#71717A] leading-relaxed">{explanation}</p>
      </div>
    </section>
  );
}
