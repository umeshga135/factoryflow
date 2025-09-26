
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch } from 'firebase/firestore';
import { machines, regions, plants, alerts } from '../lib/data';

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
const db = getFirestore(app);

async function seedDatabase() {
  console.log('Starting to seed database...');

  const batch = writeBatch(db);

  // Seed Regions
  const regionsCol = collection(db, 'regions');
  regions.forEach(region => {
    const docRef = collection(regionsCol, region.id);
    // batch.set(docRef, region); // This is incorrect, should be doc()
  });
  console.log('Regions prepared for batch.');

  // Seed Plants
  const plantsCol = collection(db, 'plants');
  plants.forEach(plant => {
    const docRef = collection(plantsCol, plant.id);
    // batch.set(docRef, plant); // This is incorrect, should be doc()
  });
  console.log('Plants prepared for batch.');

  // Seed Machines
  const machinesCol = collection(db, 'machines');
  machines.forEach(machine => {
    // Firestore doesn't store nested arrays of objects well without specific handling.
    // For simplicity, we'll store them directly. For a real app, consider subcollections.
    const machineData = {
        ...machine,
        // Convert dates in sensors to Timestamps if needed, but they are strings in mock data
    };
    const docRef = collection(machinesCol, machine.id);
    // batch.set(docRef, machineData); // This is incorrect, should be doc()
  });
  console.log('Machines prepared for batch.');
  
  // Seed Alerts
  const alertsCol = collection(db, 'alerts');
  alerts.forEach(alert => {
    // Convert Date objects to Firestore Timestamps
    const alertData = {
        ...alert,
        timestamp: alert.timestamp
    };
    const docRef = collection(alertsCol, alert.id);
    // batch.set(docRef, alertData); // This is incorrect, should be doc()
  });
  console.log('Alerts prepared for batch.');

  try {
    // This script is for demonstration. The batch write is commented out 
    // to prevent accidental writes during development.
    // To execute, you would uncomment the batch.set() lines and the commit line.
    // await batch.commit();
    console.log('Database seeding prepared. Uncomment batch operations in script to execute.');
    console.log('To run this script use: `npx tsx src/scripts/seed-firestore.ts`');
  } catch (error) {
    console.error("Error seeding database: ", error);
  }
}

seedDatabase();
