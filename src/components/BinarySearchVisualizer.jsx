import React, { useState } from 'react';
import { Target, ArrowDownUp, SlidersHorizontal, Plus, X, AlertCircle, Box } from 'lucide-react';
import { PRESET_ARRAYS, parseArrayInput } from '../utils/binarySearch';

function getSearchWindow(array, target, steps, iterationsRevealed, isRunComplete) {
  if (array.length === 0) {
    return {
      low: 0,
      high: -1,
      mid: null,
      midVal: null,
      comparison: 'Empty array',
      found: false,
    };
  }

  if (isRunComplete && steps.length > 0) {
    const last = steps[steps.length - 1];
    return {
      low: last.low,
      high: last.high,
      mid: last.mid,
      midVal: last.value,
      comparison: last.found
        ? `${last.value} == ${target} (Target Found)`
        : `${target} not in array`,
      found: last.found,
    };
  }

  if (iterationsRevealed > 0 && steps.length > 0) {
    const idx = Math.min(iterationsRevealed - 1, steps.length - 1);
    const current = steps[idx];
    return {
      low: current.low,
      high: current.high,
      mid: current.mid,
      midVal: current.value,
      comparison: current.note,
      found: current.found,
    };
  }

  const low = 0;
  const high = array.length - 1;
  const mid = Math.floor((low + high) / 2);
  return {
    low,
    high,
    mid,
    midVal: array[mid],
    comparison: `Pending trace (low = ${low}, high = ${high})`,
    found: false,
  };
}

