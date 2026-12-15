// firebaseConfig.js — konfiguracja Firebase dla English Spelling Race.
//
// Wklej tu swoje klucze z Firebase Console:
// Firebase Console → Project settings → General → Your apps → Web app
// → SDK setup and configuration → firebaseConfig.
//
// Wersja na GitHub Pages (folder docs/) jest ZAWSZE produkcyjna:
// tylko tryb FIREBASE, bez przełącznika TEST i bez kont testowych
// (test / 1234 nie zadziała) — także przy pustych polach poniżej.
// Puste pola na GitHub = tylko mały napis na dole strony dla
// nauczyciela; po wklejeniu kluczy konta i zestawy działają
// w Firebase. Tryb TEST do klikania działa tylko w wersji lokalnej
// / Dashboardzie przy pustych polach.
//
// W projekcie Firebase włącz tylko:
//   1. Authentication (Email/Password + Anonymous),
//   2. Cloud Firestore,
//   3. Realtime Database,
// oraz wgraj reguły firestore.rules i database.rules.json
// z tego folderu (assets/).
window.ESR_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  databaseURL: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
