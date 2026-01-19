/**
 * Unit tests for input validators
 * Following TDD: Write tests first, then implement
 */

import { validateEmail, validatePassword } from '@/lib/validators';

describe('Input Validators', () => {
  describe('validateEmail', () => {
    describe('Valid emails', () => {
      it('should accept valid email with common format', () => {
        const result = validateEmail('test@example.com');
        expect(result.valid).toBe(true);
        expect(result.error).toBeUndefined();
      });

      it('should accept email with subdomain', () => {
        const result = validateEmail('user@mail.example.com');
        expect(result.valid).toBe(true);
      });

      it('should accept email with numbers', () => {
        const result = validateEmail('user123@test.com');
        expect(result.valid).toBe(true);
      });

      it('should accept email with dots in local part', () => {
        const result = validateEmail('first.last@example.com');
        expect(result.valid).toBe(true);
      });

      it('should accept email with plus sign', () => {
        const result = validateEmail('user+tag@example.com');
        expect(result.valid).toBe(true);
      });
    });

    describe('Invalid emails', () => {
      it('should reject empty email', () => {
        const result = validateEmail('');
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Email is required');
      });

      it('should reject undefined email', () => {
        const result = validateEmail(undefined as any);
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Email is required');
      });

      it('should reject null email', () => {
        const result = validateEmail(null as any);
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Email is required');
      });

      it('should reject email without @ symbol', () => {
        const result = validateEmail('invalidemail.com');
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Invalid email format');
      });

      it('should reject email without domain', () => {
        const result = validateEmail('user@');
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Invalid email format');
      });

      it('should reject email without local part', () => {
        const result = validateEmail('@example.com');
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Invalid email format');
      });

      it('should reject email with spaces', () => {
        const result = validateEmail('user name@example.com');
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Invalid email format');
      });

      it('should reject email with multiple @ symbols', () => {
        const result = validateEmail('user@@example.com');
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Invalid email format');
      });

      it('should reject email without TLD', () => {
        const result = validateEmail('user@domain');
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Invalid email format');
      });
    });

    describe('Edge cases', () => {
      it('should trim whitespace before validation', () => {
        const result = validateEmail('  test@example.com  ');
        expect(result.valid).toBe(true);
      });

      it('should handle very long email', () => {
        const longEmail = 'a'.repeat(64) + '@' + 'b'.repeat(240) + '.com';
        const result = validateEmail(longEmail);
        // Should still validate format
        expect(result.valid).toBeDefined();
      });
    });
  });

  describe('validatePassword', () => {
    describe('Valid passwords', () => {
      it('should accept strong password with all requirements', () => {
        const result = validatePassword('Password123!');
        expect(result.valid).toBe(true);
        expect(result.error).toBeUndefined();
      });

      it('should accept password with minimum 8 characters', () => {
        const result = validatePassword('Pass123!');
        expect(result.valid).toBe(true);
      });

      it('should accept password with special characters', () => {
        const result = validatePassword('Test@123Pass');
        expect(result.valid).toBe(true);
      });

      it('should accept password with underscores', () => {
        const result = validatePassword('Test_123Pass');
        expect(result.valid).toBe(true);
      });
    });

    describe('Invalid passwords - Length', () => {
      it('should reject empty password', () => {
        const result = validatePassword('');
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Password must be at least 8 characters');
      });

      it('should reject password with 7 characters', () => {
        const result = validatePassword('Pass12!');
        expect(result.valid).toBe(false);
        expect(result.error).toContain('at least 8 characters');
      });

      it('should reject undefined password', () => {
        const result = validatePassword(undefined as any);
        expect(result.valid).toBe(false);
        expect(result.error).toContain('at least 8 characters');
      });
    });

    describe('Invalid passwords - Uppercase requirement', () => {
      it('should reject password without uppercase letter', () => {
        const result = validatePassword('password123!');
        expect(result.valid).toBe(false);
        expect(result.error).toContain('uppercase letter');
      });
    });

    describe('Invalid passwords - Lowercase requirement', () => {
      it('should reject password without lowercase letter', () => {
        const result = validatePassword('PASSWORD123!');
        expect(result.valid).toBe(false);
        expect(result.error).toContain('lowercase letter');
      });
    });

    describe('Invalid passwords - Number requirement', () => {
      it('should reject password without number', () => {
        const result = validatePassword('Password!');
        expect(result.valid).toBe(false);
        expect(result.error).toContain('number');
      });
    });

    describe('Edge cases', () => {
      it('should handle very long password', () => {
        const longPass = 'Aa1!' + 'a'.repeat(100);
        const result = validatePassword(longPass);
        expect(result.valid).toBe(true);
      });

      it('should reject password with only spaces', () => {
        const result = validatePassword('        ');
        expect(result.valid).toBe(false);
      });
    });
  });
});
