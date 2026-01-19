/**
 * Unit tests for User model
 * Testing Mongoose schema, validation, and methods
 */

import { connectTestDB, disconnectTestDB, clearTestDB } from '../../helpers/db-helper';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

describe('User Model', () => {
  // Setup test database
  beforeAll(async () => {
    await connectTestDB();
  }, 30000);

  afterAll(async () => {
    await disconnectTestDB();
  }, 30000);

  afterEach(async () => {
    await clearTestDB();
  });

  describe('Schema Validation - Required Fields', () => {
    it('should create user with all valid fields', async () => {
      const userData = {
        email: 'teacher@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test Teacher',
        role: 'teacher',
      };

      const user = await User.create(userData);

      expect(user._id).toBeDefined();
      expect(user.email).toBe('teacher@test.com');
      expect(user.name).toBe('Test Teacher');
      expect(user.role).toBe('teacher');
      expect(user.createdAt).toBeInstanceOf(Date);
      expect(user.updatedAt).toBeInstanceOf(Date);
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

    it('should require name field', async () => {
      const userData = {
        email: 'test@test.com',
        password: 'hashedPassword123',
      };

      await expect(User.create(userData)).rejects.toThrow();
    });
  });

  describe('Schema Validation - Email', () => {
    it('should enforce unique email constraint', async () => {
      const userData = {
        email: 'duplicate@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'User One',
        role: 'teacher',
      };

      // Create first user
      await User.create(userData);

      // Try to create second user with same email
      await expect(User.create(userData)).rejects.toThrow();
    });

    it('should convert email to lowercase', async () => {
      const userData = {
        email: 'TEST@EXAMPLE.COM',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test User',
      };

      const user = await User.create(userData);
      expect(user.email).toBe('test@example.com');
    });

    it('should trim whitespace from email', async () => {
      const userData = {
        email: '  test@example.com  ',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test User',
      };

      const user = await User.create(userData);
      expect(user.email).toBe('test@example.com');
    });

    it('should reject invalid email format', async () => {
      const userData = {
        email: 'invalid-email',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test User',
      };

      await expect(User.create(userData)).rejects.toThrow();
    });
  });

  describe('Schema Validation - Password', () => {
    it('should require minimum password length of 8 characters', async () => {
      const userData = {
        email: 'test@test.com',
        password: 'short',
        name: 'Test User',
      };

      await expect(User.create(userData)).rejects.toThrow(/at least 8/);
    });

    it('should accept password with exactly 8 characters', async () => {
      const userData = {
        email: 'test@test.com',
        password: 'Pass123!',
        name: 'Test User',
      };

      const user = await User.create(userData);
      expect(user.password).toBe('Pass123!');
    });

    it('should store password as provided (hashing done before save)', async () => {
      const hashedPassword = await bcrypt.hash('Password123!', 10);
      const userData = {
        email: 'test@test.com',
        password: hashedPassword,
        name: 'Test User',
      };

      const user = await User.create(userData);
      expect(user.password).toBe(hashedPassword);
      expect(user.password).not.toBe('Password123!');
    });
  });

  describe('Schema Validation - Name', () => {
    it('should trim whitespace from name', async () => {
      const userData = {
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: '  Test User  ',
      };

      const user = await User.create(userData);
      expect(user.name).toBe('Test User');
    });

    it('should accept name with spaces', async () => {
      const userData = {
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'John Michael Smith',
      };

      const user = await User.create(userData);
      expect(user.name).toBe('John Michael Smith');
    });
  });

  describe('Schema Validation - Role', () => {
    it('should default role to student', async () => {
      const userData = {
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test User',
      };

      const user = await User.create(userData);
      expect(user.role).toBe('student');
    });

    it('should accept teacher role', async () => {
      const userData = {
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test Teacher',
        role: 'teacher',
      };

      const user = await User.create(userData);
      expect(user.role).toBe('teacher');
    });

    it('should accept admin role', async () => {
      const userData = {
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test Admin',
        role: 'admin',
      };

      const user = await User.create(userData);
      expect(user.role).toBe('admin');
    });

    it('should reject invalid role', async () => {
      const userData = {
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test User',
        role: 'superuser',
      };

      await expect(User.create(userData)).rejects.toThrow();
    });
  });

  describe('Instance Methods', () => {
    it('should have comparePassword method', async () => {
      const password = 'Password123!';
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        email: 'test@test.com',
        password: hashedPassword,
        name: 'Test User',
      });

      expect(typeof user.comparePassword).toBe('function');
    });

    it('should compare password correctly - matching password', async () => {
      const password = 'Password123!';
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        email: 'test@test.com',
        password: hashedPassword,
        name: 'Test User',
      });

      const isMatch = await user.comparePassword(password);
      expect(isMatch).toBe(true);
    });

    it('should compare password correctly - wrong password', async () => {
      const password = 'Password123!';
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        email: 'test@test.com',
        password: hashedPassword,
        name: 'Test User',
      });

      const isMatch = await user.comparePassword('WrongPassword!');
      expect(isMatch).toBe(false);
    });
  });

  describe('JSON Serialization', () => {
    it('should not return password in toJSON()', async () => {
      const userData = {
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test User',
      };

      const user = await User.create(userData);
      const userJSON = user.toJSON();

      expect(userJSON.password).toBeUndefined();
      expect(userJSON.email).toBe('test@test.com');
      expect(userJSON.name).toBe('Test User');
    });

    it('should include other fields in toJSON()', async () => {
      const userData = {
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test User',
        role: 'teacher',
      };

      const user = await User.create(userData);
      const userJSON = user.toJSON();

      expect(userJSON._id).toBeDefined();
      expect(userJSON.email).toBe('test@test.com');
      expect(userJSON.name).toBe('Test User');
      expect(userJSON.role).toBe('teacher');
      expect(userJSON.createdAt).toBeDefined();
      expect(userJSON.updatedAt).toBeDefined();
    });
  });

  describe('Timestamps', () => {
    it('should automatically add createdAt timestamp', async () => {
      const user = await User.create({
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test User',
      });

      expect(user.createdAt).toBeInstanceOf(Date);
      expect(user.createdAt.getTime()).toBeLessThanOrEqual(Date.now());
    });

    it('should automatically add updatedAt timestamp', async () => {
      const user = await User.create({
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test User',
      });

      expect(user.updatedAt).toBeInstanceOf(Date);
      expect(user.updatedAt.getTime()).toBeLessThanOrEqual(Date.now());
    });

    it('should update updatedAt on modification', async () => {
      const user = await User.create({
        email: 'test@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Test User',
      });

      const originalUpdatedAt = user.updatedAt;

      // Wait a bit to ensure time difference
      await new Promise(resolve => setTimeout(resolve, 10));

      // Update user
      user.name = 'Updated Name';
      await user.save();

      expect(user.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
    });
  });

  describe('Query Methods', () => {
    it('should find user by email', async () => {
      await User.create({
        email: 'findme@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Find Me',
      });

      const user = await User.findOne({ email: 'findme@test.com' });
      expect(user).toBeDefined();
      expect(user?.email).toBe('findme@test.com');
    });

    it('should find users by role', async () => {
      await User.create({
        email: 'teacher1@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Teacher One',
        role: 'teacher',
      });

      await User.create({
        email: 'teacher2@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Teacher Two',
        role: 'teacher',
      });

      await User.create({
        email: 'student@test.com',
        password: await bcrypt.hash('Password123!', 10),
        name: 'Student',
        role: 'student',
      });

      const teachers = await User.find({ role: 'teacher' });
      expect(teachers).toHaveLength(2);
    });
  });
});
