import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Course from '@/models/Course';

export async function POST(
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
        { error: 'Not authorized to add lessons to this course' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { title, description, content } = body;

    // Validation
    if (!title || typeof title !== 'string') {
      return NextResponse.json(
        { error: 'Lesson title is required' },
        { status: 400 }
      );
    }

    if (title.trim().length === 0) {
      return NextResponse.json(
        { error: 'Lesson title cannot be empty' },
        { status: 400 }
      );
    }

    if (title.length > 200) {
      return NextResponse.json(
        { error: 'Lesson title cannot exceed 200 characters' },
        { status: 400 }
      );
    }

    if (description && description.length > 1000) {
      return NextResponse.json(
        { error: 'Lesson description cannot exceed 1000 characters' },
        { status: 400 }
      );
    }

    // Calculate next order number
    const nextOrder = course.lessons.length > 0
      ? Math.max(...course.lessons.map(l => l.order)) + 1
      : 1;

    // Add lesson to course
    const newLesson = {
      title: title.trim(),
      description: description?.trim(),
      content: content?.trim(),
      order: nextOrder,
      exercises: [],
    };

    course.lessons.push(newLesson as any);
    await course.save();

    // Get the newly added lesson
    const addedLesson = course.lessons[course.lessons.length - 1];

    return NextResponse.json(
      {
        message: 'Lesson created successfully',
        lesson: addedLesson,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating lesson:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create lesson' },
      { status: 500 }
    );
  }
}
