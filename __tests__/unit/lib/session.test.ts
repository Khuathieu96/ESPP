/**
 * Tests for server-side session utilities
 * Testing getCurrentUser and session management
 */

import { getCurrentUser, requireAuth, requireRole } from '@/lib/session';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

// Mock next-auth
jest.mock('next-auth/next');
const mockGetServerSession = getServerSession as jest.MockedFunction<typeof getServerSession>;

describe('Session Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCurrentUser', () => {
    it('should return user when session exists', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'test@test.com',
          name: 'Test User',
          role: 'teacher' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const result = await getCurrentUser();

      expect(result).toEqual(mockSession.user);
      expect(mockGetServerSession).toHaveBeenCalledWith(authOptions);
    });

    it('should return null when no session exists', async () => {
      mockGetServerSession.mockResolvedValue(null);

      const result = await getCurrentUser();

      expect(result).toBeNull();
      expect(mockGetServerSession).toHaveBeenCalledWith(authOptions);
    });

    it('should return null when session has no user', async () => {
      const mockSession = {
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession as any);

      const result = await getCurrentUser();

      expect(result).toBeNull();
    });

    it('should handle session fetch errors gracefully', async () => {
      mockGetServerSession.mockRejectedValue(new Error('Session fetch failed'));

      const result = await getCurrentUser();

      expect(result).toBeNull();
    });
  });

  describe('requireAuth', () => {
    it('should return user when authenticated', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'test@test.com',
          name: 'Test User',
          role: 'teacher' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const result = await requireAuth();

      expect(result).toEqual(mockSession.user);
    });

    it('should throw error when not authenticated', async () => {
      mockGetServerSession.mockResolvedValue(null);

      await expect(requireAuth()).rejects.toThrow('Unauthorized');
    });

    it('should throw error with custom message', async () => {
      mockGetServerSession.mockResolvedValue(null);

      await expect(requireAuth('Please log in to continue')).rejects.toThrow(
        'Please log in to continue'
      );
    });

    it('should handle session errors', async () => {
      mockGetServerSession.mockRejectedValue(new Error('Session error'));

      await expect(requireAuth()).rejects.toThrow('Unauthorized');
    });
  });

  describe('requireRole', () => {
    const mockUser = {
      id: 'user123',
      email: 'test@test.com',
      name: 'Test User',
      role: 'teacher' as const,
    };

    it('should return user when role matches', async () => {
      const mockSession = {
        user: mockUser,
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const result = await requireRole('teacher');

      expect(result).toEqual(mockUser);
    });

    it('should return user when role is in allowed array', async () => {
      const mockSession = {
        user: mockUser,
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const result = await requireRole(['teacher', 'admin']);

      expect(result).toEqual(mockUser);
    });

    it('should throw error when role does not match', async () => {
      const mockSession = {
        user: mockUser,
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      await expect(requireRole('admin')).rejects.toThrow('Forbidden');
    });

    it('should throw error when role not in allowed array', async () => {
      const mockSession = {
        user: { ...mockUser, role: 'student' as const },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      await expect(requireRole(['teacher', 'admin'])).rejects.toThrow('Forbidden');
    });

    it('should throw error when not authenticated', async () => {
      mockGetServerSession.mockResolvedValue(null);

      await expect(requireRole('teacher')).rejects.toThrow('Unauthorized');
    });

    it('should work with admin role', async () => {
      const mockSession = {
        user: { ...mockUser, role: 'admin' as const },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const result = await requireRole('admin');

      expect(result).toEqual({ ...mockUser, role: 'admin' });
    });

    it('should work with student role', async () => {
      const mockSession = {
        user: { ...mockUser, role: 'student' as const },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const result = await requireRole('student');

      expect(result).toEqual({ ...mockUser, role: 'student' });
    });

    it('should handle multiple role checks', async () => {
      const mockSession = {
        user: mockUser,
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const result1 = await requireRole(['teacher', 'student', 'admin']);
      expect(result1).toEqual(mockUser);

      const result2 = await requireRole(['admin', 'teacher']);
      expect(result2).toEqual(mockUser);
    });
  });
});
