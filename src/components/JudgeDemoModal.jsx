import React from 'react';
import { X, Info, CheckCircle } from 'lucide-react';

export default function JudgeDemoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Judge Demo Mode"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div className="bg-white border border-[#E4E4E7] rounded-lg max-w-xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] pb-4">
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-[#2563EB]" />
            <div>
              <h2 className="text-base font-semibold text-[#18181B]">
                Judge Demo Mode (Read-Only Preview)
              </h2>
              <p className="text-xs text-[#71717A]">
                Viewing this preview does not alter or bypass your active run.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Demo Mode"
            className="text-[#71717A] hover:text-[#18181B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs text-[#71717A] leading-relaxed">
          <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-4 space-y-1.5">
            <h3 className="font-semibold text-[#18181B]">
              1. Socratic &quot;Teach, Don&apos;t Tell&quot; Workflow
            </h3>
            <p>
              Learners have up to 3 turns to trace Binary Search on{' '}
              <code className="text-[#18181B]">[3, 8, 12, 17, 23, 31, 38, 42, 56]</code>{' '}
              for Target <code className="text-[#18181B]">31</code>. The AI never
              gives away the answer unless Turn 3 is exhausted or &quot;Show
              Solution&quot; is clicked.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-4 space-y-2">
            <h3 className="font-semibold text-[#18181B]">
              2. Expected Search Journey Preview
            </h3>
            <ul className="space-y-1.5">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>
                  <strong className="text-[#18181B]">Step 1:</strong> low=0,
                  high=8 → mid=4 (val 23). 23 &lt; 31 → low=5.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>
                  <strong className="text-[#18181B]">Step 2:</strong> low=5,
                  high=8 → mid=6 (val 38). 38 &gt; 31 → high=5.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>
                  <strong className="text-[#18181B]">Step 3:</strong> low=5,
                  high=5 → mid=5 (val 31). Target found!
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-4 space-y-1.5">
            <h3 className="font-semibold text-[#18181B]">
              3. Hints, Clarifications &amp; Understanding Labels
            </h3>
            <p>
              Max 2 progressive hints and 1 clarifying question. Outcomes are
              classified as{' '}
              <strong className="text-[#18181B]">
                Demonstrated Understanding
              </strong>{' '}
              (0 hints), <strong className="text-[#18181B]">Developing</strong>{' '}
              (1+ hints), or{' '}
              <strong className="text-[#18181B]">Getting Started</strong>{' '}
              (required solution).
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-[#E4E4E7]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-medium transition-colors"
          >
            Return to Active Session
          </button>
        </div>
      </div>
    </div>
  );
}
