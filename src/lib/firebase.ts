// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-9928651282-ef8ea",
  "appId": "1:822280243590:web:1cc30f03a27ee0723f0407",
  "apiKey": "AIzaSyA5yBDVvburdcN1zTcpBVC05Hpf7wlLgdY",
  "authDomain": "studio-9928651282-ef8ea.firebaseapp.com",
  "databaseURL": "https://studio-9928651282-ef8ea-default-rtdb.firebaseio.com",
  "measurementId": "",
  "messagingSenderId": "822280243590"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get a reference to the database service
const database = getDatabase(app);

// Get a reference to the Firestore service in the 'nam5' region
const firestore = getFirestore(app);

// Get a reference to the Auth service
const auth = getAuth(app);


export { app, database, firestore, auth };
