import React, { useState, useEffect } from 'react';
import { Volume2, Square } from 'lucide-react';

export default function SpeechControls({ text }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported]);

  const handleSpeak = () => {
    if (!isSupported || !text || !text.trim()) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  if (!isSupported) {
    return (
      <span className="text-[11px] text-[#71717A]">
        Speech synthesis unsupported in this browser
      </span>
    );
  }

  const isEmpty = !text || !text.trim();

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleSpeak}
        disabled={isEmpty || isSpeaking}
        aria-label="Speak text"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#FAFAFA] disabled:opacity-40 text-xs font-medium text-[#18181B] transition-colors"
      >
        <Volume2 className="w-3.5 h-3.5 text-[#2563EB]" />
        <span>Speak</span>
      </button>

      {isSpeaking && (
        <>
          <button
            type="button"
            onClick={handleStop}
            aria-label="Stop speaking"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-medium text-rose-700 transition-colors"
          >
            <Square className="w-3 h-3 fill-current" />
            <span>Stop</span>
          </button>
          <span className="text-[11px] font-medium text-[#2563EB]">
            Speaking...
          </span>
        </>
      )}
    </div>
  );
}
