import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { GET } from '@/app/api/courses/route';
import Course from '@/models/Course';
import User from '@/models/User';
import { getServerSession } from 'next-auth';

jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}));

describe('/api/courses - GET', () => {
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

  it('should return 401 if user is not authenticated', async () => {
    (getServerSession as jest.Mock).mockResolvedValue(null);

    const request = new Request('http://localhost:3000/api/courses');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(401);
    expect(data.error).toBe('Unauthorized');
  });

  it('should return empty array if teacher has no courses', async () => {
    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: teacherUser._id.toString(),
        email: teacherUser.email,
        role: 'teacher',
      },
    });

    const request = new Request('http://localhost:3000/api/courses');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.courses).toEqual([]);
  });

  it('should return courses for authenticated teacher', async () => {
    await Course.create({
      title: 'Course 1',
      description: 'Description 1',
      teacherId: teacherUser._id,
    });

    await Course.create({
      title: 'Course 2',
      description: 'Description 2',
      teacherId: teacherUser._id,
    });

    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: teacherUser._id.toString(),
        email: teacherUser.email,
        role: 'teacher',
      },
    });

    const request = new Request('http://localhost:3000/api/courses');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.courses).toHaveLength(2);
    expect(data.courses[0].title).toBe('Course 2'); // Most recent first
    expect(data.courses[1].title).toBe('Course 1');
  });

  it('should only return courses belonging to the authenticated teacher', async () => {
    const anotherTeacher = await User.create({
      email: 'teacher2@example.com',
      password: 'password123',
      name: 'Another Teacher',
      role: 'teacher',
    });

    await Course.create({
      title: 'My Course',
      teacherId: teacherUser._id,
    });

    await Course.create({
      title: 'Other Course',
      teacherId: anotherTeacher._id,
    });

    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: teacherUser._id.toString(),
        email: teacherUser.email,
        role: 'teacher',
      },
    });

    const request = new Request('http://localhost:3000/api/courses');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.courses).toHaveLength(1);
    expect(data.courses[0].title).toBe('My Course');
  });

  it('should return courses sorted by creation date (newest first)', async () => {
    const course1 = await Course.create({
      title: 'Old Course',
      teacherId: teacherUser._id,
    });

    await new Promise((resolve) => setTimeout(resolve, 10));

    const course2 = await Course.create({
      title: 'New Course',
      teacherId: teacherUser._id,
    });

    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: teacherUser._id.toString(),
        email: teacherUser.email,
        role: 'teacher',
      },
    });

    const request = new Request('http://localhost:3000/api/courses');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.courses[0].title).toBe('New Course');
    expect(data.courses[1].title).toBe('Old Course');
  });

  it('should work for students (empty if they have no courses)', async () => {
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

    const request = new Request('http://localhost:3000/api/courses');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.courses).toEqual([]);
  });
});
