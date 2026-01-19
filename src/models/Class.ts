/**
 * Class Model
 * Mongoose schema for classes (groups of students)
 */

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IClassStudent {
  studentId: mongoose.Types.ObjectId | string;
  studentName: string;
  accessedAt: Date;
  lastActivityAt?: Date;
  progress?: {
    completedLessons: number;
    totalExercises: number;
    completedExercises: number;
  };
}

export interface IClass extends Document {
  name: string;
  teacherId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  accessCode: string;
  description?: string;
  students: IClassStudent[];
  unlockedLessons: string[]; // Array of lesson IDs
  startDate?: Date;
  endDate?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ClassStudentSchema = new Schema<IClassStudent>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    studentName: {
      type: String,
      required: true,
      trim: true,
    },
    accessedAt: {
      type: Date,
      default: Date.now,
    },
    lastActivityAt: {
      type: Date,
    },
    progress: {
      completedLessons: { type: Number, default: 0 },
      totalExercises: { type: Number, default: 0 },
      completedExercises: { type: Number, default: 0 },
    },
  },
  { _id: false }
);

const ClassSchema = new Schema<IClass>(
  {
    name: {
      type: String,
      required: [true, 'Class name is required'],
      trim: true,
      maxlength: [200, 'Class name cannot exceed 200 characters'],
    },
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Teacher ID is required'],
      index: true,
    },
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course ID is required'],
      index: true,
    },
    accessCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      length: 6,
      index: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    students: [ClassStudentSchema],
    unlockedLessons: [
      {
        type: String,
      },
    ],
    startDate: {
      type: Date,
    },
    endDate: {
      type: Date,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
ClassSchema.index({ teacherId: 1, createdAt: -1 });
ClassSchema.index({ accessCode: 1 });

// Transform to JSON
ClassSchema.methods.toJSON = function () {
  const classObj = this.toObject();
  classObj.id = classObj._id.toString();
  delete classObj._id;
  delete classObj.__v;
  return classObj;
};

const Class: Model<IClass> =
  mongoose.models.Class || mongoose.model<IClass>('Class', ClassSchema);

export default Class;
