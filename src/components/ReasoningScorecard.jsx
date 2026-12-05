import React from 'react';
import { Award } from 'lucide-react';

export default function ReasoningScorecard({ session }) {
  const { turnCount, hintsUsed, understandingLabel, isRunComplete, messages } =
    session;
  const misconceptionsCount = messages.filter((m) => m.misconception).length;

  const midpointScore =
    understandingLabel === 'Demonstrated Understanding'
      ? 100
      : understandingLabel === 'Developing'
        ? 75
        : turnCount > 0
          ? Math.max(30, 80 - hintsUsed * 20)
          : 0;

  const boundaryScore =
    isRunComplete && understandingLabel !== 'Getting Started'
      ? 100
      : Math.max(0, 85 - misconceptionsCount * 25 - hintsUsed * 15);

  const halvingScore =
    isRunComplete && understandingLabel === 'Demonstrated Understanding'
      ? 100
      : isRunComplete
        ? 70
        : turnCount > 0
          ? 50
          : 0;

  const metrics = [
    { label: 'Midpoint Formula', score: midpointScore },
    { label: 'Boundary Updates', score: boundaryScore },
    { label: 'Search Halving', score: halvingScore },
  ];

  return (
    <section
      aria-label="AI Reasoning Scorecard"
      className="bg-white/85 backdrop-blur-md border border-zinc-200/80 rounded-xl p-5 space-y-3 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-[#2563EB]" />
          <h2 className="text-sm font-semibold text-[#18181B]">
            AI Reasoning Scorecard
          </h2>
        </div>
        <span className="text-[11px] font-medium text-[#71717A]">
          {understandingLabel || 'Live Evaluation'}
        </span>
      </div>

      <div className="space-y-2.5">
        {metrics.map((m) => (
          <div key={m.label} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-[#71717A]">{m.label}</span>
              <span className="font-semibold text-[#18181B]">{m.score}%</span>
            </div>
            <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
                style={{ width: `${m.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
