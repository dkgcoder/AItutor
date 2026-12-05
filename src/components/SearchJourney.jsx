import React from 'react';
import { CheckCircle, Circle, Clock } from 'lucide-react';

export default function SearchJourney({
  steps = [],
  iterationsRevealed,
  isRunComplete,
}) {
  const totalSteps = steps.length || 3;
  const revealedCount = isRunComplete ? totalSteps : iterationsRevealed;

  return (
    <section
      aria-label="Step-by-Step Search Journey"
      className="bg-white border border-[#E4E4E7] rounded-lg p-5 space-y-3"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#18181B]">
          Search Journey
        </h2>
        <span className="text-xs text-[#71717A]">
          {revealedCount}/{totalSteps} iterations revealed
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {steps.map((item) => {
          const isCompleted = item.step <= revealedCount;
          const isCurrent = !isRunComplete && item.step === revealedCount + 1;

          return (
            <div
              key={item.step}
              className={`rounded-lg border p-3 transition-colors ${
                isCompleted
                  ? 'bg-[#FAFAFA] border-[#2563EB]'
                  : isCurrent
                    ? 'bg-white border-[#18181B]'
                    : 'bg-[#FAFAFA] border-[#E4E4E7] opacity-70'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-[#18181B]">
                  Step {item.step}
                </span>
                {isCompleted ? (
                  <CheckCircle className="w-4 h-4 text-[#2563EB]" />
                ) : isCurrent ? (
                  <Clock className="w-4 h-4 text-[#18181B]" />
                ) : (
                  <Circle className="w-4 h-4 text-[#71717A]" />
                )}
              </div>

              {isCompleted ? (
                <div className="space-y-0.5">
                  <div className="text-xs font-medium text-[#18181B]">
                    Mid = {item.mid}, Value = {item.value}
                  </div>
                  <div className="text-[11px] text-[#71717A]">{item.note}</div>
                </div>
              ) : (
                <div className="text-xs text-[#71717A]">
                  {isCurrent ? 'Awaiting your trace...' : 'Pending'}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
