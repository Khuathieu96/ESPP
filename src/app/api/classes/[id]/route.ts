/**
 * Single Class API Routes
 * GET /api/classes/[id] - Get class details
 * PUT /api/classes/[id] - Update class
 * DELETE /api/classes/[id] - Delete class
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Class from '@/models/Class';
import mongoose from 'mongoose';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid class ID' }, { status: 400 });
    }

    await connectDB();

    const classDoc = await Class.findById(id)
      .populate('courseId', 'title description lessons')
      .populate('students.studentId', 'name email');

    if (!classDoc) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    // Authorization
    if (
      classDoc.teacherId.toString() !== session.user.id &&
      session.user.role !== 'admin'
    ) {
      return NextResponse.json(
        { error: 'Not authorized to view this class' },
        { status: 403 }
      );
    }

    return NextResponse.json(classDoc);
  } catch (error: any) {
    console.error('Error fetching class:', error);
    return NextResponse.json(
      { error: 'Failed to fetch class', details: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid class ID' }, { status: 400 });
    }

    await connectDB();

    const classDoc = await Class.findById(id);
    if (!classDoc) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    // Authorization
    if (
      classDoc.teacherId.toString() !== session.user.id &&
      session.user.role !== 'admin'
    ) {
      return NextResponse.json(
        { error: 'Not authorized to update this class' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { name, description, startDate, endDate, isActive, unlockedLessons } =
      body;

    // Validation
    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim().length === 0) {
        return NextResponse.json(
          { error: 'Class name cannot be empty' },
          { status: 400 }
        );
      }
      if (name.length > 200) {
        return NextResponse.json(
          { error: 'Class name cannot exceed 200 characters' },
          { status: 400 }
        );
      }
      classDoc.name = name.trim();
    }

    if (description !== undefined) {
      if (description && description.length > 1000) {
        return NextResponse.json(
          { error: 'Description cannot exceed 1000 characters' },
          { status: 400 }
        );
      }
      classDoc.description = description?.trim();
    }

    if (startDate !== undefined) {
      classDoc.startDate = startDate ? new Date(startDate) : undefined;
    }

    if (endDate !== undefined) {
      classDoc.endDate = endDate ? new Date(endDate) : undefined;
    }

    if (isActive !== undefined) {
      classDoc.isActive = isActive;
    }

    if (unlockedLessons !== undefined) {
      if (!Array.isArray(unlockedLessons)) {
        return NextResponse.json(
          { error: 'unlockedLessons must be an array' },
          { status: 400 }
        );
      }
      classDoc.unlockedLessons = unlockedLessons;
    }

    await classDoc.save();

    return NextResponse.json(classDoc);
  } catch (error: any) {
    console.error('Error updating class:', error);
    return NextResponse.json(
      { error: 'Failed to update class', details: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid class ID' }, { status: 400 });
    }

    await connectDB();

    const classDoc = await Class.findById(id);
    if (!classDoc) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    // Authorization
    if (
      classDoc.teacherId.toString() !== session.user.id &&
      session.user.role !== 'admin'
    ) {
      return NextResponse.json(
        { error: 'Not authorized to delete this class' },
        { status: 403 }
      );
    }

    await Class.findByIdAndDelete(id);

    return NextResponse.json({ message: 'Class deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting class:', error);
    return NextResponse.json(
      { error: 'Failed to delete class', details: error.message },
      { status: 500 }
    );
  }
}
