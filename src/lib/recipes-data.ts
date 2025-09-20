import type { Recipe } from './types';

export const recipes: Recipe[] = [
  {
    id: 'recipe-001',
    name: 'Standard Pump Assembly Recipe',
    assemblyName: 'P-100 Standard Water Pump',
    processSteps: [
      { id: 'ps-1', name: 'Housing Milling', duration: 15, cost: 2.50, machine: 'CNC Mill X5' },
      { id: 'ps-2', name: 'Impeller Casting', duration: 25, cost: 4.25, machine: 'Casting Unit 3' },
      { id: 'ps-3', name: 'Motor Winding', duration: 30, cost: 7.50, machine: 'Winding Machine B' },
      { id: 'ps-4', name: 'Shaft Lathing', duration: 10, cost: 1.75, machine: 'Lathe Z-10' },
      { id: 'ps-5', name: 'Sub-Assembly', duration: 20, cost: 3.00, machine: 'Robot Arm RA-007' },
      { id: 'ps-6', name: 'Final Assembly', duration: 15, cost: 2.25, machine: 'Assembly Line 1' },
      { id: 'ps-7', name: 'Quality Check', duration: 5, cost: 1.00, machine: 'Vision System V2' },
      { id: 'ps-8', name: 'Packaging', duration: 5, cost: 0.75, machine: 'Wrapper W-500' },
    ],
    rawMaterials: [
      { id: 'rm-1', name: 'Aluminum Ingot', cost: 12.50, supplier: 'Metal Inc.' },
      { id: 'rm-2', name: 'Copper Wire (spool)', cost: 8.75, supplier: 'Conductors Co.' },
      { id: 'rm-3', name: 'Steel Rod', cost: 3.20, supplier: 'Metal Inc.' },
      { id: 'rm-4', name: 'Bearing Set', cost: 4.50, supplier: 'Motion Parts' },
      { id: 'rm-5', name: 'Gasket & Seal Kit', cost: 2.15, supplier: 'Seals & Gaskets LLC' },
      { id: 'rm-6', name: 'Housing Screws (100)', cost: 1.50, supplier: 'Fasteners Direct' },
    ],
    qualityReport: {
      firstPassYield: 0.965,
      defectRate: 0.035,
      commonDefects: [
        { type: 'Casting porosity', percentage: 45 },
        { type: 'Incorrect winding', percentage: 30 },
        { type: 'Seal leakage', percentage: 15 },
        { type: 'Cosmetic scratch', percentage: 10 },
      ],
    },
    productsOut: 1500,
    finishProductPrice: 99.99,
  },
];
