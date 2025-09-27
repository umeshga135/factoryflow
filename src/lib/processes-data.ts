
import type { Process } from './types';
import { subDays } from 'date-fns';

const now = new Date();

export const processes: Omit<Process, 'id'>[] = [
  {
    name: 'Molding',
    description: 'Injecting molten material into a mold.',
    lastUpdated: subDays(now, 5),
  },
  {
    name: 'Final Assembly',
    description: 'Assembling all components into a finished product.',
    lastUpdated: subDays(now, 2),
  },
  {
    name: 'Painting',
    description: 'Applying a coat of paint to the product surface.',
    lastUpdated: subDays(now, 10),
  },
  {
    name: 'Quality Inspection',
    description: 'Performing final quality checks before packaging.',
    lastUpdated: subDays(now, 1),
  },
];
