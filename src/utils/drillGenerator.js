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

function normalizeEnglish(str) {
  return str
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/g, '')
    .toLowerCase();
}

function normalizeBangla(str) {
  return str
    .normalize('NFC')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[।.!?]+$/g, '');
}

/**
 * Validates the user's typed answer against the question's expected answers.
 */
export function validateDrillAnswer(question, userInput) {
  if (!userInput || !userInput.trim()) return false;

  if (question.mode === 'bn-to-en') {
    const normalizedInput = normalizeEnglish(userInput);
    return question.expectedAnswers.some(
      (ans) => normalizeEnglish(ans) === normalizedInput
    );
  }

  const normalizedInput = normalizeBangla(userInput);
  return question.expectedAnswers.some(
    (ans) => normalizeBangla(ans) === normalizedInput
  );
}
