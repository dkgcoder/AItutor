import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';

const SPEED_OPTIONS = [
  { label: '0.5x', ms: 2000 },
  { label: '1x', ms: 1200 },
  { label: '2x', ms: 600 },
];

export default function ExecutionReplay({
  steps = [],
  replayStep,
  setReplayStep,
  isPlaying,
  setIsPlaying,
  practiceMode = false,
  onTogglePracticeMode,
  practiceScore = { correct: 0, attempts: 0, streak: 0 },
  onResetScore,
}) {
  const [speedMs, setSpeedMs] = useState(1200);
  const maxStep = steps.length;

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setReplayStep((prev) => {
        if (prev >= maxStep) {
          setIsPlaying(false);
          return maxStep;
        }
        return prev + 1;
      });
    }, speedMs);
    return () => clearInterval(timer);
  }, [isPlaying, maxStep, speedMs, setReplayStep, setIsPlaying]);

  const currentSnapshot =
    replayStep === 0
      ? 'Initial: full array range'
      : steps[replayStep - 1]?.note || 'Completed';

  return (
    <section
      aria-label="Playback and Step Controls"
      className="bg-white/85 backdrop-blur-md border border-zinc-200/80 rounded-xl p-5 space-y-3 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[#18181B]">
            Playback &amp; Step Controls
          </h2>
          <p className="text-xs text-[#71717A]">
            Step {replayStep}/{maxStep}: {currentSnapshot}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onTogglePracticeMode}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
              practiceMode
                ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                : 'bg-white border-[#E4E4E7] text-[#18181B] hover:bg-[#FAFAFA]'
            }`}
          >
            {practiceMode ? 'Practice Mode: ON' : 'Practice Mode: OFF'}
          </button>

          <div className="inline-flex rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-0.5">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSpeedMs(opt.ms)}
                className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                  speedMs === opt.ms
                    ? 'bg-white text-[#2563EB] shadow-sm'
                    : 'text-[#71717A] hover:text-[#18181B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setReplayStep((s) => Math.max(0, s - 1));
              }}
              disabled={replayStep === 0}
              aria-label="Step Back"
              className="p-2 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#FAFAFA] disabled:opacity-40 text-[#18181B]"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (replayStep >= maxStep) setReplayStep(0);
                setIsPlaying((p) => !p);
              }}
              disabled={maxStep === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-medium transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setReplayStep((s) => Math.min(maxStep, s + 1));
              }}
              disabled={replayStep >= maxStep}
              aria-label="Step Forward"
              className="p-2 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#FAFAFA] disabled:opacity-40 text-[#18181B]"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setReplayStep(0);
              }}
              aria-label="Reset playback"
              className="p-2 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#FAFAFA] text-[#71717A]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {practiceMode && (
        <div className="flex flex-wrap items-center justify-between gap-2 bg-indigo-50/50 border border-indigo-200 rounded-lg px-3.5 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#18181B]">
              Correct: <strong>{practiceScore.correct}</strong>
            </span>
            <span className="text-[#18181B]">
              Streak: <strong>{practiceScore.streak}</strong>
            </span>
            <span className="text-[#18181B]">
              Accuracy:{' '}
              <strong>
                {practiceScore.attempts > 0
                  ? `${Math.round(
                      (practiceScore.correct / practiceScore.attempts) * 100
                    )}%`
                  : '—'}
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={onResetScore}
            className="text-indigo-700 hover:underline font-medium"
          >
            Reset Score
          </button>
        </div>
      )}
    </section>
  );
}
