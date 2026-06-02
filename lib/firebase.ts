import { initializeApp } from 'firebase/app';


import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';


// Initialize Firebase
const firebaseConfig = {
  apiKey: 'AIzaSyDOZLRkDiqHwqhjvM_3xCUoCZsgPj5b2S4',
  authDomain: 'jony-34a8c.firebaseapp.com',
  databaseURL: 'https://jony-34a8c.firebaseio.com',
  projectId: 'jony-34a8c',
  storageBucket: 'jony-34a8c.firebasestorage.app',
  messagingSenderId: '250302260055',
  appId: '1:250302260055:web:fc73b0d52f98053e7e9412',
  measurementId: 'G-G24RJQFZQS',
};

const app = initializeApp(firebaseConfig);
// For more information on how to access Firebase in your project,
// see the Firebase documentation: https://firebase.google.com/docs/web/setup#access-firebase

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
