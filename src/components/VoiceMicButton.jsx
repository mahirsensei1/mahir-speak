import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { playClickPopSound } from '../utils/uiSounds';

/**
 * Clean Voice Typing Microphone Button (supports Bangla 'bn-BD' & English 'en-US').
 * Streams spoken words directly into the input field.
 */
export default function VoiceMicButton({
  expectedLang = 'en', // 'en' | 'bn'
  uiLang = 'bn',
  disabled = false,
  onTranscript,
}) {
  const [listening, setListening] = useState(false);
  const [errorTip, setErrorTip] = useState('');
  const recognitionRef = useRef(null);

  const SpeechRecognitionClass =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  const toggleMic = () => {
    if (disabled) return;
    playClickPopSound();
    setErrorTip('');

    if (!SpeechRecognitionClass) {
      setErrorTip(
        uiLang === 'bn'
          ? 'এই ব্রাউজারে ভয়েস টাইপিং সাপোর্ট নেই (Chrome ব্যবহার করুন)'
          : 'Voice typing is not supported in this browser (try Chrome)'
      );
      setTimeout(() => setErrorTip(''), 3000);
      return;
    }

    if (listening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore stop errors
      }
      setListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.lang = expectedLang === 'bn' ? 'bn-BD' : 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setListening(true);
      recognition.onresult = (event) => {
        const spoken = event.results?.[0]?.[0]?.transcript || '';
        if (spoken.trim()) {
          onTranscript(spoken.trim());
        }
      };
      recognition.onerror = (event) => {
        setListening(false);
        if (event.error === 'not-allowed') {
          setErrorTip(
            uiLang === 'bn' ? 'মাইক্রোফোন পারমিশন দিন' : 'Please allow microphone access'
          );
          setTimeout(() => setErrorTip(''), 3000);
        }
      };
      recognition.onend = () => setListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setListening(false);
    }
  };

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        disabled={disabled}
        onClick={toggleMic}
        title={
          listening
            ? uiLang === 'bn'
              ? 'শুনছি... বন্ধ করতে ক্লিক করুন'
              : 'Listening... click to stop'
            : expectedLang === 'bn'
              ? uiLang === 'bn'
                ? 'মুখে বাংলা বলুন (Voice Typing)'
                : 'Speak Bangla'
              : uiLang === 'bn'
                ? 'মুখে ইংলিশ বলুন (Voice Typing)'
                : 'Speak English'
        }
        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all disabled:opacity-40 ${
          listening
            ? 'animate-pulse bg-rose-600 text-white shadow-md shadow-rose-500/30 ring-2 ring-rose-300'
            : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-950/70 dark:text-indigo-300 dark:hover:bg-indigo-900'
        }`}
      >
        {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
      </button>

      {errorTip && (
        <div className="font-bn absolute right-0 bottom-11 z-40 w-52 rounded-xl bg-slate-900 px-3 py-2 text-[11px] font-semibold text-white shadow-lg dark:bg-slate-800">
          {errorTip}
        </div>
      )}
    </div>
  );
}
