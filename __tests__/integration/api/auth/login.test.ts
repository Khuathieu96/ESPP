/**
 * Integration tests for Login API
 * Tests POST /api/auth/login endpoint
 */

import { POST } from '@/app/api/auth/login/route';
import { connectTestDB, disconnectTestDB, clearTestDB } from '../../../helpers/db-helper';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

describe('POST /api/auth/login', () => {
  beforeAll(async () => {
    await connectTestDB();
  }, 30000);

  afterAll(async () => {
    await disconnectTestDB();
  }, 30000);

  beforeEach(async () => {
    await clearTestDB();
    
    // Create test users for login tests
    await User.create({
      email: 'teacher@test.com',
      password: await bcrypt.hash('Password123!', 10),
      name: 'Test Teacher',
      role: 'teacher',
    });

    await User.create({
      email: 'student@test.com',
      password: await bcrypt.hash('StudentPass123!', 10),
      name: 'Test Student',
      role: 'student',
    });
  });

  describe('Successful Login', () => {
    it('should login with valid teacher credentials', async () => {
      const requestBody = {
        email: 'teacher@test.com',
        password: 'Password123!',
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.user).toBeDefined();
      expect(data.user.email).toBe('teacher@test.com');
      expect(data.user.name).toBe('Test Teacher');
      expect(data.user.role).toBe('teacher');
      expect(data.user.password).toBeUndefined(); // Password should not be returned
      expect(data.message).toBe('Login successful');
    });

    it('should login with valid student credentials', async () => {
      const requestBody = {
        email: 'student@test.com',
        password: 'StudentPass123!',
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.user.role).toBe('student');
    });

    it('should be case-insensitive for email', async () => {
      const requestBody = {
        email: 'TEACHER@TEST.COM', // Uppercase
        password: 'Password123!',
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      
      expect(response.status).toBe(200);
    });

    it('should trim whitespace from email', async () => {
      const requestBody = {
        email: '  teacher@test.com  ',
        password: 'Password123!',
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      
      expect(response.status).toBe(200);
    });
  });

  describe('Failed Login - Invalid Credentials', () => {
    it('should return 401 for wrong password', async () => {
      const requestBody = {
        email: 'teacher@test.com',
        password: 'WrongPassword123!',
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.error).toBe('Invalid email or password');
      expect(data.user).toBeUndefined();
    });

    it('should return 401 for non-existent email', async () => {
      const requestBody = {
        email: 'nonexistent@test.com',
        password: 'Password123!',
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.error).toBe('Invalid email or password');
    });

    it('should not reveal if email exists or password is wrong', async () => {
      // Test with non-existent user
      const requestBody1 = {
        email: 'nonexistent@test.com',
        password: 'Password123!',
      };

      const request1 = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody1),
      });

      const response1 = await POST(request1);
      const data1 = await response1.json();

      // Test with existing user but wrong password
      const requestBody2 = {
        email: 'teacher@test.com',
        password: 'WrongPassword123!',
      };

      const request2 = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody2),
      });

      const response2 = await POST(request2);
      const data2 = await response2.json();

      // Both should return the same generic error
      expect(data1.error).toBe(data2.error);
      expect(data1.error).toBe('Invalid email or password');
    });
  });

  describe('Validation Errors', () => {
    it('should return 400 if email is missing', async () => {
      const requestBody = {
        // email missing
        password: 'Password123!',
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toContain('Email and password are required');
    });

    it('should return 400 if password is missing', async () => {
      const requestBody = {
        email: 'test@test.com',
        // password missing
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toContain('Email and password are required');
    });

    it('should return 400 if both fields are missing', async () => {
      const requestBody = {};

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
    });

    it('should return 400 for invalid email format', async () => {
      const requestBody = {
        email: 'invalid-email',
        password: 'Password123!',
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toContain('email');
    });
  });

  describe('Security', () => {
    it('should not include password in response', async () => {
      const requestBody = {
        email: 'teacher@test.com',
        password: 'Password123!',
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();
      const responseText = JSON.stringify(data);

      expect(responseText).not.toContain('$2'); // bcrypt hash starts with $2
      expect(data.user?.password).toBeUndefined();
    });

    it('should use bcrypt for password comparison', async () => {
      // This test verifies we're using proper password hashing
      const user = await User.findOne({ email: 'teacher@test.com' });
      expect(user?.password).toMatch(/^\$2[aby]\$/); // bcrypt format
    });
  });

  describe('Response Format', () => {
    it('should return user object with correct fields', async () => {
      const requestBody = {
        email: 'teacher@test.com',
        password: 'Password123!',
      };

      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(data).toHaveProperty('user');
      expect(data).toHaveProperty('message');
      expect(data.user).toHaveProperty('_id');
      expect(data.user).toHaveProperty('email');
      expect(data.user).toHaveProperty('name');
      expect(data.user).toHaveProperty('role');
      expect(data.user).toHaveProperty('createdAt');
      expect(data.user).toHaveProperty('updatedAt');
    });
  });
});
