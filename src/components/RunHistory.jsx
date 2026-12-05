import React, { useState } from 'react';
import { History, Eye, X } from 'lucide-react';

export default function RunHistory({ history }) {
  const [selectedRun, setSelectedRun] = useState(null);

  return (
    <section
      aria-label="Run History"
      className="bg-white border border-[#E4E4E7] rounded-lg p-5 space-y-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-[#2563EB]" />
          <h2 className="text-sm font-semibold text-[#18181B]">Run History</h2>
        </div>
        <span className="text-xs text-[#71717A]">
          {history.length} {history.length === 1 ? 'run' : 'runs'} saved
        </span>
      </div>

      {history.length === 0 ? (
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-4 text-center text-xs text-[#71717A]">
          No completed runs yet. Finish a learning run to see your history here.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4E4E7] text-[#71717A]">
                <th className="py-2 pr-3 font-medium">Date</th>
                <th className="py-2 pr-3 font-medium">Understanding</th>
                <th className="py-2 pr-3 font-medium">Turns</th>
                <th className="py-2 pr-3 font-medium">Hints</th>
                <th className="py-2 pr-3 font-medium">Independent</th>
                <th className="py-2 text-right font-medium">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E7]">
              {history.map((run) => (
                <tr key={run.id} className="text-[#18181B]">
                  <td className="py-2.5 pr-3 text-[#71717A] whitespace-nowrap">
                    {run.completedAt}
                  </td>
                  <td className="py-2.5 pr-3 font-medium">
                    {run.understandingLabel}
                  </td>
                  <td className="py-2.5 pr-3">{run.turnsUsed}/3</td>
                  <td className="py-2.5 pr-3">{run.hintsUsed}/2</td>
                  <td className="py-2.5 pr-3">
                    {run.solvedIndependently ? 'Yes' : 'No'}
                  </td>
                  <td className="py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedRun(run)}
                      className="inline-flex items-center gap-1 text-[#2563EB] hover:underline font-medium"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedRun && (
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#18181B]">
              Run Summary ({selectedRun.completedAt})
            </span>
            <button
              type="button"
              onClick={() => setSelectedRun(null)}
              aria-label="Close run summary"
              className="text-[#71717A] hover:text-[#18181B]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div>
              <span className="text-[#71717A]">Label: </span>
              <span className="font-medium text-[#18181B]">
                {selectedRun.understandingLabel}
              </span>
            </div>
            <div>
              <span className="text-[#71717A]">Turns: </span>
              <span className="font-medium text-[#18181B]">
                {selectedRun.turnsUsed}/3
              </span>
            </div>
            <div>
              <span className="text-[#71717A]">Hints: </span>
              <span className="font-medium text-[#18181B]">
                {selectedRun.hintsUsed}/2
              </span>
            </div>
            <div>
              <span className="text-[#71717A]">Clarifications: </span>
              <span className="font-medium text-[#18181B]">
                {selectedRun.clarificationsUsed}/1
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
