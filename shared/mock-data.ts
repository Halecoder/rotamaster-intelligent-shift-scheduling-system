import { Staff, Round, SystemConfig } from './types';
export const MOCK_STAFF: Staff[] = [
  { id: 's1', name: 'Alice Johnson', email: 'alice@example.com' },
  { id: 's2', name: 'Bob Smith', email: 'bob@example.com' },
  { id: 's3', name: 'Charlie Davis', email: 'charlie@example.com' },
  { id: 's4', name: 'Diana Prince', email: 'diana@example.com' },
  { id: 's5', name: 'Ethan Hunt', email: 'ethan@example.com' },
  { id: 's6', name: 'Fiona Gallagher', email: 'fiona@example.com' },
  { id: 's7', name: 'George Miller', email: 'george@example.com' },
  { id: 's8', name: 'Hannah Abbott', email: 'hannah@example.com' },
];
export const MOCK_ROUNDS: Round[] = [
  {
    id: 'r1',
    name: 'Team Alpha Primary',
    monStaffIds: ['s1', 's2'],
    friStaffIds: ['s3', 's4'],
  },
  {
    id: 'r2',
    name: 'Team Beta Primary',
    monStaffIds: ['s5', 's6'],
    friStaffIds: ['s7', 's8'],
  },
];
export const MOCK_CONFIG: SystemConfig = {
  anchorDate: '2024-01-01T00:00:00.000Z', // A Monday
  rotationOrderIds: ['r1', 'r2'],
};