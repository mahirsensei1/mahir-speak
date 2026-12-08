import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Volume2,
  Sparkles,
} from 'lucide-react';
import { speakEnglish, speakBangla } from '../utils/speech';

export default function StudyMode({
  lang,
  dayData,
  onBack,
  onStartDrill,
}) {
  // 'all' | 'hide-bn' | 'hide-en'
  const [recallMode, setRecallMode] = useState('all');
  const [revealedIds, setRevealedIds] = useState({});
  const [speakingId, setSpeakingId] = useState(null);
  const isBn = lang === 'bn';

  const toggleRevealCard = (wordId) => {
    if (recallMode === 'all') return;
    setRevealedIds((prev) => ({
      ...prev,
      [wordId]: !prev[wordId],
    }));
  };

  const handleModeChange = (mode) => {
    setRecallMode(mode);
    setRevealedIds({});
  };

  const handleSpeak = (e, text, id, type = 'en') => {
    e.stopPropagation();
    const fn = type === 'bn' ? speakBangla : speakEnglish;
    fn(text, {
      onStart: () => setSpeakingId(id),
      onEnd: () => setSpeakingId(null),
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <button
            onClick={onBack}
            className={`${isBn ? 'font-bn' : 'font-en'} mb-2 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400`}
          >
            <ArrowLeft className="h-4 w-4" />
            {isBn ? 'ড্যাশবোর্ডে ফিরুন' : 'Back to Dashboard'}
          </button>
          <div className="flex items-center gap-2.5">
            <span className={`${isBn ? 'font-bn' : 'font-en'} rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white`}>
              {isBn ? `দিন ${dayData.dayNumber}` : `Day ${dayData.dayNumber}`}
            </span>
            <h1 className={`${isBn ? 'font-bn' : 'font-en'} text-2xl font-bold text-slate-900 dark:text-white`}>
              {isBn ? dayData.titleBn : dayData.titleEn}
            </h1>
          </div>
          <p className="font-en mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {isBn ? `${dayData.titleEn} • 10 Easy Words` : `${dayData.titleBn} • 10 Easy Words`}
          </p>
        </div>

        {/* Active Recall Hide/Show Controls */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <button
            onClick={() => handleModeChange('all')}
            className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              recallMode === 'all'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {isBn ? 'সব দেখুন (Show All)' : 'Show All'}
          </button>
          <button
            onClick={() => handleModeChange('hide-bn')}
            className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              recallMode === 'hide-bn'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <EyeOff className="h-3.5 w-3.5" />
            {isBn ? 'বাংলা হাইড করুন (Hide Bangla)' : 'Hide Bangla'}
          </button>
          <button
            onClick={() => handleModeChange('hide-en')}
            className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              recallMode === 'hide-en'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <EyeOff className="h-3.5 w-3.5" />
            {isBn ? 'ইংলিশ হাইড করুন (Hide English)' : 'Hide English'}
          </button>
        </div>
      </div>

      {recallMode !== 'all' && (
        <div className={`${isBn ? 'font-bn' : 'font-en'} mb-4 flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-2.5 text-xs font-semibold text-indigo-800 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300`}>
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>
            {isBn
              ? 'অ্যাক্টিভ রিকল মোড চালু আছে! উত্তর মনে করার চেষ্টা করুন, তারপর যেকোনো কার্ডে ক্লিক/ট্যাপ করে লুকানো অংশটি দেখুন।'
              : 'Active Recall mode is ON! Try to recall the hidden side, then tap any card to reveal it.'}
          </span>
        </div>
      )}

      {/* 10 Words List */}
      <div className="space-y-4">
        {dayData.words.map((word, index) => {
          const isCardRevealed = Boolean(revealedIds[word.id]);
          const blurEn = recallMode === 'hide-en' && !isCardRevealed;
          const blurBn = recallMode === 'hide-bn' && !isCardRevealed;

          return (
            <div
              key={word.id}
              onClick={() => toggleRevealCard(word.id)}
              className={`fluid-card group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 ${
                recallMode !== 'all'
                  ? 'cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-700'
                  : ''
              }`}
            >
              <div className="grid gap-4 md:grid-cols-12 md:items-center">
                {/* English Word + Bengali Pronunciation + Audio */}
                <div className="flex items-start gap-3 md:col-span-4">
                  <span className="font-en mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3
                        className={`font-en text-xl font-extrabold text-slate-900 dark:text-white ${
                          blurEn ? 'recall-mask' : 'recall-revealed'
                        }`}
                      >
                        {word.english}
                      </h3>
                      <button
                        type="button"
                        onClick={(e) => handleSpeak(e, word.english, word.id)}
                        title="Listen pronunciation"
                        className={`fluid-btn flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          speakingId === word.id
                            ? 'bg-indigo-600 text-white'
                            : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900'
                        }`}
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p
                      className={`font-bn mt-1 inline-block rounded-md bg-indigo-50/80 px-2 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 ${
                        blurEn ? 'recall-mask' : 'recall-revealed'
                      }`}
                    >
                      {isBn ? `উচ্চারণ: ${word.pronunciationBn}` : `Pronunciation: ${word.pronunciationBn}`}
                    </p>
                  </div>
                </div>

                {/* Bengali Meanings + Bangla Audio */}
                <div className="md:col-span-4">
                  <div className="mb-1 flex items-center gap-2">
                    <p className={`${isBn ? 'font-bn' : 'font-en'} text-[11px] font-semibold tracking-wide text-slate-400 uppercase`}>
                      {isBn ? 'বাংলা অর্থ' : 'Bangla Meaning'}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => handleSpeak(e, word.meanings.join(', '), `${word.id}-bn`, 'bn')}
                      title={isBn ? 'বাংলা অর্থ শুনুন' : 'Listen Bangla meaning'}
                      className={`rounded-md p-1 transition-colors ${
                        speakingId === `${word.id}-bn`
                          ? 'bg-teal-600 text-white'
                          : 'text-teal-600 hover:bg-teal-50 dark:text-teal-400 dark:hover:bg-teal-950'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div
                    className={`flex flex-wrap gap-1.5 ${
                      blurBn ? 'recall-mask' : 'recall-revealed'
                    }`}
                  >
                    {word.meanings.map((meaning, idx) => (
                      <span
                        key={idx}
                        className="font-bn rounded-lg border border-teal-200/80 bg-teal-50/70 px-2.5 py-1 text-sm font-semibold text-teal-800 dark:border-teal-900/70 dark:bg-teal-950/50 dark:text-teal-300"
                      >
                        {meaning}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Example Sentence (EN + BN Audio) */}
                <div className="rounded-xl bg-slate-50 p-3 md:col-span-4 dark:bg-slate-800/60">
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className={`font-en text-xs leading-relaxed font-semibold text-slate-800 dark:text-slate-200 ${
                        blurEn ? 'recall-mask' : 'recall-revealed'
                      }`}
                    >
                      “{word.exampleEn}”
                    </p>
                    <button
                      type="button"
                      onClick={(e) => handleSpeak(e, word.exampleEn, `${word.id}-ex`, 'en')}
                      title="Listen English sentence"
                      className={`shrink-0 rounded-md p-1 transition-colors ${
                        speakingId === `${word.id}-ex`
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-400 hover:bg-slate-200 hover:text-indigo-600 dark:hover:bg-slate-700'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-1.5 flex items-start justify-between gap-2">
                    <p
                      className={`font-bn text-xs leading-relaxed text-slate-600 dark:text-slate-400 ${
                        blurBn ? 'recall-mask' : 'recall-revealed'
                      }`}
                    >
                      {word.exampleBn}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => handleSpeak(e, word.exampleBn, `${word.id}-ex-bn`, 'bn')}
                      title={isBn ? 'বাংলা বাক্য শুনুন' : 'Listen Bangla sentence'}
                      className={`shrink-0 rounded-md p-1 transition-colors ${
                        speakingId === `${word.id}-ex-bn`
                          ? 'bg-teal-600 text-white'
                          : 'text-teal-600/80 hover:bg-teal-100 hover:text-teal-700 dark:text-teal-400 dark:hover:bg-slate-700'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA to Enter Drill Mode */}
      <div className="fluid-card mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6 sm:flex-row dark:border-indigo-900/60 dark:bg-indigo-950/40">
        <div>
          <h3 className={`${isBn ? 'font-bn' : 'font-en'} text-lg font-bold text-slate-900 dark:text-white`}>
            {isBn ? '১০টি শব্দ ভালোভাবে দেখে নিয়েছো?' : 'Ready to test these 10 words?'}
          </h3>
          <p className={`${isBn ? 'font-bn' : 'font-en'} text-sm text-slate-600 dark:text-slate-300`}>
            {isBn
              ? 'পরবর্তী দিন আনলক করতে ৫০টি প্রশ্নের টাইপিং প্র্যাকটিসে কমপক্ষে ৪০ স্কোর করতে হবে।'
              : 'Score at least 40 out of 50 in the typing drill to pass and unlock the next day.'}
          </p>
        </div>

        <button
          onClick={onStartDrill}
          className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-700`}
        >
          <span>{isBn ? 'প্র্যাকটিস শুরু করুন (৫০টি প্রশ্ন)' : 'Start Practice (50 Questions)'}</span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
