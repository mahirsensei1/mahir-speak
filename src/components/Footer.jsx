import { RotateCcw, ExternalLink, Heart } from 'lucide-react';
import { BRAND_NAME, BRAND_NAME_BN, PORTFOLIO_URL } from '../config';
import { playClickPopSound } from '../utils/uiSounds';

export default function Footer({ lang, onResetProgress, onOpenSupport }) {
  const isBn = lang === 'bn';
  const isExternalPortfolio = PORTFOLIO_URL && PORTFOLIO_URL !== '#';

  return (
    <footer className="mt-8 border-t border-slate-200/80 bg-white/60 py-6 dark:border-slate-800/80 dark:bg-slate-950/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
        <p className={`${isBn ? 'font-bn' : 'font-en'} text-center sm:text-left`}>
          {isBn
            ? `${BRAND_NAME} (${BRAND_NAME_BN}) — প্রতিদিন মাত্র ১০টি সহজ শব্দ, ২ বছরে ৬,২৪০+ শব্দের স্পোকেন মাস্টারি।`
            : `${BRAND_NAME} — Just 10 easy words a day, 6,240+ words spoken fluency in 2 years.`}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              playClickPopSound();
              onOpenSupport();
            }}
            className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-[#E2136E] hover:bg-[#E2136E] hover:text-white dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300`}
          >
            <Heart className="h-3 w-3 fill-current" />
            <span>{isBn ? 'সাপোর্ট করুন' : 'Support'}</span>
          </button>

          <a
            href={PORTFOLIO_URL}
            target={isExternalPortfolio ? '_blank' : undefined}
            rel={isExternalPortfolio ? 'noopener noreferrer' : undefined}
            onClick={() => playClickPopSound()}
            className="fluid-btn font-en inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300"
          >
            <span>Visit Portfolio</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          <button
            onClick={() => {
              playClickPopSound();
              const msg = isBn
                ? 'সব প্রগ্রেস রিসেট করতে চান?'
                : 'Are you sure you want to reset all progress?';
              if (window.confirm(msg)) {
                onResetProgress();
              }
            }}
            className={`${
              isBn ? 'font-bn' : 'font-en'
            } inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:border-rose-300 hover:text-rose-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-rose-400`}
          >
            <RotateCcw className="h-3 w-3" />
            {isBn ? 'প্রগ্রেস রিসেট' : 'Reset'}
          </button>
        </div>
      </div>
    </footer>
  );
}
