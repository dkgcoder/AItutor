import React, { useState } from 'react';
import {
  BookOpen,
  Target,
  Layers,
  Calculator,
  Gauge,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from 'lucide-react';

export default function ConceptCard({
  array = [3, 8, 12, 17, 23, 31, 38, 42, 56],
  target = 31,
}) {
  const [showHowItWorks, setShowHowItWorks] = useState(true);
  const [showComplexity, setShowComplexity] = useState(false);

  return (
    <aside className="bg-white border border-[#E4E4E7] rounded-lg p-6 flex flex-col gap-5">
      <div className="border-b border-[#E4E4E7] pb-4">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#2563EB] mb-1">
          <BookOpen className="w-4 h-4" />
          <span>Concept Card</span>
        </div>
        <h1 className="text-xl font-semibold text-[#18181B]">Binary Search</h1>
        <p className="text-sm text-[#71717A] mt-0.5">
          Teach, Don&apos;t Tell — Socratic Practice
        </p>
      </div>

      {/* Target Problem (Always Visible) */}
      <section className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B]">
            <Target className="w-4 h-4 text-[#2563EB]" />
            <h2>Practice Problem</h2>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-blue-50 border border-blue-200 text-[#2563EB]">
            Target: {target}
          </span>
        </div>
        <p className="text-xs text-[#71717A] leading-relaxed">
          Trace the 0-indexed array below to find{' '}
          <strong className="text-[#18181B]">{target}</strong>. Identify each{' '}
          <code className="px-1 py-0.5 bg-white border border-[#E4E4E7] rounded text-[11px] text-[#18181B]">
            mid
          </code>{' '}
          index inspected and the total count.
        </p>
        <div className="overflow-x-auto pb-1">
          <div
            className="grid gap-1 min-w-[300px]"
            style={{ gridTemplateColumns: `repeat(${array.length}, minmax(0, 1fr))` }}
          >
          {array.map((val, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center bg-white border border-[#E4E4E7] rounded py-1.5 px-0.5"
            >
              <span className="text-xs font-semibold text-[#18181B]">{val}</span>
              <span className="text-[10px] text-[#71717A]">{idx}</span>
            </div>
          ))}
          </div>
        </div>
      </section>

      {/* Binary Search Rules */}
      <section className="space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B]">
          <Layers className="w-4 h-4 text-[#2563EB]" />
          <h2>Binary Search Rules</h2>
        </div>
        <ul className="space-y-2 text-xs text-[#71717A] leading-relaxed">
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <span>The array must be sorted in ascending order.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <span>Calculate the middle index of the current range.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <span>Compare the middle element with the target.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <span>Eliminate the half that cannot contain the target.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <span>Repeat until found or the search range becomes empty.</span>
          </li>
        </ul>
      </section>

      {/* Formula */}
      <section className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3.5 space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#18181B]">
          <Calculator className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>Formula</span>
        </div>
        <code className="block text-xs font-mono text-[#18181B] bg-white border border-[#E4E4E7] rounded px-3 py-2">
          mid = floor((low + high) / 2)
        </code>
      </section>

      {/* Guided Learning: How Binary Search Works */}
      <section className="border-t border-[#E4E4E7] pt-4">
        <button
          type="button"
          onClick={() => setShowHowItWorks((v) => !v)}
          className="w-full flex items-center justify-between text-xs font-semibold text-[#18181B]"
        >
          <span>How Binary Search Works</span>
          {showHowItWorks ? (
            <ChevronUp className="w-4 h-4 text-[#71717A]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#71717A]" />
          )}
        </button>

        {showHowItWorks && (
          <div className="mt-3 grid grid-cols-1 gap-2">
            <div className="flex items-center gap-2.5 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-2.5">
              <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                1
              </span>
              <div className="text-xs">
                <div className="font-medium text-[#18181B]">
                  Find the middle element
                </div>
                <div className="text-[#71717A]">
                  Split the active range in half using low and high.
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-2.5">
              <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                2
              </span>
              <div className="text-xs">
                <div className="font-medium text-[#18181B]">
                  Compare with target
                </div>
                <div className="text-[#71717A]">
                  Check if arr[mid] equals, is less than, or exceeds target.
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-2.5">
              <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                3
              </span>
              <div className="text-xs">
                <div className="font-medium text-[#18181B] flex items-center gap-1">
                  <span>Narrow the search range</span>
                  <ArrowRight className="w-3 h-3 text-[#2563EB]" />
                </div>
                <div className="text-[#71717A]">
                  Discard the impossible half and repeat.
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Complexity (Expandable) */}
      <section className="border-t border-[#E4E4E7] pt-4">
        <button
          type="button"
          onClick={() => setShowComplexity((v) => !v)}
          className="w-full flex items-center justify-between text-xs font-semibold text-[#18181B]"
        >
          <span className="inline-flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Complexity</span>
          </span>
          {showComplexity ? (
            <ChevronUp className="w-4 h-4 text-[#71717A]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#71717A]" />
          )}
        </button>

        {showComplexity && (
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-2.5">
              <div className="text-[#71717A]">Time Complexity</div>
              <div className="font-semibold text-[#18181B] mt-0.5">O(log n)</div>
            </div>
            <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-2.5">
              <div className="text-[#71717A]">Space (Iterative)</div>
              <div className="font-semibold text-[#18181B] mt-0.5">O(1)</div>
            </div>
          </div>
        )}
      </section>
    </aside>
  );
}
