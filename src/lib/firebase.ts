import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyA37k2-rnc6sKIQmtPMWRahJRHTq6AY-hQ',
  authDomain: 'iwamad-chat-ece76.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-ece76-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-ece76',
  storageBucket: 'iwamad-chat-ece76.firebasestorage.app',
  messagingSenderId: '538346614526',
  appId: '1:538346614526:web:f7f68e0979334e8ab5bfaf',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });
