# Code Structure & Conventions

**Project:** English Speaking Practice Platform  
**Version:** 1.0.0  
**Last Updated:** January 14, 2026

---

## Table of Contents

1. [Project Structure](#project-structure)
2. [Naming Conventions](#naming-conventions)
3. [Component Patterns](#component-patterns)
4. [State Management](#state-management)
5. [API Route Patterns](#api-route-patterns)
6. [Type Safety](#type-safety)
7. [Error Handling](#error-handling)
8. [Code Examples](#code-examples)

---

## Project Structure

```
src/
├── app/                          # Next.js 14 App Router
│   ├── (auth)/                  # Route group: Authentication
│   │   ├── login/
│   │   │   └── page.tsx         # /login
│   │   └── register/
│   │       └── page.tsx         # /register
│   │
│   ├── (teacher)/               # Route group: Teacher dashboard
│   │   ├── layout.tsx           # Teacher layout with auth
│   │   ├── dashboard/
│   │   │   └── page.tsx         # /dashboard
│   │   ├── courses/
│   │   │   ├── page.tsx         # /courses (list)
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx     # /courses/:id (detail)
│   │   │   └── new/
│   │   │       └── page.tsx     # /courses/new
│   │   ├── lessons/
│   │   ├── homework/
│   │   ├── classes/
│   │   └── submissions/
│   │
│   ├── practice/                # Public routes (no auth)
│   │   └── [accessCode]/
│   │       ├── page.tsx         # /practice/:code
│   │       └── lessons/
│   │           └── [lessonId]/
│   │               └── page.tsx
│   │
│   ├── api/                     # API routes
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts     # NextAuth handler
│   │   ├── courses/
│   │   │   ├── route.ts         # GET, POST /api/courses
│   │   │   └── [id]/
│   │   │       └── route.ts     # GET, PATCH, DELETE /api/courses/:id
│   │   ├── lessons/
│   │   ├── submissions/
│   │   └── speech/
│   │       ├── tts/
│   │       ├── stt/
│   │       └── verify/
│   │
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
│
├── components/                   # React components
│   ├── ui/                      # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   │
│   ├── audio/                   # Audio-related components
│   │   ├── MicrophoneButton.tsx
│   │   ├── AudioPlayer.tsx
│   │   ├── VoiceRecorder.tsx
│   │   └── AudioVisualizer.tsx
│   │
│   ├── conversation/            # Conversation UI
│   │   ├── ChatBubble.tsx
│   │   ├── ConversationView.tsx
│   │   ├── ScriptProgress.tsx
│   │   └── FeedbackBanner.tsx
│   │
│   ├── forms/                   # Form components
│   │   ├── CourseForm.tsx
│   │   ├── LessonForm.tsx
│   │   └── ScriptLineForm.tsx
│   │
│   └── layout/                  # Layout components
│       ├── Navbar.tsx
│       ├── Sidebar.tsx
│       └── Footer.tsx
│
├── lib/                         # Utility libraries
│   ├── db/
│   │   ├── index.ts            # MongoDB connection
│   │   └── models/             # Mongoose models
│   │       ├── User.ts
│   │       ├── Course.ts
│   │       ├── Lesson.ts
│   │       └── ...
│   │
│   ├── auth/
│   │   ├── config.ts           # NextAuth config
│   │   ├── middleware.ts       # Auth middleware
│   │   └── utils.ts            # Auth utilities
│   │
│   ├── ai/                     # AI services
│   │   ├── web-speech-tts.ts
│   │   ├── web-speech-stt.ts
│   │   ├── openai-services.ts
│   │   └── text-matching.ts
│   │
│   ├── constants/
│   │   ├── vi.ts               # Vietnamese translations
│   │   └── config.ts           # App constants
│   │
│   └── utils/                  # General utilities
│       ├── cn.ts               # Class name merger
│       ├── format.ts           # Date/number formatters
│       └── validation.ts       # Validation helpers
│
├── hooks/                       # Custom React hooks
│   ├── useAuth.ts
│   ├── useAudioRecorder.ts
│   ├── useMicrophonePermission.ts
│   ├── useConversation.ts
│   └── useDebounce.ts
│
├── types/                       # TypeScript type definitions
│   ├── index.ts                # Global types
│   ├── api.ts                  # API request/response types
│   └── models.ts               # Database model types
│
└── middleware.ts                # Next.js middleware (auth)
```

---

## Naming Conventions

### Files & Folders

| Type | Convention | Example |
|------|-----------|---------|
| **Components** | PascalCase | `CourseCard.tsx` |
| **Pages** | lowercase | `page.tsx`, `layout.tsx` |
| **Hooks** | camelCase with `use` prefix | `useAudioRecorder.ts` |
| **Utils** | kebab-case | `text-matching.ts` |
| **Types** | lowercase | `types/models.ts` |
| **Constants** | lowercase | `constants/vi.ts` |
| **API Routes** | lowercase | `route.ts` |

### Variables & Functions

```typescript
// ✅ Good
const userName = 'John';
const getUserById = (id: string) => {};
const MAX_UPLOAD_SIZE = 10 * 1024 * 1024; // Constants in UPPER_CASE

// ❌ Bad
const UserName = 'John';
const Get_User_By_Id = (id: string) => {};
const maxuploadsize = 10 * 1024 * 1024;
```

### React Components

```typescript
// ✅ Good
export function CourseCard({ course }: CourseCardProps) {
  return <div>...</div>;
}

// ✅ Also good
export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return <div>...</div>;
};

// ❌ Bad
export const courseCard = ({ course }) => {
  return <div>...</div>;
};
```

### Types & Interfaces

```typescript
// ✅ Interfaces for object shapes
interface UserProps {
  name: string;
  email: string;
}

// ✅ Types for unions, intersections
type UserRole = 'admin' | 'teacher' | 'teaching_assistant';
type AuthUser = User & { token: string };

// ✅ Props interfaces end with "Props"
interface CourseCardProps {
  course: Course;
  onEdit?: () => void;
}
```

---

## Component Patterns

### Basic Component Structure

```typescript
// components/CourseCard.tsx

import { Course } from '@/types/models';
import { Button } from '@/components/ui/button';

interface CourseCardProps {
  course: Course;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function CourseCard({ course, onEdit, onDelete }: CourseCardProps) {
  return (
    <div className="border rounded-lg p-4">
      <h3 className="text-xl font-semibold">{course.title}</h3>
      <p className="text-gray-600">{course.description}</p>
      
      <div className="mt-4 flex gap-2">
        {onEdit && (
          <Button onClick={onEdit} variant="outline">
            Edit
          </Button>
        )}
        {onDelete && (
          <Button onClick={onDelete} variant="destructive">
            Delete
          </Button>
        )}
      </div>
    </div>
  );
}
```

### Client Component with Hooks

```typescript
// components/audio/MicrophoneButton.tsx

'use client';

import { useState } from 'react';
import { Mic, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAudioRecorder } from '@/hooks/useAudioRecorder';

interface MicrophoneButtonProps {
  onRecordingComplete: (blob: Blob) => void;
}

export function MicrophoneButton({ onRecordingComplete }: MicrophoneButtonProps) {
  const { isRecording, startRecording, stopRecording } = useAudioRecorder();
  const [error, setError] = useState<string | null>(null);
  
  const handleToggleRecording = async () => {
    try {
      if (isRecording) {
        const blob = await stopRecording();
        if (blob) {
          onRecordingComplete(blob);
        }
      } else {
        await startRecording();
        setError(null);
      }
    } catch (err) {
      setError('Failed to access microphone');
      console.error(err);
    }
  };
  
  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        onClick={handleToggleRecording}
        size="lg"
        variant={isRecording ? 'destructive' : 'default'}
        className="rounded-full w-20 h-20"
      >
        {isRecording ? <Square size={32} /> : <Mic size={32} />}
      </Button>
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
```

### Server Component with Data Fetching

```typescript
// app/(teacher)/courses/page.tsx

import { getCourses } from '@/lib/db/queries/courses';
import { CourseCard } from '@/components/CourseCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function CoursesPage() {
  const courses = await getCourses();
  
  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Courses</h1>
        <Button asChild>
          <Link href="/courses/new">Create Course</Link>
        </Button>
      </div>
      
      {courses.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No courses yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
```

---

## State Management

### Local State (useState)

```typescript
// For component-specific state
const [isOpen, setIsOpen] = useState(false);
const [formData, setFormData] = useState({ title: '', description: '' });
```

### Global State (React Context)

```typescript
// contexts/ConversationContext.tsx

'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface ConversationState {
  currentLineIndex: number;
  attempts: number;
  isCompleted: boolean;
}

interface ConversationContextValue {
  state: ConversationState;
  nextLine: () => void;
  incrementAttempt: () => void;
  reset: () => void;
}

const ConversationContext = createContext<ConversationContextValue | null>(null);

export function ConversationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ConversationState>({
    currentLineIndex: 0,
    attempts: 0,
    isCompleted: false,
  });
  
  const nextLine = () => {
    setState(prev => ({
      ...prev,
      currentLineIndex: prev.currentLineIndex + 1,
      attempts: 0,
    }));
  };
  
  const incrementAttempt = () => {
    setState(prev => ({ ...prev, attempts: prev.attempts + 1 }));
  };
  
  const reset = () => {
    setState({ currentLineIndex: 0, attempts: 0, isCompleted: false });
  };
  
  return (
    <ConversationContext.Provider value={{ state, nextLine, incrementAttempt, reset }}>
      {children}
    </ConversationContext.Provider>
  );
}

export function useConversation() {
  const context = useContext(ConversationContext);
  if (!context) {
    throw new Error('useConversation must be used within ConversationProvider');
  }
  return context;
}
```

### Server State (No External Library for MVP)

```typescript
// Use Next.js data fetching + revalidation

// Server Component
export default async function Page() {
  const data = await fetchData(); // Cached by default
  return <View data={data} />;
}

// Revalidate on demand
import { revalidatePath } from 'next/cache';

export async function createCourse(formData: FormData) {
  'use server';
  
  // Create course...
  
  revalidatePath('/courses'); // Refresh courses list
}
```

---

## API Route Patterns

### Basic GET Route

```typescript
// app/api/courses/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';
import Course from '@/lib/db/models/Course';

export async function GET(req: NextRequest) {
  try {
    // 1. Authentication
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // 2. Parse query parameters
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    
    // 3. Database query
    const courses = await Course.find({ teacherId: session.user.id })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    
    const total = await Course.countDocuments({ teacherId: session.user.id });
    
    // 4. Response
    return NextResponse.json({
      courses,
      pagination: {
        page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
      },
    });
    
  } catch (error) {
    console.error('GET /api/courses error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

### POST Route with Validation

```typescript
// app/api/courses/route.ts

import { z } from 'zod';

const createCourseSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().max(2000).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const body = await req.json();
    
    // Validate input
    const result = createCourseSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      );
    }
    
    // Create course
    const course = await Course.create({
      ...result.data,
      teacherId: session.user.id,
    });
    
    return NextResponse.json(course, { status: 201 });
    
  } catch (error) {
    console.error('POST /api/courses error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

### Dynamic Route

```typescript
// app/api/courses/[id]/route.ts

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const course = await Course.findById(params.id);
  
  if (!course) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  
  return NextResponse.json(course);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await req.json();
  
  const course = await Course.findByIdAndUpdate(
    params.id,
    body,
    { new: true, runValidators: true }
  );
  
  if (!course) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  
  return NextResponse.json(course);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const course = await Course.findByIdAndDelete(params.id);
  
  if (!course) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  
  return NextResponse.json({ message: 'Deleted successfully' });
}
```

---

## Type Safety

### Define Types for All Data

```typescript
// types/models.ts

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'teacher' | 'teaching_assistant';
  createdAt: Date;
}

export interface Course {
  id: string;
  teacherId: string;
  title: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  content: string;
  order: number;
  createdAt: Date;
}

// API types
export namespace API {
  export interface CoursesResponse {
    courses: Course[];
    pagination: {
      page: number;
      totalPages: number;
      totalItems: number;
    };
  }
  
  export interface CreateCourseRequest {
    title: string;
    description?: string;
  }
}
```

### Type-Safe API Calls

```typescript
// lib/api/courses.ts

import { API, Course } from '@/types/models';

export async function getCourses(page: number = 1): Promise<API.CoursesResponse> {
  const res = await fetch(`/api/courses?page=${page}`);
  if (!res.ok) throw new Error('Failed to fetch courses');
  return res.json();
}

export async function createCourse(
  data: API.CreateCourseRequest
): Promise<Course> {
  const res = await fetch('/api/courses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create course');
  return res.json();
}
```

---

## Error Handling

### API Error Handling

```typescript
// lib/errors.ts

export class APIError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export function handleAPIError(error: unknown): NextResponse {
  if (error instanceof APIError) {
    return NextResponse.json(
      { error: error.message, code: error.code },
      { status: error.statusCode }
    );
  }
  
  console.error('Unexpected error:', error);
  return NextResponse.json(
    { error: 'Internal server error' },
    { status: 500 }
  );
}

// Usage in route
export async function GET(req: NextRequest) {
  try {
    const data = await fetchData();
    if (!data) {
      throw new APIError(404, 'Resource not found', 'NOT_FOUND');
    }
    return NextResponse.json(data);
  } catch (error) {
    return handleAPIError(error);
  }
}
```

### Client Error Handling

```typescript
// components/CourseForm.tsx

'use client';

import { useState } from 'react';
import { createCourse } from '@/lib/api/courses';

export function CourseForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    
    try {
      await createCourse({ title: 'New Course' });
      // Success handling...
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded">
          {error}
        </div>
      )}
      {/* Form fields... */}
    </form>
  );
}
```

---

## Code Examples

See [AI Integration Guide](./ai-integration-guide.md) for complete examples of:
- Audio recording components
- Speech-to-text integration
- Text-to-speech services
- Answer verification logic

---

## Related Documentation

- [Setup Guide](./setup-guide.md)
- [API Documentation](./api-documentation.md)
- [Testing Guide](./testing-guide.md)

---

**Status:** ✅ Production Ready  
**Last Updated:** January 14, 2026
