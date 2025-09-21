
import { subDays, subMonths } from 'date-fns';
import type { SalesOrder } from './types';

const now = new Date();

export const salesOrders: SalesOrder[] = [
  {
    id: 'so-001',
    customerName: 'Global Manufacturing Co.',
    orderDate: subDays(now, 5),
    status: 'Shipped',
    amount: 15000.00,
    items: 5,
  },
  {
    id: 'so-002',
    customerName: 'Innovate Industries',
    orderDate: subDays(now, 10),
    status: 'Pending',
    amount: 8500.50,
    items: 3,
  },
  {
    id: 'so-003',
    customerName: 'Precision Parts Ltd.',
    orderDate: subMonths(now, 1),
    status: 'Delivered',
    amount: 22000.00,
    items: 12,
  },
  {
    id: 'so-004',
    customerName: 'Rapid Solutions Inc.',
    orderDate: subDays(now, 2),
    status: 'Pending',
    amount: 500.75,
    items: 1,
  },
  {
    id: 'so-005',
    customerName: 'Global Manufacturing Co.',
    orderDate: subDays(now, 25),
    status: 'Cancelled',
    amount: 9500.00,
    items: 4,
  },
];
