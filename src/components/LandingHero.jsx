import { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Layers,
  Sparkles,
  UserCheck,
  Mail,
  ZoomIn,
  X,
} from 'lucide-react';
import {
  BRAND_NAME,
  CREATOR_NAME,
  CREATOR_FOUNDER_TITLE,
  FACEBOOK_URL,
  CONTACT_EMAIL,
} from '../config';
import { playWhooshSound, playClickPopSound } from '../utils/uiSounds';

export default function LandingHero({
  lang,
  onStartLearning,
  onViewRoadmap,
  completedCount,
}) {
  const [imgSrc, setImgSrc] = useState('/hero.webp');
  const [imgError, setImgError] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const isBn = lang === 'bn';

  useEffect(() => {
    if (!photoModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPhotoModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photoModalOpen]);

  const handleImageError = () => {
    if (imgSrc === '/hero.webp') {
      setImgSrc('/hero.jpg');
    } else {
      setImgError(true);
    }
  };

  return (
    <section className="relative overflow-hidden py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/90 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-800/80 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span className={isBn ? 'font-bn' : 'font-en'}>
                {isBn
                  ? `${BRAND_NAME} • গ্রামার মুখস্থ নয়, সহজ শব্দে স্পোকেন ফ্লুয়েন্সি`
                  : `${BRAND_NAME} • Speak Naturally Without Memorizing Heavy Grammar`}
              </span>
            </div>

            <h1
              className={`${
                isBn ? 'font-bn' : 'font-en'
              } text-3xl leading-[1.22] font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[52px] dark:text-white`}
            >
              {isBn ? (
                <>
                  ইংলিশ নিয়ে আমাদের{' '}
                  <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-teal-300">
                    কেন এত ভয়?
                  </span>
                </>
              ) : (
                <>
                  Why Do We{' '}
                  <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-teal-300">
                    Fear Speaking English
                  </span>{' '}
                  So Much?
                </>
              )}
            </h1>

            <p
              className={`${
                isBn ? 'font-bn' : 'font-en'
              } max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300`}
            >
              {isBn ? (
                <>
                  ইংলিশে কথা বলার জন্য{' '}
                  <mark className="rounded-md bg-indigo-100/90 px-1.5 py-0.5 font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200">
                    ভারী গ্রামার রুলস মুখস্থ করার কোনো দরকার নেই।
                  </mark>{' '}
                  দৈনন্দিন কাজের সঠিক ভোকাবুলারি জানলে আর মনের ভাবটা শব্দ দিয়ে বুঝাতে পারলেই যথেষ্ট—
                  <span className="font-bold text-teal-700 underline decoration-teal-400/70 decoration-2 underline-offset-4 dark:text-teal-300">
                    কথা বলার ফ্লো নিজে থেকেই চলে আসবে।
                  </span>
                </>
              ) : (
                <>
                  You do{' '}
                  <mark className="rounded-md bg-indigo-100/90 px-1.5 py-0.5 font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200">
                    not need to memorize heavy grammar rules
                  </mark>{' '}
                  to speak English. Knowing the right everyday words and expressing your thoughts clearly is enough—
                  <span className="font-bold text-teal-700 underline decoration-teal-400/70 decoration-2 underline-offset-4 dark:text-teal-300">
                    fluency will flow naturally.
                  </span>
                </>
              )}
            </p>

            {/* Key Highlights Badges */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <span
                className={`fluid-card ${
                  isBn ? 'font-bn' : 'font-en'
                } inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-800/90 dark:text-slate-200`}
              >
                <Flame className="h-4 w-4 text-amber-500" />
                {isBn ? 'দিনে মাত্র ১০টি কাজের শব্দ' : 'Just 10 Practical Words a Day'}
              </span>
              <span
                className={`fluid-card ${
                  isBn ? 'font-bn' : 'font-en'
                } inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-800/90 dark:text-slate-200`}
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {isBn ? '৫০ প্রশ্নের টাইপিং প্র্যাকটিস' : '50-Question Typing Drill'}
              </span>
              <span
                className={`fluid-card ${
                  isBn ? 'font-bn' : 'font-en'
                } inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-800/90 dark:text-slate-200`}
              >
                <Layers className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                {isBn
                  ? '২ বছরের কমপ্লিট রোডম্যাপ (৬,২৪০+ শব্দ)'
                  : '2-Year Complete Roadmap (6,240+ Words)'}
              </span>
            </div>

            {/* Primary CTA + Secondary Roadmap Link */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <button
                onClick={() => {
                  playClickPopSound();
                  onStartLearning();
                }}
                className={`fluid-btn ${
                  isBn ? 'font-bn' : 'font-en'
                } group inline-flex items-center justify-center gap-2.5 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none dark:bg-indigo-500 dark:hover:bg-indigo-600`}
              >
                <span>
                  {isBn
                    ? 'আজকের ১০টি শব্দ শিখুন (শুরু করুন)'
                    : "Learn Today's 10 Words (Start)"}
                </span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => {
                  playClickPopSound();
                  onViewRoadmap();
                }}
                className={`fluid-btn ${
                  isBn ? 'font-bn' : 'font-en'
                } inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800`}
              >
                {isBn ? '২ বছরের রোডম্যাপ দেখুন' : 'View 2-Year Roadmap'}
              </button>
            </div>

            {completedCount > 0 && (
              <p
                className={`${
                  isBn ? 'font-bn' : 'font-en'
                } text-sm font-medium text-teal-700 dark:text-teal-400`}
              >
                {isBn
                  ? `আপনি ইতিমধ্যে ${completedCount * 10}টি প্র্যাকটিক্যাল শব্দ আয়ত্ত করেছেন!`
                  : `You have already mastered ${completedCount * 10} practical words!`}
              </p>
            )}
          </div>

          {/* Right Optimized Portrait Column with Smooth Zoom & Subtle Whoosh */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md">
              <div
                onMouseEnter={() => playWhooshSound()}
                className="group rounded-3xl border border-slate-200/90 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  {!imgError ? (
                    <button
                      type="button"
                      onClick={() => {
                        playClickPopSound();
                        setPhotoModalOpen(true);
                      }}
                      aria-label={isBn ? 'ছবি বড় করে দেখুন' : 'Enlarge portrait photo'}
                      className="group/img relative block w-full cursor-zoom-in focus:outline-none"
                    >
                      <img
                        src={imgSrc}
                        alt={`${CREATOR_NAME} — ${CREATOR_FOUNDER_TITLE}`}
                        onError={handleImageError}
                        className="aspect-[4/5] w-full rounded-2xl object-cover object-top transition-transform duration-[400ms] ease-out group-hover:scale-[1.08] active:scale-[1.05]"
                      />
                      <span className="font-en pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-slate-900/70 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                        <ZoomIn className="h-3.5 w-3.5" />
                        {isBn ? 'বড় করে দেখুন' : 'Click to Zoom'}
                      </span>
                    </button>
                  ) : (
                    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-teal-50 p-8 text-center dark:from-slate-800 dark:to-slate-900">
                      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                        <UserCheck className="h-10 w-10" />
                      </div>
                      <p className="font-en text-lg font-bold text-slate-800 dark:text-slate-100">
                        {CREATOR_NAME}
                      </p>
                      <p className="font-en mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {CREATOR_FOUNDER_TITLE}
                      </p>
                    </div>
                  )}
                </div>

                {/* Clean Founder Identity Badge */}
                <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50/90 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/80">
                  <div>
                    <p className="font-en text-base font-extrabold text-slate-900 dark:text-white">
                      {CREATOR_NAME}
                    </p>
                    <p className="font-en text-xs font-semibold italic text-indigo-600 dark:text-indigo-400">
                      {CREATOR_FOUNDER_TITLE}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <a
                      href={FACEBOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playClickPopSound()}
                      title="Facebook Profile"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1877F2] text-white shadow-xs transition-transform hover:scale-105"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
                      </svg>
                    </a>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      onClick={() => playClickPopSound()}
                      title={`Email: ${CONTACT_EMAIL}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-xs transition-transform hover:scale-105 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                    <span className="font-en hidden rounded-lg bg-gradient-to-r from-indigo-600 to-teal-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs sm:inline-block">
                      {BRAND_NAME}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Enlarged Portrait Modal on Click */}
      {photoModalOpen && !imgError && (
        <div
          onClick={() => setPhotoModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm transition-opacity"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-xl animate-[fadeIn_0.2s_ease-out] overflow-hidden rounded-3xl border border-slate-700/80 bg-white p-3 shadow-2xl dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => {
                playClickPopSound();
                setPhotoModalOpen(false);
              }}
              aria-label="Close photo"
              className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/75 text-white shadow-md backdrop-blur-sm transition-transform hover:scale-110 hover:bg-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={imgSrc}
              alt={`${CREATOR_NAME} — ${CREATOR_FOUNDER_TITLE}`}
              className="max-h-[78vh] w-full rounded-2xl object-contain"
            />
            <div className="mt-3 flex items-center justify-between px-2 pb-1">
              <div>
                <p className="font-en text-base font-extrabold text-slate-900 dark:text-white">
                  {CREATOR_NAME}
                </p>
                <p className="font-en text-xs font-semibold italic text-indigo-600 dark:text-indigo-400">
                  {CREATOR_FOUNDER_TITLE}
                </p>
              </div>
              <span className="font-en rounded-lg bg-gradient-to-r from-indigo-600 to-teal-600 px-3 py-1 text-xs font-bold text-white">
                {BRAND_NAME}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
