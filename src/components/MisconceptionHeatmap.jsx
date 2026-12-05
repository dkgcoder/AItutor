import React from 'react';
import { Flame } from 'lucide-react';

const MISCONCEPTION_TYPES = [
  'Value vs. Index Confusion',
  '1-Based Indexing / Off-by-One',
  'Boundary Update Error',
];

export default function MisconceptionHeatmap({ messages = [] }) {
  const counts = MISCONCEPTION_TYPES.reduce((acc, type) => {
    acc[type] = messages.filter((m) => m.misconception?.type === type).length;
    return acc;
  }, {});

  return (
    <section
      aria-label="Misconception Heatmap"
      className="bg-white/85 backdrop-blur-md border border-zinc-200/80 rounded-xl p-5 space-y-3 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-amber-500" />
          <h2 className="text-sm font-semibold text-[#18181B]">
            Misconception Heatmap
          </h2>
        </div>
        <span className="text-[11px] text-[#71717A]">Active session</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {MISCONCEPTION_TYPES.map((type) => {
          const count = counts[type] || 0;
          const intensityClass =
            count >= 2
              ? 'bg-rose-50 border-rose-300 text-rose-800'
              : count === 1
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-[#FAFAFA] border-[#E4E4E7] text-[#71717A]';

          return (
            <div
              key={type}
              className={`rounded-lg border p-3 transition-colors ${intensityClass}`}
            >
              <div className="text-[11px] font-medium leading-snug">{type}</div>
              <div className="text-base font-semibold mt-1">{count}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
