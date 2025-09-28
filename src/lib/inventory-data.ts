
import { subDays, subHours } from 'date-fns';
import type { InventoryItem } from './types';

const now = new Date();

export const inventoryItems: InventoryItem[] = [
  {
    id: 'ele-con-122',
    name: '6 PIN MALE CONNECTOR W/STRAIN RELIEF',
    sku: 'ELE-CON-122',
    category: 'Raw Material',
    quantity: 100,
    location: 'Warehouse C, Bin 42',
    unitCost: 3.25,
    supplier: 'Connectors Inc.',
    lastUpdated: subDays(now, 3),
    imageUrl: 'https://picsum.photos/seed/ele-con-122/600/400',
    description: '6-pin male connector with included strain relief hardware.',
    warehouse: 'MAIN',
    uom: 'EA',
    safetyStock: 10,
    createdBy: 'mhill',
    approvedBy: 'asmith',
    createdDate: subDays(now, 15),
    approvedDate: subDays(now, 14),
    materialCost: 3.25,
    laborCost: 0,
    outsideCost: 0,
    permanence: 'Permanent',
    manufacturer: 'Connectors Inc.',
    manufacturerPartNumber: 'CI-M6P-SR',
    leadTime: 10,
    quotationId: 'Q-9901',
    status: 'Obsolete',
  },
];
