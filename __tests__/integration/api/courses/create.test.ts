import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { POST } from '@/app/api/courses/route';
import Course from '@/models/Course';
import User from '@/models/User';
import { getServerSession } from 'next-auth';

jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}));

describe('/api/courses - POST', () => {
  let mongoServer: MongoMemoryServer;
  let teacherUser: any;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  beforeEach(async () => {
    await Course.deleteMany({});
    await User.deleteMany({});

    teacherUser = await User.create({
      email: 'teacher@example.com',
      password: 'password123',
      name: 'Test Teacher',
      role: 'teacher',
    });

    (getServerSession as jest.Mock).mockReset();
  });

  it('should create a course successfully with valid data', async () => {
    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: teacherUser._id.toString(),
        email: teacherUser.email,
        role: 'teacher',
      },
    });

    const request = new Request('http://localhost:3000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'English for Beginners',
        description: 'A comprehensive course for English beginners',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.course).toBeDefined();
    expect(data.course.title).toBe('English for Beginners');
    expect(data.course.description).toBe('A comprehensive course for English beginners');
    expect(data.course.teacherId).toBe(teacherUser._id.toString());
  });

  it('should return 401 if user is not authenticated', async () => {
    (getServerSession as jest.Mock).mockResolvedValue(null);

    const request = new Request('http://localhost:3000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'English for Beginners',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(401);
    expect(data.error).toBe('Unauthorized');
  });

  it('should return 403 if user is not a teacher or admin', async () => {
    const studentUser = await User.create({
      email: 'student@example.com',
      password: 'password123',
      name: 'Test Student',
      role: 'student',
    });

    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: studentUser._id.toString(),
        email: studentUser.email,
        role: 'student',
      },
    });

    const request = new Request('http://localhost:3000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'English for Beginners',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(403);
    expect(data.error).toBe('Forbidden: Only teachers and admins can create courses');
  });

  it('should return 400 if title is missing', async () => {
    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: teacherUser._id.toString(),
        email: teacherUser.email,
        role: 'teacher',
      },
    });

    const request = new Request('http://localhost:3000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        description: 'A comprehensive course for English beginners',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain('required');
  });

  it('should return 400 if title exceeds 200 characters', async () => {
    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: teacherUser._id.toString(),
        email: teacherUser.email,
        role: 'teacher',
      },
    });

    const request = new Request('http://localhost:3000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'A'.repeat(201),
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain('200');
  });

  it('should return 400 if description exceeds 2000 characters', async () => {
    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: teacherUser._id.toString(),
        email: teacherUser.email,
        role: 'teacher',
      },
    });

    const request = new Request('http://localhost:3000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'English for Beginners',
        description: 'A'.repeat(2001),
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain('2000');
  });

  it('should allow admin to create courses', async () => {
    const adminUser = await User.create({
      email: 'admin@example.com',
      password: 'password123',
      name: 'Test Admin',
      role: 'admin',
    });

    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: adminUser._id.toString(),
        email: adminUser.email,
        role: 'admin',
      },
    });

    const request = new Request('http://localhost:3000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'English for Beginners',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.course.title).toBe('English for Beginners');
  });

  it('should create course without description', async () => {
    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: teacherUser._id.toString(),
        email: teacherUser.email,
        role: 'teacher',
      },
    });

    const request = new Request('http://localhost:3000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'English for Beginners',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.course.title).toBe('English for Beginners');
    expect(data.course.description).toBeUndefined();
  });

  it('should trim whitespace from title and description', async () => {
    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: teacherUser._id.toString(),
        email: teacherUser.email,
        role: 'teacher',
      },
    });

    const request = new Request('http://localhost:3000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: '  English for Beginners  ',
        description: '  A comprehensive course  ',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.course.title).toBe('English for Beginners');
    expect(data.course.description).toBe('A comprehensive course');
  });
});
