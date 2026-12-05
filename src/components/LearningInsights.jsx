import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function LearningInsights({ history }) {
  const totalRuns = history.length;
  const independentRuns = history.filter((r) => r.solvedIndependently).length;
  const independentRate =
    totalRuns > 0 ? Math.round((independentRuns / totalRuns) * 100) : 0;

  const avgTurns =
    totalRuns > 0
      ? (
          history.reduce((sum, r) => sum + (r.turnsUsed || 0), 0) / totalRuns
        ).toFixed(1)
      : '—';

  const avgHints =
    totalRuns > 0
      ? (
          history.reduce((sum, r) => sum + (r.hintsUsed || 0), 0) / totalRuns
        ).toFixed(1)
      : '—';

  const recommendation =
    totalRuns === 0
      ? 'Complete your first run to unlock personalized learning insights.'
      : independentRate >= 80
        ? 'Strong mastery of Binary Search! Try tracing edge cases where the target is not in the array.'
        : 'Focus on updating low = mid + 1 and high = mid - 1 without relying on hints.';

  return (
    <section
      aria-label="Personalised Learning Insights"
      className="bg-white border border-[#E4E4E7] rounded-lg p-5 space-y-4"
    >
      <div className="flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-[#2563EB]" />
        <h2 className="text-sm font-semibold text-[#18181B]">
          Personalised Learning Insights
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3">
          <div className="text-[11px] text-[#71717A]">Independent Solve</div>
          <div className="text-base font-semibold text-[#18181B]">
            {totalRuns > 0 ? `${independentRate}%` : '—'}
          </div>
        </div>
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3">
          <div className="text-[11px] text-[#71717A]">Avg. Turns</div>
          <div className="text-base font-semibold text-[#18181B]">
            {avgTurns}
          </div>
        </div>
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3">
          <div className="text-[11px] text-[#71717A]">Avg. Hints</div>
          <div className="text-base font-semibold text-[#18181B]">
            {avgHints}
          </div>
        </div>
      </div>

      <p className="text-xs text-[#71717A] leading-relaxed bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3">
        {recommendation}
      </p>
    </section>
  );
}
