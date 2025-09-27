



import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch, doc } from 'firebase/firestore';
import { machines, regions, plants, alerts } from '../lib/data';
import { areaWorkcenters as mockWorkcenters } from '../lib/areas-data';
import { allWorkcenterData, mixerWorkcenterData } from '../lib/workcenter-data';
import { inventoryItems } from '../lib/inventory-data';
import type { Area, AreaWorkcenter } from '../lib/types';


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

const areas: Area[] = [
    { id: 'cookiedemo', name: 'CookieDemo' }
];

const workcenters: Omit<AreaWorkcenter, 'id' | 'areaId'>[] = mockWorkcenters;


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

  // Seed Areas
  const areasCol = collection(db, 'areas');
  areas.forEach(area => {
    const docRef = doc(areasCol, area.id);
    batch.set(docRef, area);
  });
  console.log('Areas prepared for batch.');

  // Seed Workcenters
  const workcentersCol = collection(db, 'workcenters');
  workcenters.forEach(workcenter => {
      const { workcenterCode, ...rest } = workcenter;
      const docRef = doc(workcentersCol, workcenter.workcenter.toLowerCase());
      const dataToSet = {
          ...rest,
          areaId: 'cookiedemo', // Hard-coded for this example
          workcenterCode,
          timeLoaded: new Date(workcenter.timeLoaded),
          calcCompleteTime: new Date(workcenter.calcCompleteTime)
      };
      batch.set(docRef, dataToSet);
  });
  console.log('Workcenters prepared for batch.');

  // Seed Workcenter Operations data
  const workcenterOpsCol = collection(db, 'workcenter_operations');
  Object.entries(allWorkcenterData).forEach(([id, data]) => {
      const docRef = doc(workcenterOpsCol, id);
      batch.set(docRef, data);
  });
   // Add default data for other workcenters from the mock list
  const otherWorkcenters = mockWorkcenters.filter(w => !allWorkcenterData[w.workcenter.toLowerCase()]);
  otherWorkcenters.forEach(wc => {
      const wcId = wc.workcenter.toLowerCase();
      const docRef = doc(workcenterOpsCol, wcId);
      // Use mixer data as a default template
      batch.set(docRef, mixerWorkcenterData);
  });
  console.log('Workcenter operations data prepared for batch.');

  // Seed Inventory Items
  const inventoryCol = collection(db, 'inventory');
  inventoryItems.forEach(item => {
    const docRef = doc(inventoryCol, item.id);
    batch.set(docRef, item);
  });
  console.log('Inventory items prepared for batch.');


  try {
    await batch.commit();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error("Error seeding database: ", error);
  } finally {
    // In a script, you might want to explicitly exit the process
    // For a simple script like this, it will exit automatically when done.
    // In a Node.js environment, you might use: process.exit(0);
  }
}

seedDatabase();
