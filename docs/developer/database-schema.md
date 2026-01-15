# Database Schema & Data Models

**Project:** English Speaking Practice Platform  
**Database:** MongoDB with Mongoose ODM  
**Version:** 1.0.0  
**Last Updated:** January 14, 2026

---

## Table of Contents

1. [Entity Relationship Diagram](#entity-relationship-diagram)
2. [Collections Overview](#collections-overview)
3. [Mongoose Schema Definitions](#mongoose-schema-definitions)
4. [Indexes & Performance](#indexes--performance)
5. [Data Validation Rules](#data-validation-rules)
6. [Sample Data](#sample-data)

---

## Entity Relationship Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                    DATABASE RELATIONSHIPS                         │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│                                                                   │
│  ┌─────────────┐                                                 │
│  │    User     │                                                 │
│  │  (Teacher)  │                                                 │
│  └──────┬──────┘                                                 │
│         │                                                        │
│         │ 1:N                                                    │
│         ▼                                                        │
│  ┌─────────────┐        1:N         ┌─────────────┐            │
│  │   Course    │────────────────────>│   Lesson    │            │
│  └──────┬──────┘                     └──────┬──────┘            │
│         │                                   │                    │
│         │ 1:N                               │ 1:1                │
│         │                                   ▼                    │
│         │                            ┌─────────────┐            │
│         │                            │  Homework   │            │
│         │                            └──────┬──────┘            │
│         │                                   │                    │
│         │                                   │ 1:N                │
│         │                                   ▼                    │
│         │                            ┌─────────────┐            │
│         │                            │    Task     │            │
│         │                            └──────┬──────┘            │
│         │                                   │                    │
│         │                                   │ 1:N                │
│         │                                   ▼                    │
│         │                            ┌─────────────┐            │
│         │                            │ ScriptLine  │            │
│         │                            └─────────────┘            │
│         │                                                        │
│         │ 1:N                                                    │
│         ▼                                                        │
│  ┌─────────────┐                                                 │
│  │    Class    │                                                 │
│  └──────┬──────┘                                                 │
│         │                                                        │
│         │ 1:N                                                    │
│         ▼                                                        │
│  ┌─────────────┐        N:N         ┌─────────────┐            │
│  │ ClassLesson │<───────────────────>│   Lesson    │            │
│  │  (unlock)   │                     │             │            │
│  └─────────────┘                     └─────────────┘            │
│         │                                                        │
│         │ 1:N                                                    │
│         ▼                                                        │
│  ┌─────────────┐                                                 │
│  │ Submission  │                                                 │
│  │ (no user)   │                                                 │
│  └──────┬──────┘                                                 │
│         │                                                        │
│         │ 1:N                                                    │
│         ▼                                                        │
│  ┌─────────────┐                                                 │
│  │VoiceRecord  │                                                 │
│  └─────────────┘                                                 │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## Collections Overview

| Collection | Purpose | Estimated Docs | Avg Size |
|-----------|---------|----------------|----------|
| `users` | Teachers, TAs, Admins | 10-100 | 1KB |
| `courses` | Course definitions | 50-500 | 2KB |
| `lessons` | Lesson content | 500-5000 | 5KB |
| `homeworks` | Homework assignments | 500-5000 | 2KB |
| `tasks` | Conversation tasks | 2K-20K | 1KB |
| `scriptLines` | Conversation scripts | 20K-200K | 0.5KB |
| `classes` | Class groups | 50-500 | 1KB |
| `classLessons` | Lesson unlock status | 2K-20K | 0.5KB |
| `submissions` | Student submissions | 10K-100K | 2KB |
| `voiceRecords` | Audio metadata | 100K-1M | 1KB + audio |

**Total Storage Estimate (10K students, 100 lessons):**
- Metadata: ~500MB
- Audio files: ~20GB (assuming 10 min per homework, 400KB/min)

---

## Mongoose Schema Definitions

### User Schema

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export enum UserRole {
  ADMIN = 'admin',
  TEACHER = 'teacher',
  TEACHING_ASSISTANT = 'teaching_assistant',
}

export interface IUser extends Document {
  email: string;
  password: string; // Hashed with bcrypt
  role: UserRole;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    },
    password: {
      type: String,
      required: true,
      minlength: 60, // bcrypt hash length
    },
    role: {
      type: String,
      enum: Object.values(UserRole),
      required: true,
      default: UserRole.TEACHER,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ role: 1 });

export default mongoose.model<IUser>('User', UserSchema);
```

---

### Course Schema

```typescript
export interface ICourse extends Document {
  teacherId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
  {
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
CourseSchema.index({ teacherId: 1, createdAt: -1 });
CourseSchema.index({ title: 'text' }); // Full-text search

export default mongoose.model<ICourse>('Course', CourseSchema);
```

---

### Lesson Schema

```typescript
export interface ILesson extends Document {
  courseId: mongoose.Types.ObjectId;
  title: string;
  content: string; // Markdown format
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const LessonSchema = new Schema<ILesson>(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    content: {
      type: String,
      required: true,
      maxlength: 10000, // ~10KB of text
    },
    order: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
LessonSchema.index({ courseId: 1, order: 1 });
LessonSchema.index({ title: 'text', content: 'text' });

// Virtual for homework
LessonSchema.virtual('homework', {
  ref: 'Homework',
  localField: '_id',
  foreignField: 'lessonId',
  justOne: true,
});

export default mongoose.model<ILesson>('Lesson', LessonSchema);
```

---

### Homework Schema

```typescript
export interface IHomework extends Document {
  lessonId: mongoose.Types.ObjectId;
  title: string;
  instructions: string; // Vietnamese
  createdAt: Date;
  updatedAt: Date;
}

const HomeworkSchema = new Schema<IHomework>(
  {
    lessonId: {
      type: Schema.Types.ObjectId,
      ref: 'Lesson',
      required: true,
      unique: true, // One homework per lesson
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    instructions: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
HomeworkSchema.index({ lessonId: 1 }, { unique: true });

export default mongoose.model<IHomework>('Homework', HomeworkSchema);
```

---

### Task Schema

```typescript
export interface ITask extends Document {
  homeworkId: mongoose.Types.ObjectId;
  title: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema = new Schema<ITask>(
  {
    homeworkId: {
      type: Schema.Types.ObjectId,
      ref: 'Homework',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    order: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
TaskSchema.index({ homeworkId: 1, order: 1 });

export default mongoose.model<ITask>('Task', TaskSchema);
```

---

### ScriptLine Schema

```typescript
export enum Speaker {
  BOT = 'bot',
  STUDENT = 'student',
}

export interface IScriptLine extends Document {
  taskId: mongoose.Types.ObjectId;
  speaker: Speaker;
  text: string; // What bot says or student should say
  expectedAnswer?: string; // For student lines
  alternatives?: string[]; // Alternative acceptable answers
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ScriptLineSchema = new Schema<IScriptLine>(
  {
    taskId: {
      type: Schema.Types.ObjectId,
      ref: 'Task',
      required: true,
    },
    speaker: {
      type: String,
      enum: Object.values(Speaker),
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    expectedAnswer: {
      type: String,
      trim: true,
      maxlength: 500,
      // Required if speaker is STUDENT
      validate: {
        validator: function(this: IScriptLine, value: string) {
          if (this.speaker === Speaker.STUDENT) {
            return !!value;
          }
          return true;
        },
        message: 'Expected answer is required for student lines',
      },
    },
    alternatives: {
      type: [String],
      default: [],
      validate: {
        validator: (arr: string[]) => arr.length <= 5,
        message: 'Maximum 5 alternative answers allowed',
      },
    },
    order: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ScriptLineSchema.index({ taskId: 1, order: 1 });

export default mongoose.model<IScriptLine>('ScriptLine', ScriptLineSchema);
```

---

### Class Schema

```typescript
export interface IClass extends Document {
  teacherId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  name: string;
  accessCode: string; // 6-character unique code
  createdAt: Date;
  updatedAt: Date;
}

const ClassSchema = new Schema<IClass>(
  {
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    accessCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      length: 6,
      match: /^[A-Z0-9]{6}$/,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ClassSchema.index({ teacherId: 1, createdAt: -1 });
ClassSchema.index({ accessCode: 1 }, { unique: true });
ClassSchema.index({ courseId: 1 });

// Method to generate unique access code
ClassSchema.statics.generateAccessCode = async function(): Promise<string> {
  const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Exclude confusing chars
  let code: string;
  let exists: boolean;
  
  do {
    code = Array.from({ length: 6 }, () => 
      characters.charAt(Math.floor(Math.random() * characters.length))
    ).join('');
    exists = await this.exists({ accessCode: code });
  } while (exists);
  
  return code;
};

export default mongoose.model<IClass>('Class', ClassSchema);
```

---

### ClassLesson Schema

```typescript
export interface IClassLesson extends Document {
  classId: mongoose.Types.ObjectId;
  lessonId: mongoose.Types.ObjectId;
  isUnlocked: boolean;
  unlockDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ClassLessonSchema = new Schema<IClassLesson>(
  {
    classId: {
      type: Schema.Types.ObjectId,
      ref: 'Class',
      required: true,
    },
    lessonId: {
      type: Schema.Types.ObjectId,
      ref: 'Lesson',
      required: true,
    },
    isUnlocked: {
      type: Boolean,
      default: false,
    },
    unlockDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ClassLessonSchema.index({ classId: 1, lessonId: 1 }, { unique: true });
ClassLessonSchema.index({ classId: 1, isUnlocked: 1 });

export default mongoose.model<IClassLesson>('ClassLesson', ClassLessonSchema);
```

---

### Submission Schema

```typescript
export interface ISubmission extends Document {
  classId: mongoose.Types.ObjectId;
  lessonId: mongoose.Types.ObjectId;
  homeworkId: mongoose.Types.ObjectId;
  studentName: string; // No user account
  submittedAt: Date;
  isReviewed: boolean;
  teacherComment?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SubmissionSchema = new Schema<ISubmission>(
  {
    classId: {
      type: Schema.Types.ObjectId,
      ref: 'Class',
      required: true,
    },
    lessonId: {
      type: Schema.Types.ObjectId,
      ref: 'Lesson',
      required: true,
    },
    homeworkId: {
      type: Schema.Types.ObjectId,
      ref: 'Homework',
      required: true,
    },
    studentName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    isReviewed: {
      type: Boolean,
      default: false,
    },
    teacherComment: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
SubmissionSchema.index({ classId: 1, submittedAt: -1 });
SubmissionSchema.index({ classId: 1, studentName: 1, lessonId: 1 });
SubmissionSchema.index({ isReviewed: 1 });

export default mongoose.model<ISubmission>('Submission', SubmissionSchema);
```

---

### VoiceRecord Schema

```typescript
export interface IVoiceRecord extends Document {
  submissionId: mongoose.Types.ObjectId;
  taskId: mongoose.Types.ObjectId;
  scriptLineId: mongoose.Types.ObjectId;
  audioData: Buffer; // Binary audio data
  audioFormat: string; // 'webm', 'mp3'
  duration: number; // seconds
  transcript: string; // STT result
  expectedAnswer: string;
  matchScore: number; // 0-100
  attempts: number; // 1-3
  wasSkipped: boolean;
  createdAt: Date;
}

const VoiceRecordSchema = new Schema<IVoiceRecord>(
  {
    submissionId: {
      type: Schema.Types.ObjectId,
      ref: 'Submission',
      required: true,
    },
    taskId: {
      type: Schema.Types.ObjectId,
      ref: 'Task',
      required: true,
    },
    scriptLineId: {
      type: Schema.Types.ObjectId,
      ref: 'ScriptLine',
      required: true,
    },
    audioData: {
      type: Buffer,
      required: true,
    },
    audioFormat: {
      type: String,
      enum: ['webm', 'mp3', 'opus'],
      default: 'webm',
    },
    duration: {
      type: Number,
      required: true,
      min: 0,
      max: 60, // Max 60 seconds per recording
    },
    transcript: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    expectedAnswer: {
      type: String,
      required: true,
    },
    matchScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    attempts: {
      type: Number,
      required: true,
      min: 1,
      max: 3,
    },
    wasSkipped: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
VoiceRecordSchema.index({ submissionId: 1, taskId: 1, scriptLineId: 1 });
VoiceRecordSchema.index({ matchScore: 1 });

export default mongoose.model<IVoiceRecord>('VoiceRecord', VoiceRecordSchema);
```

---

## Indexes & Performance

### Index Strategy

```typescript
// Critical indexes for performance
const INDEXES = {
  // Authentication queries
  users: [
    { email: 1 }, // Unique
    { role: 1 },
  ],
  
  // Teacher dashboard
  courses: [
    { teacherId: 1, createdAt: -1 },
    { title: 'text' },
  ],
  
  // Lesson queries
  lessons: [
    { courseId: 1, order: 1 },
    { title: 'text', content: 'text' },
  ],
  
  // Student access
  classes: [
    { accessCode: 1 }, // Unique, most critical
    { teacherId: 1, createdAt: -1 },
  ],
  
  // Homework flow
  classLessons: [
    { classId: 1, lessonId: 1 }, // Unique compound
    { classId: 1, isUnlocked: 1 },
  ],
  
  // Submission review
  submissions: [
    { classId: 1, submittedAt: -1 }, // Teacher view
    { classId: 1, studentName: 1, lessonId: 1 }, // Duplicate detection
    { isReviewed: 1 },
  ],
  
  // Voice playback
  voiceRecords: [
    { submissionId: 1, taskId: 1, scriptLineId: 1 },
  ],
};
```

### Query Performance Tips

```typescript
// BAD: Multiple database calls in loop
for (const lesson of lessons) {
  lesson.homework = await Homework.findOne({ lessonId: lesson._id });
}

// GOOD: Use populate
const lessons = await Lesson.find({ courseId })
  .populate('homework')
  .sort({ order: 1 });

// GOOD: Use aggregation for complex queries
const submissionStats = await Submission.aggregate([
  { $match: { classId: new ObjectId(classId) } },
  {
    $group: {
      _id: '$lessonId',
      count: { $sum: 1 },
      avgScore: { $avg: '$matchScore' },
    },
  },
]);
```

---

## Data Validation Rules

### Business Logic Validation

```typescript
// Course validation
const validateCourse = (course: ICourse) => {
  if (!course.title || course.title.length < 3) {
    throw new Error('Course title must be at least 3 characters');
  }
  if (course.description && course.description.length > 2000) {
    throw new Error('Description too long');
  }
};

// Script line validation
const validateScriptLine = (line: IScriptLine) => {
  if (line.speaker === Speaker.STUDENT && !line.expectedAnswer) {
    throw new Error('Student lines must have expected answer');
  }
  if (line.alternatives && line.alternatives.length > 5) {
    throw new Error('Maximum 5 alternatives allowed');
  }
};

// Submission validation
const validateSubmission = async (submission: ISubmission) => {
  // Check if lesson is unlocked for class
  const classLesson = await ClassLesson.findOne({
    classId: submission.classId,
    lessonId: submission.lessonId,
    isUnlocked: true,
  });
  
  if (!classLesson) {
    throw new Error('Lesson is not unlocked for this class');
  }
  
  // Check for duplicate submission
  const existing = await Submission.findOne({
    classId: submission.classId,
    studentName: submission.studentName,
    lessonId: submission.lessonId,
  });
  
  if (existing) {
    // Allow overwrite
    await existing.deleteOne();
  }
};
```

---

## Sample Data

### Seed Data for Development

```typescript
// seed.ts
import { connectDB } from './lib/db';
import User, { UserRole } from './models/User';
import Course from './models/Course';
// ... other models

async function seed() {
  await connectDB();
  
  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    Course.deleteMany({}),
    // ... clear all collections
  ]);
  
  // Create admin user
  const admin = await User.create({
    email: 'admin@example.com',
    password: await bcrypt.hash('admin123', 10),
    role: UserRole.ADMIN,
    name: 'Admin User',
  });
  
  // Create teacher
  const teacher = await User.create({
    email: 'teacher@example.com',
    password: await bcrypt.hash('teacher123', 10),
    role: UserRole.TEACHER,
    name: 'Teacher Linh',
  });
  
  // Create sample course
  const course = await Course.create({
    teacherId: teacher._id,
    title: 'Basic English A1',
    description: 'Beginner English for Vietnamese students',
  });
  
  // Create sample lesson
  const lesson = await Lesson.create({
    courseId: course._id,
    title: 'Lesson 1: Greetings',
    content: `# Greetings\n\nLearn basic greetings in English...`,
    order: 1,
  });
  
  // Create homework
  const homework = await Homework.create({
    lessonId: lesson._id,
    title: 'Practice Basic Greetings',
    instructions: 'Thực hành hội thoại với bot',
  });
  
  // Create task
  const task = await Task.create({
    homeworkId: homework._id,
    title: 'Task 1: Basic Greeting',
    order: 1,
  });
  
  // Create script lines
  await ScriptLine.create([
    {
      taskId: task._id,
      speaker: Speaker.BOT,
      text: 'Hello! How are you today?',
      order: 1,
    },
    {
      taskId: task._id,
      speaker: Speaker.STUDENT,
      text: "I'm fine, thank you",
      expectedAnswer: "I'm fine, thank you",
      alternatives: ["I am fine, thanks", "I'm good, thank you"],
      order: 2,
    },
  ]);
  
  // Create class
  const classData = await Class.create({
    teacherId: teacher._id,
    courseId: course._id,
    name: 'Monday 7PM - A2',
    accessCode: await Class.generateAccessCode(),
  });
  
  // Unlock lesson
  await ClassLesson.create({
    classId: classData._id,
    lessonId: lesson._id,
    isUnlocked: true,
  });
  
  console.log('✅ Database seeded successfully');
  console.log(`Access code: ${classData.accessCode}`);
}

seed().then(() => process.exit(0));
```

---

## Related Documentation

- [Architecture Overview](./architecture-overview.md)
- [API Documentation](./api-documentation.md)
- [Setup Guide](./setup-guide.md)

---

**Status:** ✅ Production Ready  
**Last Updated:** January 14, 2026
