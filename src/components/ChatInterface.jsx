import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  RotateCcw,
  Lightbulb,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  Eye,
  Compass,
  Bot,
} from 'lucide-react';
import { sendTutorMessage, FALLBACK_ERROR_RESPONSE } from '../api';
import HintPanel from './HintPanel';
import VoiceInputButton from './VoiceInputButton';
import ResponseSpeaker from './ResponseSpeaker';

const ACTION_META = {
  hint: {
    label: 'Hint',
    Icon: Lightbulb,
    badgeClass: 'bg-blue-50 text-[#2563EB] border-blue-200',
  },
  clarifying_question: {
    label: 'Clarifying Question',
    Icon: HelpCircle,
    badgeClass: 'bg-zinc-100 text-[#18181B] border-[#E4E4E7]',
  },
  solution: {
    label: 'Worked Solution',
    Icon: Eye,
    badgeClass: 'bg-zinc-100 text-[#18181B] border-[#E4E4E7]',
  },
  summary: {
    label: 'Summary',
    Icon: CheckCircle,
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  redirect: {
    label: 'Redirect',
    Icon: AlertCircle,
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
};

export default function ChatInterface({
  session,
  onUpdateSession,
  onResetSession,
  onRunCompleted,
  offlineDemoMode = true,
}) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState('idle');
  const [activeSpeakingId, setActiveSpeakingId] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.messages, isLoading]);

  const processTutorTurn = async (userText, isShowSolution = false) => {
    if (isLoading || session.isRunComplete || session.turnCount >= 3) return;

    const userMessageObj = {
      id: Date.now().toString(),
      role: 'user',
      content: userText,
    };

    const updatedHistory = [...session.messages, userMessageObj];
    onUpdateSession({ messages: updatedHistory });
    setIsLoading(true);

    let parsedResponse;
    try {
      const result = await sendTutorMessage({
        userMessage: userText,
        chatHistory: updatedHistory,
        currentTurn: session.turnCount,
        hintsUsed: session.hintsUsed,
        clarificationsUsed: session.clarificationsUsed,
        isShowSolution,
        offlineDemoMode,
      });

      if (
        !result ||
        typeof result.tutor_message !== 'string' ||
        typeof result.action !== 'string'
      ) {
        throw new Error('Invalid JSON schema from AI');
      }
      parsedResponse = result;
    } catch {
      parsedResponse = {
        ...FALLBACK_ERROR_RESPONSE,
        current_turn: Math.min(3, session.turnCount + 1),
        hints_used: session.hintsUsed,
      };
    }

    // Application-enforced authoritative limits
    const nextTurn = Math.min(3, session.turnCount + 1);
    const nextHints =
      parsedResponse.action === 'hint'
        ? Math.min(2, session.hintsUsed + 1)
        : session.hintsUsed;
    const nextClarifications =
      parsedResponse.action === 'clarifying_question'
        ? Math.min(1, session.clarificationsUsed + 1)
        : session.clarificationsUsed;

    const isComplete =
      Boolean(parsedResponse.is_run_complete) ||
      nextTurn >= 3 ||
      parsedResponse.action === 'summary' ||
      parsedResponse.action === 'solution';

    const nextIterationsRevealed = isComplete
      ? 3
      : parsedResponse.action === 'clarifying_question'
        ? Math.max(session.iterationsRevealed, 1)
        : nextTurn === 2
          ? Math.max(session.iterationsRevealed, 2)
          : session.iterationsRevealed;

    const finalLabel =
      parsedResponse.understanding_label ||
      (isComplete ? 'Getting Started' : session.understandingLabel);

    const tutorMessageObj = {
      id: `${Date.now()}-tutor`,
      role: 'assistant',
      content: parsedResponse.tutor_message,
      action: parsedResponse.action,
      misconception: parsedResponse.misconception || null,
      understandingLabel: finalLabel,
      nextStepRecommendation: parsedResponse.next_step_recommendation || null,
    };

    const nextSessionPatch = {
      messages: [...updatedHistory, tutorMessageObj],
      turnCount: nextTurn,
      hintsUsed: nextHints,
      clarificationsUsed: nextClarifications,
      iterationsRevealed: nextIterationsRevealed,
      latestHint:
        parsedResponse.action === 'hint'
          ? parsedResponse.tutor_message
          : session.latestHint,
      understandingLabel: finalLabel,
      isRunComplete: isComplete,
    };

    onUpdateSession(nextSessionPatch);

    if (isComplete && onRunCompleted) {
      onRunCompleted({
        understandingLabel: finalLabel,
        turnsUsed: nextTurn,
        hintsUsed: nextHints,
        clarificationsUsed: nextClarifications,
        solvedIndependently:
          finalLabel === 'Demonstrated Understanding' ||
          finalLabel === 'Developing',
      });
    }

    setIsLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading || session.isRunComplete) return;
    setInput('');
    processTutorTurn(trimmed, false);
  };

  const handleShowSolution = () => {
    if (isLoading || session.isRunComplete) return;
    processTutorTurn('Show Solution', true);
  };

  return (
    <section
      aria-label="Socratic Chat Tutor"
      className="bg-white border border-[#E4E4E7] rounded-lg flex flex-col h-[540px] lg:h-[600px] overflow-hidden"
    >
      {/* Header */}
      <header className="px-5 py-3.5 border-b border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3 bg-white">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 mr-2">
            <Bot className="w-4 h-4 text-[#2563EB]" />
            <h2 className="text-sm font-semibold text-[#18181B]">
              Socratic AI Tutor
            </h2>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#FAFAFA] border border-[#E4E4E7] text-[11px] font-medium text-[#18181B]">
            Turn: {session.turnCount}/3
          </span>
          <span className="px-2 py-0.5 rounded bg-[#FAFAFA] border border-[#E4E4E7] text-[11px] font-medium text-[#18181B]">
            Hints: {session.hintsUsed}/2
          </span>
          <span className="px-2 py-0.5 rounded bg-[#FAFAFA] border border-[#E4E4E7] text-[11px] font-medium text-[#18181B]">
            Clarifications: {session.clarificationsUsed}/1
          </span>
        </div>

        <button
          type="button"
          onClick={onResetSession}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#FAFAFA] text-xs font-medium text-[#18181B] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#71717A]" />
          <span>Start New Run</span>
        </button>
      </header>

      {/* Hint Panel (when active) */}
      {session.latestHint && !session.isRunComplete && (
        <div className="px-5 pt-4 bg-[#FAFAFA]">
          <HintPanel
            latestHint={session.latestHint}
            hintsUsed={session.hintsUsed}
          />
        </div>
      )}

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FAFAFA]">
        {session.messages.map((msg) => {
          const isUser = msg.role === 'user';
          const meta = msg.action ? ACTION_META[msg.action] : null;
          const ActionIcon = meta?.Icon;
          const isSpeaking = !isUser && activeSpeakingId === msg.id;

          return (
            <div
              key={msg.id}
              className={`flex animate-message-in ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-lg p-4 border transition-all ${
                  isUser
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : isSpeaking
                      ? 'bg-white text-[#18181B] border-[#2563EB] ring-2 ring-blue-500/20'
                      : 'bg-white text-[#18181B] border-[#E4E4E7]'
                }`}
              >
                {!isUser && (
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div>
                      {meta && ActionIcon && (
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium border ${meta.badgeClass}`}
                        >
                          <ActionIcon className="w-3 h-3" />
                          <span>{meta.label}</span>
                        </span>
                      )}
                    </div>
                    <ResponseSpeaker
                      messageId={msg.id}
                      text={msg.content}
                      activeSpeakingId={activeSpeakingId}
                      onSetActiveSpeakingId={setActiveSpeakingId}
                    />
                  </div>
                )}

                <p className="text-sm leading-relaxed whitespace-pre-line">
                  {msg.content}
                </p>

                {!isUser && msg.misconception && (
                  <div className="mt-3 bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs space-y-1">
                    <div className="font-semibold text-amber-800">
                      Misconception Detected: {msg.misconception.type}
                    </div>
                    <div className="text-amber-900">
                      {msg.misconception.explanation}
                    </div>
                  </div>
                )}

                {!isUser && msg.understandingLabel && (
                  <div className="mt-3 pt-3 border-t border-[#E4E4E7] space-y-1.5">
                    <div className="flex items-center gap-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-[#2563EB]" />
                      <span className="text-[#71717A]">Understanding:</span>
                      <span className="font-semibold text-[#18181B]">
                        {msg.understandingLabel}
                      </span>
                    </div>
                    {msg.nextStepRecommendation && (
                      <div className="flex items-start gap-2 text-xs text-[#71717A]">
                        <Compass className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#18181B] font-medium">
                            Next Step:{' '}
                          </strong>
                          {msg.nextStepRecommendation}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start animate-message-in">
            <div className="bg-white border border-[#E4E4E7] rounded-lg px-4 py-3 text-xs text-[#71717A] flex items-center gap-2">
              <Bot className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>AI Tutor is thinking</span>
              <span className="inline-flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-bounce [animation-delay:300ms]" />
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <footer className="p-4 border-t border-[#E4E4E7] bg-white">
        {session.isRunComplete ? (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-3.5">
            <span className="text-xs text-[#71717A]">
              Session complete. Review your summary below or start a new run.
            </span>
            <button
              type="button"
              onClick={onResetSession}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-medium transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Start New Run</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
            <div className="flex gap-2">
              <input
                type="text"
                aria-label="Enter your Binary Search trace"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter your trace (e.g., mid=4 (23), mid=6 (38), mid=5 (31))..."
                disabled={isLoading || session.turnCount >= 3}
                className="flex-1 px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-[#18181B] placeholder-[#71717A] focus:outline-none focus:border-[#2563EB]"
              />
              <VoiceInputButton
                disabled={isLoading || session.turnCount >= 3}
                onStatusChange={setVoiceStatus}
                onTranscript={(transcript) =>
                  setInput((prev) => (prev ? `${prev} ${transcript}` : transcript))
                }
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim() || session.turnCount >= 3}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send</span>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#71717A]">
                {voiceStatus === 'listening'
                  ? 'Listening... speak your Binary Search trace.'
                  : voiceStatus === 'processing'
                    ? 'Processing speech...'
                    : voiceStatus === 'recognized'
                      ? 'Speech recognized — review and click Send.'
                      : voiceStatus === 'denied'
                        ? 'Microphone permission denied. Type your response instead.'
                        : voiceStatus === 'unavailable'
                          ? 'Voice feature unavailable in this browser.'
                          : 'Socratic mode active: up to 3 turns to solve.'}
              </span>
              <button
                type="button"
                onClick={handleShowSolution}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#71717A] hover:text-[#18181B] disabled:opacity-50 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Show Solution (uses 1 turn)</span>
              </button>
            </div>
          </form>
        )}
      </footer>
    </section>
  );
}
