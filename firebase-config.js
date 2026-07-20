 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCU-IeM_PJSYCxxrXGSSTMVh1EdWPzkFGA",
  authDomain: "pizza-dbc-e00b6.firebaseapp.com",
  projectId: "pizza-dbc-e00b6",
  storageBucket: "pizza-dbc-e00b6.firebasestorage.app",
  messagingSenderId: "902060975060",
  appId: "1:902060975060:web:f9f94a686f31f38bd86c41"
};

const hasValidFirebaseConfig =
  firebaseConfig.apiKey &&
  firebaseConfig.appId &&
  !firebaseConfig.apiKey.startsWith("REPLACE_") &&
  !firebaseConfig.appId.startsWith("REPLACE_");

let db = null;

if (hasValidFirebaseConfig) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
} else {
  console.warn(
    "Firebase is not connected yet. Replace the placeholder values in firebase-config.js with your real Firebase Web config values."
  );
}

export { db };
export const firebaseReady = hasValidFirebaseConfig;