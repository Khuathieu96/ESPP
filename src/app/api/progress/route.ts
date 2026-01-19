/**
 * Student Progress API
 * POST /api/progress - Submit exercise results
 * GET /api/progress - Get student progress
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import StudentProgress from '@/models/StudentProgress';
import Class from '@/models/Class';

// POST /api/progress - Submit exercise results
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    await connectDB();

    const body = await request.json();
    const { classId, lessonId, exerciseResults } = body;

    if (!classId || !lessonId || !exerciseResults) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Verify student is in class
    const classDoc = await Class.findById(classId);
    if (!classDoc) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    // Find or create student progress
    let progress = await StudentProgress.findOne({
      studentId: session.user.id,
      classId,
    });

    if (!progress) {
      progress = await StudentProgress.create({
        studentId: session.user.id,
        classId,
        courseId: classDoc.courseId,
        lessonProgress: [],
        overallProgress: {
          totalLessons: 0,
          completedLessons: 0,
          totalExercises: 0,
          completedExercises: 0,
          averageScore: 0,
        },
      });
    }

    // Update lesson progress
    const lessonProgressIndex = progress.lessonProgress.findIndex(
      (lp) => lp.lessonId === lessonId
    );

    const lessonData = {
      lessonId,
      startedAt: new Date(),
      exerciseResults,
      status: 'completed' as const,
      completedAt: new Date(),
      totalScore:
        exerciseResults.reduce((sum: number, r: any) => sum + (r.score || 0), 0) /
        exerciseResults.length,
    };

    if (lessonProgressIndex >= 0) {
      progress.lessonProgress[lessonProgressIndex] = lessonData;
    } else {
      progress.lessonProgress.push(lessonData);
    }

    // Update overall progress
    const completedLessons = progress.lessonProgress.filter(
      (lp) => lp.status === 'completed'
    ).length;
    const totalExercises = progress.lessonProgress.reduce(
      (sum, lp) => sum + lp.exerciseResults.length,
      0
    );
    const completedExercises = progress.lessonProgress.reduce(
      (sum, lp) =>
        sum + lp.exerciseResults.filter((er) => er.isCorrect).length,
      0
    );
    const averageScore =
      progress.lessonProgress.length > 0
        ? progress.lessonProgress.reduce(
            (sum, lp) => sum + (lp.totalScore || 0),
            0
          ) / progress.lessonProgress.length
        : 0;

    progress.overallProgress = {
      totalLessons: classDoc.unlockedLessons.length,
      completedLessons,
      totalExercises,
      completedExercises,
      averageScore,
    };

    await progress.save();

    // Update class student progress
    const studentIndex = classDoc.students.findIndex(
      (s) => s.studentId.toString() === session.user.id
    );
    if (studentIndex >= 0) {
      classDoc.students[studentIndex].progress = {
        completedLessons,
        totalExercises,
        completedExercises,
      };
      classDoc.students[studentIndex].lastActivityAt = new Date();
      await classDoc.save();
    }

    return NextResponse.json(progress, { status: 200 });
  } catch (error: any) {
    console.error('Error saving progress:', error);
    return NextResponse.json(
      { error: 'Failed to save progress', details: error.message },
      { status: 500 }
    );
  }
}

// GET /api/progress - Get student progress
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const classId = searchParams.get('classId');

    if (!classId) {
      return NextResponse.json(
        { error: 'classId is required' },
        { status: 400 }
      );
    }

    const progress = await StudentProgress.findOne({
      studentId: session.user.id,
      classId,
    });

    if (!progress) {
      return NextResponse.json(
        { error: 'No progress found' },
        { status: 404 }
      );
    }

    return NextResponse.json(progress);
  } catch (error: any) {
    console.error('Error fetching progress:', error);
    return NextResponse.json(
      { error: 'Failed to fetch progress', details: error.message },
      { status: 500 }
    );
  }
}
