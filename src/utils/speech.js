let currentAudio = null;

/**
 * Smart Hybrid Voiceover:
 * 1. Checks if a custom recording exists at `/audio/{word_lowercase}.mp3` (e.g., `/audio/actually.mp3` or `/audio/hang_out.mp3`).
 * 2. If found and valid audio, plays the creator's own voice recording.
 * 3. Otherwise, falls back to the clearest natural English voice via Web Speech API.
 */
export async function speakEnglish(text, { rate = 0.92, onStart, onEnd } = {}) {
  if (typeof window === 'undefined') {
    onEnd?.();
    return false;
  }

  // Stop any ongoing playback
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  const normalizedSlug = text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '_');

  const candidateUrls = [
    `/audio/${normalizedSlug}.mp3`,
    `/audio/${text.trim().toLowerCase()}.mp3`,
  ];

  // Try custom recorded MP3 first
  for (const url of new Set(candidateUrls)) {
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
          speakWithWebSpeech(text, { rate, onStart, onEnd });
        };
        await audio.play();
        return true;
      }
    } catch {
      // Ignore and try fallback
    }
  }

  return speakWithWebSpeech(text, { rate, onStart, onEnd });
}

function speakWithWebSpeech(text, { rate = 0.92, onStart, onEnd } = {}) {
  if (!('speechSynthesis' in window)) {
    onEnd?.();
    return false;
  }

  try {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang === 'en-US' && v.name.includes('Natural')) ||
      voices.find((v) => v.lang === 'en-US' && v.name.includes('Google')) ||
      voices.find((v) => v.lang === 'en-US') ||
      voices.find((v) => v.lang.startsWith('en'));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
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
