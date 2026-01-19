/**
 * Integration tests for User Registration API
 * Tests POST /api/auth/register endpoint
 */

import { POST } from '@/app/api/auth/register/route';
import { connectTestDB, disconnectTestDB, clearTestDB } from '../../../helpers/db-helper';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

describe('POST /api/auth/register', () => {
  beforeAll(async () => {
    await connectTestDB();
  }, 30000);

  afterAll(async () => {
    await disconnectTestDB();
  }, 30000);

  afterEach(async () => {
    await clearTestDB();
  });

  describe('Successful Registration', () => {
    it('should register new teacher successfully', async () => {
      const requestBody = {
        email: 'teacher@test.com',
        password: 'Password123!',
        name: 'Test Teacher',
        role: 'teacher',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.user).toBeDefined();
      expect(data.user.email).toBe('teacher@test.com');
      expect(data.user.name).toBe('Test Teacher');
      expect(data.user.role).toBe('teacher');
      expect(data.user.password).toBeUndefined(); // Password should not be returned
      expect(data.message).toBe('User registered successfully');
    });

    it('should register new student successfully', async () => {
      const requestBody = {
        email: 'student@test.com',
        password: 'Password123!',
        name: 'Test Student',
        role: 'student',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.user.role).toBe('student');
    });

    it('should default to student role if not specified', async () => {
      const requestBody = {
        email: 'user@test.com',
        password: 'Password123!',
        name: 'Test User',
        // role not specified
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.user.role).toBe('student');
    });
  });

  describe('Password Hashing', () => {
    it('should hash password before saving to database', async () => {
      const plainPassword = 'Password123!';
      const requestBody = {
        email: 'test@test.com',
        password: plainPassword,
        name: 'Test User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      await POST(request);

      // Verify password is hashed in database
      const user = await User.findOne({ email: 'test@test.com' });
      expect(user?.password).not.toBe(plainPassword);
      expect(user?.password.startsWith('$2')).toBe(true); // bcrypt hash starts with $2
      expect(user?.password.length).toBeGreaterThan(20); // bcrypt hashes are long
    });

    it('should be able to verify hashed password', async () => {
      const plainPassword = 'Password123!';
      const requestBody = {
        email: 'test@test.com',
        password: plainPassword,
        name: 'Test User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      await POST(request);

      const user = await User.findOne({ email: 'test@test.com' });
      const isMatch = await bcrypt.compare(plainPassword, user!.password);
      expect(isMatch).toBe(true);
    });
  });

  describe('Validation Errors', () => {
    it('should return 400 if email is missing', async () => {
      const requestBody = {
        // email missing
        password: 'Password123!',
        name: 'Test User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBeDefined();
      expect(data.error).toContain('required');
    });

    it('should return 400 if password is missing', async () => {
      const requestBody = {
        email: 'test@test.com',
        // password missing
        name: 'Test User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBeDefined();
    });

    it('should return 400 if name is missing', async () => {
      const requestBody = {
        email: 'test@test.com',
        password: 'Password123!',
        // name missing
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBeDefined();
    });

    it('should return 400 for invalid email format', async () => {
      const requestBody = {
        email: 'invalid-email',
        password: 'Password123!',
        name: 'Test User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toContain('email');
    });

    it('should return 400 for weak password', async () => {
      const requestBody = {
        email: 'test@test.com',
        password: 'weak',
        name: 'Test User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toContain('8 characters');
    });

    it('should return 400 for password without uppercase', async () => {
      const requestBody = {
        email: 'test@test.com',
        password: 'password123!',
        name: 'Test User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toContain('uppercase');
    });

    it('should return 400 for password without lowercase', async () => {
      const requestBody = {
        email: 'test@test.com',
        password: 'PASSWORD123!',
        name: 'Test User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toContain('lowercase');
    });

    it('should return 400 for password without number', async () => {
      const requestBody = {
        email: 'test@test.com',
        password: 'Password!',
        name: 'Test User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toContain('number');
    });
  });

  describe('Duplicate Email', () => {
    it('should return 409 for duplicate email', async () => {
      // Create first user
      const firstUser = {
        email: 'existing@test.com',
        password: 'Password123!',
        name: 'First User',
      };

      const firstRequest = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(firstUser),
      });

      await POST(firstRequest);

      // Try to create second user with same email
      const secondUser = {
        email: 'existing@test.com',
        password: 'DifferentPass123!',
        name: 'Second User',
      };

      const secondRequest = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(secondUser),
      });

      const response = await POST(secondRequest);
      const data = await response.json();

      expect(response.status).toBe(409);
      expect(data.error).toContain('already exists');
    });

    it('should be case-insensitive for duplicate check', async () => {
      // Create first user
      const firstUser = {
        email: 'test@example.com',
        password: 'Password123!',
        name: 'First User',
      };

      const firstRequest = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(firstUser),
      });

      await POST(firstRequest);

      // Try with different case
      const secondUser = {
        email: 'TEST@EXAMPLE.COM',
        password: 'Password123!',
        name: 'Second User',
      };

      const secondRequest = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(secondUser),
      });

      const response = await POST(secondRequest);

      expect(response.status).toBe(409);
    });
  });

  describe('Database Integration', () => {
    it('should actually save user to database', async () => {
      const requestBody = {
        email: 'persist@test.com',
        password: 'Password123!',
        name: 'Persist User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      await POST(request);

      // Verify user exists in database
      const user = await User.findOne({ email: 'persist@test.com' });
      expect(user).toBeDefined();
      expect(user?.name).toBe('Persist User');
    });

    it('should set timestamps correctly', async () => {
      const requestBody = {
        email: 'timestamp@test.com',
        password: 'Password123!',
        name: 'Timestamp User',
      };

      const request = new Request('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      await POST(request);

      const user = await User.findOne({ email: 'timestamp@test.com' });
      expect(user?.createdAt).toBeInstanceOf(Date);
      expect(user?.updatedAt).toBeInstanceOf(Date);
    });
  });
});
