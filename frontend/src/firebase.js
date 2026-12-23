
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyCf9M5KmLs1fnjOkqR6xefeuMh2tUaJB6M",
    authDomain: "portfolio-admin-auth-8a41c.firebaseapp.com",
    projectId: "portfolio-admin-auth-8a41c",
    storageBucket: "portfolio-admin-auth-8a41c.firebasestorage.app",
    messagingSenderId: "979075152831",
    appId: "1:979075152831:web:35f68f6ed70bb646c63f0a",
    measurementId: "G-Y7J4Q0EC7D"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
