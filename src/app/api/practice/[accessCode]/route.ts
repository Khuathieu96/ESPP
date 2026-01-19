/**
 * Practice Access API
 * GET /api/practice/[accessCode] - Access class by code (student view)
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Class from '@/models/Class';
import Course from '@/models/Course';
import { isValidAccessCode } from '@/lib/accessCode';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ accessCode: string }> }
) {
  try {
    const { accessCode } = await params;

    // Validate access code format
    if (!isValidAccessCode(accessCode)) {
      return NextResponse.json(
        { error: 'Invalid access code format' },
        { status: 400 }
      );
    }

    await connectDB();

    // Find class by access code
    const classDoc = await Class.findOne({
      accessCode: accessCode.toUpperCase(),
    }).populate('courseId');

    if (!classDoc) {
      return NextResponse.json(
        { error: 'Class not found with this access code' },
        { status: 404 }
      );
    }

    if (!classDoc.isActive) {
      return NextResponse.json(
        { error: 'This class is no longer active' },
        { status: 403 }
      );
    }

    // Get full course details with lessons
    const course = await Course.findById(classDoc.courseId);
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Filter lessons to only show unlocked ones
    const unlockedLessons = course.lessons.filter((lesson) =>
      classDoc.unlockedLessons.includes(lesson._id?.toString() || '')
    );

    // Try to get session (optional - students may not be logged in)
    const session = await getServerSession(authOptions);

    // Register student access if logged in
    if (session?.user?.id && session.user.role === 'student') {
      const existingStudent = classDoc.students.find(
        (s) => s.studentId.toString() === session.user.id
      );

      if (!existingStudent) {
        // Add student to class
        classDoc.students.push({
          studentId: session.user.id as any,
          studentName: session.user.name || 'Student',
          accessedAt: new Date(),
          lastActivityAt: new Date(),
          progress: {
            completedLessons: 0,
            totalExercises: 0,
            completedExercises: 0,
          },
        });
        await classDoc.save();
      } else {
        // Update last activity
        existingStudent.lastActivityAt = new Date();
        await classDoc.save();
      }
    }

    // Return class and course data with full lesson details including exercises
    return NextResponse.json({
      class: {
        id: classDoc._id,
        name: classDoc.name,
        description: classDoc.description,
        accessCode: classDoc.accessCode,
      },
      course: {
        id: course._id,
        title: course.title,
        description: course.description,
        lessons: unlockedLessons.map((lesson) => ({
          id: lesson._id,
          _id: lesson._id, // Include both for compatibility
          title: lesson.title,
          description: lesson.description,
          order: lesson.order,
          content: lesson.content,
          exercises: lesson.exercises || [], // Include full exercises for practice
          exerciseCount: lesson.exercises?.length || 0,
        })),
      },
      studentCount: classDoc.students.length,
    });
  } catch (error: any) {
    console.error('Error accessing class:', error);
    return NextResponse.json(
      { error: 'Failed to access class', details: error.message },
      { status: 500 }
    );
  }
}
