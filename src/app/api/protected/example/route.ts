/**
 * Example protected API route using session utilities
 * GET /api/protected/example
 */

import { NextResponse } from 'next/server';
import { getCurrentUser, requireAuth, requireRole } from '@/lib/session';

// Example 1: Optional authentication
export async function GET() {
  const user = await getCurrentUser();

  if (user) {
    return NextResponse.json({
      message: 'You are authenticated',
      user,
    });
  }

  return NextResponse.json({
    message: 'You are not authenticated (but that\'s okay)',
  });
}

// Example 2: Required authentication
export async function POST() {
  try {
    const user = await requireAuth();

    return NextResponse.json({
      message: 'You are authenticated',
      user,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 401 }
    );
  }
}

// Example 3: Role-based access (teacher only)
export async function PUT() {
  try {
    const user = await requireRole('teacher');

    return NextResponse.json({
      message: 'You are a teacher',
      user,
    });
  } catch (error: any) {
    if (error.message === 'Forbidden') {
      return NextResponse.json(
        { error: 'Teacher access required' },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { error: error.message },
      { status: 401 }
    );
  }
}

// Example 4: Multiple roles allowed
export async function PATCH() {
  try {
    const user = await requireRole(['teacher', 'admin']);

    return NextResponse.json({
      message: 'You are a teacher or admin',
      user,
    });
  } catch (error: any) {
    if (error.message === 'Forbidden') {
      return NextResponse.json(
        { error: 'Teacher or admin access required' },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { error: error.message },
      { status: 401 }
    );
  }
}
