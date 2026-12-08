import { ExternalLink, Sparkles } from 'lucide-react';
import {
  CREATOR_NAME,
  CREATOR_FULL_TITLE,
  PORTFOLIO_URL,
} from '../config';
import { playClickPopSound } from '../utils/uiSounds';

export default function AboutCreator({ lang }) {
  const isBn = lang === 'bn';
  const isExternalPortfolio = PORTFOLIO_URL && PORTFOLIO_URL !== '#';

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="fluid-card rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <span className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300`}>
              <Sparkles className="h-3.5 w-3.5" />
              {isBn ? 'ক্রিয়েটর পরিচিতি (About Creator)' : 'About Creator'}
            </span>
            <h2 className="font-en text-2xl font-extrabold text-slate-900 dark:text-white">
              {CREATOR_NAME}
            </h2>
            <p className="font-en text-sm font-semibold text-teal-700 dark:text-teal-400">
              {CREATOR_FULL_TITLE}
            </p>
            <p className={`${isBn ? 'font-bn' : 'font-en'} max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400`}>
              {isBn
                ? 'কঠিন গ্রামারের ভয় দূর করে সহজ, প্র্যাকটিক্যাল শব্দ আর নিয়মিত টাইপিং প্র্যাকটিসের মাধ্যমে সবার জন্য ইংরেজি বলা সহজ করে তোলাই এই প্ল্যাটফর্মের মূল লক্ষ্য।'
                : 'Built to remove the fear of English grammar and help anyone speak fluently through simple, practical daily vocabulary and active typing practice.'}
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={PORTFOLIO_URL}
              target={isExternalPortfolio ? '_blank' : undefined}
              rel={isExternalPortfolio ? 'noopener noreferrer' : undefined}
              onClick={() => playClickPopSound()}
              className="fluid-btn font-en inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              <span>Visit Portfolio</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
