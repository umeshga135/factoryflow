
import { subDays, subYears } from 'date-fns';
import type { Employee } from './types';

const now = new Date();

export const employees: Employee[] = [
  {
    id: 'emp-001',
    name: 'John Doe',
    role: 'Machinist',
    department: 'Production',
    status: 'Active',
    hireDate: subYears(now, 2),
    salary: 60000,
  },
  {
    id: 'emp-002',
    name: 'Jane Smith',
    role: 'Quality Inspector',
    department: 'Quality Assurance',
    status: 'Active',
    hireDate: subYears(now, 1),
    salary: 55000,
  },
  {
    id: 'emp-003',
    name: 'Mike Johnson',
    role: 'Maintenance Technician',
    department: 'Maintenance',
    status: 'On Leave',
    hireDate: subYears(now, 3),
    salary: 65000,
  },
  {
    id: 'emp-004',
    name: 'Emily Davis',
    role: 'HR Manager',
    department: 'Human Resources',
    status: 'Active',
    hireDate: subYears(now, 5),
    salary: 85000,
  },
    {
    id: 'emp-005',
    name: 'Robert Brown',
    role: 'Accountant',
    department: 'Finance',
    status: 'Terminated',
    hireDate: subYears(now, 4),
    salary: 70000,
  },
];
