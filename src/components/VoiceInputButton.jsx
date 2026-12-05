import React, { useState, useEffect, useRef } from 'react';
import { Mic, Square, MicOff } from 'lucide-react';

export default function VoiceInputButton({
  onTranscript,
  disabled = false,
  onStatusChange,
}) {
  const [status, setStatus] = useState('idle'); // idle | listening | processing | recognized | denied | unavailable
  const recognitionRef = useRef(null);

  const SpeechRecognitionAPI =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const updateStatus = (next) => {
    setStatus(next);
    if (onStatusChange) onStatusChange(next);
  };

  useEffect(() => {
    if (!SpeechRecognitionAPI) {
      updateStatus('unavailable');
    }
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [SpeechRecognitionAPI]);

  const handleToggle = () => {
    if (!SpeechRecognitionAPI || disabled) return;

    if (status === 'listening' && recognitionRef.current) {
      recognitionRef.current.stop();
      updateStatus('processing');
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => updateStatus('listening');

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim() || '';
      if (transcript) {
        onTranscript(transcript);
        updateStatus('recognized');
      } else {
        updateStatus('idle');
      }
    };

    recognition.onerror = (event) => {
      if (
        event.error === 'not-allowed' ||
        event.error === 'service-not-allowed'
      ) {
        updateStatus('denied');
      } else {
        updateStatus('idle');
      }
    };

    recognition.onend = () => {
      setStatus((prev) => (prev === 'listening' || prev === 'processing' ? 'idle' : prev));
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  if (!SpeechRecognitionAPI) {
    return (
      <button
        type="button"
        disabled
        title="Voice feature unavailable in this browser"
        aria-label="Voice feature unavailable"
        className="p-2.5 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] text-[#71717A] opacity-50 cursor-not-allowed"
      >
        <MicOff className="w-4 h-4" />
      </button>
    );
  }

  const isListening = status === 'listening';

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={disabled}
      title={isListening ? 'Stop recording' : 'Start voice input'}
      aria-label={isListening ? 'Stop recording' : 'Start voice input'}
      className={`p-2.5 rounded-lg border transition-colors ${
        isListening
          ? 'bg-rose-50 border-rose-300 text-rose-600 animate-pulse'
          : 'bg-white border-[#E4E4E7] text-[#18181B] hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40'
      }`}
    >
      {isListening ? (
        <Square className="w-4 h-4 fill-current" />
      ) : (
        <Mic className="w-4 h-4" />
      )}
    </button>
  );
}
