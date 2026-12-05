import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { Info, WifiOff, Brain } from 'lucide-react';

const ThreeBackground = lazy(() => import('./components/ThreeBackground'));
import {
  DEFAULT_ARRAY,
  DEFAULT_TARGET,
  computeBinarySearchSteps,
} from './utils/binarySearch';
import ConceptCard from './components/ConceptCard';
import BinarySearchVisualizer from './components/BinarySearchVisualizer';
import SearchJourney from './components/SearchJourney';
import LearningProgressPanel from './components/LearningProgressPanel';
import PseudocodePanel from './components/PseudocodePanel';
import ExecutionReplay from './components/ExecutionReplay';
import ChatInterface from './components/ChatInterface';
import AIAnswersPanel from './components/AIAnswersPanel';
import CompletionSummary from './components/CompletionSummary';
import LearningInsights from './components/LearningInsights';
import ReasoningScorecard from './components/ReasoningScorecard';
import MisconceptionHeatmap from './components/MisconceptionHeatmap';
import JudgeTestingConsole from './components/JudgeTestingConsole';
import RunHistory from './components/RunHistory';
import JudgeDemoModal from './components/JudgeDemoModal';
import ThemeSwitcher from './components/ThemeSwitcher';

const SESSION_STORAGE_KEY = 'ai_learning_companion_binary_search_v2';
const HISTORY_STORAGE_KEY = 'ai_learning_companion_history_v1';

const INITIAL_TUTOR_MESSAGE = {
  id: 'welcome-1',
  role: 'assistant',
  content:
    'Welcome! Let us practice Binary Search together.\n\nGiven the sorted 0-indexed array [3, 8, 12, 17, 23, 31, 38, 42, 56] and Target = 31, which mid indices are inspected in order, and how many total mids are checked before 31 is found?',
};

function createInitialSession() {
  return {
    messages: [INITIAL_TUTOR_MESSAGE],
    turnCount: 0,
    hintsUsed: 0,
    clarificationsUsed: 0,
    iterationsRevealed: 0,
    latestHint: null,
    understandingLabel: null,
    isRunComplete: false,
  };
}

