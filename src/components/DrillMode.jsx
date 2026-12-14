import { useState, useMemo, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  Volume2,
  ArrowRight,
} from 'lucide-react';
import { generateFiftyQuestions, validateDrillAnswer } from '../utils/drillGenerator';
import { speakEnglish } from '../utils/speech';
import VoiceMicButton from './VoiceMicButton';

export default function DrillMode({
  lang,
  dayData,
  onBackToStudy,
  onCompleteDay,
  onGoDashboard,
}) {
  const isBn = lang === 'bn';
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => generateFiftyQuestions(dayData.words), [dayData.words, seed]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const inputRef = useRef(null);
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (!isFinished && !feedback) {
      inputRef.current?.focus();
    }
  }, [currentIndex, feedback, isFinished]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (feedback) {
      handleNext();
      return;
    }
    if (!inputValue.trim()) return;

    const isCorrect = validateDrillAnswer(currentQuestion, inputValue);
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setFeedback({
      isCorrect,
      correctAnswer: currentQuestion.displayAnswer,
    });
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setIsFinished(true);
      if (score >= 40) {
        onCompleteDay(dayData.dayNumber, score);
      }
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setInputValue('');
    setFeedback(null);
  };

  const handleRetry = () => {
    setSeed((s) => s + 1);
    setCurrentIndex(0);
    setInputValue('');
    setFeedback(null);
    setScore(0);
    setIsFinished(false);
  };

  // Result Screen
  if (isFinished) {
    const passed = score >= 40;
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg dark:border-slate-800 dark:bg-slate-900">
          <div
            className={`mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl ${
              passed
                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400'
                : 'bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-400'
            }`}
          >
            {passed ? <Trophy className="h-10 w-10" /> : <RotateCcw className="h-10 w-10" />}
          </div>

          <h2 className={`${isBn ? 'font-bn' : 'font-en'} text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white`}>
            {passed
              ? isBn
                ? 'অভিনন্দন! তুমি সফলভাবে পাস করেছো!'
                : 'Congratulations! You Passed!'
              : isBn
                ? 'আরেকটু চেষ্টা করলেই পারবে!'
                : 'Almost There! Try Again!'}
          </h2>

          <p className="font-en mt-3 text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {score} / 50
          </p>

          <p className={`${isBn ? 'font-bn' : 'font-en'} mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300`}>
            {passed
              ? isBn
                ? `দিন ${dayData.dayNumber} সম্পন্ন হয়েছে! তোমার মস্তিষ্কে শব্দগুলো স্থায়ীভাবে সেট হওয়ার জন্য পরবর্তী লেভেল ২৪ ঘণ্টার জন্য লক করা হয়েছে।`
                : `Day ${dayData.dayNumber} is complete! The next level is locked for 24 hours so these words settle into long-term memory.`
              : isBn
                ? 'পাস করার জন্য ৫০টির মধ্যে কমপক্ষে ৪০টি সঠিক উত্তর দিতে হবে। শব্দগুলো আরেকবার দেখে নিয়ে আবার চেষ্টা করো!'
                : 'You need at least 40 out of 50 correct answers to pass. Review the words and try again!'}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {!passed && (
              <button
                onClick={handleRetry}
                className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-indigo-700`}
              >
                <RotateCcw className="h-4 w-4" />
                {isBn ? 'আবার চেষ্টা করুন' : 'Retry Drill'}
              </button>
            )}

            <button
              onClick={onBackToStudy}
              className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700`}
            >
              {isBn ? 'শব্দগুলো আবার দেখুন' : 'Review Words'}
            </button>

            <button
              onClick={onGoDashboard}
              className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700`}
            >
              {isBn ? 'ড্যাশবোর্ডে যান' : 'Go to Dashboard'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((currentIndex + (feedback ? 1 : 0)) / questions.length) * 100);
  const isBnToEn = currentQuestion.mode === 'bn-to-en';

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      {/* Top Bar */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBackToStudy}
          className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400`}
        >
          <ArrowLeft className="h-4 w-4" />
          {isBn ? 'স্টাডি মোডে ফিরুন' : 'Back to Study'}
        </button>

        <div className="flex items-center gap-3">
          <span className="font-en rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {currentIndex + 1} / 50
          </span>
          <span className="font-en rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            Score: {score}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <span
            className={`${isBn ? 'font-bn' : 'font-en'} rounded-full px-3 py-1 text-xs font-bold ${
              isBnToEn
                ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                : 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300'
            }`}
          >
            {isBnToEn
              ? isBn
                ? 'বাংলা অর্থ দেখে ইংলিশ শব্দ লিখো'
                : 'Type the English word for this Bangla meaning'
              : isBn
                ? 'ইংলিশ শব্দ দেখে বাংলা অর্থ লিখো'
                : 'Type any valid Bangla meaning for this word'}
          </span>

          {!isBnToEn && (
            <button
              type="button"
              onClick={() => speakEnglish(currentQuestion.prompt)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-300"
              title="Listen pronunciation"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Prompt */}
        <div className="my-6 text-center">
          <p
            className={`${
              isBnToEn ? 'font-bn text-2xl sm:text-3xl' : 'font-en text-3xl sm:text-4xl'
            } font-extrabold text-slate-900 dark:text-white`}
          >
            {currentQuestion.prompt}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              disabled={Boolean(feedback)}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                isBnToEn
                  ? 'Type or speak the English word...'
                  : isBn
                    ? 'লিখো বা মাইকে বাংলা অর্থ বলো...'
                    : 'Type or speak a Bangla meaning...'
              }
              className={`w-full rounded-xl border-2 px-4 py-3.5 text-base font-semibold transition-colors focus:outline-none ${
                feedback
                  ? feedback.isCorrect
                    ? 'border-emerald-500 bg-emerald-50/50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : 'border-rose-500 bg-rose-50/50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                  : 'border-slate-200 bg-slate-50 text-slate-900 focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-400'
              } ${isBnToEn ? 'font-en' : 'font-bn'}`}
            />
            <VoiceMicButton
              expectedLang={isBnToEn ? 'en' : 'bn'}
              uiLang={lang}
              disabled={Boolean(feedback)}
              onTranscript={(spoken) => setInputValue(spoken)}
            />
          </div>

          {/* Instant Feedback */}
          {feedback && (
            <div
              className={`flex items-start gap-3 rounded-xl p-4 ${
                feedback.isCorrect
                  ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : 'bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-200'
              }`}
            >
              {feedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              <div className="text-sm">
                <p className={`${isBn ? 'font-bn' : 'font-en'} font-bold`}>
                  {feedback.isCorrect
                    ? isBn
                      ? 'দারুণ! সঠিক উত্তর হয়েছে।'
                      : 'Awesome! That is correct.'
                    : isBn
                      ? 'ভুল হয়েছে!'
                      : 'Not quite right!'}
                </p>
                {!feedback.isCorrect && (
                  <p className={`${isBn ? 'font-bn' : 'font-en'} mt-1`}>
                    {isBn ? 'সঠিক উত্তর:' : 'Correct answer:'}{' '}
                    <span className="font-en font-bold underline decoration-rose-400 underline-offset-2">
                      {feedback.correctAnswer}
                    </span>
                  </p>
                )}
              </div>
            </div>
          )}

          <button
            type="submit"
            className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow-md hover:bg-indigo-700`}
          >
            {feedback ? (
              <>
                <span>
                  {currentIndex + 1 >= questions.length
                    ? isBn
                      ? 'ফলাফল দেখুন'
                      : 'View Results'
                    : isBn
                      ? 'পরবর্তী প্রশ্ন'
                      : 'Next Question'}
                </span>
                <ArrowRight className="h-5 w-5" />
              </>
            ) : (
              <span>{isBn ? 'উত্তর যাচাই করুন' : 'Check Answer'}</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
