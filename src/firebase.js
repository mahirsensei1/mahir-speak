import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  addDoc,
  collection,
  getDocs,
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
  db = getFirestore(app);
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
    const result = await signInWithPopup(auth, googleProvider);
    const u = result.user;
    return {
      uid: u.uid,
      displayName: u.displayName || 'Mahir Speak Learner',
      email: u.email,
      photoURL: u.photoURL,
      provider: 'google',
    };
  }

  // Fallback local preview user before firebaseConfig is added
  return {
    uid: 'local-demo-user',
    displayName: 'Mahir Speak Learner',
    email: 'learner@mahirspeak.app',
    photoURL: null,
    provider: 'local-preview',
  };
}

export async function signOutUser() {
  if (auth) {
    await signOut(auth);
  }
  return true;
}

export async function loadProgressFromFirestore(uid) {
  if (!db || !uid || uid === 'local-demo-user') return null;
  try {
    const userRef = doc(db, 'users', uid);
    const snap = await getDoc(userRef);
    return snap.exists() ? snap.data()?.progress || null : null;
  } catch {
    return null;
  }
}

export async function syncProgressToFirestore(uid, progressData, userProfile = {}) {
  if (!db || !uid || uid === 'local-demo-user') return { synced: false };

  const completedDaysCount = Object.keys(progressData.completedDays || {}).length;
  const wordsLearned = completedDaysCount * 10;
  const weeklyExamScore = progressData.weeklyExams?.w1?.score || 0;

  try {
    const userRef = doc(db, 'users', uid);
    await setDoc(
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
    );
    return { synced: true, uid, timestamp: Date.now() };
  } catch {
    return { synced: false };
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

export async function fetchCommunityStats() {
  if (!db) return null;
  try {
    const usersCol = collection(db, 'users');
    const allSnap = await getDocs(usersCol);
    const totalLearners = allSnap.size;

    const lbQuery = query(
      usersCol,
      orderBy('weeklyExamScore', 'desc'),
      limit(5)
    );
    const lbSnap = await getDocs(lbQuery);
    const leaderboard = lbSnap.docs.map((d) => {
      const data = d.data();
      return {
        uid: data.uid,
        name: data.displayName || 'Learner',
        words: data.wordsLearned || 0,
        examScore: data.weeklyExamScore || 0,
      };
    });

    return { totalLearners, leaderboard };
  } catch {
    return null;
  }
}
