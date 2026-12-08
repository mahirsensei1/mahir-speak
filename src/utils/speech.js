let currentAudio = null;

function getVoicesSafe() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices() || [];
}

function stopAllPlayback() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

async function tryCustomAudio(urls, { onStart, onEnd, onFallback }) {
  for (const url of new Set(urls)) {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && (contentType.includes('audio') || contentType.includes('octet-stream'))) {
        const audio = new Audio(url);
        currentAudio = audio;
        audio.onplay = () => onStart?.();
        audio.onended = () => {
          currentAudio = null;
          onEnd?.();
        };
        audio.onerror = () => {
          currentAudio = null;
          onFallback();
        };
        await audio.play();
        return true;
      }
    } catch {
      // Ignore and try next
    }
  }
  return false;
}

/**
 * Smart Hybrid English Voiceover:
 * 1. Checks `/audio/{word_lowercase}.mp3` for creator's custom voice.
 * 2. Falls back to the most natural/human-like neural English voice available.
 */
export async function speakEnglish(text, { rate = 0.9, onStart, onEnd } = {}) {
  if (typeof window === 'undefined') {
    onEnd?.();
    return false;
  }

  stopAllPlayback();

  const normalizedSlug = text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '_');

  const candidateUrls = [
    `/audio/${normalizedSlug}.mp3`,
    `/audio/${text.trim().toLowerCase()}.mp3`,
  ];

  const playedCustom = await tryCustomAudio(candidateUrls, {
    onStart,
    onEnd,
    onFallback: () => speakWithWebSpeech(text, { lang: 'en-US', rate, pitch: 1.02, onStart, onEnd }),
  });

  if (playedCustom) return true;
  return speakWithWebSpeech(text, { lang: 'en-US', rate, pitch: 1.02, onStart, onEnd });
}

/**
 * Natural Bengali Voiceover:
 * Uses natural Bengali TTS audio first (works reliably on all Windows/Mac/Mobile browsers),
 * and falls back to browser Web Speech API if offline or blocked.
 */
export async function speakBangla(text, { rate = 0.96, onStart, onEnd } = {}) {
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
    audio.onplay = () => onStart?.();
    audio.onended = () => {
      currentAudio = null;
      onEnd?.();
    };
    audio.onerror = () => {
      currentAudio = null;
      speakWithWebSpeech(text, { lang: 'bn-BD', rate: 0.94, pitch: 1.02, onStart, onEnd });
    };
    await audio.play();
    return true;
  } catch {
    currentAudio = null;
    return speakWithWebSpeech(text, { lang: 'bn-BD', rate: 0.94, pitch: 1.02, onStart, onEnd });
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

  // Prefer Neural / Natural human-sounding English voices first
  return (
    voices.find((v) => v.lang === 'en-US' && /natural|online/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-US' && /aria|jenny|guy|google/i.test(v.name)) ||
    voices.find((v) => v.lang.startsWith('en') && /natural|online|google/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-US') ||
    voices.find((v) => v.lang.startsWith('en'))
  );
}

function speakWithWebSpeech(text, { lang = 'en-US', rate = 0.9, pitch = 1.02, onStart, onEnd } = {}) {
  if (!('speechSynthesis' in window)) {
    onEnd?.();
    return false;
  }

  try {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = pitch;

    const voices = getVoicesSafe();
    const preferredVoice = pickBestVoice(voices, lang);
    if (preferredVoice) {
      utterance.voice = preferredVoice;
      utterance.lang = preferredVoice.lang;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}
