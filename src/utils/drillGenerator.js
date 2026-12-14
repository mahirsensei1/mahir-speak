/**
 * Generates 50 randomized drill questions from a day's 10 words.
 * Each of the 10 words appears exactly 5 times:
 *   - 2 times: Bangla meaning shown -> User types English word ('bn-to-en')
 *   - 3 times: English word shown -> User types Bangla meaning ('en-to-bn')
 */
export function generateFiftyQuestions(words) {
  const questions = [];

  words.forEach((word) => {
    // 2x Bangla -> English
    for (let i = 0; i < 2; i++) {
      questions.push({
        id: `${word.id}-bn2en-${i}`,
        wordId: word.id,
        mode: 'bn-to-en',
        prompt: word.meanings.join(' / '),
        expectedAnswers: [word.english],
        displayAnswer: word.english,
        word,
      });
    }

    // 3x English -> Bangla
    for (let i = 0; i < 3; i++) {
      questions.push({
        id: `${word.id}-en2bn-${i}`,
        wordId: word.id,
        mode: 'en-to-bn',
        prompt: word.english,
        expectedAnswers: word.meanings,
        displayAnswer: word.meanings.join(' / '),
        word,
      });
    }
  });

  // Fisher-Yates shuffle
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }

  return questions;
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array(b.length + 1);

  for (let i = 0; i < a.length; i++) {
    curr[0] = i + 1;
    for (let j = 0; j < b.length; j++) {
      const cost = a[i] === b[j] ? 0 : 1;
      curr[j + 1] = Math.min(curr[j] + 1, prev[j + 1] + 1, prev[j] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function normalizeEnglish(str) {
  return str
    .replace(/[’‘]/g, "'")
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.!?,;:"'()[\]-]+$/g, '')
    .replace(/^(to|a|an|the)\s+/i, '')
    .toLowerCase();
}

function normalizeBangla(str) {
  return str
    .normalize('NFC')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[।.,!?;:"'()[\]-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalizes common interchangeable Bengali spelling variants (e.g., ি/ী, ু/ূ, শ/ষ/স, ন/ণ, ড়/র)
 * so minor spelling mistakes never penalize a learner who knows the meaning.
 */
function canonicalBangla(str) {
  return normalizeBangla(str)
    .replace(/ী/g, 'ি')
    .replace(/ূ/g, 'ু')
    .replace(/[শষ]/g, 'স')
    .replace(/ণ/g, 'ন')
    .replace(/[ড়ঢ়]/g, 'র')
    .replace(/[য়]/g, 'য়')
    .replace(/ৎ/g, 'ত')
    .replace(/ঙ/g, 'ং');
}

const BN_HELPER_WORDS = new Set([
  'থাকা',
  'থেকে',
  'করা',
  'করে',
  'হওয়া',
  'হওয়া',
  'হয়ে',
  'হয়ে',
  'দেওয়া',
  'দেওয়া',
  'নেওয়া',
  'নেওয়া',
  'পাওয়া',
  'পাওয়া',
  'যাওয়া',
  'যাওয়া',
  'বলা',
  'রাখা',
  'হিসাবে',
  'ভাবে',
  'অবস্থা',
  'একদম',
  'খুব',
  'অনেক',
  'কোনো',
  'একটি',
  'একটা',
]);

function stripBanglaSuffixes(word) {
  let w = word;
  const suffixes = ['িকভাবে', 'িকর', 'জনক', 'ভাবে', 'গুলো', 'গুলা', 'শীল', 'ময়', 'ময়', 'কর', 'তা', 'ত্ব', 'টি', 'টা'];
  for (const suf of suffixes) {
    if (w.length > suf.length + 2 && w.endsWith(suf)) {
      w = w.slice(0, -suf.length);
      break;
    }
  }
  return w;
}

function extractBanglaRoots(str) {
  const words = canonicalBangla(str)
    .split(' ')
    .filter(Boolean)
    .filter((w) => !BN_HELPER_WORDS.has(w));
  const roots = words.map(stripBanglaSuffixes);
  return {
    joined: roots.join(' '),
    tokens: roots,
  };
}

function isEnglishCloseMatch(expectedRaw, inputRaw) {
  const expected = normalizeEnglish(expectedRaw);
  const input = normalizeEnglish(inputRaw);
  if (!expected || !input) return false;
  if (expected === input) return true;

  // Handle slash-separated alternatives if present
  const expectedParts = expected.split('/').map((s) => s.trim()).filter(Boolean);
  for (const target of expectedParts) {
    if (target === input) return true;

    const maxTypos = target.length >= 8 ? 2 : target.length >= 4 ? 1 : 0;
    if (maxTypos > 0 && levenshtein(target, input) <= maxTypos) {
      return true;
    }
  }
  return false;
}

function isBanglaCloseMatch(expectedRaw, inputRaw) {
  const expectedNorm = normalizeBangla(expectedRaw);
  const inputNorm = normalizeBangla(inputRaw);
  if (!expectedNorm || !inputNorm) return false;
  if (expectedNorm === inputNorm) return true;

  const expectedCanon = canonicalBangla(expectedNorm);
  const inputCanon = canonicalBangla(inputNorm);
  if (expectedCanon === inputCanon) return true;

  // Strip helper words ("ব্যস্ত থাকা" <-> "ব্যস্ত", "শান্ত থাকা" <-> "শান্ত") and suffixes ("বিরক্তিকর" <-> "বিরক্তি")
  const expRoot = extractBanglaRoots(expectedNorm);
  const inpRoot = extractBanglaRoots(inputNorm);

  if (expRoot.joined && inpRoot.joined) {
    if (expRoot.joined === inpRoot.joined) return true;

    const maxDist = expRoot.joined.length >= 7 ? 2 : expRoot.joined.length >= 4 ? 1 : 0;
    if (maxDist > 0 && levenshtein(expRoot.joined, inpRoot.joined) <= maxDist) {
      return true;
    }

    // Token-level match: if any meaningful root token (>= 3 chars) matches or is close
    for (const et of expRoot.tokens) {
      if (et.length < 3) continue;
      for (const it of inpRoot.tokens) {
        if (it.length < 3) continue;
        if (et === it) return true;
        if (et.length >= 4 && it.length >= 4 && levenshtein(et, it) <= 1) return true;
      }
    }
  }

  return false;
}

/**
 * Validates the user's typed or voice-typed answer against the question's expected answers
 * with smart tolerance for synonyms, helper words, root forms, and minor typos.
 */
export function validateDrillAnswer(question, userInput) {
  if (!userInput || !userInput.trim()) return false;

  if (question.mode === 'bn-to-en') {
    return question.expectedAnswers.some((ans) => isEnglishCloseMatch(ans, userInput));
  }

  return question.expectedAnswers.some((ans) => isBanglaCloseMatch(ans, userInput));
}
