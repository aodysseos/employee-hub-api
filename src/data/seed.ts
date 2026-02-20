import type { Employee } from '../types';

/**
 * Seed data — 5 sample employees pre-loaded into the in-memory store.
 * Used to give the API something to return before the learner adds their own.
 */
export const seedEmployees: Employee[] = [
  {
    id: 'a1b2c3d4-1111-4000-8000-000000000001',
    firstName: 'Jordan',
    lastName: 'Smith',
    email: 'jordan.smith@company.com',
    department: 'Engineering',
    role: 'Software Engineer',
    startDate: '2022-03-15',
    isActive: true,
  },
  {
    id: 'a1b2c3d4-2222-4000-8000-000000000002',
    firstName: 'Sam',
    lastName: 'Johnson',
    email: 'sam.johnson@company.com',
    department: 'Product',
    role: 'Product Manager',
    startDate: '2021-06-01',
    isActive: true,
  },
  {
    id: 'a1b2c3d4-3333-4000-8000-000000000003',
    firstName: 'Alex',
    lastName: 'Williams',
    email: 'alex.williams@company.com',
    department: 'Engineering',
    role: 'DevOps Engineer',
    startDate: '2023-01-10',
    isActive: true,
  },
  {
    id: 'a1b2c3d4-4444-4000-8000-000000000004',
    firstName: 'Casey',
    lastName: 'Brown',
    email: 'casey.brown@company.com',
    department: 'People',
    role: 'HR Specialist',
    startDate: '2020-09-22',
    isActive: true,
  },
  {
    id: 'a1b2c3d4-5555-4000-8000-000000000005',
    firstName: 'Riley',
    lastName: 'Davis',
    email: 'riley.davis@company.com',
    department: 'Marketing',
    role: 'Content Lead',
    startDate: '2022-11-08',
    isActive: false,
  },
];
