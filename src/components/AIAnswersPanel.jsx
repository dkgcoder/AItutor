import React, { useState } from 'react';
import { HelpCircle, Send, AlertCircle, Loader2 } from 'lucide-react';
import { askBinarySearchQuestion } from '../api';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import VoiceInput from './VoiceInput';
import VoiceOutput from './VoiceOutput';
import VoiceSettings from './VoiceSettings';

export default function AIAnswersPanel({
  array,
  target,
  steps,
  offlineDemoMode,
}) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const {
    isSupported: isSttSupported,
    status: sttStatus,
    errorMessage: sttError,
    startListening,
    stopListening,
    cancelListening,
  } = useSpeechRecognition({
    onTranscript: (transcript) => {
      setQuestion((prev) => (prev ? `${prev} ${transcript}` : transcript));
    },
  });

  const {
    isSupported: isTtsSupported,
    voices,
    settings,
    updateSettings,
    isSpeaking,
    isPaused,
    speak,
    pause,
    resume,
    stop,
    replay,
  } = useTextToSpeech();

  const handleAsk = async (e) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || isLoading) return;

    setIsLoading(true);
    setError(null);
    stop();

    try {
      const result = await askBinarySearchQuestion({
        question: trimmed,
        array,
        target,
        steps,
        offlineDemoMode,
      });
      setAnswer(result);
      if (settings.autoSpeak && settings.enabled) {
        speak(result);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch AI answer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      aria-label="AI Q&A Panel"
      className="bg-white border border-[#E4E4E7] rounded-lg p-5 space-y-4 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-blue-50 text-[#2563EB]">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#18181B]">
              AI Q&amp;A &amp; Explanations
            </h2>
            <p className="text-[11px] text-[#71717A]">
              Ask about [{array.join(', ')}] (Target: {target})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {answer && (
            <VoiceOutput
              text={answer}
              isSupported={isTtsSupported}
              enabled={settings.enabled}
              isSpeaking={isSpeaking}
              isPaused={isPaused}
              onPlay={speak}
              onPause={pause}
              onResume={resume}
              onStop={stop}
              onReplay={replay}
            />
          )}
          <VoiceSettings
            isOpen={showSettings}
            onToggle={() => setShowSettings((v) => !v)}
            voices={voices}
            settings={settings}
            onUpdateSettings={updateSettings}
          />
        </div>
      </div>

      <form onSubmit={handleAsk} className="space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            aria-label="Ask a Binary Search question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask e.g. Why do we use floor((low + high) / 2)?"
            disabled={isLoading}
            className="flex-1 px-3.5 py-2 text-xs bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-[#18181B] placeholder-[#71717A] focus:outline-none focus:border-[#2563EB]"
          />
          <VoiceInput
            isSupported={isSttSupported}
            status={sttStatus}
            disabled={isLoading}
            onStart={startListening}
            onStop={stopListening}
            onCancel={cancelListening}
          />
          <button
            type="submit"
            disabled={isLoading || !question.trim()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-medium transition-colors"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Asking...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Ask AI</span>
              </>
            )}
          </button>
        </div>

        <div className="text-[11px] text-[#71717A]" aria-live="polite">
          {sttStatus === 'listening' && 'Listening... speak your question.'}
          {sttStatus === 'processing' && 'Processing speech...'}
          {sttStatus === 'recognized' &&
            'Speech recognized — review or edit before sending.'}
          {sttError && <span className="text-rose-600">{sttError}</span>}
        </div>
      </form>

      {error && (
        <div className="flex items-center gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {answer && !error && (
        <div
          className={`bg-[#FAFAFA] border rounded-lg p-4 text-xs text-[#18181B] leading-relaxed whitespace-pre-line transition-colors ${
            isSpeaking
              ? 'border-[#2563EB] ring-1 ring-blue-500/20'
              : 'border-[#E4E4E7]'
          }`}
        >
          {answer}
        </div>
      )}
    </section>
  );
}
