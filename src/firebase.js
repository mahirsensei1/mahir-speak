import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  initializeFirestore,
  doc,
  getDoc,
  setDoc,
  addDoc,
  collection,
  getDocs,
  onSnapshot,
  query,
  orderBy,
  limit,
} from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyAo3FMtyDSB-vzHwjjBxn4wvCnz9OFYHKA',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'mahir-speak.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'mahir-speak',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'mahir-speak.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '462212964302',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:462212964302:web:6b1ac009e2df45e07c159f',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-M497WVC0TP',
};

export const isFirebaseConfigured =
  Boolean(firebaseConfig.apiKey) && firebaseConfig.apiKey !== 'YOUR_API_KEY';

let app = null;
let auth = null;
let db = null;
let googleProvider = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
  googleProvider = new GoogleAuthProvider();
}

export function subscribeToAuthChanges(callback) {
  if (!auth) return () => {};
  return onAuthStateChanged(auth, (firebaseUser) => {
    if (firebaseUser) {
      callback({
        uid: firebaseUser.uid,
        displayName: firebaseUser.displayName || 'Mahir Speak Learner',
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL,
        provider: 'google',
      });
    } else {
      callback(null);
    }
  });
}

export async function signInWithGoogle() {
  if (auth && googleProvider) {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const u = result.user;
      return {
        uid: u.uid,
        displayName: u.displayName || 'Mahir Speak Learner',
        email: u.email,
        photoURL: u.photoURL,
        provider: 'google',
      };
    } catch (err) {
      // On mobile in-app browsers or popup blockers, fall back to redirect
      if (
        err?.code === 'auth/popup-blocked' ||
        err?.code === 'auth/operation-not-supported-in-this-environment'
      ) {
        await signInWithRedirect(auth, googleProvider);
        return null;
      }
      throw err;
    }
  }

  return {
    uid: 'local-demo-user',
    displayName: 'Mahir Speak Learner',
    email: 'learner@mahirspeak.app',
    photoURL: null,
    provider: 'local-preview',
  };
}

export async function checkRedirectSignInResult() {
  if (!auth) return null;
  try {
    const result = await getRedirectResult(auth);
    if (!result?.user) return null;
    const u = result.user;
    return {
      uid: u.uid,
      displayName: u.displayName || 'Mahir Speak Learner',
      email: u.email,
      photoURL: u.photoURL,
      provider: 'google',
    };
  } catch {
    return null;
  }
}

export async function signOutUser() {
  if (auth) {
    await signOut(auth);
  }
  return true;
}

function withTimeout(promise, ms = 3500) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('FIRESTORE_TIMEOUT')), ms)),
  ]);
}

export async function loadUserProfileFromFirestore(uid) {
  if (!db || !uid || uid === 'local-demo-user') return null;
  try {
    const userRef = doc(db, 'users', uid);
    const snap = await withTimeout(getDoc(userRef), 3500);
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      displayName: data?.displayName || null,
      progress: data?.progress || null,
    };
  } catch {
    return null;
  }
}

export async function syncProgressToFirestore(uid, progressData, userProfile = {}) {
  if (!db || !uid || uid === 'local-demo-user') return { synced: false };

  const completedDaysCount = Object.keys(progressData.completedDays || {}).length;
  const wordsLearned = completedDaysCount * 10;
  const weeklyExamScore = Object.values(progressData.weeklyExams || {}).reduce(
    (max, ex) => Math.max(max, ex?.score || 0),
    0
  );

  try {
    const userRef = doc(db, 'users', uid);
    await withTimeout(
      setDoc(
        userRef,
        {
          uid,
          displayName: userProfile.displayName || 'Learner',
          wordsLearned,
          weeklyExamScore,
          progress: progressData,
          updatedAt: Date.now(),
        },
        { merge: true }
      ),
      4000
    );
    return { synced: true, uid, timestamp: Date.now() };
  } catch {
    return { synced: false };
  }
}

export async function updateCustomDisplayName(uid, newName) {
  const cleanName = (newName || '').trim();
  if (!db || !uid || uid === 'local-demo-user' || !cleanName) return false;
  try {
    const userRef = doc(db, 'users', uid);
    await withTimeout(
      setDoc(userRef, { displayName: cleanName, updatedAt: Date.now() }, { merge: true }),
      4000
    );
    return true;
  } catch {
    return false;
  }
}

export async function submitSupportRecord({ name, trxId, amount, message }) {
  const payload = {
    name: (name || '').trim(),
    trxId: (trxId || '').trim(),
    amount: amount ? String(amount).trim() : '',
    message: (message || '').trim(),
    createdAt: Date.now(),
  };

  if (!db) return { saved: false, localOnly: true };

  try {
    const docRef = await addDoc(collection(db, 'supports'), payload);
    return { saved: true, id: docRef.id };
  } catch {
    return { saved: false };
  }
}

const COMMUNITY_CACHE_KEY = 'ms_community_stats_cache';

export function getCachedCommunityStats() {
  try {
    const raw = localStorage.getItem(COMMUNITY_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.totalLearners === 'number' && Array.isArray(parsed?.leaderboard)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Real-time listener for Active Learners count and Weekly Leaderboard.
 * Uses localStorage cache for instant display on load, then syncs live with Firestore.
 */
export function subscribeCommunityStats(callback) {
  const cached = getCachedCommunityStats();
  if (cached) {
    callback({ ...cached, fromCache: true });
  }

  if (!db) {
    if (!cached) callback({ totalLearners: 0, leaderboard: [], fromCache: false });
    return () => {};
  }

  const usersCol = collection(db, 'users');
  return onSnapshot(
    usersCol,
    (snapshot) => {
      const allUsers = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          uid: data.uid || d.id,
          name: data.displayName || 'Learner',
          words: data.wordsLearned || 0,
          examScore: data.weeklyExamScore || 0,
        };
      });

      const totalLearners = snapshot.size;
      const leaderboard = allUsers
        .filter((u) => u.examScore > 0 || u.words > 0)
        .sort((a, b) => b.examScore - a.examScore || b.words - a.words)
        .slice(0, 10);

      const freshStats = { totalLearners, leaderboard };
      try {
        localStorage.setItem(COMMUNITY_CACHE_KEY, JSON.stringify(freshStats));
      } catch {
        // Ignore storage quota errors
      }
      callback({ ...freshStats, fromCache: false });
    },
    () => {
      if (!cached) {
        callback({ totalLearners: 0, leaderboard: [], fromCache: false });
      }
    }
  );
}

export async function fetchCommunityStats() {
  if (!db) return null;
  try {
    const usersCol = collection(db, 'users');
    const allSnap = await getDocs(usersCol);
    const totalLearners = allSnap.size;

    const lbQuery = query(usersCol, orderBy('weeklyExamScore', 'desc'), limit(10));
    const lbSnap = await getDocs(lbQuery);
    const leaderboard = lbSnap.docs
      .map((d) => {
        const data = d.data();
        return {
          uid: data.uid || d.id,
          name: data.displayName || 'Learner',
          words: data.wordsLearned || 0,
          examScore: data.weeklyExamScore || 0,
        };
      })
      .filter((u) => u.examScore > 0 || u.words > 0);

    return { totalLearners, leaderboard };
  } catch {
    return null;
  }
}
