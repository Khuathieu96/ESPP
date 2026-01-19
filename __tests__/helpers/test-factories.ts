import bcrypt from 'bcryptjs';

/**
 * Test data factories for consistent test data generation
 */

export const testData = {
  user: {
    teacher: {
      email: 'teacher@test.com',
      password: 'Password123!',
      name: 'Test Teacher',
      role: 'teacher' as const,
    },
    student: {
      email: 'student@test.com',
      password: 'Password123!',
      name: 'Test Student',
      role: 'student' as const,
    },
    admin: {
      email: 'admin@test.com',
      password: 'Password123!',
      name: 'Test Admin',
      role: 'admin' as const,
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
      description: 'B'.repeat(1000),
    },
  },
  lesson: {
    valid: {
      title: 'Greetings and Introductions',
      content: 'Learn how to greet people and introduce yourself',
      order: 1,
    },
  },
  homework: {
    valid: {
      title: 'Practice Greetings',
      instructions: 'Thực hành các câu chào hỏi cơ bản',
    },
  },
  task: {
    valid: {
      title: 'Task 1: Basic Greeting',
      order: 1,
    },
  },
  scriptLine: {
    botLine: {
      speaker: 'bot' as const,
      text: 'Hello! How are you today?',
      order: 1,
    },
    studentLine: {
      speaker: 'student' as const,
      expectedAnswer: "I'm fine, thank you",
      acceptableAnswers: ["I'm good, thanks", "I am fine", "I'm okay"],
      order: 2,
    },
  },
};

/**
 * Create a test user with hashed password
 */
export async function createTestUser(data = testData.user.teacher) {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return {
    ...data,
    password: hashedPassword,
  };
}

/**
 * Create mock NextAuth session for testing authenticated routes
 */
export function createMockSession(userId: string, role: string = 'teacher') {
  return {
    user: {
      id: userId,
      email: `${role}@test.com`,
      name: `Test ${role}`,
      role,
    },
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };
}

/**
 * Generate random test email
 */
export function generateTestEmail(prefix: string = 'test') {
  const random = Math.random().toString(36).substring(7);
  return `${prefix}-${random}@test.com`;
}

/**
 * Generate random test data
 */
export function generateRandomString(length: number = 10) {
  return Math.random().toString(36).substring(2, 2 + length);
}

/**
 * Create test course data with teacherId
 */
export function createTestCourse(teacherId: string, overrides = {}) {
  return {
    ...testData.course.valid,
    teacherId,
    ...overrides,
  };
}

/**
 * Create test lesson data with courseId
 */
export function createTestLesson(courseId: string, overrides = {}) {
  return {
    ...testData.lesson.valid,
    courseId,
    ...overrides,
  };
}

/**
 * Create test homework data with lessonId
 */
export function createTestHomework(lessonId: string, overrides = {}) {
  return {
    ...testData.homework.valid,
    lessonId,
    ...overrides,
  };
}
