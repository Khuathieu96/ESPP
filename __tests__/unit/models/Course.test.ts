import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import Course from '@/models/Course';
import User from '@/models/User';

describe('Course Model', () => {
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

    // Create a teacher user for testing
    teacherUser = await User.create({
      email: 'teacher@example.com',
      password: 'password123',
      name: 'Test Teacher',
      role: 'teacher',
    });
  });

  describe('Schema Validation', () => {
    it('should create a course with valid data', async () => {
      const courseData = {
        title: 'English for Beginners',
        description: 'A comprehensive course for English beginners',
        teacherId: teacherUser._id,
      };

      const course = await Course.create(courseData);

      expect(course.title).toBe(courseData.title);
      expect(course.description).toBe(courseData.description);
      expect(course.teacherId.toString()).toBe(teacherUser._id.toString());
      expect(course.lessons).toEqual([]);
      expect(course.createdAt).toBeDefined();
      expect(course.updatedAt).toBeDefined();
    });

    it('should fail to create course without required title', async () => {
      const courseData = {
        description: 'A comprehensive course for English beginners',
        teacherId: teacherUser._id,
      };

      await expect(Course.create(courseData)).rejects.toThrow();
    });

    it('should fail to create course without required teacherId', async () => {
      const courseData = {
        title: 'English for Beginners',
        description: 'A comprehensive course for English beginners',
      };

      await expect(Course.create(courseData)).rejects.toThrow();
    });

    it('should allow course creation without description', async () => {
      const courseData = {
        title: 'English for Beginners',
        teacherId: teacherUser._id,
      };

      const course = await Course.create(courseData);

      expect(course.title).toBe(courseData.title);
      expect(course.description).toBeUndefined();
    });

    it('should trim whitespace from title', async () => {
      const courseData = {
        title: '  English for Beginners  ',
        teacherId: teacherUser._id,
      };

      const course = await Course.create(courseData);

      expect(course.title).toBe('English for Beginners');
    });

    it('should trim whitespace from description', async () => {
      const courseData = {
        title: 'English for Beginners',
        description: '  A comprehensive course  ',
        teacherId: teacherUser._id,
      };

      const course = await Course.create(courseData);

      expect(course.description).toBe('A comprehensive course');
    });

    it('should reject title exceeding 200 characters', async () => {
      const courseData = {
        title: 'A'.repeat(201),
        teacherId: teacherUser._id,
      };

      await expect(Course.create(courseData)).rejects.toThrow();
    });

    it('should reject description exceeding 2000 characters', async () => {
      const courseData = {
        title: 'English for Beginners',
        description: 'A'.repeat(2001),
        teacherId: teacherUser._id,
      };

      await expect(Course.create(courseData)).rejects.toThrow();
    });

    it('should accept title of exactly 200 characters', async () => {
      const courseData = {
        title: 'A'.repeat(200),
        teacherId: teacherUser._id,
      };

      const course = await Course.create(courseData);

      expect(course.title.length).toBe(200);
    });

    it('should accept description of exactly 2000 characters', async () => {
      const courseData = {
        title: 'English for Beginners',
        description: 'A'.repeat(2000),
        teacherId: teacherUser._id,
      };

      const course = await Course.create(courseData);

      expect(course.description!.length).toBe(2000);
    });
  });

  describe('toJSON method', () => {
    it('should return JSON representation with id instead of _id', async () => {
      const course = await Course.create({
        title: 'English for Beginners',
        description: 'A comprehensive course',
        teacherId: teacherUser._id,
      });

      const json = course.toJSON();

      expect(json.id).toBe(course._id.toString());
      expect(json._id).toBeUndefined();
      expect(json.__v).toBeUndefined();
    });
  });

  describe('Teacher Population', () => {
    it('should populate teacher information', async () => {
      const course = await Course.create({
        title: 'English for Beginners',
        description: 'A comprehensive course',
        teacherId: teacherUser._id,
      });

      const populatedCourse = await Course.findById(course._id).populate('teacherId');

      expect(populatedCourse).toBeDefined();
      const teacher: any = populatedCourse!.teacherId;
      expect(teacher.email).toBe('teacher@example.com');
      expect(teacher.name).toBe('Test Teacher');
    });
  });

  describe('Lesson Management', () => {
    it('should allow adding lessons to course', async () => {
      const course = await Course.create({
        title: 'English for Beginners',
        teacherId: teacherUser._id,
        lessons: [
          {
            title: 'Introduction',
            order: 1,
          },
        ],
      });

      expect(course.lessons).toHaveLength(1);
      expect(course.lessons[0].title).toBe('Introduction');
      expect(course.lessons[0].order).toBe(1);
    });

    it('should validate lesson title is required', async () => {
      const courseData = {
        title: 'English for Beginners',
        teacherId: teacherUser._id,
        lessons: [
          {
            order: 1,
          },
        ],
      };

      await expect(Course.create(courseData)).rejects.toThrow();
    });

    it('should validate lesson order is required', async () => {
      const courseData = {
        title: 'English for Beginners',
        teacherId: teacherUser._id,
        lessons: [
          {
            title: 'Introduction',
          },
        ],
      };

      await expect(Course.create(courseData)).rejects.toThrow();
    });
  });

  describe('Query Methods', () => {
    it('should find courses by teacherId', async () => {
      await Course.create({
        title: 'Course 1',
        teacherId: teacherUser._id,
      });

      await Course.create({
        title: 'Course 2',
        teacherId: teacherUser._id,
      });

      const courses = await Course.find({ teacherId: teacherUser._id });

      expect(courses).toHaveLength(2);
    });

    it('should sort courses by creation date', async () => {
      const course1 = await Course.create({
        title: 'Course 1',
        teacherId: teacherUser._id,
      });

      await new Promise((resolve) => setTimeout(resolve, 10));

      const course2 = await Course.create({
        title: 'Course 2',
        teacherId: teacherUser._id,
      });

      const courses = await Course.find({ teacherId: teacherUser._id }).sort({ createdAt: -1 });

      expect(courses[0]._id.toString()).toBe(course2._id.toString());
      expect(courses[1]._id.toString()).toBe(course1._id.toString());
    });
  });
});
