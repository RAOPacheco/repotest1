const firebaseConfig = {
  apiKey: "AIzaSyAtPCgXQoWlBjOxpTCYQCZXVQDVP7crXxo",
  authDomain: "repotest1-4ce90.firebaseapp.com",
  projectId: "repotest1-4ce90",
  storageBucket: "repotest1-4ce90.appspot.com",
  messagingSenderId: "328156635878",
  appId: "1:328156635878:web:1446ebc9e3ac92ea9f5127",
  measurementId: "G-TXNX0HYW8B"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

console.log("Firebase inicializado:", firebase.apps.length > 0);
