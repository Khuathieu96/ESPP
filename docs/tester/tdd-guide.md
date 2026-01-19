# Test-Driven Development (TDD) Guide

**Project:** English Speaking Practice Platform  
**Version:** 1.0.0  
**Approach:** Test First (Red-Green-Refactor)  
**Last Updated:** January 16, 2026

---

## Table of Contents

1. [TDD Philosophy & Workflow](#tdd-philosophy--workflow)
2. [Project Setup & Testing Infrastructure](#project-setup--testing-infrastructure)
3. [Sprint-by-Sprint TDD Plan](#sprint-by-sprint-tdd-plan)
4. [Test File Structure](#test-file-structure)
5. [TDD Examples by Feature](#tdd-examples-by-feature)
6. [Daily TDD Workflow](#daily-tdd-workflow)
7. [Best Practices](#best-practices)
8. [Common Pitfalls](#common-pitfalls)

---

## TDD Philosophy & Workflow

### The Red-Green-Refactor Cycle

```
┌──────────────────────────────────────────────────────┐
│               TDD CYCLE (Per Feature)                 │
├──────────────────────────────────────────────────────┤
│                                                       │
│  🔴 RED: Write Failing Test                          │
│  ├─ Write test for ONE specific behavior            │
│  ├─ Test MUST fail (feature doesn't exist yet)      │
│  └─ Confirms test is actually testing something     │
│           ↓                                          │
│  🟢 GREEN: Make It Pass                              │
│  ├─ Write MINIMUM code to pass the test             │
│  ├─ Don't worry about perfect code yet              │
│  └─ Get to green as fast as possible                │
│           ↓                                          │
│  🔵 REFACTOR: Make It Beautiful                      │
│  ├─ Improve code quality                            │
│  ├─ Remove duplication                              │
│  ├─ Test MUST still pass                            │
│  └─ Commit when tests pass                          │
│           ↓                                          │
│  ↻ REPEAT for next behavior                         │
│                                                       │
└──────────────────────────────────────────────────────┘
```

### Key Principles

1. **Never write code without a failing test first**
2. **Write the simplest test possible**
3. **Write only enough code to pass the test**
4. **Refactor only when tests are green**
5. **Commit after each green refactor**

---

## Project Setup & Testing Infrastructure

### Sprint 0: Foundation (Day 1-3)

#### Day 1: Initialize Project

```bash
# 1. Create Next.js project with TypeScript
npx create-next-app@latest espp --typescript --tailwind --app --src-dir

# 2. Navigate to project
cd espp

# 3. Install testing dependencies
npm install -D jest @jest/globals @types/jest
npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install -D jest-environment-jsdom
npm install -D ts-node ts-jest
npm install -D @playwright/test

# 4. Install MongoDB testing utilities
npm install -D mongodb-memory-server

# 5. Install API testing
npm install -D supertest @types/supertest
```

#### Day 2: Configure Testing Tools

**Create `jest.config.ts`:**

```typescript
import type { Config } from 'jest';
import nextJest from 'next/jest';

const createJestConfig = nextJest({
  dir: './',
});

const config: Config = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testMatch: [
    '**/__tests__/**/*.test.ts',
    '**/__tests__/**/*.test.tsx',
  ],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/types/**/*',
    '!src/**/*.stories.tsx',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
  testPathIgnorePatterns: ['/node_modules/', '/.next/', '/__tests__/e2e/'],
};

export default createJestConfig(config);
```

**Create `jest.setup.ts`:**

```typescript
import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// Polyfills for Node.js environment
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder as any;

// Mock environment variables
process.env.MONGODB_URI = 'mongodb://localhost:27017/test-espp';
process.env.NEXTAUTH_SECRET = 'test-secret-key-for-testing-only';
process.env.NEXTAUTH_URL = 'http://localhost:3000';
process.env.NODE_ENV = 'test';

// Mock window.matchMedia for responsive components
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock Web Audio API for audio recording tests
global.AudioContext = jest.fn().mockImplementation(() => ({
  createMediaStreamSource: jest.fn(),
  createAnalyser: jest.fn(),
  close: jest.fn(),
}));

global.MediaRecorder = jest.fn().mockImplementation(() => ({
  start: jest.fn(),
  stop: jest.fn(),
  ondataavailable: null,
  onstop: null,
  state: 'inactive',
}));
```

**Create `playwright.config.ts`:**

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './__tests__/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['list']
  ],
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
```

**Update `package.json` scripts:**

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    
    "test": "jest --watch",
    "test:ci": "jest --ci --coverage",
    "test:unit": "jest --testPathPattern=__tests__/unit",
    "test:integration": "jest --testPathPattern=__tests__/integration",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:debug": "playwright test --debug",
    "test:all": "npm run test:ci && npm run test:e2e",
    
    "db:setup": "ts-node scripts/setup-db.ts",
    "db:seed": "ts-node scripts/seed-db.ts",
    "db:reset": "ts-node scripts/reset-db.ts"
  }
}
```

#### Day 3: Create Test Utilities

**Create `__tests__/helpers/db-helper.ts`:**

```typescript
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer: MongoMemoryServer;

export async function connectTestDB() {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
}

export async function disconnectTestDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (mongoServer) {
    await mongoServer.stop();
  }
}

export async function clearTestDB() {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
}
```

**Create `__tests__/helpers/test-factories.ts`:**

```typescript
import bcrypt from 'bcryptjs';

export const testData = {
  user: {
    teacher: {
      email: 'teacher@test.com',
      password: 'Password123!',
      name: 'Test Teacher',
      role: 'teacher',
    },
    student: {
      email: 'student@test.com',
      password: 'Password123!',
      name: 'Test Student',
      role: 'student',
    },
  },
  course: {
    valid: {
      title: 'English A1 Basics',
      description: 'Beginner English course for Vietnamese students',
    },
    minimal: {
      title: 'ABC',
    },
    maxLength: {
      title: 'A'.repeat(200),
    },
  },
  lesson: {
    valid: {
      title: 'Greetings and Introductions',
      content: 'Learn how to greet people and introduce yourself',
      order: 1,
    },
  },
};

export async function createTestUser(data = testData.user.teacher) {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return {
    ...data,
    password: hashedPassword,
  };
}

export function createMockSession(userId: string, role: string = 'teacher') {
  return {
    user: {
      id: userId,
      email: 'test@test.com',
      role,
    },
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };
}
```

---

## Sprint-by-Sprint TDD Plan

### Sprint 1: Authentication & User Management (Week 1)

**Goal:** Teachers can register, login, and manage their profile

#### Test Files to Create (In Order):

```
__tests__/
├── unit/
│   ├── lib/
│   │   ├── validators.test.ts          # Day 1
│   │   └── auth/
│   │       ├── password.test.ts         # Day 1
│   │       └── session.test.ts          # Day 2
│   └── models/
│       └── User.test.ts                 # Day 2
├── integration/
│   └── api/
│       └── auth/
│           ├── register.test.ts         # Day 3
│           ├── login.test.ts            # Day 4
│           └── me.test.ts               # Day 4
└── e2e/
    └── auth/
        └── authentication.spec.ts       # Day 5
```

#### Day-by-Day TDD Breakdown:

**Day 1: Input Validators (Pure Functions)**

🔴 **Write Test:**
```typescript
// __tests__/unit/lib/validators.test.ts

describe('Email Validator', () => {
  it('should accept valid email', () => {
    expect(validateEmail('test@example.com')).toEqual({ valid: true });
  });

  it('should reject invalid email format', () => {
    const result = validateEmail('invalid-email');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Invalid email format');
  });

  it('should reject empty email', () => {
    const result = validateEmail('');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Email is required');
  });
});

describe('Password Validator', () => {
  it('should accept strong password', () => {
    expect(validatePassword('Password123!')).toEqual({ valid: true });
  });

  it('should reject password less than 8 characters', () => {
    const result = validatePassword('Pass1!');
    expect(result.valid).toBe(false);
    expect(result.error).toContain('at least 8 characters');
  });

  it('should require at least one uppercase letter', () => {
    const result = validatePassword('password123!');
    expect(result.valid).toBe(false);
    expect(result.error).toContain('uppercase');
  });
});
```

🟢 **Implement:**
```typescript
// src/lib/validators.ts

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateEmail(email: string): ValidationResult {
  if (!email || email.trim() === '') {
    return { valid: false, error: 'Email is required' };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }
  
  return { valid: true };
}

export function validatePassword(password: string): ValidationResult {
  if (!password || password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters' };
  }
  
  if (!/[A-Z]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one uppercase letter' };
  }
  
  if (!/[a-z]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one lowercase letter' };
  }
  
  if (!/[0-9]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one number' };
  }
  
  return { valid: true };
}
```

🔵 **Refactor:** Extract regex constants, add TypeScript strict types

**Day 2: User Model**

🔴 **Write Test:**
```typescript
// __tests__/unit/models/User.test.ts

import { connectTestDB, disconnectTestDB, clearTestDB } from '@/__tests__/helpers/db-helper';
import User from '@/models/User';

describe('User Model', () => {
  beforeAll(async () => {
    await connectTestDB();
  });

  afterAll(async () => {
    await disconnectTestDB();
  });

  afterEach(async () => {
    await clearTestDB();
  });

  describe('Schema Validation', () => {
    it('should create user with valid data', async () => {
      const userData = {
        email: 'teacher@test.com',
        password: 'hashedPassword123',
        name: 'Test Teacher',
        role: 'teacher',
      };

      const user = await User.create(userData);
      
      expect(user.email).toBe(userData.email);
      expect(user.name).toBe(userData.name);
      expect(user.role).toBe('teacher');
      expect(user._id).toBeDefined();
    });

    it('should require email field', async () => {
      const userData = {
        password: 'hashedPassword123',
        name: 'Test User',
      };

      await expect(User.create(userData)).rejects.toThrow();
    });

    it('should require password field', async () => {
      const userData = {
        email: 'test@test.com',
        name: 'Test User',
      };

      await expect(User.create(userData)).rejects.toThrow();
    });

    it('should enforce unique email', async () => {
      const userData = {
        email: 'duplicate@test.com',
        password: 'hashedPassword123',
        name: 'User 1',
        role: 'teacher',
      };

      await User.create(userData);
      await expect(User.create(userData)).rejects.toThrow(/duplicate/i);
    });

    it('should default role to student', async () => {
      const userData = {
        email: 'test@test.com',
        password: 'hashedPassword123',
        name: 'Test User',
      };

      const user = await User.create(userData);
      expect(user.role).toBe('student');
    });

    it('should only allow valid roles', async () => {
      const userData = {
        email: 'test@test.com',
        password: 'hashedPassword123',
        name: 'Test User',
        role: 'invalid-role',
      };

      await expect(User.create(userData)).rejects.toThrow();
    });

    it('should trim email and convert to lowercase', async () => {
      const userData = {
        email: '  TEST@EXAMPLE.COM  ',
        password: 'hashedPassword123',
        name: 'Test User',
      };

      const user = await User.create(userData);
      expect(user.email).toBe('test@example.com');
    });
  });

  describe('Instance Methods', () => {
    it('should have comparePassword method', async () => {
      const user = await User.create({
        email: 'test@test.com',
        password: 'hashedPassword',
        name: 'Test',
      });

      expect(typeof user.comparePassword).toBe('function');
    });

    it('should not return password in JSON', async () => {
      const user = await User.create({
        email: 'test@test.com',
        password: 'hashedPassword',
        name: 'Test',
      });

      const userJSON = user.toJSON();
      expect(userJSON.password).toBeUndefined();
    });
  });
});
```

🟢 **Implement:**
```typescript
// src/models/User.ts

import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  role: 'teacher' | 'student' | 'admin';
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    role: {
      type: String,
      enum: {
        values: ['teacher', 'student', 'admin'],
        message: '{VALUE} is not a valid role',
      },
      default: 'student',
    },
  },
  {
    timestamps: true,
  }
);

// Remove password from JSON responses
UserSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  return user;
};

// Method to compare passwords
UserSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
```

**Day 3: Register API**

🔴 **Write Test:**
```typescript
// __tests__/integration/api/auth/register.test.ts

import { POST } from '@/app/api/auth/register/route';
import { connectTestDB, disconnectTestDB, clearTestDB } from '@/__tests__/helpers/db-helper';
import User from '@/models/User';

describe('POST /api/auth/register', () => {
  beforeAll(async () => {
    await connectTestDB();
  });

  afterAll(async () => {
    await disconnectTestDB();
  });

  afterEach(async () => {
    await clearTestDB();
  });

  it('should register new teacher successfully', async () => {
    const request = new Request('http://localhost/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email: 'teacher@test.com',
        password: 'Password123!',
        name: 'Test Teacher',
        role: 'teacher',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.user).toBeDefined();
    expect(data.user.email).toBe('teacher@test.com');
    expect(data.user.password).toBeUndefined(); // Should not return password
  });

  it('should hash password before saving', async () => {
    const password = 'Password123!';
    const request = new Request('http://localhost/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email: 'teacher@test.com',
        password,
        name: 'Test Teacher',
      }),
    });

    await POST(request);
    
    const user = await User.findOne({ email: 'teacher@test.com' });
    expect(user?.password).not.toBe(password);
    expect(user?.password.startsWith('$2')).toBe(true); // bcrypt hash
  });

  it('should return 409 for duplicate email', async () => {
    // Create first user
    await User.create({
      email: 'existing@test.com',
      password: 'hashedPassword',
      name: 'Existing User',
    });

    // Try to register with same email
    const request = new Request('http://localhost/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email: 'existing@test.com',
        password: 'Password123!',
        name: 'New User',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(409);
    expect(data.error).toContain('already exists');
  });

  it('should return 400 for invalid email', async () => {
    const request = new Request('http://localhost/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email: 'invalid-email',
        password: 'Password123!',
        name: 'Test User',
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
  });

  it('should return 400 for weak password', async () => {
    const request = new Request('http://localhost/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email: 'test@test.com',
        password: 'weak',
        name: 'Test User',
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
  });

  it('should return 400 for missing required fields', async () => {
    const request = new Request('http://localhost/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email: 'test@test.com',
        // Missing password and name
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
  });
});
```

🟢 **Implement:**
```typescript
// src/app/api/auth/register/route.ts

import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import { validateEmail, validatePassword } from '@/lib/validators';

export async function POST(request: Request) {
  try {
    const { email, password, name, role } = await request.json();

    // Validate required fields
    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Email, password, and name are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      return NextResponse.json(
        { error: emailValidation.error },
        { status: 400 }
      );
    }

    // Validate password strength
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      return NextResponse.json(
        { error: passwordValidation.error },
        { status: 400 }
      );
    }

    // Connect to database
    await connectDB();

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      name,
      role: role || 'student',
    });

    return NextResponse.json(
      { 
        user: user.toJSON(),
        message: 'User registered successfully'
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

**Day 4-5: Continue with Login, Session, and E2E tests**

---

### Sprint 2: Course Management (Week 2)

**Goal:** Teachers can create, list, edit, and delete courses

#### Test Files to Create:

```
__tests__/
├── unit/
│   ├── lib/
│   │   └── validators/
│   │       └── course-validators.test.ts  # Day 1
│   └── models/
│       ├── Course.test.ts                  # Day 1-2
│       └── Lesson.test.ts                  # Day 2
├── integration/
│   └── api/
│       └── courses/
│           ├── create.test.ts              # Day 2-3
│           ├── list.test.ts                # Day 3
│           ├── [id]/
│           │   ├── get.test.ts             # Day 3
│           │   ├── update.test.ts          # Day 4
│           │   └── delete.test.ts          # Day 4
│           └── lessons/
│               └── create.test.ts          # Day 4
└── e2e/
    └── teacher/
        └── course-management.spec.ts       # Day 5
```

#### Day 1: Course Model Tests

🔴 **Write Test:**
```typescript
// __tests__/unit/models/Course.test.ts

import { connectTestDB, disconnectTestDB, clearTestDB } from '@/__tests__/helpers/db-helper';
import Course from '@/models/Course';
import User from '@/models/User';

describe('Course Model', () => {
  let teacherId: string;

  beforeAll(async () => {
    await connectTestDB();
    // Create a teacher for course ownership
    const teacher = await User.create({
      email: 'teacher@test.com',
      password: 'hashedPassword',
      name: 'Test Teacher',
      role: 'teacher',
    });
    teacherId = teacher._id.toString();
  });

  afterAll(async () => {
    await disconnectTestDB();
  });

  afterEach(async () => {
    await Course.deleteMany({});
  });

  describe('Schema Validation', () => {
    it('should create course with valid data', async () => {
      const courseData = {
        title: 'English A1 Basics',
        description: 'Beginner course',
        teacherId,
      };

      const course = await Course.create(courseData);
      
      expect(course.title).toBe(courseData.title);
      expect(course.description).toBe(courseData.description);
      expect(course.teacherId.toString()).toBe(teacherId);
      expect(course._id).toBeDefined();
    });

    it('should require title field', async () => {
      const courseData = {
        description: 'Course without title',
        teacherId,
      };

      await expect(Course.create(courseData)).rejects.toThrow();
    });

    it('should require teacherId field', async () => {
      const courseData = {
        title: 'English A1',
        description: 'No teacher',
      };

      await expect(Course.create(courseData)).rejects.toThrow();
    });

    it('should accept minimum valid title (3 chars)', async () => {
      const courseData = {
        title: 'ABC',
        teacherId,
      };

      const course = await Course.create(courseData);
      expect(course.title).toBe('ABC');
    });

    it('should reject title less than 3 characters', async () => {
      const courseData = {
        title: 'AB',
        teacherId,
      };

      await expect(Course.create(courseData)).rejects.toThrow(/at least 3/);
    });

    it('should accept maximum valid title (200 chars)', async () => {
      const courseData = {
        title: 'A'.repeat(200),
        teacherId,
      };

      const course = await Course.create(courseData);
      expect(course.title.length).toBe(200);
    });

    it('should reject title over 200 characters', async () => {
      const courseData = {
        title: 'A'.repeat(201),
        teacherId,
      };

      await expect(Course.create(courseData)).rejects.toThrow(/maximum.*200/);
    });

    it('should allow description to be optional', async () => {
      const courseData = {
        title: 'Course without description',
        teacherId,
      };

      const course = await Course.create(courseData);
      expect(course.description).toBeUndefined();
    });

    it('should trim whitespace from title', async () => {
      const courseData = {
        title: '  English A1  ',
        teacherId,
      };

      const course = await Course.create(courseData);
      expect(course.title).toBe('English A1');
    });

    it('should allow duplicate titles', async () => {
      const courseData = {
        title: 'English A1',
        teacherId,
      };

      await Course.create(courseData);
      const course2 = await Course.create(courseData);
      
      expect(course2.title).toBe('English A1');
    });
  });

  describe('Virtual Fields', () => {
    it('should have lessonsCount virtual field', async () => {
      const course = await Course.create({
        title: 'Test Course',
        teacherId,
      });

      expect(course.lessonsCount).toBeDefined();
      expect(typeof course.lessonsCount).toBe('number');
    });
  });

  describe('Timestamps', () => {
    it('should automatically add createdAt and updatedAt', async () => {
      const course = await Course.create({
        title: 'Test Course',
        teacherId,
      });

      expect(course.createdAt).toBeInstanceOf(Date);
      expect(course.updatedAt).toBeInstanceOf(Date);
    });
  });
});
```

🟢 **Implement:**
```typescript
// src/models/Course.ts

import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ICourse extends Document {
  title: string;
  description?: string;
  teacherId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  lessonsCount: number;
}

const CourseSchema = new Schema<ICourse>(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Teacher ID is required'],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for lessons count
CourseSchema.virtual('lessonsCount', {
  ref: 'Lesson',
  localField: '_id',
  foreignField: 'courseId',
  count: true,
});

export default mongoose.models.Course || 
  mongoose.model<ICourse>('Course', CourseSchema);
```

#### Day 2-3: API Integration Tests

🔴 **Write Test:**
```typescript
// __tests__/integration/api/courses/create.test.ts

import { POST } from '@/app/api/courses/route';
import { connectTestDB, disconnectTestDB, clearTestDB } from '@/__tests__/helpers/db-helper';
import { createMockSession } from '@/__tests__/helpers/test-factories';
import User from '@/models/User';
import Course from '@/models/Course';

// Mock NextAuth
jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}));

import { getServerSession } from 'next-auth';
const mockGetServerSession = getServerSession as jest.MockedFunction<typeof getServerSession>;

describe('POST /api/courses', () => {
  let teacherId: string;

  beforeAll(async () => {
    await connectTestDB();
    const teacher = await User.create({
      email: 'teacher@test.com',
      password: 'hashedPassword',
      name: 'Test Teacher',
      role: 'teacher',
    });
    teacherId = teacher._id.toString();
  });

  afterAll(async () => {
    await disconnectTestDB();
  });

  afterEach(async () => {
    await clearTestDB();
    jest.clearAllMocks();
  });

  it('should create course successfully', async () => {
    mockGetServerSession.mockResolvedValue(
      createMockSession(teacherId, 'teacher')
    );

    const request = new Request('http://localhost/api/courses', {
      method: 'POST',
      body: JSON.stringify({
        title: 'English A1 Basics',
        description: 'Beginner course',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.course).toBeDefined();
    expect(data.course.title).toBe('English A1 Basics');
    expect(data.course.teacherId).toBe(teacherId);
  });

  it('should return 401 if not authenticated', async () => {
    mockGetServerSession.mockResolvedValue(null);

    const request = new Request('http://localhost/api/courses', {
      method: 'POST',
      body: JSON.stringify({
        title: 'English A1',
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(401);
  });

  it('should return 403 if not a teacher', async () => {
    mockGetServerSession.mockResolvedValue(
      createMockSession(teacherId, 'student')
    );

    const request = new Request('http://localhost/api/courses', {
      method: 'POST',
      body: JSON.stringify({
        title: 'English A1',
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(403);
  });

  it('should return 400 for missing title', async () => {
    mockGetServerSession.mockResolvedValue(
      createMockSession(teacherId, 'teacher')
    );

    const request = new Request('http://localhost/api/courses', {
      method: 'POST',
      body: JSON.stringify({
        description: 'No title',
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
  });

  it('should return 400 for title too short', async () => {
    mockGetServerSession.mockResolvedValue(
      createMockSession(teacherId, 'teacher')
    );

    const request = new Request('http://localhost/api/courses', {
      method: 'POST',
      body: JSON.stringify({
        title: 'AB', // Only 2 chars
      }),
    });

    const response = await POST(request);
    const data = await response.json();
    
    expect(response.status).toBe(400);
    expect(data.error).toContain('at least 3');
  });
});
```

---

## Test File Structure

```
project-root/
├── __tests__/
│   ├── helpers/
│   │   ├── db-helper.ts              # Database utilities
│   │   ├── test-factories.ts         # Test data factories
│   │   ├── api-helper.ts             # API test utilities
│   │   └── mock-auth.ts              # Auth mocking
│   ├── unit/
│   │   ├── lib/
│   │   │   ├── validators.test.ts
│   │   │   ├── auth/
│   │   │   │   ├── password.test.ts
│   │   │   │   └── session.test.ts
│   │   │   └── ai/
│   │   │       ├── answer-verification.test.ts
│   │   │       └── speech-analysis.test.ts
│   │   ├── models/
│   │   │   ├── User.test.ts
│   │   │   ├── Course.test.ts
│   │   │   ├── Lesson.test.ts
│   │   │   ├── Homework.test.ts
│   │   │   └── Task.test.ts
│   │   ├── components/
│   │   │   ├── CourseForm.test.tsx
│   │   │   ├── LessonCard.test.tsx
│   │   │   └── AudioRecorder.test.tsx
│   │   └── hooks/
│   │       ├── useAudioRecorder.test.ts
│   │       └── useSpeechRecognition.test.ts
│   ├── integration/
│   │   └── api/
│   │       ├── auth/
│   │       │   ├── register.test.ts
│   │       │   └── login.test.ts
│   │       ├── courses/
│   │       │   ├── create.test.ts
│   │       │   ├── list.test.ts
│   │       │   └── [id]/
│   │       │       ├── get.test.ts
│   │       │       ├── update.test.ts
│   │       │       └── delete.test.ts
│   │       ├── lessons/
│   │       └── submissions/
│   └── e2e/
│       ├── auth/
│       │   └── authentication.spec.ts
│       ├── teacher/
│       │   ├── course-management.spec.ts
│       │   ├── lesson-creation.spec.ts
│       │   └── conversation-builder.spec.ts
│       └── student/
│           ├── practice-session.spec.ts
│           └── submission.spec.ts
├── src/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── models/
│   └── types/
├── jest.config.ts
├── jest.setup.ts
└── playwright.config.ts
```

---

## Daily TDD Workflow

### Morning (9:00 AM - 12:00 PM)

```bash
# 1. Pull latest code
git pull origin main

# 2. Create feature branch
git checkout -b feature/story-1.1-create-course

# 3. Start test watch mode
npm run test

# 4. Write first failing test (🔴 RED)
# Edit: __tests__/unit/models/Course.test.ts
# Write ONE test that describes desired behavior

# 5. Run test - it should FAIL
npm run test:unit

# 6. Write minimum code to pass (🟢 GREEN)
# Edit: src/models/Course.ts
# Write simplest implementation

# 7. Run test - it should PASS
npm run test:unit

# 8. Commit
git add .
git commit -m "test: add Course model validation test
git commit -m "feat: implement Course model with validation"
```

### Afternoon (1:00 PM - 5:00 PM)

```bash
# 9. Refactor code (🔵 REFACTOR)
# Improve code quality while keeping tests green

# 10. Run all tests
npm run test:ci

# 11. Write integration tests
# Edit: __tests__/integration/api/courses/create.test.ts

# 12. Implement API route
# Edit: src/app/api/courses/route.ts

# 13. Check test coverage
npm run test:ci

# 14. Push and create PR
git push origin feature/story-1.1-create-course

# 15. Create pull request with checklist:
# - [ ] All tests pass
# - [ ] Coverage >= 70%
# - [ ] No linting errors
# - [ ] Manual testing done
```

### End of Day Checklist

- [ ] All tests passing
- [ ] Code committed to feature branch
- [ ] Coverage report reviewed
- [ ] Tomorrow's tasks identified

---

## Best Practices

### 1. Test Naming Convention

```typescript
// ✅ GOOD: Descriptive, behavior-focused
it('should create course with valid title and description', () => {
  // ...
});

it('should return 400 error when title is empty', () => {
  // ...
});

it('should hash password before saving to database', () => {
  // ...
});

// ❌ BAD: Implementation-focused, vague
it('works', () => {
  // ...
});

it('test1', () => {
  // ...
});

it('should call bcrypt', () => {
  // ...
});
```

### 2. Arrange-Act-Assert Pattern

```typescript
it('should create course successfully', async () => {
  // ARRANGE: Setup test data
  const courseData = {
    title: 'English A1',
    description: 'Beginner course',
  };

  // ACT: Execute the behavior
  const course = await Course.create(courseData);

  // ASSERT: Verify the outcome
  expect(course.title).toBe('English A1');
  expect(course._id).toBeDefined();
});
```

### 3. One Assertion Per Test (When Possible)

```typescript
// ✅ GOOD: Each test has clear focus
it('should create course with valid title', async () => {
  const course = await Course.create({ title: 'Test', teacherId });
  expect(course.title).toBe('Test');
});

it('should generate ID for new course', async () => {
  const course = await Course.create({ title: 'Test', teacherId });
  expect(course._id).toBeDefined();
});

// ⚠️ ACCEPTABLE: Related assertions
it('should create course with all fields', async () => {
  const course = await Course.create({
    title: 'Test',
    description: 'Description',
    teacherId,
  });
  
  expect(course.title).toBe('Test');
  expect(course.description).toBe('Description');
  expect(course.teacherId).toBe(teacherId);
});
```

### 4. Test Data Independence

```typescript
// ✅ GOOD: Each test creates its own data
describe('Course API', () => {
  afterEach(async () => {
    await Course.deleteMany({});
  });

  it('should create course', async () => {
    const course = await Course.create({ title: 'Test 1', teacherId });
    expect(course.title).toBe('Test 1');
  });

  it('should update course', async () => {
    const course = await Course.create({ title: 'Test 2', teacherId });
    // ... test update
  });
});

// ❌ BAD: Tests depend on execution order
describe('Course API', () => {
  let courseId: string;

  it('should create course', async () => {
    const course = await Course.create({ title: 'Test', teacherId });
    courseId = course._id; // Shared state!
  });

  it('should update course', async () => {
    // Depends on previous test
    await Course.findByIdAndUpdate(courseId, { title: 'Updated' });
  });
});
```

### 5. Mock External Dependencies

```typescript
// ✅ GOOD: Mock external services
jest.mock('@/lib/openai', () => ({
  analyzeSpeech: jest.fn().mockResolvedValue({
    score: 0.95,
    feedback: 'Great pronunciation',
  }),
}));

it('should analyze speech and return feedback', async () => {
  const result = await analyzeSpeechSubmission(audioData);
  expect(result.score).toBe(0.95);
});
```

---

## Common Pitfalls

### ❌ Pitfall 1: Writing All Tests Before Any Code

```typescript
// WRONG: Writing 50 tests before any implementation
describe('Course Model', () => {
  it('test 1...', () => {});
  it('test 2...', () => {});
  // ... 48 more tests
  it('test 50...', () => {});
});

// Then trying to implement everything at once
```

**✅ Solution:** Write ONE test, make it pass, then next test

---

### ❌ Pitfall 2: Testing Implementation Details

```typescript
// WRONG: Testing internal method names
it('should call _validateTitle internally', () => {
  const spy = jest.spyOn(Course.prototype, '_validateTitle');
  Course.create({ title: 'Test', teacherId });
  expect(spy).toHaveBeenCalled();
});

// ✅ RIGHT: Test public behavior
it('should reject title less than 3 characters', async () => {
  await expect(
    Course.create({ title: 'AB', teacherId })
  ).rejects.toThrow(/at least 3/);
});
```

---

### ❌ Pitfall 3: No Database Cleanup

```typescript
// WRONG: Tests affect each other
it('should list courses', async () => {
  // Finds courses from previous tests!
  const courses = await Course.find({});
  expect(courses.length).toBe(1); // Flaky!
});

// ✅ RIGHT: Clean database between tests
afterEach(async () => {
  await clearTestDB();
});
```

---

### ❌ Pitfall 4: Testing Too Many Things

```typescript
// WRONG: God test
it('should handle complete course lifecycle', async () => {
  const course = await Course.create({ title: 'Test', teacherId });
  const updated = await Course.findByIdAndUpdate(course._id, { title: 'New' });
  const lesson = await Lesson.create({ courseId: course._id, title: 'L1' });
  const homework = await Homework.create({ lessonId: lesson._id });
  // ... 50 more lines
});

// ✅ RIGHT: Small, focused tests
it('should create course', async () => {
  const course = await Course.create({ title: 'Test', teacherId });
  expect(course._id).toBeDefined();
});

it('should update course title', async () => {
  const course = await Course.create({ title: 'Old', teacherId });
  const updated = await Course.findByIdAndUpdate(
    course._id,
    { title: 'New' },
    { new: true }
  );
  expect(updated?.title).toBe('New');
});
```

---

## Success Metrics

Track these metrics to measure TDD effectiveness:

| Metric | Target | How to Measure |
|--------|--------|----------------|
| **Test Coverage** | 70%+ | `npm run test:ci --coverage` |
| **Tests Pass Rate** | 100% | CI pipeline |
| **Test Execution Time** | < 30s for unit | `npm run test:unit` |
| **Defect Escape Rate** | < 5% | Post-release bugs |
| **Code Review Time** | < 1 hour | PR review duration |

---

## Next Steps

After creating this TDD guide:

1. **Set up project infrastructure** (Sprint 0, Day 1-3)
2. **Begin Sprint 1** following the day-by-day plan
3. **Review progress daily** in standup meetings
4. **Adjust approach** based on team feedback

**Remember:** TDD is a discipline. It feels slow at first but pays off with fewer bugs and faster development over time.

---

**Questions?** Refer to:
- [Test Strategy Document](test-strategy.md)
- [Test Cases](test-cases.md)
- [Implementation Plan](../project-management/implementation-plan.md)
