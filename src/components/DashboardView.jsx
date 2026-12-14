import { useState, useEffect } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Lock,
  Play,
  Sparkles,
  Trophy,
  Users,
  Medal,
  Pencil,
  Check,
  X,
  LogIn,
} from 'lucide-react';
import { getWeekData } from '../data/curriculum';
import { formatCooldown } from '../hooks/useAppState';
import { playClickPopSound } from '../utils/uiSounds';
import { subscribeCommunityStats, getCachedCommunityStats } from '../firebase';

export default function DashboardView({
  lang,
  onSetLang,
  user,
  onSignIn,
  onUpdateDisplayName,
  weekNumber = 1,
  onChangeWeek,
  progress,
  isDayCompleted,
  isDayUnlocked,
  isWeeklyExamUnlocked,
  getRemainingCooldownMs,
  onSelectDay,
  onSelectWeeklyExam,
  onViewRoadmap,
}) {
  const isBn = lang === 'bn';
  const weekData = getWeekData(weekNumber) || getWeekData(1);
  const completedDaysCount = weekData.days.filter((d) =>
    isDayCompleted(weekNumber, d.dayNumber)
  ).length;
  const totalCompletedDays = Object.keys(progress.completedDays || {}).length;
  const wordsLearned = totalCompletedDays * 10;
  const weeklyExamResult = progress.weeklyExams?.[`w${weekNumber}`];

  const examCooldownMs = getRemainingCooldownMs(weekNumber, 7);
  const examUnlocked = isWeeklyExamUnlocked(weekNumber);

  const [communityStats, setCommunityStats] = useState(() => {
    const cached = getCachedCommunityStats();
    return cached || { totalLearners: null, leaderboard: [] };
  });
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeCommunityStats((stats) => {
      setCommunityStats({
        totalLearners: stats.totalLearners,
        leaderboard: stats.leaderboard,
      });
    });
    return () => unsubscribe();
  }, []);

  const activeLearnersCount =
    communityStats.totalLearners === null
      ? user
        ? 1
        : null
      : user
        ? Math.max(1, communityStats.totalLearners)
        : communityStats.totalLearners;
  const leaderboard = communityStats.leaderboard.map((entry) => ({
    ...entry,
    isCurrentUser: Boolean(user?.uid && entry.uid === user.uid),
  }));

  const handleSaveName = async (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    playClickPopSound();
    await onUpdateDisplayName(nameInput.trim());
    setEditingName(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Top Minimal Dashboard Bar with Language Toggle */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          <span className={`${isBn ? 'font-bn' : 'font-en'} text-sm font-bold text-slate-800 dark:text-slate-100`}>
            {isBn ? `আমার শেখার ড্যাশবোর্ড • সপ্তাহ ${weekNumber}` : `My Learning Dashboard • Week ${weekNumber}`}
          </span>
          <select
            aria-label="Select Week"
            value={weekNumber}
            onChange={(e) => {
              playClickPopSound();
              onChangeWeek(Number(e.target.value));
            }}
            className="font-en rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-bold text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {Array.from({ length: 104 }, (_, i) => i + 1).map((w) => (
              <option key={w} value={w}>
                {isBn ? `সপ্তাহ ${w}` : `Week ${w}`}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Sign In Pill or Editable Display Name for Signed-In Users */}
          {!user ? (
            <button
              type="button"
              onClick={() => {
                playClickPopSound();
                onSignIn();
              }}
              className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition-transform hover:scale-105 hover:bg-indigo-700`}
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{isBn ? 'Google দিয়ে সাইন ইন' : 'Sign In with Google'}</span>
            </button>
          ) : (
            editingName ? (
              <form onSubmit={handleSaveName} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder={isBn ? 'তোমার নাম লেখো...' : 'Your display name...'}
                  autoFocus
                  className="font-en w-36 rounded-lg border border-indigo-400 bg-white px-2.5 py-1 text-xs font-semibold text-slate-900 focus:outline-none dark:bg-slate-800 dark:text-white"
                />
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleSaveName}
                  title="Save"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  <Check className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setEditingName(false)}
                  title="Cancel"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-200 text-slate-600 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playClickPopSound();
                  setNameInput(user.displayName || '');
                  setEditingName(true);
                }}
                className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200`}
              >
                <span className="font-en max-w-[130px] truncate">{user.displayName}</span>
                <Pencil className="h-3 w-3 text-indigo-500" />
                <span className="text-[10px] text-slate-400">
                  {isBn ? '(নাম বদলান)' : '(Edit)'}
                </span>
              </button>
            )
          )}

          <div className="flex items-center gap-2">
            <span className={`${isBn ? 'font-bn' : 'font-en'} text-xs font-semibold text-slate-500 dark:text-slate-400`}>
              {isBn ? 'ভাষা:' : 'Language:'}
            </span>
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              onClick={() => {
                playClickPopSound();
                onSetLang('bn');
              }}
              className={`font-bn rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                isBn
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              বাংলা
            </button>
            <button
              onClick={() => {
                playClickPopSound();
                onSetLang('en');
              }}
              className={`font-en rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                !isBn
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
          </div>
        </div>
      </div>

      {/* Simple Minimal Stats Row */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="fluid-card rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className={`${isBn ? 'font-bn' : 'font-en'} text-sm font-medium text-slate-500 dark:text-slate-400`}>
              {isBn ? 'মোট শেখা শব্দ (২ বছর)' : 'Total Words Learned'}
            </span>
            <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <p className="font-en mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            {wordsLearned} <span className="text-base font-semibold text-slate-400">/ 6,240</span>
          </p>
        </div>

        <div className="fluid-card rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className={`${isBn ? 'font-bn' : 'font-en'} text-sm font-medium text-slate-500 dark:text-slate-400`}>
              {isBn ? 'সম্পন্ন দিন' : 'Days Completed'}
            </span>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="font-en mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            {completedDaysCount} <span className="text-base font-semibold text-slate-400">/ 6</span>
          </p>
        </div>

        {/* Active Learners Card */}
        <div className="fluid-card rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className={`${isBn ? 'font-bn' : 'font-en'} text-sm font-medium text-slate-500 dark:text-slate-400`}>
              {isBn ? 'মোট লার্নার সংখ্যা' : 'Active Learners'}
            </span>
            <Users className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          </div>
          <p className="font-en mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            {activeLearnersCount === null ? (
              <span className="inline-block h-8 w-12 animate-pulse rounded-lg bg-slate-200 align-middle dark:bg-slate-700" />
            ) : (
              activeLearnersCount
            )}
          </p>
        </div>

        <button
          onClick={() => {
            playClickPopSound();
            onViewRoadmap();
          }}
          className="fluid-card flex flex-col justify-between rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-indigo-50 p-5 text-left shadow-xs hover:border-teal-300 dark:border-teal-900/60 dark:from-teal-950/40 dark:to-indigo-950/40"
        >
          <div className="flex items-center justify-between">
            <span className={`${isBn ? 'font-bn' : 'font-en'} text-sm font-semibold text-teal-800 dark:text-teal-300`}>
              {isBn ? '২ বছরের রোডম্যাপ' : '2-Year Roadmap'}
            </span>
            <Sparkles className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="mt-2">
            <p className="font-en text-2xl font-extrabold text-slate-900 dark:text-white">
              6,240+ <span className="text-xs font-semibold text-slate-500">Words</span>
            </p>
            <p className={`${isBn ? 'font-bn' : 'font-en'} text-xs font-semibold text-teal-700 dark:text-teal-400`}>
              {isBn ? 'সব সপ্তাহ দেখুন →' : 'View All Weeks →'}
            </p>
          </div>
        </button>
      </div>

      {/* Week Header */}
      <div className="mb-6">
        <span className="font-en inline-block rounded-md bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          WEEK {weekNumber} • YEAR {weekNumber <= 52 ? 1 : 2} (104 WEEKS READY)
        </span>
        <h1 className={`${isBn ? 'font-bn' : 'font-en'} mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white`}>
          {isBn ? weekData.titleBn : weekData.titleEn}
        </h1>
        <p className={`${isBn ? 'font-bn' : 'font-en'} mt-1 text-sm text-slate-600 dark:text-slate-400`}>
          {isBn
            ? weekData.descriptionBn
            : 'Just 10 easy words every day. Pass the 50-question practice to unlock the next day!'}
        </p>
      </div>

      {/* Days 1-6 Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {weekData.days.map((day) => {
          const completed = isDayCompleted(weekNumber, day.dayNumber);
          const unlocked = isDayUnlocked(weekNumber, day.dayNumber);
          const cooldownMs = getRemainingCooldownMs(weekNumber, day.dayNumber);
          const prevCompleted =
            day.dayNumber === 1
              ? weekNumber === 1 || isDayCompleted(weekNumber - 1, 6)
              : isDayCompleted(weekNumber, day.dayNumber - 1);
          const dayStats = progress.completedDays?.[`w${weekNumber}-d${day.dayNumber}`];

          return (
            <div
              key={day.dayNumber}
              className={`fluid-card relative flex flex-col justify-between rounded-2xl border p-5 ${
                completed
                  ? 'border-emerald-200 bg-white shadow-xs dark:border-emerald-900/60 dark:bg-slate-900'
                  : unlocked
                    ? 'border-indigo-300 bg-white shadow-md shadow-indigo-500/10 dark:border-indigo-700 dark:bg-slate-900'
                    : 'border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`${isBn ? 'font-bn' : 'font-en'} rounded-lg px-2.5 py-1 text-xs font-bold ${
                      completed
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                        : unlocked
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {isBn ? `দিন ${day.dayNumber} • ১০টি শব্দ` : `Day ${day.dayNumber} • 10 Words`}
                  </span>

                  {completed ? (
                    <span className="font-en inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      {dayStats?.score}/50
                    </span>
                  ) : unlocked ? (
                    <span className={`${isBn ? 'font-bn' : 'font-en'} text-xs font-bold text-indigo-600 dark:text-indigo-400`}>
                      {isBn ? 'খোলা আছে' : 'Open'}
                    </span>
                  ) : (
                    <Lock className="h-4 w-4 text-slate-400" />
                  )}
                </div>

                <h3 className={`${isBn ? 'font-bn' : 'font-en'} text-lg font-bold text-slate-900 dark:text-white`}>
                  {isBn ? day.titleBn : day.titleEn}
                </h3>

                {/* Preview first 3 words */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {day.words.slice(0, 3).map((w) => (
                    <span
                      key={w.id}
                      className="font-en rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {w.english}
                    </span>
                  ))}
                  <span className="font-en rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-400 dark:bg-slate-800">
                    +7 more
                  </span>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3 dark:border-slate-800">
                {unlocked ? (
                  <button
                    onClick={() => {
                      playClickPopSound();
                      onSelectDay(day.dayNumber);
                    }}
                    className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
                      completed
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600'
                    }`}
                  >
                    <Play className="h-4 w-4" />
                    {completed
                      ? isBn
                        ? 'আবার পড়ুন'
                        : 'Review Words'
                      : isBn
                        ? 'শেখা শুরু করুন'
                        : 'Start Learning'}
                  </button>
                ) : prevCompleted && cooldownMs > 0 ? (
                  <div className="rounded-xl bg-amber-50 px-3 py-2.5 text-center dark:bg-amber-950/40">
                    <div className={`${isBn ? 'font-bn' : 'font-en'} flex items-center justify-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300`}>
                      <Clock className="h-3.5 w-3.5" />
                      <span>{isBn ? 'পরবর্তী লেভেল আনলক হবে:' : 'Unlocks in:'}</span>
                    </div>
                    <p className="font-en mt-0.5 text-sm font-extrabold tracking-wider text-amber-900 dark:text-amber-200">
                      {formatCooldown(cooldownMs)} {isBn ? 'পর' : ''}
                    </p>
                  </div>
                ) : (
                  <div className={`${isBn ? 'font-bn' : 'font-en'} flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 py-2.5 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400`}>
                    <Lock className="h-3.5 w-3.5" />
                    {day.dayNumber === 1 && weekNumber > 1
                      ? isBn
                        ? `আগে সপ্তাহ ${weekNumber - 1}-এর দিন ৬ শেষ করো`
                        : `Finish Week ${weekNumber - 1} Day 6 first`
                      : isBn
                        ? `আগে দিন ${day.dayNumber - 1} শেষ করো`
                        : `Finish Day ${day.dayNumber - 1} first`}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Day 7 Timed Weekly Exam Card */}
      <div className="fluid-card mt-8 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-teal-50 p-6 shadow-sm dark:border-indigo-900/60 dark:from-indigo-950/40 dark:via-slate-900 dark:to-teal-950/40">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-2.5 py-1 text-xs font-bold text-white`}>
                <Award className="h-3.5 w-3.5" />
                {isBn ? 'দিন ৭ • সাপ্তাহিক পরীক্ষা (৩০ মিনিট)' : 'Day 7 • Weekly Exam (30 Min)'}
              </span>
              {weeklyExamResult && (
                <span className="font-en rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  Score: {weeklyExamResult.score}/{weeklyExamResult.total}
                </span>
              )}
            </div>
            <h2 className={`${isBn ? 'font-bn' : 'font-en'} text-xl font-bold text-slate-900 dark:text-white`}>
              {isBn ? 'সাপ্তাহিক পরীক্ষা — ২টি পার্ট (ভোকাবুলারি + সেন্টেন্স)' : 'Weekly Exam — 2 Timed Parts (Vocabulary + Sentences)'}
            </h2>
            <p className={`${isBn ? 'font-bn' : 'font-en'} max-w-2xl text-sm text-slate-600 dark:text-slate-300`}>
              {isBn
                ? 'পার্ট ১: ৩০টি শব্দ (১৫ মিনিট) এবং পার্ট ২: ১০টি বাক্য (১৫ মিনিট)। না পারলে যেকোনো প্রশ্ন স্কিপ করে পরের পার্টে যেতে পারবে।'
                : 'Part 1: 30 Vocabulary questions (15 min) & Part 2: 10 Sentence questions (15 min). Skip any question freely.'}
            </p>
          </div>

          <div className="shrink-0">
            {examUnlocked ? (
              <button
                onClick={() => {
                  playClickPopSound();
                  onSelectWeeklyExam();
                }}
                className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-teal-600/20 hover:bg-teal-700`}
              >
                <Trophy className="h-4 w-4" />
                {weeklyExamResult
                  ? isBn
                    ? 'রেজাল্ট দেখুন / আবার দিন'
                    : 'View Result / Retake'
                  : isBn
                    ? 'পরীক্ষা শুরু করুন'
                    : 'Start Weekly Exam'}
              </button>
            ) : completedDaysCount === 6 && examCooldownMs > 0 ? (
              <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-center dark:border-amber-800 dark:bg-amber-950/50">
                <p className={`${isBn ? 'font-bn' : 'font-en'} flex items-center justify-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300`}>
                  <Clock className="h-4 w-4" />
                  {isBn ? 'পরীক্ষা আনলক হবে:' : 'Unlocks in:'}
                </p>
                <p className="font-en mt-0.5 text-base font-extrabold text-amber-900 dark:text-amber-200">
                  {formatCooldown(examCooldownMs)} {isBn ? 'পর' : ''}
                </p>
              </div>
            ) : (
              <div className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-xs font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400`}>
                <Lock className="h-4 w-4" />
                {isBn ? 'দিন ১–৬ শেষ করলে আনলক হবে' : 'Complete Days 1–6 to Unlock'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Weekly Leaderboard Section */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Medal className="h-5 w-5 text-amber-500" />
            <h2 className={`${isBn ? 'font-bn' : 'font-en'} text-lg font-bold text-slate-900 dark:text-white`}>
              {isBn ? 'সাপ্তাহিক র‍্যাংকিং (Weekly Leaderboard)' : 'Weekly Leaderboard'}
            </h2>
          </div>
          <span className={`${isBn ? 'font-bn' : 'font-en'} rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400`}>
            {isBn ? 'সপ্তাহ ১ • সেরা লার্নার' : 'Week 1 • Top Learners'}
          </span>
        </div>

        <div className="space-y-2.5">
          {leaderboard.length === 0 ? (
            <div className="rounded-xl bg-slate-50 px-4 py-6 text-center dark:bg-slate-800/50">
              <p className={`${isBn ? 'font-bn' : 'font-en'} text-sm font-medium text-slate-500 dark:text-slate-400`}>
                {isBn
                  ? 'এখনো কোনো রিয়েল লার্নার পরীক্ষা দেয়নি। লগইন করে প্রথম শিখে লিডারবোর্ডে তোমার নাম তোলো!'
                  : 'No learners on the leaderboard yet. Sign in and start learning to appear here!'}
              </p>
            </div>
          ) : (
            leaderboard.map((entry, idx) => (
              <div
                key={entry.uid || `${entry.name}-${idx}`}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${
                  entry.isCurrentUser
                    ? 'border border-indigo-200 bg-indigo-50/70 dark:border-indigo-800 dark:bg-indigo-950/40'
                    : 'bg-slate-50 dark:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`font-en flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold ${
                      idx === 0
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300'
                        : idx === 1
                          ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                          : 'bg-white text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    #{idx + 1}
                  </span>
                  <span className="font-en font-bold text-slate-900 dark:text-white">
                    {entry.name}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <span className="font-en font-semibold text-slate-500 dark:text-slate-400">
                    {entry.words} words
                  </span>
                  <span className="font-en rounded-lg bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {entry.examScore}/40
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
