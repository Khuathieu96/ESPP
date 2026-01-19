import {
  testData,
  createTestUser,
  createMockSession,
  generateTestEmail,
  generateRandomString
} from '../helpers/test-factories';

/**
 * Test factory utilities
 */

describe('Test Factory Utilities', () => {
  describe('testData', () => {
    it('should provide teacher test data', () => {
      expect(testData.user.teacher).toHaveProperty('email');
      expect(testData.user.teacher).toHaveProperty('password');
      expect(testData.user.teacher.role).toBe('teacher');
    });

    it('should provide student test data', () => {
      expect(testData.user.student).toHaveProperty('email');
      expect(testData.user.student.role).toBe('student');
    });

    it('should provide course test data', () => {
      expect(testData.course.valid).toHaveProperty('title');
      expect(testData.course.valid).toHaveProperty('description');
    });
  });

  describe('createTestUser', () => {
    it('should create user with hashed password', async () => {
      const user = await createTestUser();

      expect(user.email).toBe(testData.user.teacher.email);
      expect(user.password).not.toBe(testData.user.teacher.password);
      expect(user.password.length).toBeGreaterThan(20); // bcrypt hash is long
    });
  });

  describe('createMockSession', () => {
    it('should create valid session object', () => {
      const session = createMockSession('user123', 'teacher');

      expect(session.user.id).toBe('user123');
      expect(session.user.role).toBe('teacher');
      expect(session.expires).toBeDefined();
    });
  });

  describe('generateTestEmail', () => {
    it('should generate unique email', () => {
      const email1 = generateTestEmail();
      const email2 = generateTestEmail();

      expect(email1).not.toBe(email2);
      expect(email1).toContain('@test.com');
    });
  });

  describe('generateRandomString', () => {
    it('should generate random string of specified length', () => {
      const str = generateRandomString(10);

      expect(str.length).toBe(10);
    });
  });
});