export default function BinarySearchVisualizer({
  array,
  target,
  steps,
  iterationsRevealed,
  isRunComplete,
  replayStep = null,
  onUpdateArrayAndTarget,
  practiceMode = false,
  onPredictStep,
  predictionFeedback = null,
}) {
  const [inspectedIdx, setInspectedIdx] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [is3DView, setIs3DView] = useState(true);
  const [dragMessage, setDragMessage] = useState(null);
  const [arrayInput, setArrayInput] = useState(array.join(', '));
  const [targetInput, setTargetInput] = useState(String(target));
  const [inputError, setInputError] = useState(null);

  const effectiveStep =
    isRunComplete && replayStep !== null
      ? replayStep
      : isRunComplete
        ? steps.length
        : iterationsRevealed;

  const { low, high, mid, midVal, comparison, found } = getSearchWindow(
    array,
    target,
    steps,
    effectiveStep,
    isRunComplete && effectiveStep >= steps.length
  );

  const handleApplyInput = (e) => {
    e.preventDefault();
    const parsed = parseArrayInput(arrayInput);
    if (parsed.error) {
      setInputError(parsed.error);
      return;
    }
    const parsedTarget = Number(targetInput.trim());
    if (targetInput.trim() === '' || Number.isNaN(parsedTarget)) {
      setInputError('Target must be a valid number.');
      return;
    }
    setInputError(null);
    setInspectedIdx(null);
    onUpdateArrayAndTarget(parsed.array, parsedTarget);
  };

  const handlePreset = (preset) => {
    setArrayInput(preset.array.join(', '));
    setTargetInput(String(preset.target));
    setInputError(null);
    setInspectedIdx(null);
    onUpdateArrayAndTarget(preset.array, preset.target);
  };

  const handleRemoveIndex = (removeIdx) => {
    if (array.length <= 1) {
      setInputError('Array must have at least 1 element.');
      return;
    }
    const next = array.filter((_, i) => i !== removeIdx);
    setArrayInput(next.join(', '));
    setInputError(null);
    setInspectedIdx(null);
    onUpdateArrayAndTarget(next, target);
  };

  return (
    <section
      aria-label="Interactive Binary Search Visualizer"
      className="bg-white/85 backdrop-blur-md border border-zinc-200/80 rounded-xl p-5 space-y-4 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-blue-50 text-[#2563EB]">
            <ArrowDownUp className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-semibold text-[#18181B]">
            Binary Search Visualizer
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIs3DView((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-all duration-200 ${
              is3DView
                ? 'bg-blue-50 border-blue-200 text-[#2563EB]'
                : 'bg-white border-[#E4E4E7] text-[#71717A] hover:text-[#18181B]'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            <span>{is3DView ? '3D View: On' : '3D View: Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsEditing((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-all duration-200 ${
              isEditing
                ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                : 'bg-white border-[#E4E4E7] text-[#18181B] hover:bg-[#FAFAFA]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Done Editing' : 'Edit Array'}</span>
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-xs font-semibold text-[#2563EB]">
            <Target className="w-3.5 h-3.5" />
            <span>Target: {target}</span>
          </div>
        </div>
      </div>

      {/* Dynamic Array Editor */}
      {isEditing && (
        <form
          onSubmit={handleApplyInput}
          className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#18181B]">
              Customize Array &amp; Target
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_ARRAYS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handlePreset(preset)}
                  className="px-2 py-1 rounded border border-[#E4E4E7] bg-white hover:border-[#2563EB] hover:text-[#2563EB] text-[11px] font-medium text-[#18181B] transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input
              type="text"
              aria-label="Array values (comma or JSON)"
              value={arrayInput}
              onChange={(e) => setArrayInput(e.target.value)}
              placeholder="e.g. 3, 8, 12, 17, 23, 31 or [3, 8, 12]"
              className="sm:col-span-8 px-3 py-2 text-xs bg-white border border-[#E4E4E7] rounded-lg text-[#18181B] focus:outline-none focus:border-[#2563EB]"
            />
            <input
              type="number"
              aria-label="Target value"
              value={targetInput}
              onChange={(e) => setTargetInput(e.target.value)}
              placeholder="Target"
              className="sm:col-span-2 px-3 py-2 text-xs bg-white border border-[#E4E4E7] rounded-lg text-[#18181B] focus:outline-none focus:border-[#2563EB]"
            />
            <button
              type="submit"
              className="sm:col-span-2 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-medium transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Apply</span>
            </button>
          </div>

          {inputError && (
            <div className="flex items-center gap-1.5 text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{inputError}</span>
            </div>
          )}
        </form>
      )}

      {/* Array Tiles */}
      <div className={`overflow-x-auto pb-2 ${is3DView ? 'perspective-stage' : ''}`}>
        <div
          className="grid gap-1.5 sm:gap-2 min-w-[460px] pt-1"
          style={{ gridTemplateColumns: `repeat(${array.length}, minmax(0, 1fr))` }}
        >
          {array.map((val, idx) => {
            const isEliminated = idx < low || idx > high;
            const isFoundTarget = found && idx === mid;
            const isMid = !found && idx === mid;
            const isBoundary = !isEliminated && (idx === low || idx === high);

            let tileClasses =
              'bg-white border-[#E4E4E7] text-[#18181B] hover:-translate-y-0.5';
            let roleTag = null;

            if (isFoundTarget) {
              tileClasses =
                'bg-emerald-50/90 border-emerald-500 text-emerald-900 ring-2 ring-emerald-400/40 shadow-[0_0_16px_rgba(16,185,129,0.22)] -translate-y-0.5';
              roleTag = 'FOUND';
            } else if (isMid) {
              tileClasses =
                'bg-blue-50/90 border-[#2563EB] text-[#2563EB] ring-2 ring-blue-500/30 shadow-[0_0_16px_rgba(37,99,235,0.2)] -translate-y-0.5';
              roleTag = 'MID';
            } else if (isEliminated) {
              tileClasses =
                'bg-zinc-100/80 border-zinc-200 text-[#71717A] opacity-55';
            } else if (isBoundary) {
              tileClasses =
                'bg-amber-50/90 border-amber-400 text-amber-900 shadow-[0_0_12px_rgba(245,158,11,0.16)]';
              roleTag = idx === low && idx === high ? 'L/H' : idx === low ? 'LOW' : 'HIGH';
            }

            return (
              <div
                key={idx}
                className="relative group"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  const pointer = e.dataTransfer.getData('text/plain');
                  if (!pointer) return;
                  const isCorrectMid = pointer === 'MID' && idx === mid;
                  const isCorrectLow = pointer === 'LOW' && idx === low;
                  const isCorrectHigh = pointer === 'HIGH' && idx === high;
                  if (isCorrectMid || isCorrectLow || isCorrectHigh) {
                    setDragMessage(`Dropped ${pointer} on index ${idx} — Correct!`);
                  } else {
                    setDragMessage(
                      `Dropped ${pointer} on index ${idx} (expected ${
                        pointer === 'MID' ? mid : pointer === 'LOW' ? low : high
                      }).`
                    );
                  }
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (practiceMode && onPredictStep) {
                      onPredictStep(idx);
                    } else {
                      setInspectedIdx(idx);
                    }
                  }}
                  aria-label={`Array index ${idx}, value ${val}`}
                  className={`w-full flex flex-col items-center justify-between rounded-xl border py-2.5 px-1 transition-all duration-300 ease-out cursor-pointer hover:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                    is3DView
                      ? `tile-3d shadow-[0_5px_0_rgba(228,228,231,0.9),0_8px_16px_rgba(0,0,0,0.05)] ${
                          isMid || isFoundTarget ? 'tile-3d-active tile-3d-flip' : ''
                        }`
                      : ''
                  } ${tileClasses}`}
                >
                  <span className="text-[10px] font-semibold uppercase tracking-wider min-h-[14px]">
                    {roleTag || ''}
                  </span>
                  <span className="text-sm sm:text-base font-semibold my-0.5">
                    {val}
                  </span>
                  <span className="text-[10px] text-[#71717A]">idx {idx}</span>
                </button>
                {isEditing && array.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveIndex(idx)}
                    aria-label={`Remove element ${val}`}
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white flex items-center justify-center opacity-90 hover:opacity-100"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Dynamic Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
        <div className="bg-amber-50/50 border border-amber-200 rounded-lg px-3 py-2">
          <div className="text-[11px] text-[#71717A]">Low Index</div>
          <div className="text-sm font-semibold text-[#18181B]">{low}</div>
        </div>
        <div className="bg-amber-50/50 border border-amber-200 rounded-lg px-3 py-2">
          <div className="text-[11px] text-[#71717A]">High Index</div>
          <div className="text-sm font-semibold text-[#18181B]">{high}</div>
        </div>
        <div className="bg-blue-50/60 border border-blue-200 rounded-lg px-3 py-2">
          <div className="text-[11px] text-[#71717A]">Mid Index</div>
          <div className="text-sm font-semibold text-[#2563EB]">
            {mid !== null ? mid : '—'}
          </div>
        </div>
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg px-3 py-2">
          <div className="text-[11px] text-[#71717A]">Mid Value</div>
          <div className="text-sm font-semibold text-[#18181B]">
            {midVal !== null ? midVal : '—'}
          </div>
        </div>
        <div className="bg-emerald-50/50 border border-emerald-200 rounded-lg px-3 py-2">
          <div className="text-[11px] text-[#71717A]">Target</div>
          <div className="text-sm font-semibold text-emerald-800">{target}</div>
        </div>
        <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg px-3 py-2 col-span-2 sm:col-span-3 lg:col-span-1">
          <div className="text-[11px] text-[#71717A]">Comparison</div>
          <div className="text-xs font-medium text-[#18181B] truncate" title={comparison}>
            {comparison}
          </div>
        </div>
      </div>

      {/* Practice Mode Prompt */}
      {practiceMode && (
        <div
          className={`rounded-lg border px-3.5 py-2 text-xs flex items-center justify-between ${
            predictionFeedback?.type === 'correct'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : predictionFeedback?.type === 'wrong'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-indigo-50 border-indigo-200 text-indigo-800'
          }`}
        >
          <span>
            {predictionFeedback?.message ||
              (effectiveStep < steps.length
                ? 'Predict Next Step: Click the next mid element in the array.'
                : 'All steps predicted! Reset playback to practice again.')}
          </span>
        </div>
      )}

      {/* Interactive Tile Inspector */}
      {inspectedIdx !== null && array[inspectedIdx] !== undefined && (
        <div className="bg-indigo-50/50 border border-indigo-200 rounded-lg px-3.5 py-2 flex items-center justify-between text-xs">
          <span className="text-[#18181B]">
            Inspected <strong className="font-semibold">arr[{inspectedIdx}]</strong> ={' '}
            <strong className="font-semibold">{array[inspectedIdx]}</strong>{' '}
            <span className="text-[#71717A]">
              ({array[inspectedIdx] === target
                ? `equals target ${target}`
                : array[inspectedIdx] < target
                  ? `less than target ${target}`
                  : `greater than target ${target}`})
            </span>
          </span>
          <button
            type="button"
            onClick={() => setInspectedIdx(null)}
            className="text-indigo-700 hover:underline font-medium"
          >
            Clear
          </button>
        </div>
      )}

      {/* Drag-and-Drop Pointer Chips */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg px-3.5 py-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-[#71717A]">Drag pointer onto tile:</span>
          {['LOW', 'MID', 'HIGH'].map((ptr) => (
            <span
              key={ptr}
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', ptr)}
              className="px-2 py-0.5 rounded border border-[#E4E4E7] bg-white font-mono text-[11px] font-semibold text-[#18181B] cursor-grab active:cursor-grabbing hover:border-[#2563EB]"
            >
              {ptr}
            </span>
          ))}
        </div>
        {dragMessage && (
          <span className="text-[11px] font-medium text-[#2563EB]">
            {dragMessage}
          </span>
        )}
      </div>

      {/* Live Metrics & Complexity */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg px-3.5 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-[#71717A]">
            Comparisons:{' '}
            <strong className="text-[#18181B]">{effectiveStep}</strong>
          </span>
          <span className="text-[#71717A]">
            Pointer Updates:{' '}
            <strong className="text-[#18181B]">
              {Math.max(0, effectiveStep - (found ? 1 : 0))}
            </strong>
          </span>
          <span className="text-[#71717A]">
            Steps:{' '}
            <strong className="text-[#18181B]">
              {effectiveStep}/{steps.length}
            </strong>
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-white border border-[#E4E4E7] text-[11px] font-medium text-[#2563EB]">
          Time: O(log n) | Space: O(1)
        </span>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[#71717A] pt-1 border-t border-[#E4E4E7]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-blue-50 border border-[#2563EB]" />
          Mid
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-amber-50 border border-amber-400" />
          Low / High
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-white border border-[#E4E4E7]" />
          Active Range
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-zinc-100 border border-[#E4E4E7]" />
          Eliminated
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-emerald-50 border border-emerald-500" />
          Target Found
        </span>
      </div>
    </section>
  );
}
