/**
 * Mock User Data
 * All user-related mock data in one place
 */

import type { User } from '@/contexts/auth';

export const mockUsers: User[] = [
  {
    id: 'user_001',
    email: 'admin@futeur.com',
    firstName: 'Admin',
    lastName: 'User',
    fullName: 'Admin User',
    imageUrl: undefined,
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'user_002',
    email: 'developer@futeur.com',
    firstName: 'Dev',
    lastName: 'User',
    fullName: 'Dev User',
    imageUrl: undefined,
    createdAt: '2024-02-20T14:30:00Z',
  },
];

export const mockCurrentUser: User = mockUsers[0];

