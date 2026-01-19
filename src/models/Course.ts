import mongoose, { Schema, Document, Model } from 'mongoose';
import { Exercise } from '@/types/exercise';

export interface ILesson {
  _id?: mongoose.Types.ObjectId | string;
  title: string;
  description?: string;
  order: number;
  content?: string;
  exercises?: Exercise[];
}

export interface ICourse extends Document {
  title: string;
  description?: string;
  teacherId: mongoose.Types.ObjectId;
  lessons: ILesson[];
  createdAt: Date;
  updatedAt: Date;
  toJSON(): any;
}

const LessonSchema = new Schema<ILesson>({
  title: {
    type: String,
    required: [true, 'Lesson title is required'],
    trim: true,
    maxlength: [200, 'Lesson title cannot exceed 200 characters'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Lesson description cannot exceed 1000 characters'],
  },
  order: {
    type: Number,
    required: [true, 'Lesson order is required'],
  },
  content: {
    type: String,
    trim: true,
  },
  exercises: [
    {
      type: Schema.Types.Mixed,
    },
  ],
});

const CourseSchema = new Schema<ICourse>(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      maxlength: [200, 'Course title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [2000, 'Course description cannot exceed 2000 characters'],
    },
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Teacher ID is required'],
    },
    lessons: [LessonSchema],
  },
  {
    timestamps: true,
  }
);

// Transform _id to id in JSON responses
CourseSchema.methods.toJSON = function () {
  const course = this.toObject();
  course.id = course._id.toString();
  delete course._id;
  delete course.__v;
  return course;
};

const Course: Model<ICourse> = mongoose.models.Course || mongoose.model<ICourse>('Course', CourseSchema);

export default Course;
