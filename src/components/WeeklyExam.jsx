import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Trophy,
  Clock,
  Send,
  Volume2,
  Award,
  Sparkles,
} from 'lucide-react';
import { validateDrillAnswer } from '../utils/drillGenerator';
import { speakEnglish } from '../utils/speech';
import { playClickPopSound } from '../utils/uiSounds';
import VoiceMicButton from './VoiceMicButton';

const PART_DURATION_SECONDS = 15 * 60; // 15 minutes per part (Total 30 minutes)

function formatTimer(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function buildPart1VocabQuestions(days) {
  const allWords = days.flatMap((d) => d.words);
  const shuffled = [...allWords].sort(() => Math.random() - 0.5);
  const enToBnWords = shuffled.slice(0, 15);
  const bnToEnWords = shuffled.slice(15, 30);

  return [
    ...enToBnWords.map((w, idx) => ({
      id: `v-en2bn-${w.id}`,
      number: idx + 1,
      mode: 'en-to-bn',
      prompt: w.english,
      expectedAnswers: w.meanings,
      displayAnswer: w.meanings.join(' / '),
      word: w,
    })),
    ...bnToEnWords.map((w, idx) => ({
      id: `v-bn2en-${w.id}`,
      number: idx + 16,
      mode: 'bn-to-en',
      prompt: w.meanings.join(' / '),
      expectedAnswers: [w.english],
      displayAnswer: w.english,
      word: w,
    })),
  ];
}

function normalizeForSentenceMatch(str) {
  return str
    .normalize('NFC')
    .toLowerCase()
    .trim()
    .replace(/ী/g, 'ি')
    .replace(/ূ/g, 'ু')
    .replace(/[শষ]/g, 'স')
    .replace(/ণ/g, 'ন')
    .replace(/[ড়ঢ়]/g, 'র')
    .replace(/ৎ/g, 'ত');
}

function checkSentenceKeywordMatch(userAnswer, keywords) {
  if (!userAnswer || !userAnswer.trim()) return false;
  const normalized = normalizeForSentenceMatch(userAnswer);
  return keywords.some((kw) => normalized.includes(normalizeForSentenceMatch(kw)));
}

export default function WeeklyExam({
  lang,
  user,
  weekData,
  existingResult,
  onBack,
  onSaveResult,
}) {
  const isBn = lang === 'bn';
  const examData = weekData.weeklyExam;

  const part1Questions = useMemo(
    () => buildPart1VocabQuestions(weekData.days),
    [weekData.days]
  );
  const part2Questions = useMemo(
    () => [
      ...examData.partB.slice(0, 5).map((q, idx) => ({
        ...q,
        mode: 'en-to-bn',
        number: idx + 1,
      })),
      ...examData.partA.slice(0, 5).map((q, idx) => ({
        ...q,
        mode: 'bn-to-en',
        number: idx + 6,
      })),
    ],
    [examData]
  );

  // stage: 'part1' | 'part2' | 'result'
  const [stage, setStage] = useState(() => (existingResult ? 'result' : 'part1'));
  const [timeLeft, setTimeLeft] = useState(PART_DURATION_SECONDS);

  const [part1Answers, setPart1Answers] = useState(() => existingResult?.part1Answers || {});
  const [part2Answers, setPart2Answers] = useState(() => existingResult?.part2Answers || {});
  const [part1Results, setPart1Results] = useState(() => existingResult?.part1Results || []);
  const [part2Verified, setPart2Verified] = useState(() => existingResult?.part2Verified || {});

  const handleFinishExam = useCallback(() => {
    const p1Eval = part1Questions.map((q) => {
      const userAns = part1Answers[q.id] || '';
      return {
        id: q.id,
        number: q.number,
        mode: q.mode,
        prompt: q.prompt,
        userAnswer: userAns,
        correctAnswer: q.displayAnswer,
        isCorrect: validateDrillAnswer(q, userAns),
      };
    });

    const p2Eval = {};
    part2Questions.forEach((q) => {
      p2Eval[q.id] = checkSentenceKeywordMatch(part2Answers[q.id] || '', q.keywords);
    });

    const p1Score = p1Eval.filter((r) => r.isCorrect).length;
    const p2Score = part2Questions.filter((q) => p2Eval[q.id]).length;
    const totalScore = p1Score + p2Score;

    setPart1Results(p1Eval);
    setPart2Verified(p2Eval);
    setStage('result');

    onSaveResult({
      score: totalScore,
      total: 40,
      part1Score: p1Score,
      part1Total: 30,
      part2Score: p2Score,
      part2Total: 10,
      part1Answers,
      part2Answers,
      part1Results: p1Eval,
      part2Verified: p2Eval,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [part1Questions, part2Questions, part1Answers, part2Answers, onSaveResult]);

  const handleGoToPart2 = useCallback(() => {
    playClickPopSound();
    setStage('part2');
    setTimeLeft(PART_DURATION_SECONDS);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Countdown timer for Part 1 & Part 2
  useEffect(() => {
    if (stage === 'result') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (stage === 'part1') {
            handleGoToPart2();
            return PART_DURATION_SECONDS;
          }
          handleFinishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [stage, handleGoToPart2, handleFinishExam]);

  const togglePart2Verify = (id) => {
    playClickPopSound();
    const updated = { ...part2Verified, [id]: !part2Verified[id] };
    setPart2Verified(updated);
    const p1Score = part1Results.filter((r) => r.isCorrect).length;
    const p2Score = part2Questions.filter((q) => updated[q.id]).length;
    onSaveResult({
      score: p1Score + p2Score,
      total: 40,
      part1Score: p1Score,
      part1Total: 30,
      part2Score: p2Score,
      part2Total: 10,
      part1Answers,
      part2Answers,
      part1Results,
      part2Verified: updated,
    });
  };

  const handleRetake = () => {
    playClickPopSound();
    setPart1Answers({});
    setPart2Answers({});
    setPart1Results([]);
    setPart2Verified({});
    setTimeLeft(PART_DURATION_SECONDS);
    setStage('part1');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // RESULT & REVIEW SCREEN
  if (stage === 'result') {
    const p1Score = part1Results.filter((r) => r.isCorrect).length;
    const p2Score = part2Questions.filter((q) => part2Verified[q.id]).length;
    const totalScore = p1Score + p2Score;
    const percentage = Math.round((totalScore / 40) * 100);

    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <button
          onClick={() => {
            playClickPopSound();
            onBack();
          }}
          className={`${isBn ? 'font-bn' : 'font-en'} mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400`}
        >
          <ArrowLeft className="h-4 w-4" />
          {isBn ? 'ড্যাশবোর্ডে ফিরুন' : 'Back to Dashboard'}
        </button>

        {/* Shareable Weekly Result Card */}
        <div className="mb-8 overflow-hidden rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-600 via-indigo-700 to-teal-600 p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-xs">
                <Award className="h-4 w-4 text-amber-300" />
                <span className="font-en">MAHIR SPEAK • WEEK {weekData.weekNumber} RESULT CARD</span>
              </div>
              <h1 className={`${isBn ? 'font-bn' : 'font-en'} text-2xl font-extrabold sm:text-3xl`}>
                {user?.displayName || (isBn ? 'মাহির স্পিক লার্নার' : 'Mahir Speak Learner')}
              </h1>
              <p className={`${isBn ? 'font-bn' : 'font-en'} text-sm text-indigo-100`}>
                {isBn
                  ? 'সাপ্তাহিক পরীক্ষা (দিন ৭) — ভোকাবুলারি ও সেন্টেন্স মাস্টারি'
                  : 'Day 7 Weekly Exam — Vocabulary & Sentence Mastery'}
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl bg-white/15 px-6 py-4 backdrop-blur-xs">
              <Trophy className="h-10 w-10 text-amber-300" />
              <div>
                <p className="font-en text-3xl font-extrabold">{totalScore} / 40</p>
                <p className="font-en text-xs font-bold text-teal-200">{percentage}% Score</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/20 pt-5 sm:grid-cols-3">
            <div className="rounded-xl bg-white/10 px-4 py-2.5">
              <p className={`${isBn ? 'font-bn' : 'font-en'} text-xs text-indigo-100`}>
                {isBn ? 'পার্ট ১ (ভোকাবুলারি)' : 'Part 1 (Vocabulary)'}
              </p>
              <p className="font-en text-lg font-extrabold">{p1Score} / 30</p>
            </div>
            <div className="rounded-xl bg-white/10 px-4 py-2.5">
              <p className={`${isBn ? 'font-bn' : 'font-en'} text-xs text-indigo-100`}>
                {isBn ? 'পার্ট ২ (সেন্টেন্স)' : 'Part 2 (Sentences)'}
              </p>
              <p className="font-en text-lg font-extrabold">{p2Score} / 10</p>
            </div>
            <div className="col-span-2 flex items-center justify-end sm:col-span-1">
              <button
                onClick={handleRetake}
                className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} w-full rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50 sm:w-auto`}
              >
                {isBn ? 'আবার পরীক্ষা দিন' : 'Retake Exam'}
              </button>
            </div>
          </div>
        </div>

        {/* Part 2 Sentence Review */}
        <h2 className={`${isBn ? 'font-bn' : 'font-en'} mb-3 text-lg font-bold text-slate-900 dark:text-white`}>
          {isBn ? 'পার্ট ২ রিভিউ: সেন্টেন্স (১০টি)' : 'Part 2 Review: Sentences (10)'}
        </h2>
        <div className="mb-8 space-y-3">
          {part2Questions.map((q) => {
            const isCorrect = Boolean(part2Verified[q.id]);
            const userText = part2Answers[q.id]?.trim();
            return (
              <div
                key={q.id}
                className={`rounded-2xl border bg-white p-4 shadow-xs dark:bg-slate-900 ${
                  isCorrect
                    ? 'border-emerald-200 dark:border-emerald-900/60'
                    : 'border-rose-200 dark:border-rose-900/60'
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-en text-xs font-bold text-slate-400">
                    Sentence #{q.number}
                  </span>
                  <button
                    type="button"
                    onClick={() => togglePart2Verify(q.id)}
                    className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
                      isCorrect
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {isBn ? 'সঠিক' : 'Correct'}
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" />
                        {isBn ? 'সঠিক হিসেবে মার্ক করুন' : 'Mark Correct'}
                      </>
                    )}
                  </button>
                </div>
                <p className={`${q.mode === 'bn-to-en' ? 'font-bn' : 'font-en'} mb-3 text-sm font-bold text-slate-900 dark:text-white`}>
                  {q.mode === 'bn-to-en' ? q.promptBn : q.promptEn}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800/60">
                    <span className="font-bn block text-slate-400">{isBn ? 'আপনার উত্তর:' : 'Your Answer:'}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {userText || (isBn ? '(ফাঁকা রাখা হয়েছে)' : '(Skipped)')}
                    </span>
                  </div>
                  <div className="rounded-xl bg-teal-50/70 p-3 text-xs dark:bg-teal-950/30">
                    <span className="font-bn block text-teal-700 dark:text-teal-400">{isBn ? 'মডেল উত্তর:' : 'Model Answer:'}</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{q.modelAnswer}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Part 1 Vocabulary Review */}
        <h2 className={`${isBn ? 'font-bn' : 'font-en'} mb-3 text-lg font-bold text-slate-900 dark:text-white`}>
          {isBn ? 'পার্ট ১ রিভিউ: ভোকাবুলারি (৩০টি)' : 'Part 1 Review: Vocabulary (30)'}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {part1Results.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border bg-white p-3.5 text-xs dark:bg-slate-900 ${
                item.isCorrect
                  ? 'border-emerald-200 dark:border-emerald-900/60'
                  : 'border-rose-200 dark:border-rose-900/60'
              }`}
            >
              <div className="mb-1 flex items-center justify-between">
                <span className="font-en font-bold text-slate-400">#{item.number}</span>
                {item.isCorrect ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-500" />
                )}
              </div>
              <p className={`${item.mode === 'bn-to-en' ? 'font-bn' : 'font-en'} font-bold text-slate-900 dark:text-white`}>
                {item.prompt}
              </p>
              <p className="mt-1 text-slate-500 dark:text-slate-400">
                {isBn ? 'আপনার উত্তর:' : 'Yours:'}{' '}
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {item.userAnswer?.trim() || (isBn ? '(ফাঁকা)' : '(Blank)')}
                </span>
              </p>
              {!item.isCorrect && (
                <p className="mt-0.5 text-emerald-700 dark:text-emerald-400">
                  {isBn ? 'সঠিক:' : 'Correct:'} <span className="font-semibold">{item.correctAnswer}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // PART 1 OR PART 2 EXAM VIEW
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Sticky Exam Timer Header */}
      <div className="sticky top-16 z-30 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-white/95 px-5 py-3.5 shadow-md backdrop-blur-md dark:border-indigo-900 dark:bg-slate-900/95">
        <div>
          <button
            onClick={() => {
              playClickPopSound();
              onBack();
            }}
            className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isBn ? 'ড্যাশবোর্ড' : 'Dashboard'}
          </button>
          <h1 className={`${isBn ? 'font-bn' : 'font-en'} text-base font-bold text-slate-900 sm:text-lg dark:text-white`}>
            {stage === 'part1'
              ? isBn
                ? 'পার্ট ১: ভোকাবুলারি পরীক্ষা (৩০টি প্রশ্ন)'
                : 'Part 1: Vocabulary Exam (30 Questions)'
              : isBn
                ? 'পার্ট ২: সেন্টেন্স পরীক্ষা (১০টি প্রশ্ন)'
                : 'Part 2: Sentence Exam (10 Questions)'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2 font-en text-sm font-extrabold ${
              timeLeft <= 120
                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>{formatTimer(timeLeft)}</span>
          </div>

          {stage === 'part1' ? (
            <button
              type="button"
              onClick={handleGoToPart2}
              className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 sm:text-sm`}
            >
              <span>{isBn ? 'পরবর্তী পার্টে যান (Next Part)' : 'Next Part →'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                playClickPopSound();
                handleFinishExam();
              }}
              className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 sm:text-sm`}
            >
              <Send className="h-4 w-4" />
              <span>{isBn ? 'পরীক্ষা সাবমিট করুন' : 'Submit Exam'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Flexible Hint */}
      <div className={`${isBn ? 'font-bn' : 'font-en'} mb-6 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400`}>
        <Sparkles className="h-4 w-4 shrink-0 text-teal-600" />
        <span>
          {isBn
            ? 'কোনো উত্তর না পারলে ফাঁকা রেখেই সামনে এগিয়ে যেতে পারো—কোনো বাধ্যবাধকতা নেই।'
            : 'Feel free to skip any question you do not know and move to the next part anytime.'}
        </span>
      </div>

      {/* PART 1: 30 VOCABULARY QUESTIONS */}
      {stage === 'part1' && (
        <div className="space-y-4">
          {part1Questions.map((q) => {
            const isEnToBn = q.mode === 'en-to-bn';
            return (
              <div
                key={q.id}
                className="fluid-card rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span
                    className={`${isBn ? 'font-bn' : 'font-en'} rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      isEnToBn
                        ? 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300'
                        : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                    }`}
                  >
                    #{q.number} • {isEnToBn ? 'English → বাংলা' : 'বাংলা → English'}
                  </span>
                  {isEnToBn && (
                    <button
                      type="button"
                      onClick={() => speakEnglish(q.prompt)}
                      className="rounded-lg bg-slate-100 p-1.5 text-slate-500 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-400"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <p className={`${isEnToBn ? 'font-en text-lg' : 'font-bn text-base'} mb-3 font-bold text-slate-900 dark:text-white`}>
                  {q.prompt}
                </p>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={part1Answers[q.id] || ''}
                    onChange={(e) =>
                      setPart1Answers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder={
                      isEnToBn
                        ? isBn
                          ? 'বাংলা অর্থ লিখো বা মাইকে বলো...'
                          : 'Type or speak Bangla meaning...'
                        : 'Type or speak English word...'
                    }
                    className={`${isEnToBn ? 'font-bn' : 'font-en'} w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white`}
                  />
                  <VoiceMicButton
                    expectedLang={isEnToBn ? 'bn' : 'en'}
                    uiLang={lang}
                    onTranscript={(spoken) =>
                      setPart1Answers((prev) => ({ ...prev, [q.id]: spoken }))
                    }
                  />
                </div>
              </div>
            );
          })}

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={handleGoToPart2}
              className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-base font-bold text-white shadow-lg hover:bg-teal-700`}
            >
              <span>{isBn ? 'পরবর্তী পার্টে যান (Next Part)' : 'Go to Part 2 (Sentences)'}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* PART 2: 10 SENTENCE QUESTIONS */}
      {stage === 'part2' && (
        <div className="space-y-4">
          {part2Questions.map((q) => {
            const isEnToBn = q.mode === 'en-to-bn';
            return (
              <div
                key={q.id}
                className="fluid-card rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span
                    className={`${isBn ? 'font-bn' : 'font-en'} rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      isEnToBn
                        ? 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300'
                        : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                    }`}
                  >
                    #{q.number} • {isEnToBn ? 'English → বাংলা' : 'বাংলা → English'}
                  </span>
                  {isEnToBn && (
                    <button
                      type="button"
                      onClick={() => speakEnglish(q.promptEn)}
                      className="rounded-lg bg-slate-100 p-1.5 text-slate-500 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-400"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <p className={`${isEnToBn ? 'font-en' : 'font-bn'} mb-3 text-base font-bold text-slate-900 dark:text-white`}>
                  {isEnToBn ? q.promptEn : q.promptBn}
                </p>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={part2Answers[q.id] || ''}
                    onChange={(e) =>
                      setPart2Answers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder={
                      isEnToBn
                        ? isBn
                          ? 'বাংলা অনুবাদ লিখো বা মাইকে বলো...'
                          : 'Write or speak Bangla translation...'
                        : 'Write or speak English translation...'
                    }
                    className={`${isEnToBn ? 'font-bn' : 'font-en'} w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white`}
                  />
                  <VoiceMicButton
                    expectedLang={isEnToBn ? 'bn' : 'en'}
                    uiLang={lang}
                    onTranscript={(spoken) =>
                      setPart2Answers((prev) => ({ ...prev, [q.id]: spoken }))
                    }
                  />
                </div>
              </div>
            );
          })}

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={() => {
                playClickPopSound();
                handleFinishExam();
              }}
              className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-4 text-base font-bold text-white shadow-lg hover:bg-indigo-700`}
            >
              <Send className="h-5 w-5" />
              <span>{isBn ? 'পরীক্ষা সাবমিট করুন' : 'Submit Exam'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
