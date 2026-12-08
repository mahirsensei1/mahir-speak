import { useState } from 'react';
import { X, Copy, Check, Heart, Send, Sparkles } from 'lucide-react';
import { submitSupportRecord } from '../firebase';
import { playClickPopSound } from '../utils/uiSounds';

const BKASH_DISPLAY = '01307-826986';
const BKASH_COPY_VALUE = '01307826986';

const AMOUNTS = [
  { value: '10', labelBn: '৳১০', labelEn: '৳10' },
  { value: '20', labelBn: '৳২০', labelEn: '৳20' },
  { value: '50', labelBn: '৳৫০', labelEn: '৳50' },
  { value: '100', labelBn: '৳১০০', labelEn: '৳100' },
];

export default function SupportModal({ isOpen, onClose, lang }) {
  const isBn = lang === 'bn';

  const [selectedAmount, setSelectedAmount] = useState('20');
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [trxId, setTrxId] = useState('');
  const [amountInput, setAmountInput] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleCopyNumber = async () => {
    playClickPopSound();
    try {
      await navigator.clipboard.writeText(BKASH_COPY_VALUE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSelectAmount = (val) => {
    playClickPopSound();
    setSelectedAmount(val);
    setAmountInput(val);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!trxId.trim() || !name.trim()) return;
    playClickPopSound();
    setSubmitting(true);
    await submitSupportRecord({
      name,
      trxId,
      amount: amountInput || selectedAmount,
      message,
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    playClickPopSound();
    setSubmitted(false);
    setName('');
    setTrxId('');
    setAmountInput('');
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={handleResetAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7 dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E2136E]/10 text-[#E2136E]">
            <Heart className="h-5 w-5 fill-[#E2136E]" />
          </div>
          <div>
            <h2 className={`${isBn ? 'font-bn' : 'font-en'} text-xl font-extrabold text-slate-900 dark:text-white`}>
              {isBn ? 'Mahir Speak-কে সাপোর্ট করুন' : 'Support Mahir Speak'}
            </h2>
            <p className={`${isBn ? 'font-bn' : 'font-en'} text-xs font-medium text-slate-500 dark:text-slate-400`}>
              {isBn ? 'আপনার ভালোবাসা ও দোয়াই আমাদের অনুপ্রেরণা' : 'Your love and prayers keep this platform free'}
            </p>
          </div>
        </div>

        {/* Heartfelt Message */}
        <div className="mb-5 rounded-2xl border border-rose-100 bg-rose-50/60 p-4 dark:border-rose-900/40 dark:bg-rose-950/20">
          <p className={`${isBn ? 'font-bn' : 'font-en'} text-sm leading-relaxed text-slate-700 dark:text-slate-200`}>
            {isBn
              ? 'Mahir Speak সবার জন্য একদম ফ্রি রাখা হয়েছে। অনেক পরিশ্রম ও ভালোবাসা নিয়ে এই প্ল্যাটফর্মটি তৈরি করেছি যাতে সবাই ভয় ছাড়াই সহজে ইংলিশ শিখতে পারে। আপনার যদি মনে হয় আমার এই কাজটি ভালো লাগছে এবং সাপোর্ট করতে চান, তবে সামান্য কিছু দিয়ে পাশে থাকতে পারেন। আর না পারলেও কোনো সমস্যা নেই—আমার জন্য শুধু দোয়া করবেন, সেটাই আমার সবচেয়ে বড় পাওয়া।'
              : 'Mahir Speak is kept 100% free for everyone. I built this platform with love and dedication so anyone can learn English without fear. If you enjoy this work and want to support it, any small contribution means a lot. Even if you cannot, please keep me in your prayers—that is my biggest reward.'}
          </p>
        </div>

        {/* Suggested Amount Pills */}
        <div className="mb-5">
          <p className={`${isBn ? 'font-bn' : 'font-en'} mb-2 text-xs font-bold text-slate-600 dark:text-slate-300`}>
            {isBn ? 'সাজেস্টেড অ্যামাউন্ট:' : 'Suggested Amount:'}
          </p>
          <div className="grid grid-cols-4 gap-2">
            {AMOUNTS.map((item) => {
              const active = selectedAmount === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => handleSelectAmount(item.value)}
                  className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} rounded-xl border py-2 text-sm font-extrabold transition-all ${
                    active
                      ? 'border-[#E2136E] bg-[#E2136E] text-white shadow-md shadow-[#E2136E]/25'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#E2136E]/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {isBn ? item.labelBn : item.labelEn}
                </button>
              );
            })}
          </div>
          <p className={`${isBn ? 'font-bn' : 'font-en'} mt-2 text-[11px] text-slate-500 dark:text-slate-400`}>
            {isBn
              ? 'এটি শুধু দেখানোর জন্য—আপনি চাইলে ১০ টাকা বা আপনার ইচ্ছামতো যেকোনো পরিমাণ পাঠাতে পারেন।'
              : 'Just for suggestion—you can send 10 BDT or any amount you wish.'}
          </p>
        </div>

        {/* bKash Personal Box */}
        <div className="mb-5 rounded-2xl border-2 border-[#E2136E]/30 bg-gradient-to-r from-[#E2136E]/8 via-pink-50/60 to-white p-4 dark:border-[#E2136E]/40 dark:from-[#E2136E]/15 dark:via-slate-800/80 dark:to-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-en inline-block rounded-md bg-[#E2136E] px-2 py-0.5 text-[11px] font-bold text-white">
                bKash Personal
              </span>
              <p className="font-en mt-1.5 text-xl font-extrabold tracking-wide text-slate-900 dark:text-white">
                {BKASH_DISPLAY}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyNumber}
              className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all ${
                copied
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-[#E2136E] hover:bg-[#c80f5f]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>{isBn ? 'কপি হয়েছে ✓' : 'Copied ✓'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{isBn ? 'কপি করুন (Copy)' : 'Copy Number'}</span>
                </>
              )}
            </button>
          </div>

          <p className={`${isBn ? 'font-bn' : 'font-en'} mt-2.5 text-xs leading-relaxed font-medium text-slate-700 dark:text-slate-300`}>
            {isBn
              ? 'নাম্বারটি কপি করে আপনার bKash অ্যাপ থেকে Send Money করুন এবং রেফারেন্সে আপনার নাম লিখে দিন।'
              : 'Copy this number, Send Money from your bKash app, and write your name in the Reference.'}
          </p>
        </div>

        {/* Transaction ID Submission Form */}
        {submitted ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center dark:border-emerald-900 dark:bg-emerald-950/40">
            <Sparkles className="mx-auto mb-2 h-8 w-8 text-emerald-600 dark:text-emerald-400" />
            <h3 className={`${isBn ? 'font-bn' : 'font-en'} text-base font-bold text-emerald-900 dark:text-emerald-200`}>
              {isBn ? 'অসংখ্য ধন্যবাদ! আপনার তথ্য জমা হয়েছে।' : 'Thank You So Much! Submitted Successfully.'}
            </h3>
            <p className={`${isBn ? 'font-bn' : 'font-en'} mt-1 text-xs text-emerald-700 dark:text-emerald-300`}>
              {isBn
                ? 'আপনার ভালোবাসা ও সাপোর্টের জন্য মাহির স্পিকের পক্ষ থেকে আন্তরিক কৃতজ্ঞতা।'
                : 'We truly appreciate your support for Mahir Speak.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <p className={`${isBn ? 'font-bn' : 'font-en'} text-xs font-bold text-slate-700 dark:text-slate-200`}>
              {isBn
                ? 'টাকা পাঠানোর পর চাইলে আপনার Transaction ID আমাদের কাছে সাবমিট করতে পারেন:'
                : 'After sending, you can optionally submit your Transaction ID below:'}
            </p>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isBn ? 'আপনার নাম *' : 'Your Name *'}
                className={`${isBn ? 'font-bn' : 'font-en'} w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:border-[#E2136E] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white`}
              />

              <input
                type="text"
                required
                value={trxId}
                onChange={(e) => setTrxId(e.target.value)}
                placeholder={isBn ? 'bKash Transaction ID (TrxID) *' : 'bKash Transaction ID (TrxID) *'}
                className="font-en w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:border-[#E2136E] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                placeholder={isBn ? 'কত টাকা (ঐচ্ছিক, যেমন: ৫০)' : 'Amount (optional, e.g. 50)'}
                className={`${isBn ? 'font-bn' : 'font-en'} w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:border-[#E2136E] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white`}
              />

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={isBn ? 'কোনো মন্তব্য বা দোয়া (ঐচ্ছিক)' : 'Any comment or wish (optional)'}
                className={`${isBn ? 'font-bn' : 'font-en'} w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:border-[#E2136E] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white`}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={`fluid-btn ${isBn ? 'font-bn' : 'font-en'} flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-[#E2136E] disabled:opacity-60 dark:bg-indigo-600 dark:hover:bg-[#E2136E]`}
            >
              <Send className="h-3.5 w-3.5" />
              <span>
                {submitting
                  ? isBn
                    ? 'সাবমিট হচ্ছে...'
                    : 'Submitting...'
                  : isBn
                    ? 'সাপোর্ট তথ্য সাবমিট করুন'
                    : 'Submit Support Details'}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
