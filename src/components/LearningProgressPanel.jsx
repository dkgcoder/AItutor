import React from 'react';
import { Activity } from 'lucide-react';

export default function LearningProgressPanel({
  turnCount,
  hintsUsed,
  clarificationsUsed,
  understandingLabel,
  iterationsRevealed,
  isRunComplete,
}) {
  const statusText = isRunComplete
    ? understandingLabel || 'Completed'
    : turnCount === 0
      ? 'Ready to Start'
      : 'In Progress';

  const completedIterations = isRunComplete ? 3 : iterationsRevealed;

  return (
    <section
      aria-label="Learning Progress Panel"
      className="bg-white border border-[#E4E4E7] rounded-lg p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <Activity className="w-4 h-4 text-[#2563EB]" />
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
          Learning Progress
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg px-3 py-2">
          <div className="text-[11px] text-[#71717A]">Current Turn</div>
          <div className="text-sm font-semibold text-[#18181B]">
            {turnCount}/3
          </div>
        </div>

        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg px-3 py-2">
          <div className="text-[11px] text-[#71717A]">Hints Used</div>
          <div className="text-sm font-semibold text-[#18181B]">
            {hintsUsed}/2
          </div>
        </div>

        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg px-3 py-2">
          <div className="text-[11px] text-[#71717A]">Clarifications</div>
          <div className="text-sm font-semibold text-[#18181B]">
            {clarificationsUsed}/1
          </div>
        </div>

        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg px-3 py-2">
          <div className="text-[11px] text-[#71717A]">Iterations</div>
          <div className="text-sm font-semibold text-[#18181B]">
            {completedIterations}/3
          </div>
        </div>

        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg px-3 py-2 col-span-2 sm:col-span-1">
          <div className="text-[11px] text-[#71717A]">Status</div>
          <div className="text-xs font-semibold text-[#2563EB] truncate mt-0.5">
            {statusText}
          </div>
        </div>
      </div>
    </section>
  );
}
