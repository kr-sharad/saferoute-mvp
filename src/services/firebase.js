import { initializeApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  deleteDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = () =>
  Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.projectId &&
      firebaseConfig.apiKey !== 'your_api_key'
  );

let app = null;
let auth = null;
let db = null;

if (isFirebaseConfigured()) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export { auth, db };

// ——— Auth ———

export function subscribeAuth(callback) {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function signUp(email, password, name) {
  if (!auth) throw new Error('Firebase is not configured. Add your .env keys.');
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: name });
  await saveUserProfile(cred.user.uid, {
    uid: cred.user.uid,
    name,
    email,
    phone: '',
    createdAt: new Date().toISOString(),
  });
  return cred.user;
}

export async function signIn(email, password) {
  if (!auth) throw new Error('Firebase is not configured. Add your .env keys.');
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logOut() {
  if (!auth) return;
  await signOut(auth);
}

// ——— Users ———

export async function saveUserProfile(uid, data) {
  if (!db) return;
  await setDoc(doc(db, 'users', uid), data, { merge: true });
}

export async function getUserProfile(uid) {
  if (!db) return null;
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}

// ——— Incidents ———

export async function createIncident(userId, incident) {
  if (!db) {
    return { id: `local-${Date.now()}`, ...incident, userId };
  }
  const ref = await addDoc(collection(db, 'incidents'), {
    userId,
    location: incident.location,
    lat: incident.lat ?? null,
    lng: incident.lng ?? null,
    type: incident.type,
    description: incident.description,
    timestamp: incident.timestamp || new Date().toISOString(),
    verified: false,
    upvotes: 0,
    createdAt: serverTimestamp(),
  });
  return { id: ref.id, ...incident, userId };
}

export async function fetchRecentIncidents(max = 30) {
  if (!db) return [];
  try {
    const q = query(
      collection(db, 'incidents'),
      orderBy('timestamp', 'desc'),
      limit(max)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch {
    // Index may be missing on fresh projects — fetch without order
    const snap = await getDocs(collection(db, 'incidents'));
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, max);
  }
}

// ——— Contacts ———

export async function fetchContacts(userId) {
  if (!db || !userId) return [];
  const q = query(collection(db, 'contacts'), where('userId', '==', userId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function addContact(userId, contact) {
  if (!db) {
    return { id: `local-${Date.now()}`, userId, ...contact };
  }
  const ref = await addDoc(collection(db, 'contacts'), {
    userId,
    name: contact.name,
    phone: contact.phone,
    relationship: contact.relationship || '',
    isPrimary: Boolean(contact.isPrimary),
  });
  return { id: ref.id, userId, ...contact };
}

export async function updateContact(contactId, data) {
  if (!db) return;
  await updateDoc(doc(db, 'contacts', contactId), data);
}

export async function removeContact(contactId) {
  if (!db) return;
  await deleteDoc(doc(db, 'contacts', contactId));
}
