import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Course from '@/models/Course';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { id } = await params;
    await connectDB();

    // Fetch course
    const course = await Course.findById(id);
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Check authorization
    const userRole = (session.user as any).role;
    const userId = (session.user as any).id;
    if (userRole !== 'admin' && course.teacherId.toString() !== userId) {
      return NextResponse.json(
        { error: 'Not authorized to reorder lessons in this course' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { lessonIds } = body;

    // Validation
    if (!Array.isArray(lessonIds)) {
      return NextResponse.json(
        { error: 'lessonIds must be an array' },
        { status: 400 }
      );
    }

    if (lessonIds.length !== course.lessons.length) {
      return NextResponse.json(
        { error: 'All lessons must be included in reorder' },
        { status: 400 }
      );
    }

    // Create a map of lesson IDs to lessons
    const lessonMap = new Map();
    course.lessons.forEach((lesson: any) => {
      lessonMap.set(lesson._id.toString(), lesson);
    });

    // Verify all provided IDs exist
    for (const lessonId of lessonIds) {
      if (!lessonMap.has(lessonId)) {
        return NextResponse.json(
          { error: `Lesson ${lessonId} not found in course` },
          { status: 400 }
        );
      }
    }

    // Reorder lessons and update order numbers
    const reorderedLessons = lessonIds.map((lessonId: string, index: number) => {
      const lesson = lessonMap.get(lessonId);
      lesson.order = index + 1;
      return lesson;
    });

    course.lessons = reorderedLessons;
    await course.save();

    return NextResponse.json(
      {
        message: 'Lessons reordered successfully',
        lessons: course.lessons,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error reordering lessons:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to reorder lessons' },
      { status: 500 }
    );
  }
}
