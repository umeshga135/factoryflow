
import { addDays, subDays } from 'date-fns';
import type { Invoice } from './types';

const now = new Date();

export const accountsPayable: Invoice[] = [
  {
    id: 'inv-p-001',
    partyName: 'Metal Inc.',
    issueDate: subDays(now, 15),
    dueDate: addDays(now, 15),
    amount: 1250.75,
    status: 'Pending',
  },
  {
    id: 'inv-p-002',
    partyName: 'Conductors Co.',
    issueDate: subDays(now, 45),
    dueDate: subDays(now, 15),
    amount: 875.00,
    status: 'Overdue',
  },
  {
    id: 'inv-p-003',
    partyName: 'Motion Parts',
    issueDate: subDays(now, 32),
    dueDate: addDays(now, -2),
    amount: 450.00,
    status: 'Paid',
  },
  {
    id: 'inv-p-004',
    partyName: 'Fasteners Direct',
    issueDate: subDays(now, 5),
    dueDate: addDays(now, 25),
    amount: 150.25,
    status: 'Pending',
  },
];

export const accountsReceivable: Invoice[] = [
    {
        id: 'inv-r-001',
        partyName: 'Client A Corp',
        issueDate: subDays(now, 20),
        dueDate: addDays(now, 10),
        amount: 5500.00,
        status: 'Pending',
    },
    {
        id: 'inv-r-002',
        partyName: 'Customer B LLC',
        issueDate: subDays(now, 50),
        dueDate: subDays(now, 20),
        amount: 12000.00,
        status: 'Overdue',
    },
    {
        id: 'inv-r-003',
        partyName: 'Client C Inc.',
        issueDate: subDays(now, 10),
        dueDate: addDays(now, 20),
        amount: 7500.50,
        status: 'Pending',
    },
    {
        id: 'inv-r-004',
        partyName: 'Customer D Solutions',
        issueDate: subDays(now, 60),
        dueDate: subDays(now, 30),
        amount: 3200.00,
        status: 'Paid',
    },
];
