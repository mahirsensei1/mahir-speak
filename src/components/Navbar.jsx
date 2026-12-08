import { BookOpen, Map, Moon, Sun, LogOut, Sparkles, ExternalLink, Heart } from 'lucide-react';
import { BRAND_NAME, BRAND_NAME_BN, PORTFOLIO_URL, FACEBOOK_URL } from '../config';
import { playClickPopSound } from '../utils/uiSounds';

export default function Navbar({
  activeView,
  onNavigate,
  theme,
  onToggleTheme,
  lang,
  onSetLang,
  user,
  onSignIn,
  onSignOut,
  onOpenSupport,
}) {
  const isBn = lang === 'bn';
  const isExternalPortfolio = PORTFOLIO_URL && PORTFOLIO_URL !== '#';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B1120]/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate('landing')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-600 text-white shadow-md shadow-indigo-500/20 transition-transform group-hover:scale-105">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="font-en block text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              Mahir<span className="text-indigo-600 dark:text-indigo-400"> Speak</span>
            </span>
            <span className="font-bn block text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {isBn ? `${BRAND_NAME_BN} • ২ বছরের রোডম্যাপ` : `${BRAND_NAME} • 2-Year Roadmap`}
            </span>
          </div>
        </button>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-1.5 md:flex">
          <button
            onClick={() => onNavigate('dashboard')}
            className={`${isBn ? 'font-bn' : 'font-en'} flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              activeView === 'dashboard' || activeView === 'study' || activeView === 'drill' || activeView === 'exam'
                ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            {isBn ? 'ড্যাশবোর্ড' : 'Dashboard'}
          </button>

          <button
            onClick={() => onNavigate('roadmap')}
            className={`${isBn ? 'font-bn' : 'font-en'} flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              activeView === 'roadmap'
                ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
            }`}
          >
            <Map className="h-4 w-4" />
            {isBn ? '২ বছরের রোডম্যাপ' : '2-Year Roadmap'}
          </button>

          <a
            href={PORTFOLIO_URL}
            target={isExternalPortfolio ? '_blank' : undefined}
            rel={isExternalPortfolio ? 'noopener noreferrer' : undefined}
            className="font-en flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-indigo-400"
          >
            <span>My Portfolio</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickPopSound()}
            title="Facebook"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1877F2]/10 text-[#1877F2] transition-colors hover:bg-[#1877F2] hover:text-white"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
            </svg>
          </a>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Support Button */}
          <button
            onClick={() => {
              playClickPopSound();
              onOpenSupport();
            }}
            className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-[#E2136E] shadow-xs shadow-rose-500/10 hover:bg-[#E2136E] hover:text-white dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-[#E2136E] dark:hover:text-white`}
          >
            <Heart className="h-3.5 w-3.5 fill-current" />
            <span>{isBn ? 'সাপোর্ট করুন' : 'Support'}</span>
          </button>

          {/* Clear Language Toggle (বাংলা | EN) */}
          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800"
          >
            <button
              onClick={() => onSetLang('bn')}
              className={`font-bn rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                isBn
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              বাংলা
            </button>
            <button
              onClick={() => onSetLang('en')}
              className={`font-en rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                !isBn
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Dark/Light Mode Toggle */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Google Sign-In / User Pill */}
          {user ? (
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-2.5 pr-1.5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                {user.displayName?.[0]?.toUpperCase() || 'U'}
              </div>
              <span className="font-en hidden max-w-[110px] truncate text-xs font-semibold text-slate-700 lg:inline dark:text-slate-200">
                {user.displayName}
              </span>
              <button
                onClick={onSignOut}
                title="Sign Out"
                className="rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-rose-500 dark:hover:bg-slate-700"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onSignIn}
              className="fluid-btn font-en hidden items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs hover:border-indigo-300 hover:bg-slate-50 sm:flex sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-500 dark:hover:bg-slate-700"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>Sign In with Google</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
