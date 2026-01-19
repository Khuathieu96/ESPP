import { POST } from '@/app/api/courses/[id]/lessons/route';
import { PUT, DELETE } from '@/app/api/courses/[id]/lessons/[lessonId]/route';
import { PATCH } from '@/app/api/courses/[id]/lessons/reorder/route';
import { connectDB } from '@/lib/db';
import Course from '@/models/Course';
import User from '@/models/User';
import { NextRequest } from 'next/server';
import { createMockAuthSession } from '../../../helpers/mock-auth';

// Mock NextAuth
jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}));

const { getServerSession } = require('next-auth');

describe('Lesson API Integration Tests', () => {
  let teacherId: string;
  let courseId: string;
  let lessonId: string;

  beforeAll(async () => {
    await connectDB();
  });

  beforeEach(async () => {
    // Clear database
    await Course.deleteMany({});
    await User.deleteMany({});

    // Create teacher user
    const teacher = await User.create({
      email: 'teacher@test.com',
      password: 'hashedpassword',
      name: 'Test Teacher',
      role: 'teacher',
    });
    teacherId = teacher._id.toString();

    // Create a course with initial lessons
    const course = await Course.create({
      title: 'Test Course',
      description: 'Test Description',
      teacherId: teacher._id,
      lessons: [
        {
          title: 'Lesson 1',
          description: 'First lesson',
          order: 1,
          content: 'Lesson 1 content',
        },
        {
          title: 'Lesson 2',
          description: 'Second lesson',
          order: 2,
          content: 'Lesson 2 content',
        },
      ],
    });
    courseId = course._id.toString();
    lessonId = course.lessons[0]._id?.toString() || '';

    // Mock authenticated session
    getServerSession.mockResolvedValue(createMockAuthSession(teacherId, 'teacher'));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/courses/[id]/lessons - Create Lesson', () => {
    it('should create a new lesson', async () => {
      const lessonData = {
        title: 'New Lesson',
        description: 'New lesson description',
        content: 'New lesson content',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons`,
        {
          method: 'POST',
          body: JSON.stringify(lessonData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await POST(request, { params: mockParams });
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.lesson).toBeDefined();
      expect(data.lesson.title).toBe(lessonData.title);
      expect(data.lesson.order).toBe(3); // Should be third lesson
    });

    it('should reject lesson without title', async () => {
      const lessonData = {
        description: 'Description without title',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons`,
        {
          method: 'POST',
          body: JSON.stringify(lessonData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await POST(request, { params: mockParams });

      expect(response.status).toBe(400);
    });

    it('should reject lesson with title exceeding 200 characters', async () => {
      const lessonData = {
        title: 'a'.repeat(201),
        description: 'Valid description',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons`,
        {
          method: 'POST',
          body: JSON.stringify(lessonData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await POST(request, { params: mockParams });

      expect(response.status).toBe(400);
    });

    it('should reject if user is not course owner', async () => {
      // Create another teacher
      const otherTeacher = await User.create({
        email: 'other@test.com',
        password: 'hashedpassword',
        name: 'Other Teacher',
        role: 'teacher',
      });

      getServerSession.mockResolvedValue(
        createMockAuthSession(otherTeacher._id.toString(), 'teacher')
      );

      const lessonData = {
        title: 'Unauthorized Lesson',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons`,
        {
          method: 'POST',
          body: JSON.stringify(lessonData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await POST(request, { params: mockParams });

      expect(response.status).toBe(403);
    });

    it('should allow admin to create lesson in any course', async () => {
      const admin = await User.create({
        email: 'admin@test.com',
        password: 'hashedpassword',
        name: 'Admin',
        role: 'admin',
      });

      getServerSession.mockResolvedValue(
        createMockAuthSession(admin._id.toString(), 'admin')
      );

      const lessonData = {
        title: 'Admin Lesson',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons`,
        {
          method: 'POST',
          body: JSON.stringify(lessonData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await POST(request, { params: mockParams });

      expect(response.status).toBe(201);
    });
  });

  describe('PUT /api/courses/[id]/lessons/[lessonId] - Update Lesson', () => {
    it('should update lesson title and description', async () => {
      const updateData = {
        title: 'Updated Lesson Title',
        description: 'Updated description',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons/${lessonId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId, lessonId });
      const response = await PUT(request, { params: mockParams });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.lesson.title).toBe(updateData.title);
      expect(data.lesson.description).toBe(updateData.description);
    });

    it('should reject update with invalid lesson ID', async () => {
      const updateData = {
        title: 'Updated Title',
      };

      const invalidLessonId = '507f1f77bcf86cd799439011';
      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons/${invalidLessonId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId, lessonId: invalidLessonId });
      const response = await PUT(request, { params: mockParams });

      expect(response.status).toBe(404);
    });

    it('should reject if user is not course owner', async () => {
      const otherTeacher = await User.create({
        email: 'other@test.com',
        password: 'hashedpassword',
        name: 'Other Teacher',
        role: 'teacher',
      });

      getServerSession.mockResolvedValue(
        createMockAuthSession(otherTeacher._id.toString(), 'teacher')
      );

      const updateData = {
        title: 'Unauthorized Update',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons/${lessonId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId, lessonId });
      const response = await PUT(request, { params: mockParams });

      expect(response.status).toBe(403);
    });
  });

  describe('DELETE /api/courses/[id]/lessons/[lessonId] - Delete Lesson', () => {
    it('should delete a lesson', async () => {
      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons/${lessonId}`,
        {
          method: 'DELETE',
        }
      );

      const mockParams = Promise.resolve({ id: courseId, lessonId });
      const response = await DELETE(request, { params: mockParams });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.message).toContain('deleted');

      // Verify lesson was removed
      const course = await Course.findById(courseId);
      expect(course?.lessons.length).toBe(1); // Should have 1 lesson left
    });

    it('should reject delete with invalid lesson ID', async () => {
      const invalidLessonId = '507f1f77bcf86cd799439011';
      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons/${invalidLessonId}`,
        {
          method: 'DELETE',
        }
      );

      const mockParams = Promise.resolve({ id: courseId, lessonId: invalidLessonId });
      const response = await DELETE(request, { params: mockParams });

      expect(response.status).toBe(404);
    });

    it('should reject if user is not course owner', async () => {
      const otherTeacher = await User.create({
        email: 'other@test.com',
        password: 'hashedpassword',
        name: 'Other Teacher',
        role: 'teacher',
      });

      getServerSession.mockResolvedValue(
        createMockAuthSession(otherTeacher._id.toString(), 'teacher')
      );

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons/${lessonId}`,
        {
          method: 'DELETE',
        }
      );

      const mockParams = Promise.resolve({ id: courseId, lessonId });
      const response = await DELETE(request, { params: mockParams });

      expect(response.status).toBe(403);
    });
  });

  describe('PATCH /api/courses/[id]/lessons/reorder - Reorder Lessons', () => {
    it('should reorder lessons', async () => {
      const course = await Course.findById(courseId);
      const reorderData = {
        lessonIds: [
          course!.lessons[1]._id?.toString(),
          course!.lessons[0]._id?.toString(),
        ],
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons/reorder`,
        {
          method: 'PATCH',
          body: JSON.stringify(reorderData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PATCH(request, { params: mockParams });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.lessons[0].order).toBe(1);
      expect(data.lessons[1].order).toBe(2);
    });

    it('should reject reorder with missing lesson IDs', async () => {
      const course = await Course.findById(courseId);
      const reorderData = {
        lessonIds: [course!.lessons[0]._id?.toString()], // Missing one lesson
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}/lessons/reorder`,
        {
          method: 'PATCH',
          body: JSON.stringify(reorderData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PATCH(request, { params: mockParams });

      expect(response.status).toBe(400);
    });
  });
});
