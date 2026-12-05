import React from 'react';
import { Code2 } from 'lucide-react';

const PSEUDOCODE_LINES = [
  { line: 1, text: 'low = 0, high = n - 1' },
  { line: 2, text: 'while low <= high:' },
  { line: 3, text: '  mid = floor((low + high) / 2)' },
  { line: 4, text: '  if arr[mid] == target: return mid' },
  { line: 5, text: '  else if arr[mid] < target: low = mid + 1' },
  { line: 6, text: '  else: high = mid - 1' },
];

function getActiveLine(currentStep, target) {
  if (!currentStep) return 1;
  if (currentStep.found) return 4;
  if (currentStep.value < target) return 5;
  return 6;
}

export default function PseudocodePanel({
  steps = [],
  activeStep = 0,
  target = 31,
  arrayLength = 9,
}) {
  const currentStep =
    activeStep > 0 && steps.length > 0
      ? steps[Math.min(activeStep - 1, steps.length - 1)]
      : null;

  const activeLine = getActiveLine(currentStep, target);

  return (
    <section
      aria-label="Live Code and Variable Watch"
      className="bg-white border border-[#E4E4E7] rounded-lg p-5 space-y-3 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-[#2563EB]" />
          <h2 className="text-sm font-semibold text-[#18181B]">
            Live Code &amp; Variable Watch
          </h2>
        </div>
        <span className="text-[11px] text-[#71717A]">
          Line {activeLine} active
        </span>
      </div>

      {/* Variable Watch Badges */}
      <div className="flex flex-wrap gap-2">
        <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[11px] font-mono text-amber-900">
          low = {currentStep ? currentStep.low : 0}
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[11px] font-mono text-amber-900">
          high = {currentStep ? currentStep.high : Math.max(0, arrayLength - 1)}
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-[11px] font-mono text-[#2563EB] font-semibold">
          mid = {currentStep ? currentStep.mid : '—'}
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] text-[11px] font-mono text-[#18181B]">
          arr[mid] = {currentStep ? currentStep.value : '—'}
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-mono text-emerald-800">
          target = {target}
        </span>
      </div>

      <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3 font-mono text-xs space-y-1 overflow-x-auto">
        {PSEUDOCODE_LINES.map((item) => {
          const isActive = item.line === activeLine;
          return (
            <div
              key={item.line}
              className={`flex items-center gap-3 px-2.5 py-1 rounded transition-colors ${
                isActive
                  ? 'bg-blue-50 text-[#2563EB] font-semibold border border-blue-200'
                  : 'text-[#18181B]'
              }`}
            >
              <span className="w-4 text-[11px] text-[#71717A] select-none">
                {item.line}
              </span>
              <span className="whitespace-pre">{item.text}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
