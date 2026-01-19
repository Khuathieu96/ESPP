import { PUT } from '@/app/api/courses/[id]/route';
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

describe('Course API - PUT /api/courses/[id]', () => {
  let teacherId: string;
  let courseId: string;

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

    // Create a course
    const course = await Course.create({
      title: 'Original Course Title',
      description: 'Original course description',
      teacherId: teacher._id,
      lessons: [],
    });
    courseId = course._id.toString();

    // Mock authenticated session
    getServerSession.mockResolvedValue(createMockAuthSession(teacherId, 'teacher'));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Success Cases', () => {
    it('should update course title and description', async () => {
      const updateData = {
        title: 'Updated Course Title',
        description: 'Updated course description',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.course.title).toBe(updateData.title);
      expect(data.course.description).toBe(updateData.description);
    });

    it('should update only title', async () => {
      const updateData = {
        title: 'New Title Only',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.course.title).toBe(updateData.title);
      expect(data.course.description).toBe('Original course description');
    });

    it('should update only description', async () => {
      const updateData = {
        description: 'New Description Only',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.course.title).toBe('Original Course Title');
      expect(data.course.description).toBe(updateData.description);
    });

    it('should trim whitespace from title and description', async () => {
      const updateData = {
        title: '  Whitespace Title  ',
        description: '  Whitespace Description  ',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.course.title).toBe('Whitespace Title');
      expect(data.course.description).toBe('Whitespace Description');
    });

    it('should allow admin to update any course', async () => {
      const admin = await User.create({
        email: 'admin@test.com',
        password: 'hashedpassword',
        name: 'Admin',
        role: 'admin',
      });

      getServerSession.mockResolvedValue(
        createMockAuthSession(admin._id.toString(), 'admin')
      );

      const updateData = {
        title: 'Admin Updated Title',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });

      expect(response.status).toBe(200);
    });
  });

  describe('Validation Errors', () => {
    it('should reject empty title', async () => {
      const updateData = {
        title: '',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });

      expect(response.status).toBe(400);
    });

    it('should reject whitespace-only title', async () => {
      const updateData = {
        title: '   ',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });

      expect(response.status).toBe(400);
    });

    it('should reject title exceeding 200 characters', async () => {
      const updateData = {
        title: 'a'.repeat(201),
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });

      expect(response.status).toBe(400);
    });

    it('should reject description exceeding 2000 characters', async () => {
      const updateData = {
        description: 'a'.repeat(2001),
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });

      expect(response.status).toBe(400);
    });
  });

  describe('Authorization', () => {
    it('should reject unauthenticated requests', async () => {
      getServerSession.mockResolvedValue(null);

      const updateData = {
        title: 'Unauthorized Update',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });

      expect(response.status).toBe(401);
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
        `http://localhost:3000/api/courses/${courseId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: courseId });
      const response = await PUT(request, { params: mockParams });

      expect(response.status).toBe(403);
    });
  });

  describe('Error Cases', () => {
    it('should return 404 for non-existent course', async () => {
      const fakeId = '507f1f77bcf86cd799439011';
      const updateData = {
        title: 'Update Non-existent',
      };

      const request = new NextRequest(
        `http://localhost:3000/api/courses/${fakeId}`,
        {
          method: 'PUT',
          body: JSON.stringify(updateData),
        }
      );

      const mockParams = Promise.resolve({ id: fakeId });
      const response = await PUT(request, { params: mockParams });

      expect(response.status).toBe(404);
    });
  });
});
