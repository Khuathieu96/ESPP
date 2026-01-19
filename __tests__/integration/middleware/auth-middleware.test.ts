/**
 * Integration tests for authentication middleware
 * Testing route protection and redirects
 */

import { NextRequest, NextResponse } from 'next/server';
import { middleware } from '@/middleware';
import { getServerSession } from 'next-auth/next';

// Mock next-auth
jest.mock('next-auth/next');
const mockGetServerSession = getServerSession as jest.MockedFunction<typeof getServerSession>;

describe('Authentication Middleware', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Public Routes', () => {
    it('should allow access to home page without auth', async () => {
      const request = new NextRequest('http://localhost:3000/');
      
      const response = await middleware(request);

      expect(response).toBeUndefined(); // NextResponse.next() returns undefined
    });

    it('should allow access to sign-in page without auth', async () => {
      const request = new NextRequest('http://localhost:3000/auth/signin');
      
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });

    it('should allow access to register page without auth', async () => {
      const request = new NextRequest('http://localhost:3000/auth/register');
      
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });

    it('should allow access to public API routes', async () => {
      const request = new NextRequest('http://localhost:3000/api/auth/signin');
      
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });

    it('should allow access to static files', async () => {
      const request = new NextRequest('http://localhost:3000/_next/static/file.js');
      
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });

    it('should allow access to favicon', async () => {
      const request = new NextRequest('http://localhost:3000/favicon.ico');
      
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });
  });

  describe('Protected Routes - Unauthenticated', () => {
    beforeEach(() => {
      mockGetServerSession.mockResolvedValue(null);
    });

    it('should redirect to sign-in when accessing dashboard without auth', async () => {
      const request = new NextRequest('http://localhost:3000/dashboard');
      
      const response = await middleware(request);

      expect(response).toBeDefined();
      expect(response?.status).toBe(307);
      expect(response?.headers.get('location')).toContain('/auth/signin');
      expect(response?.headers.get('location')).toContain('callbackUrl=%2Fdashboard');
    });

    it('should redirect to sign-in when accessing courses without auth', async () => {
      const request = new NextRequest('http://localhost:3000/courses');
      
      const response = await middleware(request);

      expect(response).toBeDefined();
      expect(response?.status).toBe(307);
      expect(response?.headers.get('location')).toContain('/auth/signin');
    });

    it('should redirect to sign-in when accessing teacher routes without auth', async () => {
      const request = new NextRequest('http://localhost:3000/teacher/courses');
      
      const response = await middleware(request);

      expect(response).toBeDefined();
      expect(response?.status).toBe(307);
    });

    it('should redirect to sign-in when accessing student routes without auth', async () => {
      const request = new NextRequest('http://localhost:3000/student/learning');
      
      const response = await middleware(request);

      expect(response).toBeDefined();
      expect(response?.status).toBe(307);
    });

    it('should preserve callback URL in redirect', async () => {
      const request = new NextRequest('http://localhost:3000/courses/123/lesson/456');
      
      const response = await middleware(request);

      expect(response?.headers.get('location')).toContain(
        'callbackUrl=%2Fcourses%2F123%2Flesson%2F456'
      );
    });
  });

  describe('Protected Routes - Authenticated', () => {
    it('should allow authenticated teacher to access teacher routes', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'teacher@test.com',
          name: 'Teacher User',
          role: 'teacher' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/teacher/courses');
      
      const response = await middleware(request);

      expect(response).toBeUndefined(); // Allowed to proceed
    });

    it('should allow authenticated student to access student routes', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'student@test.com',
          name: 'Student User',
          role: 'student' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/student/learning');
      
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });

    it('should allow authenticated users to access dashboard', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'user@test.com',
          name: 'User',
          role: 'student' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/dashboard');
      
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });

    it('should allow authenticated users to access courses', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'user@test.com',
          name: 'User',
          role: 'teacher' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/courses/123');
      
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });
  });

  describe('Role-Based Access Control', () => {
    it('should block student from accessing teacher routes', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'student@test.com',
          name: 'Student User',
          role: 'student' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/teacher/courses');
      
      const response = await middleware(request);

      expect(response).toBeDefined();
      expect(response?.status).toBe(403);
    });

    it('should block teacher from accessing student routes', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'teacher@test.com',
          name: 'Teacher User',
          role: 'teacher' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/student/learning');
      
      const response = await middleware(request);

      expect(response).toBeDefined();
      expect(response?.status).toBe(403);
    });

    it('should allow admin to access teacher routes', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'admin@test.com',
          name: 'Admin User',
          role: 'admin' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/teacher/courses');
      
      const response = await middleware(request);

      expect(response).toBeUndefined(); // Admin can access teacher routes
    });

    it('should allow admin to access student routes', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'admin@test.com',
          name: 'Admin User',
          role: 'admin' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/student/learning');
      
      const response = await middleware(request);

      expect(response).toBeUndefined(); // Admin can access student routes
    });

    it('should allow admin to access admin routes', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'admin@test.com',
          name: 'Admin User',
          role: 'admin' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/admin/users');
      
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });

    it('should block non-admin from accessing admin routes', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'teacher@test.com',
          name: 'Teacher User',
          role: 'teacher' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/admin/users');
      
      const response = await middleware(request);

      expect(response).toBeDefined();
      expect(response?.status).toBe(403);
    });
  });

  describe('Authenticated Redirects', () => {
    it('should redirect authenticated users from sign-in to dashboard', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'user@test.com',
          name: 'User',
          role: 'student' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/auth/signin');
      
      const response = await middleware(request);

      expect(response).toBeDefined();
      expect(response?.status).toBe(307);
      expect(response?.headers.get('location')).toContain('/dashboard');
    });

    it('should redirect authenticated users from register to dashboard', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          email: 'user@test.com',
          name: 'User',
          role: 'teacher' as const,
        },
        expires: new Date(Date.now() + 86400000).toISOString(),
      };

      mockGetServerSession.mockResolvedValue(mockSession);

      const request = new NextRequest('http://localhost:3000/auth/register');
      
      const response = await middleware(request);

      expect(response).toBeDefined();
      expect(response?.status).toBe(307);
      expect(response?.headers.get('location')).toContain('/dashboard');
    });
  });

  describe('Matcher Configuration', () => {
    it('should not run on API routes', async () => {
      const request = new NextRequest('http://localhost:3000/api/courses');
      
      // Middleware should not even be called for API routes based on config
      // This is configured in middleware config export
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });

    it('should not run on static files', async () => {
      const request = new NextRequest('http://localhost:3000/_next/image');
      
      const response = await middleware(request);

      expect(response).toBeUndefined();
    });
  });
});
