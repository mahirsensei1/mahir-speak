import { useState } from 'react';
import { BookOpen, Map, Moon, Sun, LogOut, Sparkles, Heart, Home, User, LogIn, Pencil, Check, X } from 'lucide-react';
import { BRAND_NAME } from '../config';
import { playClickPopSound } from '../utils/uiSounds';

export default function Navbar({
  activeView,
  activeSection = 'hero',
  onNavigateSection,
  theme,
  onToggleTheme,
  lang,
  onSetLang,
  user,
  onSignIn,
  onSignOut,
  onUpdateDisplayName,
  onOpenSupport,
}) {
  const isBn = lang === 'bn';
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [savingName, setSavingName] = useState(false);

  const handleSaveTopName = async (e) => {
    e?.preventDefault?.();
    const trimmed = nameInput.trim();
    if (!trimmed || !onUpdateDisplayName) return;
    playClickPopSound();
    setSavingName(true);
    await onUpdateDisplayName(trimmed);
    setSavingName(false);
    setEditingName(false);
  };

  const navItems = [
    { id: 'hero', labelBn: 'হোম', labelEn: 'Home', icon: Home },
    { id: 'dashboard', labelBn: 'ড্যাশবোর্ড', labelEn: 'Dashboard', icon: BookOpen },
    { id: 'roadmap', labelBn: '২ বছরের রোডম্যাপ', labelEn: 'Roadmap', icon: Map },
    { id: 'about', labelBn: 'ক্রিয়েটর', labelEn: 'Creator', icon: User },
  ];

  return (
    <div className="sticky top-3 z-40 px-3 sm:px-6">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-2 shadow-lg shadow-slate-900/5 backdrop-blur-md transition-all dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/30">
        {/* Left Brand Pill (pops up softly on hover) */}
        <button
          onClick={() => {
            playClickPopSound();
            onNavigateSection('hero');
          }}
          className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2.5 text-left transition-transform duration-200 ease-out hover:scale-105 focus:outline-none"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-teal-600 text-white shadow-md shadow-indigo-500/25 transition-transform duration-200 group-hover:rotate-6">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-en text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-white">
            Mahir<span className="text-indigo-600 dark:text-indigo-400"> Speak</span>
          </span>
        </button>

        {/* Center Inner Pill Navigation (active tab pops up to 1.5x cleanly) */}
        <nav className="hidden items-center gap-2 rounded-full bg-slate-100/90 px-2.5 py-1.5 lg:flex dark:bg-slate-800/80">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  playClickPopSound();
                  onNavigateSection(item.id);
                }}
                className={`${isBn ? 'font-bn' : 'font-en'} flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-300 ease-out ${
                  isActive
                    ? 'z-10 mx-4 scale-150 bg-white text-indigo-700 shadow-md ring-1 ring-indigo-200/80 dark:bg-slate-700 dark:text-indigo-200 dark:ring-indigo-500/40'
                    : 'scale-100 text-slate-600 hover:scale-110 hover:bg-white/80 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-700/80 dark:hover:text-indigo-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="whitespace-nowrap">{isBn ? item.labelBn : item.labelEn}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Support Pill */}
          <button
            onClick={() => {
              playClickPopSound();
              onOpenSupport();
            }}
            className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-[#E2136E] transition-all duration-200 hover:scale-105 hover:bg-[#E2136E] hover:text-white dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-[#E2136E] dark:hover:text-white`}
          >
            <Heart className="h-3.5 w-3.5 fill-current" />
            <span className="hidden sm:inline">{isBn ? 'সাপোর্ট করুন' : 'Support'}</span>
          </button>

          {/* Language Toggle (বাংলা | EN) */}
          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800"
          >
            <button
              onClick={() => {
                playClickPopSound();
                onSetLang('bn');
              }}
              className={`font-bn rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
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
              className={`font-en rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
                !isBn
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Dark/Light Mode Circle Button */}
          <button
            onClick={() => {
              playClickPopSound();
              onToggleTheme();
            }}
            aria-label="Toggle color theme"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-transform duration-200 hover:scale-105 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Google Sign-In / User Pill with Top Name Edit */}
          {user ? (
            <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white py-1 pl-1.5 pr-1 shadow-xs dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  playClickPopSound();
                  setNameInput(user.displayName || '');
                  setEditingName(true);
                }}
                title={isBn ? 'নাম পরিবর্তন করুন' : 'Edit your name'}
                className="flex items-center gap-1.5 rounded-full pr-1 text-left transition-colors hover:text-indigo-600"
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {user.displayName?.[0]?.toUpperCase() || 'U'}
                </div>
                <span className="font-en max-w-[68px] truncate text-xs font-semibold text-slate-700 sm:max-w-[110px] dark:text-slate-200">
                  {user.displayName}
                </span>
                <Pencil className="h-3 w-3 shrink-0 text-indigo-500" />
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickPopSound();
                  setEditingName(false);
                  onSignOut();
                }}
                title={isBn ? 'লগআউট' : 'Sign Out'}
                className="rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-rose-500 dark:hover:bg-slate-700"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                playClickPopSound();
                onSignIn();
              }}
              className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition-transform duration-200 hover:scale-105 hover:bg-indigo-700 sm:px-3.5 sm:text-xs`}
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{isBn ? 'লগইন' : 'Sign In'}</span>
            </button>
          )}
        </div>
      </header>

      {/* Mobile/Tablet Compact Pill Strip */}
      <nav className="mx-auto mt-2 flex max-w-md items-center justify-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-2.5 py-1.5 shadow-md backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-slate-900/90">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                playClickPopSound();
                onNavigateSection(item.id);
              }}
              className={`${isBn ? 'font-bn' : 'font-en'} flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all duration-300 ease-out ${
                isActive
                  ? 'z-10 mx-1.5 scale-125 bg-indigo-600 text-white shadow-sm'
                  : 'scale-100 text-slate-600 hover:text-indigo-600 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3 w-3 shrink-0" />
              <span className="whitespace-nowrap">{isBn ? item.labelBn : item.labelEn}</span>
            </button>
          );
        })}
      </nav>

      {/* Clean Centered Name Edit Modal (never overlaps mobile nav bar) */}
      {editingName && user && (
        <div
          onClick={() => setEditingName(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className={`${isBn ? 'font-bn' : 'font-en'} text-base font-extrabold text-slate-900 dark:text-white`}>
                {isBn ? 'আপনার নাম পরিবর্তন করুন' : 'Edit Your Display Name'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  playClickPopSound();
                  setEditingName(false);
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className={`${isBn ? 'font-bn' : 'font-en'} mb-3 text-xs text-slate-500 dark:text-slate-400`}>
              {isBn
                ? 'এই নামটি সবসময় সেভ থাকবে এবং সাপ্তাহিক র‍্যাংকিংয়ে দেখাবে।'
                : 'This name stays saved and appears on the Weekly Leaderboard.'}
            </p>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveTopName(e);
                if (e.key === 'Escape') setEditingName(false);
              }}
              placeholder={isBn ? 'আপনার সুন্দর নাম লিখুন...' : 'Enter your name...'}
              autoFocus
              className="font-en mb-4 w-full rounded-xl border border-indigo-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  playClickPopSound();
                  setEditingName(false);
                }}
                className={`${isBn ? 'font-bn' : 'font-en'} rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300`}
              >
                {isBn ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="button"
                disabled={savingName || !nameInput.trim()}
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleSaveTopName}
                className={`${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50`}
              >
                <Check className="h-4 w-4" />
                {savingName ? '...' : isBn ? 'সেভ করুন' : 'Save Name'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
