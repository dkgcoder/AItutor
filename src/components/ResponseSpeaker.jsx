import React, { useState, useEffect } from 'react';
import { Volume2, Pause, Play, Square } from 'lucide-react';

export default function ResponseSpeaker({
  messageId,
  text,
  activeSpeakingId,
  onSetActiveSpeakingId,
}) {
  const [isPaused, setIsPaused] = useState(false);
  const isSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const isThisSpeaking = activeSpeakingId === messageId;

  useEffect(() => {
    return () => {
      if (isSupported && isThisSpeaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported, isThisSpeaking]);

  if (!isSupported || !text || !text.trim()) return null;

  const handlePlay = () => {
    window.speechSynthesis.cancel();
    setIsPaused(false);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => onSetActiveSpeakingId(messageId);
    utterance.onend = () => {
      onSetActiveSpeakingId(null);
      setIsPaused(false);
    };
    utterance.onerror = () => {
      onSetActiveSpeakingId(null);
      setIsPaused(false);
    };
    onSetActiveSpeakingId(messageId);
    window.speechSynthesis.speak(utterance);
  };

  const handlePauseResume = () => {
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsPaused(false);
    onSetActiveSpeakingId(null);
  };

  return (
    <div className="inline-flex items-center gap-1">
      {!isThisSpeaking ? (
        <button
          type="button"
          onClick={handlePlay}
          title="Read response aloud"
          aria-label="Read response aloud"
          className="p-1 rounded border border-[#E4E4E7] bg-[#FAFAFA] hover:border-[#2563EB] text-[#71717A] hover:text-[#2563EB] transition-colors"
        >
          <Volume2 className="w-3.5 h-3.5" />
        </button>
      ) : (
        <>
          <button
            type="button"
            onClick={handlePauseResume}
            title={isPaused ? 'Resume speech' : 'Pause speech'}
            aria-label={isPaused ? 'Resume speech' : 'Pause speech'}
            className="p-1 rounded border border-blue-200 bg-blue-50 text-[#2563EB] transition-colors"
          >
            {isPaused ? (
              <Play className="w-3 h-3" />
            ) : (
              <Pause className="w-3 h-3" />
            )}
          </button>
          <button
            type="button"
            onClick={handleStop}
            title="Stop speech"
            aria-label="Stop speech"
            className="p-1 rounded border border-rose-200 bg-rose-50 text-rose-600 transition-colors"
          >
            <Square className="w-3 h-3 fill-current" />
          </button>
        </>
      )}
    </div>
  );
}
