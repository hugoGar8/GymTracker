
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import { getAuth, onAuthStateChanged, signInAnonymously } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js';

  const firebaseConfig = {
    apiKey: "AIzaSyAPKd7fpNft8gSq-0gY7tUquF5deSDYRKA",
    authDomain: "gymtracker-4eee2.firebaseapp.com",
    projectId: "gymtracker-4eee2",
    storageBucket: "gymtracker-4eee2.firebasestorage.app",
    messagingSenderId: "299772792125",
    appId: "1:299772792125:web:6715c74ea5727576eac954"
  };

const isConfigured = firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('PEGA_AQUI');

window.gymCloud = {
  enabled: false,
  ready: false,
  uid: null,
  load: async () => null,
  save: async () => {}
};

if (isConfigured) {
  try {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);

    const getTrackerRef = uid => doc(db, 'users', uid, 'tracker', 'state');

    window.gymCloud.enabled = true;
    window.gymCloud.load = async () => {
      if (!window.gymCloud.uid) return null;
      const snap = await getDoc(getTrackerRef(window.gymCloud.uid));
      return snap.exists() ? (snap.data().data || {}) : null;
    };
    window.gymCloud.save = async data => {
      if (!window.gymCloud.uid) return;
      await setDoc(getTrackerRef(window.gymCloud.uid), {
        data,
        updatedAt: serverTimestamp()
      }, { merge: true });
    };

    onAuthStateChanged(auth, user => {
      if (!user) return;
      window.gymCloud.uid = user.uid;
      window.gymCloud.ready = true;
      window.dispatchEvent(new CustomEvent('gym-cloud-ready'));
    });

    await signInAnonymously(auth);
  } catch (error) {
    window.dispatchEvent(new CustomEvent('gym-cloud-error', { detail: error }));
  }
} else {
  window.dispatchEvent(new CustomEvent('gym-cloud-disabled'));
}
