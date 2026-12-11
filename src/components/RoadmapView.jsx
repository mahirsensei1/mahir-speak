import { useState } from 'react';
import { CheckCircle2, Lock, PlayCircle, Calendar, ArrowLeft } from 'lucide-react';
import { FULL_ROADMAP } from '../data/curriculum';

export default function RoadmapView({
  lang,
  onSelectWeek,
  onBack,
  completedDaysCount,
}) {
  const [selectedYear, setSelectedYear] = useState(1);
  const isBn = lang === 'bn';

  const filteredWeeks = FULL_ROADMAP.filter((w) => w.year === selectedYear);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <button
            onClick={onBack}
            className={`${isBn ? 'font-bn' : 'font-en'} mb-2 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400`}
          >
            <ArrowLeft className="h-4 w-4" />
            {isBn ? 'ফিরে যান' : 'Back to Dashboard'}
          </button>
          <h1 className={`${isBn ? 'font-bn' : 'font-en'} text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white`}>
            {isBn
              ? '২ বছরের কমপ্লিট ভোকাবুলারি রোডম্যাপ (১০৪ সপ্তাহ)'
              : '2-Year Complete Vocabulary Roadmap (104 Weeks)'}
          </h1>
          <p className={`${isBn ? 'font-bn' : 'font-en'} mt-1 text-sm text-slate-600 dark:text-slate-400`}>
            {isBn
              ? 'প্রতি সপ্তাহে ৬০টি করে প্র্যাকটিক্যাল শব্দ (দিন ১–৬) এবং ৭ম দিনে সাপ্তাহিক পরীক্ষা।'
              : '60 practical words per week (Days 1–6) followed by a Weekly Exam on Day 7.'}
          </p>
        </div>

        {/* Year Tabs */}
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <button
            onClick={() => setSelectedYear(1)}
            className={`${isBn ? 'font-bn' : 'font-en'} rounded-lg px-4 py-2 text-sm font-bold transition-all ${
              selectedYear === 1
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {isBn ? '১ম বছর (সপ্তাহ ১–৫২)' : 'Year 1 (Weeks 1–52)'}
          </button>
          <button
            onClick={() => setSelectedYear(2)}
            className={`${isBn ? 'font-bn' : 'font-en'} rounded-lg px-4 py-2 text-sm font-bold transition-all ${
              selectedYear === 2
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {isBn ? '২য় বছর (সপ্তাহ ৫৩–১০৪)' : 'Year 2 (Weeks 53–104)'}
          </button>
        </div>
      </div>

      {/* Year Overview Banner */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        {selectedYear === 1 ? (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="font-en inline-block rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                YEAR 1 • ~3,120 WORDS
              </span>
              <h2 className={`${isBn ? 'font-bn' : 'font-en'} mt-2 text-lg font-bold text-slate-900 dark:text-white`}>
                {isBn
                  ? 'দৈনন্দিন জীবনের স্পোকেন ফ্লুয়েন্সি (Daily Life Fluency)'
                  : 'Daily Life Spoken Fluency'}
              </h2>
              <p className={`${isBn ? 'font-bn' : 'font-en'} text-sm text-slate-600 dark:text-slate-400`}>
                {isBn
                  ? 'বেসিক স্কুল-কলেজের শব্দ নয়—বাস্তব কথাবার্তায় ব্যবহৃত ন্যাচারাল শব্দ, ফ্রেজাল ভার্ব ও এক্সপ্রেশন।'
                  : 'Natural conversational words, phrasal verbs, and expressions used in everyday real-life speech.'}
              </p>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="font-en text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                {completedDaysCount * 10} / 3,120
              </p>
              <p className={`${isBn ? 'font-bn' : 'font-en'} text-xs text-slate-500 dark:text-slate-400`}>
                {isBn ? 'শব্দ আয়ত্ত হয়েছে' : 'Words Mastered'}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="font-en inline-block rounded-md bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-300">
                YEAR 2 • ~3,120+ WORDS
              </span>
              <h2 className={`${isBn ? 'font-bn' : 'font-en'} mt-2 text-lg font-bold text-slate-900 dark:text-white`}>
                {isBn
                  ? 'অ্যাডভান্সড এক্সপ্রেশন, ইডিয়মস ও প্রফেশনাল কমিউনিকেশন'
                  : 'Advanced Expressions, Idioms & Professional Communication'}
              </h2>
              <p className={`${isBn ? 'font-bn' : 'font-en'} text-sm text-slate-600 dark:text-slate-400`}>
                {isBn
                  ? 'কর্মক্ষেত্র, প্রেজেন্টেশন, স্টোরিটেলিং এবং সাবলীল দীর্ঘ বাক্য বলার জন্য উচ্চতর ভোকাবুলারি।'
                  : 'Higher-level vocabulary for workplace meetings, presentations, storytelling, and fluent speaking.'}
              </p>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="font-en text-2xl font-extrabold text-teal-600 dark:text-teal-400">
                3,120 / 3,120
              </p>
              <p className={`${isBn ? 'font-bn' : 'font-en'} text-xs text-slate-500 dark:text-slate-400`}>
                {isBn ? 'সব ৫২টি সপ্তাহ তৈরি! (সপ্তাহ ৫৩–১০৪)' : 'All 52 Weeks Ready! (Weeks 53–104)'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 52 Weeks Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredWeeks.map((week) => {
          const isReady = week.isAvailable;
          return (
            <div
              key={week.weekNumber}
              className={`fluid-card flex flex-col justify-between rounded-2xl border p-5 ${
                isReady
                  ? 'border-indigo-200 bg-white shadow-sm dark:border-indigo-800/80 dark:bg-slate-900'
                  : 'border-slate-200/80 bg-slate-50/70 opacity-80 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`font-en inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
                      isReady
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Week {week.weekNumber} • Month {week.month}
                  </span>
                  {isReady ? (
                    <span className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400`}>
                      <CheckCircle2 className="h-4 w-4" />
                      {isBn ? 'চালু আছে' : 'Ready'}
                    </span>
                  ) : (
                    <span className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1 text-xs font-semibold text-slate-400 dark:text-slate-500`}>
                      <Lock className="h-3.5 w-3.5" />
                      {isBn ? 'লকড' : 'Locked'}
                    </span>
                  )}
                </div>

                <h3 className="font-en text-base font-bold text-slate-900 dark:text-white">
                  {week.titleEn}
                </h3>
                <p className="font-bn mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  {week.titleBn}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 dark:border-slate-800">
                <span className="font-en text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Words {week.wordRangeStart}–{week.wordRangeEnd}
                </span>

                {isReady ? (
                  <button
                    onClick={() => onSelectWeek(week.weekNumber)}
                    className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900`}
                  >
                    <PlayCircle className="h-4 w-4" />
                    {isBn ? `সপ্তাহ ${week.weekNumber} খুলুন` : `Open Week ${week.weekNumber}`}
                  </button>
                ) : (
                  <span className={`${isBn ? 'font-bn' : 'font-en'} text-xs text-slate-400 dark:text-slate-500`}>
                    {isBn ? 'আসন্ন মডিউল' : 'Upcoming'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
