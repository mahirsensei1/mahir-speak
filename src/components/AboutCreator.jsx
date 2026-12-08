import { ExternalLink, Sparkles, Mail } from 'lucide-react';
import {
  CREATOR_NAME,
  CREATOR_FULL_TITLE,
  PORTFOLIO_URL,
  FACEBOOK_URL,
  CONTACT_EMAIL,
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
            <p className="font-en pt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Email:{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickPopSound()}
              className="fluid-btn font-en inline-flex items-center gap-2 rounded-xl bg-[#1877F2] px-4 py-3 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-[#166fe5]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
              </svg>
              <span>Facebook</span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              onClick={() => playClickPopSound()}
              className="fluid-btn font-en inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
            </a>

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
