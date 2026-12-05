import { useState, useEffect, useRef, useCallback } from 'react';

export function useSpeechRecognition({ onTranscript }) {
  const [status, setStatus] = useState('idle'); // idle | listening | processing | recognized | denied | no-microphone | unavailable | error
  const [errorMessage, setErrorMessage] = useState(null);
  const recognitionRef = useRef(null);
  const cancelledRef = useRef(false);

  const SpeechRecognitionAPI =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const isSupported = Boolean(SpeechRecognitionAPI);

  useEffect(() => {
    if (!isSupported) {
      setStatus('unavailable');
    }
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [isSupported]);

  const startListening = useCallback(() => {
    if (!SpeechRecognitionAPI) {
      setStatus('unavailable');
      setErrorMessage('Speech recognition is unavailable in this browser.');
      return;
    }

    cancelledRef.current = false;
    setErrorMessage(null);

    const recognition = new SpeechRecognitionAPI();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setStatus('listening');
    };

    recognition.onresult = (event) => {
      if (cancelledRef.current) return;
      const transcript = event.results?.[0]?.[0]?.transcript?.trim() || '';
      if (!transcript) {
        setStatus('error');
        setErrorMessage('Empty voice transcription. Please try speaking again.');
        return;
      }
      setStatus('recognized');
      if (onTranscript) onTranscript(transcript);
    };

    recognition.onerror = (event) => {
      if (cancelledRef.current) return;
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setStatus('denied');
        setErrorMessage('Microphone permission denied. Please allow access or type your question.');
      } else if (event.error === 'audio-capture') {
        setStatus('no-microphone');
        setErrorMessage('No microphone detected.');
      } else {
        setStatus('error');
        setErrorMessage(`Speech recognition error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setStatus((prev) =>
        prev === 'listening' || prev === 'processing' ? 'idle' : prev
      );
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [SpeechRecognitionAPI, onTranscript]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      setStatus('processing');
      recognitionRef.current.stop();
    }
  }, []);

  const cancelListening = useCallback(() => {
    cancelledRef.current = true;
    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }
    setStatus('idle');
    setErrorMessage(null);
  }, []);

  return {
    isSupported,
    status,
    errorMessage,
    startListening,
    stopListening,
    cancelListening,
  };
}
