import React from 'react';
import { Lightbulb } from 'lucide-react';

export default function HintPanel({ latestHint, hintsUsed }) {
  if (!latestHint) return null;

  const remainingHints = Math.max(0, 2 - hintsUsed);

  return (
    <section
      aria-label="Tutor Hint"
      className="bg-blue-50/60 border border-blue-200 rounded-lg p-4 flex items-start gap-3"
    >
      <div className="p-1.5 rounded-lg bg-white border border-blue-200 text-[#2563EB] shrink-0">
        <Lightbulb className="w-4 h-4" />
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#2563EB]">
            Socratic Hint ({hintsUsed}/2)
          </span>
          <span className="text-[11px] text-[#71717A]">
            {remainingHints} {remainingHints === 1 ? 'hint' : 'hints'} remaining
          </span>
        </div>
        <p className="text-xs text-[#18181B] leading-relaxed">{latestHint}</p>
      </div>
    </section>
  );
}
