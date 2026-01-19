import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Course from '@/models/Course';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; lessonId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { id, lessonId } = await params;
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
        { error: 'Not authorized to update lessons in this course' },
        { status: 403 }
      );
    }

    // Find lesson
    const lesson = course.lessons.find(
      (l: any) => l._id?.toString() === lessonId
    );
    if (!lesson) {
      return NextResponse.json({ error: 'Lesson not found' }, { status: 404 });
    }

    const body = await request.json();
    const { title, description, content, exercises } = body;

    // Validation
    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim().length === 0) {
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
      lesson.title = title.trim();
    }

    if (description !== undefined) {
      if (description && description.length > 1000) {
        return NextResponse.json(
          { error: 'Lesson description cannot exceed 1000 characters' },
          { status: 400 }
        );
      }
      lesson.description = description?.trim();
    }

    if (content !== undefined) {
      lesson.content = content?.trim();
    }

    if (exercises !== undefined) {
      lesson.exercises = exercises;
    }

    await course.save();

    return NextResponse.json(
      {
        message: 'Lesson updated successfully',
        lesson,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error updating lesson:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update lesson' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; lessonId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { id, lessonId } = await params;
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
        { error: 'Not authorized to delete lessons from this course' },
        { status: 403 }
      );
    }

    // Find lesson index
    const lessonIndex = course.lessons.findIndex(
      (l: any) => l._id?.toString() === lessonId
    );
    if (lessonIndex === -1) {
      return NextResponse.json({ error: 'Lesson not found' }, { status: 404 });
    }

    // Remove lesson
    course.lessons.splice(lessonIndex, 1);
    await course.save();

    return NextResponse.json(
      { message: 'Lesson deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error deleting lesson:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to delete lesson' },
      { status: 500 }
    );
  }
}
