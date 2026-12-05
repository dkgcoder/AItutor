import React from 'react';
import { Mic, MicOff, Square, X } from 'lucide-react';

export default function VoiceInput({
  isSupported,
  status,
  disabled,
  onStart,
  onStop,
  onCancel,
}) {
  if (!isSupported) {
    return (
      <button
        type="button"
        disabled
        title="Voice recognition unavailable in this browser"
        aria-label="Voice recognition unavailable"
        className="p-2 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] text-[#71717A] opacity-50 cursor-not-allowed"
      >
        <MicOff className="w-4 h-4" />
      </button>
    );
  }

  const isListening = status === 'listening';

  if (isListening) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={onStop}
          title="Stop listening"
          aria-label="Stop listening"
          className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-rose-300 bg-rose-50 text-rose-700 text-xs font-medium animate-pulse"
        >
          <Square className="w-3.5 h-3.5 fill-current" />
          <span className="hidden sm:inline">Stop</span>
        </button>
        <button
          type="button"
          onClick={onCancel}
          title="Cancel voice input"
          aria-label="Cancel voice input"
          className="p-2 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#FAFAFA] text-[#71717A]"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onStart}
      disabled={disabled}
      title="Ask by speaking"
      aria-label="Start voice input"
      className="p-2 rounded-lg border border-[#E4E4E7] bg-white hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 text-[#18181B] transition-colors"
    >
      <Mic className="w-4 h-4" />
    </button>
  );
}
