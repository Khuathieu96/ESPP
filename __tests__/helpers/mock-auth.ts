/**
 * Mock NextAuth for testing authenticated routes
 */

import { Session } from 'next-auth';

export function mockNextAuth() {
  // Mock will be set up in individual test files
  jest.mock('next-auth', () => ({
    getServerSession: jest.fn(),
  }));
}

export function createMockAuthSession(
  userId: string,
  role: 'teacher' | 'student' | 'admin' = 'teacher',
  overrides: Partial<Session> = {}
): Session {
  return {
    user: {
      id: userId,
      email: `${role}@test.com`,
      name: `Test ${role}`,
      role,
    },
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    ...overrides,
  } as Session;
}
