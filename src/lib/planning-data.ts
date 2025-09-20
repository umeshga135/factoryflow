import { addDays, subDays } from 'date-fns';
import type { ProductionOrder } from './types';

const now = new Date();

export const productionOrders: ProductionOrder[] = [
  {
    id: 'po-001',
    recipeId: 'recipe-001',
    recipeName: 'Standard Pump Assembly Recipe',
    assemblyName: 'P-100 Standard Water Pump',
    quantity: 150,
    dueDate: addDays(now, 5),
    status: 'Planned',
    creationDate: subDays(now, 2),
  },
  {
    id: 'po-002',
    recipeId: 'recipe-001',
    recipeName: 'Standard Pump Assembly Recipe',
    assemblyName: 'P-100 Standard Water Pump',
    quantity: 200,
    dueDate: addDays(now, 10),
    status: 'Planned',
    creationDate: subDays(now, 1),
  },
  {
    id: 'po-003',
    recipeId: 'recipe-001',
    recipeName: 'Standard Pump Assembly Recipe',
    assemblyName: 'P-100 Standard Water Pump',
    quantity: 100,
    dueDate: addDays(now, 1),
    status: 'In Progress',
    creationDate: subDays(now, 5),
  },
    {
    id: 'po-004',
    recipeId: 'recipe-001',
    recipeName: 'Standard Pump Assembly Recipe',
    assemblyName: 'P-100 Standard Water Pump',
    quantity: 300,
    dueDate: subDays(now, 1),
    status: 'Completed',
    creationDate: subDays(now, 8),
  },
   {
    id: 'po-005',
    recipeId: 'recipe-001',
    recipeName: 'Standard Pump Assembly Recipe',
    assemblyName: 'P-100 Standard Water Pump',
    quantity: 50,
    dueDate: addDays(now, 3),
    status: 'Cancelled',
    creationDate: subDays(now, 4),
  },
];
