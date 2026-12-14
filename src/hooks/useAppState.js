import { useState, useEffect, useCallback } from 'react';
import {
  signInWithGoogle,
  checkRedirectSignInResult,
  signOutUser,
  syncProgressToFirestore,
  loadUserProfileFromFirestore,
  updateCustomDisplayName,
  subscribeToAuthChanges,
  isFirebaseConfigured,
} from '../firebase';

const STORAGE_KEYS = {
  THEME: 'fp_theme',
  USER: 'fp_user',
  PROGRESS: 'fp_progress',
  LANG: 'ms_lang',
  CUSTOM_NAME_PREFIX: 'ms_custom_name_',
};

function getSavedCustomName(uid) {
  if (!uid) return null;
  try {
    return localStorage.getItem(`${STORAGE_KEYS.CUSTOM_NAME_PREFIX}${uid}`) || null;
  } catch {
    return null;
  }
}

function saveCustomNameLocally(uid, name) {
  if (!uid || !name) return;
  try {
    localStorage.setItem(`${STORAGE_KEYS.CUSTOM_NAME_PREFIX}${uid}`, name);
  } catch {
    // Ignore storage errors
  }
}

const COOLDOWN_MS = 24 * 60 * 60 * 1000;

const DEFAULT_PROGRESS = {
  completedDays: {},
  nextUnlockAt: {},
  weeklyExams: {},
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function useAppState() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  });

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG);
    return saved === 'en' ? 'en' : 'bn';
  });

  const [user, setUser] = useState(() => loadJson(STORAGE_KEYS.USER, null));
  const [progress, setProgress] = useState(() => ({
    ...DEFAULT_PROGRESS,
    ...loadJson(STORAGE_KEYS.PROGRESS, {}),
  }));
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
  }, [lang]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [user]);

  // Listen to real Firebase Auth state when configured
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    checkRedirectSignInResult();
    const unsubscribe = subscribeToAuthChanges((authUser) => {
      if (!authUser) {
        setUser(null);
        return;
      }

      // Immediately show user with saved local custom name (0ms delay)
      const localCustomName = getSavedCustomName(authUser.uid);
      const immediateUser = {
        ...authUser,
        displayName: localCustomName || authUser.displayName,
      };
      setUser(immediateUser);

      // Sync with Firestore in the background without blocking UI
      void (async () => {
        const profile = await loadUserProfileFromFirestore(authUser.uid);
        const resolvedName = profile?.displayName || localCustomName || authUser.displayName;
        if (resolvedName && resolvedName !== authUser.displayName) {
          saveCustomNameLocally(authUser.uid, resolvedName);
        }
        const mergedUser = { ...authUser, displayName: resolvedName };
        setUser(mergedUser);

        if (profile?.progress) {
          const mergedProgress = {
            ...DEFAULT_PROGRESS,
            ...progress,
            ...profile.progress,
          };
          setProgress(mergedProgress);
          await syncProgressToFirestore(authUser.uid, mergedProgress, mergedUser);
        } else {
          await syncProgressToFirestore(authUser.uid, progress, mergedUser);
        }
      })();
    });
    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    const hasActiveLock = Object.values(progress.nextUnlockAt || {}).some(
      (ts) => ts > Date.now()
    );
    if (!hasActiveLock) return;

    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, [progress.nextUnlockAt]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleGoogleSignIn = useCallback(async () => {
    const loggedInUser = await signInWithGoogle();
    if (!loggedInUser) return null;

    // Immediately set user with saved custom name so login finishes in 0ms
    const localCustomName = getSavedCustomName(loggedInUser.uid);
    const immediateUser = {
      ...loggedInUser,
      displayName: localCustomName || loggedInUser.displayName,
    };
    setUser(immediateUser);

    if (loggedInUser?.uid && isFirebaseConfigured) {
      // Background sync with Firestore (never blocks login modal for 2 minutes)
      void (async () => {
        const profile = await loadUserProfileFromFirestore(loggedInUser.uid);
        const resolvedName = profile?.displayName || localCustomName || loggedInUser.displayName;
        if (resolvedName && resolvedName !== loggedInUser.displayName) {
          saveCustomNameLocally(loggedInUser.uid, resolvedName);
        }
        const mergedUser = { ...loggedInUser, displayName: resolvedName };
        setUser(mergedUser);
        const mergedProgress = profile?.progress
          ? { ...DEFAULT_PROGRESS, ...progress, ...profile.progress }
          : progress;
        if (profile?.progress) {
          setProgress(mergedProgress);
        }
        await syncProgressToFirestore(loggedInUser.uid, mergedProgress, mergedUser);
      })();
    }
    return immediateUser;
  }, [progress]);

  const updateDisplayName = useCallback(
    async (newName) => {
      const trimmed = (newName || '').trim();
      if (!trimmed || !user) return false;
      saveCustomNameLocally(user.uid, trimmed);
      setUser((prev) => (prev ? { ...prev, displayName: trimmed } : prev));
      if (user.uid && isFirebaseConfigured) {
        void updateCustomDisplayName(user.uid, trimmed);
      }
      return true;
    },
    [user]
  );

  const handleSignOut = useCallback(async () => {
    await signOutUser();
    setUser(null);
  }, []);

  const dayKey = (weekNumber, dayNumber) => `w${weekNumber}-d${dayNumber}`;

  const isDayCompleted = useCallback(
    (weekNumber, dayNumber) => Boolean(progress.completedDays?.[dayKey(weekNumber, dayNumber)]),
    [progress.completedDays]
  );

  const getRemainingCooldownMs = useCallback(
    (weekNumber, dayNumber) => {
      const unlockTs = progress.nextUnlockAt?.[dayKey(weekNumber, dayNumber)];
      if (!unlockTs) return 0;
      return Math.max(0, unlockTs - now);
    },
    [progress.nextUnlockAt, now]
  );

  const isDayUnlocked = useCallback(
    (weekNumber, dayNumber) => {
      if (weekNumber < 1 || weekNumber > 104) return false;
      if (weekNumber === 1 && dayNumber === 1) return true;

      if (dayNumber === 1) {
        // Week W > 1 Day 1 unlocks once Week W-1 Day 6 is completed and its 24h lock passes
        const prevWeekCompleted = Boolean(
          progress.completedDays?.[dayKey(weekNumber - 1, 6)]
        );
        if (!prevWeekCompleted) return false;
        const unlockTs = progress.nextUnlockAt?.[dayKey(weekNumber, 1)];
        if (!unlockTs) return true;
        return now >= unlockTs;
      }

      const prevCompleted = Boolean(progress.completedDays?.[dayKey(weekNumber, dayNumber - 1)]);
      if (!prevCompleted) return false;
      const unlockTs = progress.nextUnlockAt?.[dayKey(weekNumber, dayNumber)];
      if (!unlockTs) return true;
      return now >= unlockTs;
    },
    [progress.completedDays, progress.nextUnlockAt, now]
  );

  const isWeeklyExamUnlocked = useCallback(
    (weekNumber) => {
      if (weekNumber < 1 || weekNumber > 104) return false;
      for (let d = 1; d <= 6; d++) {
        if (!progress.completedDays?.[dayKey(weekNumber, d)]) return false;
      }
      const unlockTs = progress.nextUnlockAt?.[dayKey(weekNumber, 7)];
      if (!unlockTs) return true;
      return now >= unlockTs;
    },
    [progress.completedDays, progress.nextUnlockAt, now]
  );

  const completeDay = useCallback(
    async (weekNumber, dayNumber, score, total = 50) => {
      if (score < 40) return false;
      const currentKey = dayKey(weekNumber, dayNumber);
      const nextKey = dayKey(weekNumber, dayNumber + 1);
      const completedAt = Date.now();

      setProgress((prev) => {
        const alreadyCompleted = Boolean(prev.completedDays?.[currentKey]);
        const nextUnlockMap = { ...prev.nextUnlockAt };
        if (!alreadyCompleted && dayNumber <= 6) {
          nextUnlockMap[nextKey] = completedAt + COOLDOWN_MS;
          if (dayNumber === 6 && weekNumber < 104) {
            nextUnlockMap[dayKey(weekNumber + 1, 1)] = completedAt + COOLDOWN_MS;
          }
        }

        const updated = {
          ...prev,
          completedDays: {
            ...prev.completedDays,
            [currentKey]: {
              score: Math.max(score, prev.completedDays?.[currentKey]?.score || 0),
              lastScore: score,
              total,
              completedAt,
            },
          },
          nextUnlockAt: nextUnlockMap,
        };

        if (user?.uid) {
          syncProgressToFirestore(user.uid, updated, user);
        }
        return updated;
      });
      setNow(Date.now());
      return true;
    },
    [user]
  );

  const completeWeeklyExam = useCallback(
    async (weekNumber, examResult) => {
      const wKey = `w${weekNumber}`;
      setProgress((prev) => {
        const updated = {
          ...prev,
          weeklyExams: {
            ...prev.weeklyExams,
            [wKey]: {
              ...examResult,
              submittedAt: Date.now(),
            },
          },
        };
        if (user?.uid) {
          syncProgressToFirestore(user.uid, updated, user);
        }
        return updated;
      });
    },
    [user]
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    localStorage.removeItem(STORAGE_KEYS.PROGRESS);
  }, []);

  return {
    theme,
    toggleTheme,
    lang,
    setLang,
    user,
    handleGoogleSignIn,
    handleSignOut,
    updateDisplayName,
    progress,
    isDayCompleted,
    isDayUnlocked,
    isWeeklyExamUnlocked,
    getRemainingCooldownMs,
    completeDay,
    completeWeeklyExam,
    resetProgress,
  };
}

export function formatCooldown(ms) {
  if (ms <= 0) return '00:00:00';
  const totalSeconds = Math.floor(ms / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}