export default function App() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [offlineDemoMode, setOfflineDemoMode] = useState(true);
  const [replayStep, setReplayStep] = useState(0);
  const [isReplayPlaying, setIsReplayPlaying] = useState(false);
  const [practiceMode, setPracticeMode] = useState(false);
  const [practiceScore, setPracticeScore] = useState({
    correct: 0,
    attempts: 0,
    streak: 0,
  });
  const [predictionFeedback, setPredictionFeedback] = useState(null);
  const [practiceArray, setPracticeArray] = useState(DEFAULT_ARRAY);
  const [practiceTarget, setPracticeTarget] = useState(DEFAULT_TARGET);

  const searchSteps = useMemo(
    () => computeBinarySearchSteps(practiceArray, practiceTarget),
    [practiceArray, practiceTarget]
  );

  const [session, setSession] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return createInitialSession();
  });

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage quota errors
    }
  }, [session]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const handleUpdateSession = (patch) => {
    setSession((prev) => ({ ...prev, ...patch }));
  };

  const handleResetSession = () => {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setSession(createInitialSession());
    setIsReplayPlaying(false);
    setReplayStep(0);
  };

  const handleRunCompleted = (summary) => {
    const newEntry = {
      id: Date.now().toString(),
      completedAt: new Date().toLocaleString(),
      ...summary,
    };
    setHistory((prev) => [newEntry, ...prev]);
  };

  const handlePredictStep = (clickedIdx) => {
    if (replayStep >= searchSteps.length) return;
    const expectedMid = searchSteps[replayStep].mid;
    if (clickedIdx === expectedMid) {
      setPracticeScore((s) => ({
        correct: s.correct + 1,
        attempts: s.attempts + 1,
        streak: s.streak + 1,
      }));
      setPredictionFeedback({
        type: 'correct',
        message: `Correct! mid = ${expectedMid} (value ${practiceArray[expectedMid]}). Advancing to next step.`,
      });
      setReplayStep((r) => Math.min(searchSteps.length, r + 1));
    } else {
      setPracticeScore((s) => ({
        ...s,
        attempts: s.attempts + 1,
        streak: 0,
      }));
      setPredictionFeedback({
        type: 'wrong',
        message: `Not quite (clicked index ${clickedIdx}). Compute floor((low + high) / 2) and try again.`,
      });
    }
  };

  return (
    <div className="min-h-screen text-[#18181B] relative">
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-zinc-200/80 px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#2563EB] text-white shadow-sm">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-base font-semibold text-[#18181B]">
                  AI Learning Companion
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  AI Tutor Online
                </span>
              </div>
              <p className="text-xs text-[#71717A]">
                Learn algorithms through reasoning, not memorisation.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOfflineDemoMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                offlineDemoMode
                  ? 'bg-blue-50 border-blue-200 text-[#2563EB]'
                  : 'bg-white border-[#E4E4E7] text-[#71717A] hover:text-[#18181B]'
              }`}
            >
              <WifiOff className="w-3.5 h-3.5" />
              <span>
                {offlineDemoMode ? 'Offline Demo: On' : 'Offline Demo: Off'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setIsDemoOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#FAFAFA] text-xs font-medium text-[#18181B] transition-colors"
            >
              <Info className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Demo Mode</span>
            </button>
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Panel: Concept Card */}
          <div className="lg:col-span-4">
            <ConceptCard array={practiceArray} target={practiceTarget} />
          </div>

          {/* Right Panel: Progress, Visualizer, Journey, Chat */}
          <div className="lg:col-span-8 space-y-5">
            <LearningProgressPanel
              turnCount={session.turnCount}
              hintsUsed={session.hintsUsed}
              clarificationsUsed={session.clarificationsUsed}
              understandingLabel={session.understandingLabel}
              iterationsRevealed={session.iterationsRevealed}
              isRunComplete={session.isRunComplete}
            />

            <BinarySearchVisualizer
              array={practiceArray}
              target={practiceTarget}
              steps={searchSteps}
              iterationsRevealed={session.iterationsRevealed}
              isRunComplete={session.isRunComplete}
              replayStep={replayStep}
              onUpdateArrayAndTarget={(nextArr, nextTarget) => {
                setPracticeArray(nextArr);
                setPracticeTarget(nextTarget);
                setReplayStep(0);
                setPredictionFeedback(null);
              }}
              practiceMode={practiceMode}
              onPredictStep={handlePredictStep}
              predictionFeedback={predictionFeedback}
            />

            <ExecutionReplay
              steps={searchSteps}
              replayStep={replayStep}
              setReplayStep={(val) => {
                setPredictionFeedback(null);
                setReplayStep(val);
              }}
              isPlaying={isReplayPlaying}
              setIsPlaying={setIsReplayPlaying}
              practiceMode={practiceMode}
              onTogglePracticeMode={() => {
                setIsReplayPlaying(false);
                setPredictionFeedback(null);
                setPracticeMode((v) => !v);
              }}
              practiceScore={practiceScore}
              onResetScore={() =>
                setPracticeScore({ correct: 0, attempts: 0, streak: 0 })
              }
            />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <SearchJourney
                steps={searchSteps}
                iterationsRevealed={session.iterationsRevealed}
                isRunComplete={session.isRunComplete}
              />
              <PseudocodePanel
                steps={searchSteps}
                activeStep={replayStep || session.iterationsRevealed}
                target={practiceTarget}
                arrayLength={practiceArray.length}
              />
            </div>

            <ChatInterface
              session={session}
              onUpdateSession={handleUpdateSession}
              onResetSession={handleResetSession}
              onRunCompleted={handleRunCompleted}
              offlineDemoMode={offlineDemoMode}
            />

            <AIAnswersPanel
              array={practiceArray}
              target={practiceTarget}
              steps={searchSteps}
              offlineDemoMode={offlineDemoMode}
            />

            <JudgeTestingConsole
              disabled={session.isRunComplete || session.turnCount >= 3}
              onInjectPrompt={(promptText) => {
                const inputEl = document.querySelector(
                  'input[aria-label="Enter your Binary Search trace"]'
                );
                if (inputEl) {
                  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
                    window.HTMLInputElement.prototype,
                    'value'
                  ).set;
                  nativeInputValueSetter.call(inputEl, promptText);
                  inputEl.dispatchEvent(new Event('input', { bubbles: true }));
                }
              }}
            />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <ReasoningScorecard session={session} />
              <MisconceptionHeatmap messages={session.messages} />
            </div>

            <CompletionSummary
              session={session}
              onResetSession={handleResetSession}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5">
            <LearningInsights history={history} />
          </div>
          <div className="lg:col-span-7">
            <RunHistory history={history} />
          </div>
        </div>
      </main>

      <JudgeDemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
      />
    </div>
  );
}
