
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch, doc } from 'firebase/firestore';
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
    const docRef = doc(regionsCol, region.id);
    batch.set(docRef, region);
  });
  console.log('Regions prepared for batch.');

  // Seed Plants
  const plantsCol = collection(db, 'plants');
  plants.forEach(plant => {
    const docRef = doc(plantsCol, plant.id);
    batch.set(docRef, plant);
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
    const docRef = doc(machinesCol, machine.id);
    batch.set(docRef, machineData);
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
    const docRef = doc(alertsCol, alert.id);
    batch.set(docRef, alertData);
  });
  console.log('Alerts prepared for batch.');

  try {
    await batch.commit();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error("Error seeding database: ", error);
  }
}

seedDatabase();
