'use client';

import { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

interface AudioRecorderProps {
  onTranscript: (text: string) => void;
}

export default function AudioRecorder({ onTranscript }: AudioRecorderProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const instance = new SpeechRecognition();
        instance.continuous = true;
        instance.interimResults = true;
        instance.lang = 'en-US';

        instance.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          if (currentTranscript) {
            onTranscript(currentTranscript);
          }
        };

        instance.onerror = (err: any) => {
          console.warn('[SpeechToText] Recognition warning:', err);
          setIsListening(false);
        };

        instance.onend = () => {
          setIsListening(false);
        };

        setRecognition(instance);
        setIsSupported(true);
      }
    }
  }, [onTranscript]);

  const toggleListening = () => {
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  if (!isSupported) {
    return (
      <div className="text-[11px] text-slate-500 flex items-center gap-1">
        <MicOff className="w-3 h-3 text-slate-600" />
        <span>Voice input available on Chrome/Edge (Text mode active)</span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleListening}
      className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-all ${
        isListening
          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
          : 'bg-slate-800/60 text-slate-300 border-slate-700/80 hover:bg-slate-700/60'
      }`}
    >
      {isListening ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-rose-400 animate-spin" />
          <span>Recording Voice... (Click to stop)</span>
        </>
      ) : (
        <>
          <Mic className="w-3.5 h-3.5 text-amber-400" />
          <span>Voice Input</span>
        </>
      )}
    </button>
  );
}
