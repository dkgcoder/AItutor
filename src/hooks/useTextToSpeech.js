import { useState, useEffect, useCallback } from 'react';

const VOICE_SETTINGS_KEY = 'ai_learning_companion_voice_settings_v1';

const DEFAULT_SETTINGS = {
  voiceURI: '',
  speed: 'normal', // slow | normal | fast
  volume: 0.8,
  enabled: true,
  autoSpeak: false,
};

const SPEED_RATES = {
  slow: 0.8,
  normal: 1.0,
  fast: 1.25,
};

export function useTextToSpeech() {
  const isSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const [voices, setVoices] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [lastText, setLastText] = useState('');

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(VOICE_SETTINGS_KEY);
      if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(VOICE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  useEffect(() => {
    if (!isSupported) return undefined;

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      setVoices(available);
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [isSupported]);

  const speak = useCallback(
    (text) => {
      if (!isSupported || !settings.enabled || !text || !text.trim()) return;
      window.speechSynthesis.cancel();
      setIsPaused(false);
      setLastText(text);

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = SPEED_RATES[settings.speed] || 1.0;
      utterance.volume = settings.volume;

      if (settings.voiceURI) {
        const match = voices.find((v) => v.voiceURI === settings.voiceURI);
        if (match) utterance.voice = match;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSupported, settings, voices]
  );

  const pause = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
  }, [isSupported]);

  const resume = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.resume();
    setIsPaused(false);
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  }, [isSupported]);

  const replay = useCallback(() => {
    if (lastText) speak(lastText);
  }, [lastText, speak]);

  const updateSettings = useCallback((patch) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  return {
    isSupported,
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
  };
}
