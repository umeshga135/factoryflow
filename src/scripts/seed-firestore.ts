

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch, doc } from 'firebase/firestore';
import { machines, regions, plants, alerts } from '../lib/data';
import { areaWorkcenters as mockWorkcenters } from '../lib/areas-data';
import { allWorkcenterData, mixerWorkcenterData } from '../lib/workcenter-data';
import { inventoryItems } from '../lib/inventory-data';
import { itemMasterData } from '../lib/inventory-item-master-data';
import { materialTransactions } from '../lib/material-transactions-data';
import { bomData } from '../lib/bom-data';
import { accountsPayable, accountsReceivable } from '../lib/accounting-data';
import { employees } from '../lib/hr-data';
import { salesOrders } from '../lib/sales-data';
import type { Area, AreaWorkcenter, BomItem, InventoryItem } from '../lib/types';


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

const eleAct01Bom: BomItem = {
    id: 'ele-act-01',
    description: 'VERTICAL ACTUATOR, EA',
    children: [
        {
            id: '10-520201-labor',
            description: '10, 520201, WPL Assembly, Labor'
        },
        {
            id: 'ele-act-01a',
            description: 'VERTICAL ACTUATOR',
            quantity: 1.00000000,
            unit: 'EA',
            flags: 'U, M, I',
            children: [
                {
                    id: '10-520201-labor-2',
                    description: '10, 520201, WPL Assembly, Labor'
                },
                {
                    id: 'ele-act-01-blank',
                    description: 'VERTICAL ACTUATOR',
                    quantity: 1.00000000,
                    unit: 'EA',
                    flags: 'U, M, I',
                    children: [
                        {
                            id: 'ele-con-122',
                            description: '6 PIN MALE CONNECTOR W/STRAIN RELIEF',
                            quantity: 1.00000000,
                            unit: 'EA',
                            flags: 'U, M, I'
                        },
                        {
                            id: 'ele-dia-01',
                            description: 'ACTUATOR WIRING DIAGRAM',
                            quantity: 1.00000000,
                            unit: 'EA',
                            flags: 'U, M, I'
                        },
                    ]
                },
                {
                    id: 'ele-con-123',
                    description: '6 PIN FEMALE CONNECTOR W/STRAIN RELIEF',
                    quantity: 1.00000000,
                    unit: 'EA',
                    flags: 'U, M, I'
                },
            ]
        }
    ]
};


const eleCon122Bom: BomItem = {
    id: 'ele-con-122',
    description: '6 PIN MALE CONNECTOR W/STRAIN RELIEF',
    children: [
        {
            id: 'con-m-6p',
            description: 'CONNECTOR MALE 6-PIN',
            quantity: 1.0,
            unit: 'EA',
            flags: 'U, M, I',
        },
        {
            id: 'sr-6p',
            description: 'STRAIN RELIEF FOR 6-PIN',
            quantity: 1.0,
            unit: 'EA',
            flags: 'U, M, I',
        }
    ]
};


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
    const machineData = { ...machine };
    const docRef = doc(machinesCol, machine.id);
    batch.set(docRef, machineData);
  });
  console.log('Machines prepared for batch.');
  
  // Seed Alerts
  const alertsCol = collection(db, 'alerts');
  alerts.forEach(alert => {
    const alertData = { ...alert, timestamp: alert.timestamp };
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
          areaId: 'cookiedemo',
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
  const otherWorkcenters = mockWorkcenters.filter(w => !allWorkcenterData[w.workcenter.toLowerCase()]);
  otherWorkcenters.forEach(wc => {
      const wcId = wc.workcenter.toLowerCase();
      const docRef = doc(workcenterOpsCol, wcId);
      batch.set(docRef, mixerWorkcenterData);
  });
  console.log('Workcenter operations data prepared for batch.');

  // Seed Inventory Items and Item Master
  const inventoryCol = collection(db, 'inventory');
  // Add base inventory items
  inventoryItems.forEach(item => {
    const docRef = doc(inventoryCol, item.sku.toLowerCase());
    batch.set(docRef, item);
  });
  // Add the detailed item master record
  const itemMasterDocRef = doc(inventoryCol, itemMasterData.sku.toLowerCase());
  batch.set(itemMasterDocRef, itemMasterData);

  console.log('Inventory items and Item Master prepared for batch.');
  
  // Seed BOM
  const bomCol = collection(db, 'boms');
  const eleAct01BomDocRef = doc(bomCol, eleAct01Bom.id);
  batch.set(eleAct01BomDocRef, eleAct01Bom);

  const eleCon122BomDocRef = doc(bomCol, eleCon122Bom.id);
  batch.set(eleCon122BomDocRef, eleCon122Bom);
  console.log('BOMs prepared for batch.');

  // Seed Material Transactions
  const transactionsCol = collection(db, 'material_transactions');
  materialTransactions.forEach(transaction => {
      const docRef = doc(transactionsCol, transaction.id);
      batch.set(docRef, transaction);
  })
  console.log('Material Transactions prepared for batch.');

  // Seed Invoices (Payable and Receivable)
  const invoicesCol = collection(db, 'invoices');
  accountsPayable.forEach(invoice => {
    const docRef = doc(invoicesCol, invoice.id);
    batch.set(docRef, { ...invoice, type: 'payable' });
  });
  accountsReceivable.forEach(invoice => {
    const docRef = doc(invoicesCol, invoice.id);
    batch.set(docRef, { ...invoice, type: 'receivable' });
  });
  console.log('Invoices prepared for batch.');

  // Seed Employees
  const employeesCol = collection(db, 'employees');
  employees.forEach(employee => {
    const docRef = doc(employeesCol, employee.id);
    batch.set(docRef, employee);
  });
  console.log('Employees prepared for batch.');

  // Seed Sales Orders
  const salesOrdersCol = collection(db, 'sales_orders');
  salesOrders.forEach(order => {
    const docRef = doc(salesOrdersCol, order.id);
    batch.set(docRef, order);
  });
  console.log('Sales orders prepared for batch.');


  try {
    await batch.commit();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error("Error seeding database: ", error);
  }
}

seedDatabase();
