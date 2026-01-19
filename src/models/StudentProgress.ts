/**
 * StudentProgress Model
 * Tracks individual student progress through courses and exercises
 */

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IExerciseResult {
  exerciseId: string;
  type: 'fill_in_blank' | 'multiple_choice' | 'speaking';
  studentAnswer: any;
  isCorrect?: boolean;
  score?: number;
  attemptCount: number;
  completedAt?: Date;
  feedback?: string;
}

export interface ILessonProgress {
  lessonId: string;
  startedAt: Date;
  completedAt?: Date;
  exerciseResults: IExerciseResult[];
  totalScore?: number;
  status: 'not_started' | 'in_progress' | 'completed';
}

export interface IStudentProgress extends Document {
  studentId: mongoose.Types.ObjectId;
  classId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  lessonProgress: ILessonProgress[];
  overallProgress: {
    totalLessons: number;
    completedLessons: number;
    totalExercises: number;
    completedExercises: number;
    averageScore: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const ExerciseResultSchema = new Schema<IExerciseResult>(
  {
    exerciseId: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['fill_in_blank', 'multiple_choice', 'speaking'],
      required: true,
    },
    studentAnswer: {
      type: Schema.Types.Mixed,
      required: true,
    },
    isCorrect: {
      type: Boolean,
    },
    score: {
      type: Number,
      min: 0,
      max: 100,
    },
    attemptCount: {
      type: Number,
      default: 1,
    },
    completedAt: {
      type: Date,
    },
    feedback: {
      type: String,
    },
  },
  { _id: false }
);

const LessonProgressSchema = new Schema<ILessonProgress>(
  {
    lessonId: {
      type: String,
      required: true,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
    },
    exerciseResults: [ExerciseResultSchema],
    totalScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    status: {
      type: String,
      enum: ['not_started', 'in_progress', 'completed'],
      default: 'not_started',
    },
  },
  { _id: false }
);

const StudentProgressSchema = new Schema<IStudentProgress>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: 'Class',
      required: true,
      index: true,
    },
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    lessonProgress: [LessonProgressSchema],
    overallProgress: {
      totalLessons: { type: Number, default: 0 },
      completedLessons: { type: Number, default: 0 },
      totalExercises: { type: Number, default: 0 },
      completedExercises: { type: Number, default: 0 },
      averageScore: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
StudentProgressSchema.index({ studentId: 1, classId: 1 }, { unique: true });
StudentProgressSchema.index({ classId: 1, courseId: 1 });

const StudentProgress: Model<IStudentProgress> =
  mongoose.models.StudentProgress ||
  mongoose.model<IStudentProgress>('StudentProgress', StudentProgressSchema);

export default StudentProgress;
