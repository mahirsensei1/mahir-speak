let currentAudio = null;
let cachedVoices = [];

function refreshVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices() || [];
  if (list.length > 0) cachedVoices = list;
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    refreshVoices();
  };
}

function getVoicesSafe() {
  const fresh = refreshVoices();
  return fresh.length > 0 ? fresh : cachedVoices;
}

function stopAllPlayback() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // Ignore cleanup errors
    }
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore speechSynthesis cancel errors
    }
  }
}

function pickBestVoice(voices, targetLang) {
  const isBangla = targetLang.startsWith('bn');

  if (isBangla) {
    return (
      voices.find((v) => v.lang === 'bn-BD' && /natural|online|google/i.test(v.name)) ||
      voices.find((v) => v.lang === 'bn-BD') ||
      voices.find((v) => v.lang === 'bn-IN' && /natural|online|google/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('bn'))
    );
  }

  // Prefer natural, calm, human-sounding English voices
  return (
    voices.find((v) => v.lang === 'en-US' && /aria|jenny|guy|natural|neural/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-US' && /google us english/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-US' && /samantha|alex|daniel|serena|online/i.test(v.name)) ||
    voices.find((v) => v.lang.startsWith('en') && /natural|neural|google/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-US') ||
    voices.find((v) => v.lang.startsWith('en'))
  );
}

function speakWithWebSpeech(
  text,
  { lang = 'en-US', rate = 0.85, pitch = 1.0, onStart, onEnd } = {}
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return false;
  }

  try {
    const synth = window.speechSynthesis;
    if (synth.paused) {
      synth.resume();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = 1.0;

    const voices = getVoicesSafe();
    const preferredVoice = pickBestVoice(voices, lang);
    if (preferredVoice) {
      utterance.voice = preferredVoice;
      utterance.lang = preferredVoice.lang;
    }

    let ended = false;
    const finish = () => {
      if (ended) return;
      ended = true;
      onEnd?.();
    };

    utterance.onstart = () => onStart?.();
    utterance.onend = finish;
    utterance.onerror = finish;

    // Trigger immediately inside user click gesture (zero async delay)
    onStart?.();
    synth.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

/**
 * Instant, smooth & clear English Voiceover:
 * Speaks synchronously inside the click gesture so every single tap plays immediately.
 * Uses a calm, clear pace (0.82 for sentences, 0.88 for single words) so learners catch every word.
 */
export function speakEnglish(text, { rate, onStart, onEnd } = {}) {
  if (typeof window === 'undefined' || !text?.trim()) {
    onEnd?.();
    return false;
  }

  stopAllPlayback();

  const cleanText = text.trim();
  const wordCount = cleanText.split(/\s+/).length;
  const smoothRate = rate ?? (wordCount > 2 ? 0.82 : 0.88);

  return speakWithWebSpeech(cleanText, {
    lang: 'en-US',
    rate: smoothRate,
    pitch: 1.0,
    onStart,
    onEnd,
  });
}

/**
 * Natural Bengali Voiceover:
 * Uses natural Bengali TTS audio with fast timeout fallback to browser Web Speech API.
 */
export async function speakBangla(text, { rate = 0.94, onStart, onEnd } = {}) {
  if (typeof window === 'undefined' || !text?.trim()) {
    onEnd?.();
    return false;
  }

  stopAllPlayback();

  const cleanText = text.trim().slice(0, 190);
  const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=bn&client=tw-ob&q=${encodeURIComponent(
    cleanText
  )}`;

  try {
    const audio = new Audio(ttsUrl);
    audio.playbackRate = rate;
    currentAudio = audio;
    onStart?.();

    let fallbackTriggered = false;
    const triggerFallback = () => {
      if (fallbackTriggered) return;
      fallbackTriggered = true;
      currentAudio = null;
      speakWithWebSpeech(text, { lang: 'bn-BD', rate: 0.92, pitch: 1.0, onStart, onEnd });
    };

    audio.onended = () => {
      currentAudio = null;
      onEnd?.();
    };
    audio.onerror = triggerFallback;

    await audio.play();
    return true;
  } catch {
    currentAudio = null;
    return speakWithWebSpeech(text, { lang: 'bn-BD', rate: 0.92, pitch: 1.0, onStart, onEnd });
  }
}
