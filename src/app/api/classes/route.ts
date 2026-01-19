/**
 * Classes API Routes
 * POST /api/classes - Create new class
 * GET /api/classes - List teacher's classes
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Class from '@/models/Class';
import Course from '@/models/Course';
import { generateAccessCode, isValidAccessCode } from '@/lib/accessCode';

// POST /api/classes - Create new class
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    if (session.user.role !== 'teacher' && session.user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Only teachers can create classes' },
        { status: 403 }
      );
    }

    await connectDB();

    const body = await request.json();
    const { name, courseId, description, startDate, endDate } = body;

    // Validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { error: 'Class name is required' },
        { status: 400 }
      );
    }

    if (name.length > 200) {
      return NextResponse.json(
        { error: 'Class name cannot exceed 200 characters' },
        { status: 400 }
      );
    }

    if (!courseId) {
      return NextResponse.json(
        { error: 'Course ID is required' },
        { status: 400 }
      );
    }

    // Verify course exists and belongs to teacher
    const course = await Course.findById(courseId);
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    if (
      course.teacherId.toString() !== session.user.id &&
      session.user.role !== 'admin'
    ) {
      return NextResponse.json(
        { error: 'Not authorized to use this course' },
        { status: 403 }
      );
    }

    // Generate unique access code
    let accessCode = generateAccessCode();
    let attempts = 0;
    while (attempts < 10) {
      const existing = await Class.findOne({ accessCode });
      if (!existing) break;
      accessCode = generateAccessCode();
      attempts++;
    }

    if (attempts >= 10) {
      return NextResponse.json(
        { error: 'Failed to generate unique access code' },
        { status: 500 }
      );
    }

    // Create class
    const newClass = await Class.create({
      name: name.trim(),
      teacherId: session.user.id,
      courseId,
      accessCode,
      description: description?.trim(),
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
      students: [],
      unlockedLessons: [],
      isActive: true,
    });

    return NextResponse.json(newClass, { status: 201 });
  } catch (error: any) {
    console.error('Error creating class:', error);
    return NextResponse.json(
      { error: 'Failed to create class', details: error.message },
      { status: 500 }
    );
  }
}

// GET /api/classes - List teacher's classes
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    if (session.user.role !== 'teacher' && session.user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Only teachers can view classes' },
        { status: 403 }
      );
    }

    await connectDB();

    const classes = await Class.find({ teacherId: session.user.id })
      .populate('courseId', 'title description')
      .sort({ createdAt: -1 });

    return NextResponse.json(classes);
  } catch (error: any) {
    console.error('Error fetching classes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch classes', details: error.message },
      { status: 500 }
    );
  }
}
