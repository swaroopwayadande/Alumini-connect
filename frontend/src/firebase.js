import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "alumni-connect-af0d9.firebaseapp.com",
  databaseURL: "https://alumni-connect-af0d9-default-rtdb.firebaseio.com",
  projectId: "alumni-connect-af0d9",
  storageBucket: "alumni-connect-af0d9.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database and get a reference to the service
export const database = getDatabase(app);

export default app; 