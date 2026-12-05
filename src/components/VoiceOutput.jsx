import React from 'react';
import {
  Headphones,
  Volume2,
  VolumeX,
  Pause,
  Play,
  Square,
  RotateCcw,
} from 'lucide-react';

export default function VoiceOutput({
  text,
  isSupported,
  enabled,
  isSpeaking,
  isPaused,
  onPlay,
  onPause,
  onResume,
  onStop,
  onReplay,
}) {
  if (!isSupported) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] text-[#71717A]">
        <VolumeX className="w-3.5 h-3.5" />
        <span>TTS unavailable</span>
      </span>
    );
  }

  if (!enabled || !text || !text.trim()) {
    return null;
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      {!isSpeaking ? (
        <button
          type="button"
          onClick={() => onPlay(text)}
          title="Listen to Answer"
          aria-label="Listen to Answer"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#E4E4E7] bg-white hover:border-[#2563EB] hover:text-[#2563EB] text-xs font-medium text-[#18181B] transition-colors"
        >
          <Headphones className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>Listen to Answer</span>
        </button>
      ) : (
        <>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2563EB] mr-1">
            <Volume2 className="w-3.5 h-3.5 animate-pulse" />
            <span>{isPaused ? 'Paused' : 'Speaking...'}</span>
          </span>

          <button
            type="button"
            onClick={isPaused ? onResume : onPause}
            title={isPaused ? 'Resume' : 'Pause'}
            aria-label={isPaused ? 'Resume' : 'Pause'}
            className="p-1.5 rounded-lg border border-blue-200 bg-blue-50 text-[#2563EB] hover:bg-blue-100 transition-colors"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5" />
            ) : (
              <Pause className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onStop}
            title="Stop"
            aria-label="Stop"
            className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
          </button>

          <button
            type="button"
            onClick={onReplay}
            title="Replay"
            aria-label="Replay"
            className="p-1.5 rounded-lg border border-[#E4E4E7] bg-white text-[#71717A] hover:text-[#18181B] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </>
      )}
    </div>
  );
}
