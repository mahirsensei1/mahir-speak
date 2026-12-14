import { useState } from 'react';
import { LogIn, ShieldCheck, X, Sparkles } from 'lucide-react';
import { playClickPopSound } from '../utils/uiSounds';

export default function SignInModal({ isOpen, onClose, onSignIn, lang, pendingLabel }) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const isBn = lang === 'bn';

  if (!isOpen) return null;

  const handleSignInClick = async () => {
    playClickPopSound();
    setLoading(true);
    setErrorMsg('');
    try {
      await onSignIn();
    } catch {
      setErrorMsg(
        isBn
          ? 'সাইন ইন করতে সমস্যা হয়েছে। অনুগ্রহ করে পপ-আপ চালু করুন বা সরাসরি Chrome/Safari ব্রাউজার দিয়ে খুলুন।'
          : 'Sign-in could not complete. Please allow pop-ups or open in Chrome/Safari.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <button
          type="button"
          onClick={() => {
            playClickPopSound();
            onClose();
          }}
          aria-label="Close"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-teal-500 text-white shadow-md">
          <Sparkles className="h-6 w-6" />
        </div>

        <h3 className={`${isBn ? 'font-bn' : 'font-en'} text-xl font-extrabold text-slate-900 dark:text-white`}>
          {isBn ? 'ক্লাস ও পরীক্ষা শুরু করতে সাইন ইন করুন' : 'Sign In to Start Your Class & Exam'}
        </h3>

        <p className={`${isBn ? 'font-bn' : 'font-en'} mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300`}>
          {isBn
            ? 'আপনার শেখা শব্দ, প্র্যাকটিস স্কোর এবং সাপ্তাহিক পরীক্ষার র‍্যাংকিং সেভ রাখতে অনুগ্রহ করে Google দিয়ে সাইন ইন করুন। একবার সাইন ইন করলেই ক্লাস শুরু হয়ে যাবে!'
            : 'Please sign in with Google to save your learned words, practice scores, and weekly exam ranking. Your class will open right after!'}
        </p>

        {pendingLabel && (
          <div className={`${isBn ? 'font-bn' : 'font-en'} mt-3 inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300`}>
            <ShieldCheck className="h-4 w-4" />
            <span>{pendingLabel}</span>
          </div>
        )}

        {errorMsg && (
          <p className={`${isBn ? 'font-bn' : 'font-en'} mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300`}>
            {errorMsg}
          </p>
        )}

        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            disabled={loading}
            onClick={handleSignInClick}
            className={`${isBn ? 'font-bn' : 'font-en'} flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700 disabled:opacity-60`}
          >
            <LogIn className="h-4 w-4" />
            <span>
              {loading
                ? isBn
                  ? 'সাইন ইন হচ্ছে...'
                  : 'Signing in...'
                : isBn
                  ? 'Google দিয়ে সাইন ইন করুন'
                  : 'Continue with Google'}
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className={`${isBn ? 'font-bn' : 'font-en'} w-full rounded-xl py-2 text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400`}
          >
            {isBn ? 'পরে করব' : 'Maybe Later'}
          </button>
        </div>
      </div>
    </div>
  );
}
