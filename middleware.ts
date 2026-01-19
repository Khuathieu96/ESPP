/**
 * Next.js Middleware for authentication and authorization
 * Protects routes and enforces role-based access control
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Public routes that don't require authentication
  const publicRoutes = [
    '/',
    '/auth/signin',
    '/auth/register',
  ];

  // Check if route is public
  const isPublicRoute = publicRoutes.some(route => pathname === route);

  // Allow public routes and static files
  if (
    isPublicRoute ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api/auth') ||
    pathname.includes('/favicon.ico') ||
    pathname.includes('/public')
  ) {
    // If authenticated user tries to access auth pages, redirect to dashboard
    if (pathname.startsWith('/auth/')) {
      const token = await getToken({
        req: request,
        secret: process.env.NEXTAUTH_SECRET,
      });

      if (token) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }
    }

    return NextResponse.next();
  }

  // Get user token
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // Redirect to sign-in if not authenticated
  if (!token) {
    const signInUrl = new URL('/auth/signin', request.url);
    signInUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Role-based access control
  const userRole = token.role as string;

  // Admin routes - only admins can access
  if (pathname.startsWith('/admin')) {
    if (userRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden: Admin access required' },
        { status: 403 }
      );
    }
  }

  // Teacher routes - only teachers and admins can access
  if (pathname.startsWith('/teacher')) {
    if (userRole !== 'teacher' && userRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden: Teacher access required' },
        { status: 403 }
      );
    }
  }

  // Student routes - only students and admins can access
  if (pathname.startsWith('/student')) {
    if (userRole !== 'student' && userRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden: Student access required' },
        { status: 403 }
      );
    }
  }

  return NextResponse.next();
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes (handled by API)
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico (favicon)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
